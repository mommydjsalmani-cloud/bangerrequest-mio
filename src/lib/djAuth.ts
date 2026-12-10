import { timingSafeEqual } from 'crypto';

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

/** True se la richiesta porta le credenziali del pannello DJ (header x-dj-user / x-dj-secret). */
export function isDJRequest(req: Request): boolean {
  const secret = process.env.DJ_PANEL_SECRET?.trim();
  const user = process.env.DJ_PANEL_USER?.trim();
  if (!secret || !user) return false;
  const hSecret = req.headers.get('x-dj-secret')?.trim() || '';
  const hUser = req.headers.get('x-dj-user')?.trim() || '';
  return safeEqual(hSecret, secret) && safeEqual(hUser, user);
}
