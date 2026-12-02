import { NextRequest } from 'next/server';

interface Bucket {
  fails: number;
  blockedUntil: number;
  windowStart: number;
}

interface FixedBucket {
  count: number;
  windowStart: number;
}

const MAX_FAILED_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

// Global in-memory store per serverless instance (keyed by scope + client IP)
const globalStore = globalThis as unknown as {
  __myRateLimits?: Map<string, Bucket>;
  __myFixedLimits?: Map<string, FixedBucket>;
};
const store: Map<string, Bucket> = globalStore.__myRateLimits || new Map<string, Bucket>();
const fixedStore: Map<string, FixedBucket> = globalStore.__myFixedLimits || new Map<string, FixedBucket>();
globalStore.__myRateLimits = store;
globalStore.__myFixedLimits = fixedStore;

export function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

export function checkRateLimit(scope: string, req: NextRequest, extraKey = ''): {
  allowed: boolean;
  retryAfterSec: number;
} {
  const key = `${scope}:${getClientIp(req)}${extraKey ? ':' + extraKey : ''}`;
  const now = Date.now();
  const b = store.get(key);
  if (!b) return { allowed: true, retryAfterSec: 0 };

  if (b.blockedUntil > now) {
    return { allowed: false, retryAfterSec: Math.ceil((b.blockedUntil - now) / 1000) };
  }
  if (now - b.windowStart > WINDOW_MS) {
    store.delete(key);
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function recordFailedAttempt(scope: string, req: NextRequest, extraKey = ''): {
  locked: boolean;
  remaining: number;
  retryAfterSec: number;
} {
  const key = `${scope}:${getClientIp(req)}${extraKey ? ':' + extraKey : ''}`;
  const now = Date.now();
  let b = store.get(key);
  if (!b || now - b.windowStart > WINDOW_MS) {
    b = { fails: 0, blockedUntil: 0, windowStart: now };
  }
  b.fails += 1;
  if (b.fails >= MAX_FAILED_ATTEMPTS) {
    b.blockedUntil = now + LOCKOUT_MS;
    store.set(key, b);
    return { locked: true, remaining: 0, retryAfterSec: Math.ceil(LOCKOUT_MS / 1000) };
  }
  store.set(key, b);
  return { locked: false, remaining: MAX_FAILED_ATTEMPTS - b.fails, retryAfterSec: 0 };
}

export function resetRateLimit(scope: string, req: NextRequest, extraKey = ''): void {
  const key = `${scope}:${getClientIp(req)}${extraKey ? ':' + extraKey : ''}`;
  store.delete(key);
}

/**
 * Fixed-window request rate limiter for all requests (e.g. 30 presigns/min, 15 receipt uploads/min).
 */
export function checkFixedRateLimit(
  scope: string,
  req: NextRequest,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const key = `${scope}:${getClientIp(req)}`;
  const now = Date.now();
  let b = fixedStore.get(key);
  if (!b || now - b.windowStart > windowMs) {
    b = { count: 1, windowStart: now };
    fixedStore.set(key, b);
    return { allowed: true, retryAfterSec: 0 };
  }
  b.count += 1;
  fixedStore.set(key, b);
  if (b.count > maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((b.windowStart + windowMs - now) / 1000));
    return { allowed: false, retryAfterSec };
  }
  return { allowed: true, retryAfterSec: 0 };
}
