import { NextRequest, NextResponse } from 'next/server';

// إحداثيات مركز يوسف للنسخ والتصوير — طريق الملك عبدالله، حي الصفراء، بريدة (مقابل النخيل بلازا والدانوب)
const SHOP_LAT = 26.3592;
const SHOP_LNG = 43.9818;

function haversineRoadKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const straightKm = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Number((straightKm * 1.25).toFixed(1));
}

function calcBuraydahPrice(km: number): number {
  if (km <= 5) return 20;
  if (km <= 8) return 22;
  if (km <= 11) return 25;
  if (km <= 15) return 30;
  return Math.min(45, Math.ceil(20 + (km - 5) * 1.5));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const lat = Number(body.lat);
    const lng = Number(body.lng);

    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return NextResponse.json({ ok: false, error: 'إحداثيات الموقع غير صالحة.' }, { status: 400 });
    }

    // 1) Optional Google Maps Routes API (if GOOGLE_MAPS_API_KEY is configured later)
    const apiKey = (process.env.GOOGLE_MAPS_API_KEY || '').trim();
    if (apiKey) {
      try {
        const rr = await fetch('https://routes.googleapis.com/directions/v2:computeRoutes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': apiKey,
            'X-Goog-FieldMask': 'routes.distanceMeters,routes.duration',
          },
          body: JSON.stringify({
            origin: { location: { latLng: { latitude: SHOP_LAT, longitude: SHOP_LNG } } },
            destination: { location: { latLng: { latitude: lat, longitude: lng } } },
            travelMode: 'DRIVE',
          }),
        });
        const rd = await rr.json();
        const meters = rd?.routes?.[0]?.distanceMeters;
        if (rr.ok && typeof meters === 'number' && meters > 0) {
          const km = Number((meters / 1000).toFixed(1));
          return NextResponse.json({
            ok: true,
            source: 'google_routes_api',
            distanceKm: km,
            pricePreVat: calcBuraydahPrice(km),
            mapsUrl: `https://www.google.com/maps?q=${lat},${lng}`,
          });
        }
      } catch { /* fallback to OSRM */ }
    }

    // 2) Live Real-Road Routing via OpenStreetMap OSRM (100% Free, Zero API Key, Real Buraydah Streets!)
    try {
      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${SHOP_LNG},${SHOP_LAT};${lng},${lat}?overview=false`;
      const or = await fetch(osrmUrl, { signal: AbortSignal.timeout(4500) });
      const od = await or.json();
      const meters = od?.routes?.[0]?.distance;
      if (or.ok && od.code === 'Ok' && typeof meters === 'number' && meters > 0) {
        const km = Number((meters / 1000).toFixed(1));
        return NextResponse.json({
          ok: true,
          source: 'openstreetmap_road',
          distanceKm: km,
          pricePreVat: calcBuraydahPrice(km),
          mapsUrl: `https://www.google.com/maps?q=${lat},${lng}`,
        });
      }
    } catch { /* fallback below */ }

    // 3) Safety fallback
    const km = haversineRoadKm(SHOP_LAT, SHOP_LNG, lat, lng);
    return NextResponse.json({
      ok: true,
      source: 'gps_estimate',
      distanceKm: km,
      pricePreVat: calcBuraydahPrice(km),
      mapsUrl: `https://www.google.com/maps?q=${lat},${lng}`,
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر حساب المسافة.' }, { status: 500 });
  }
}
