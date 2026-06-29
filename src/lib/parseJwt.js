// ── تابع کمکی: decode JWT بدون کتابخونه ──────────────────────────────────────
export function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}