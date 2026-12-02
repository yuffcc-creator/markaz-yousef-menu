import crypto from 'crypto';
import { NextRequest } from 'next/server';

export interface AdminSession {
  username: string;
  name: string;
  role: 'admin' | 'deputy' | 'operator';
  title: string;
  perms: {
    viewAnalytics: boolean;
    confirmTransfers: boolean;
    printAndBind: boolean;
    deliverPin: boolean;
    manageVerifications: boolean;
    manageCatalog: boolean;
    manageShipping: boolean;
    managePricing: boolean;
    manageTeam: boolean;
  };
  exp: number;
}

export const SESSION_COOKIE_NAME = 'my_admin_session';

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || 'change-me-in-vercel-env';
}

export function getConfiguredAdminUsers(): Array<{
  username: string;
  password: string;
  name: string;
  role: 'admin' | 'deputy' | 'operator';
  title: string;
  perms: AdminSession['perms'];
}> {
  const fullPerms = {
    viewAnalytics: true, confirmTransfers: true, printAndBind: true, deliverPin: true,
    manageVerifications: true, manageCatalog: true, manageShipping: true, managePricing: true, manageTeam: true,
  };
  const deputyPerms = {
    viewAnalytics: true, confirmTransfers: true, printAndBind: true, deliverPin: true,
    manageVerifications: true, manageCatalog: true, manageShipping: true, managePricing: false, manageTeam: false,
  };
  const opPerms = {
    viewAnalytics: false, confirmTransfers: false, printAndBind: true, deliverPin: true,
    manageVerifications: false, manageCatalog: false, manageShipping: false, managePricing: false, manageTeam: false,
  };

  if (process.env.ADMIN_USERS_JSON) {
    try {
      const parsed = JSON.parse(process.env.ADMIN_USERS_JSON);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((u: Record<string, string>) => ({
          username: String(u.username || '').trim().toLowerCase(),
          password: String(u.password || ''),
          name: String(u.name || u.username || 'موظف'),
          role: (u.role === 'deputy' || u.role === 'operator') ? u.role : 'admin',
          title: String(u.title || (u.role === 'operator' ? 'موظف طباعة وتغليف' : u.role === 'deputy' ? 'نائب المدير' : 'المدير العام')),
          perms: u.role === 'operator' ? opPerms : u.role === 'deputy' ? deputyPerms : fullPerms,
        }));
      }
    } catch { /* fallback below */ }
  }

  const users = [];
  if (process.env.ADMIN_PASSWORD) {
    users.push({
      username: (process.env.ADMIN_USERNAME || 'manager').trim().toLowerCase(),
      password: process.env.ADMIN_PASSWORD,
      name: 'المدير العام',
      role: 'admin' as const,
      title: 'المدير العام',
      perms: fullPerms,
    });
  }
  if (process.env.DEPUTY_PASSWORD) {
    users.push({
      username: (process.env.DEPUTY_USERNAME || 'deputy').trim().toLowerCase(),
      password: process.env.DEPUTY_PASSWORD,
      name: 'نائب المدير',
      role: 'deputy' as const,
      title: 'نائب المدير',
      perms: deputyPerms,
    });
  }
  if (process.env.OPERATOR_PASSWORD) {
    users.push({
      username: (process.env.OPERATOR_USERNAME || 'staff').trim().toLowerCase(),
      password: process.env.OPERATOR_PASSWORD,
      name: 'موظف الطباعة والتغليف',
      role: 'operator' as const,
      title: 'موظف طباعة وتغليف',
      perms: opPerms,
    });
  }
  return users;
}

export function signAdminSession(session: AdminSession): string {
  const payload = Buffer.from(JSON.stringify(session), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminSession(req: NextRequest): AdminSession | null {
  try {
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!token || !token.includes('.')) return null;
    const [payload, sig] = token.split('.');
    const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as AdminSession;
    if (!session.exp || Date.now() > session.exp) return null;
    return session;
  } catch {
    return null;
  }
}
