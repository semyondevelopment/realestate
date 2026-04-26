export async function geocode(q: string): Promise<{ lat: number; lng: number } | null> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`;
  try {
    const r = await fetch(url, { headers: { "User-Agent": "HomeDirect/1.0 (demo)" } });
    if (!r.ok) return null;
    const j = (await r.json()) as Array<{ lat: string; lon: string }>;
    if (!j[0]) return null;
    return { lat: Number(j[0].lat), lng: Number(j[0].lon) };
  } catch {
    return null;
  }
}
