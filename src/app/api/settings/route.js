import { sql } from '@vercel/postgres';

export async function GET() {
  try {
    const { rows } = await sql`SELECT key, value FROM settings`;
    const settings = {};
    rows.forEach(r => { settings[r.key] = r.value; });
    return Response.json(settings);
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const updates = await req.json(); // { key: value, ... }
    for (const [key, value] of Object.entries(updates)) {
      await sql`
        INSERT INTO settings (key, value, updated_at)
        VALUES (${key}, ${JSON.stringify(value)}, NOW())
        ON CONFLICT (key) DO UPDATE SET value = ${JSON.stringify(value)}, updated_at = NOW()
      `;
    }
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
