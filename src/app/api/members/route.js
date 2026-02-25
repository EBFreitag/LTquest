import { sql } from '@vercel/postgres';

export async function GET() {
  try {
    const { rows } = await sql`SELECT data FROM members ORDER BY id DESC LIMIT 1`;
    if (rows.length === 0) return Response.json([]);
    return Response.json(rows[0].data);
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const members = await req.json();
    // Always upsert into a single row
    const { rows } = await sql`SELECT COUNT(*) FROM members`;
    if (parseInt(rows[0].count) === 0) {
      await sql`INSERT INTO members (data) VALUES (${JSON.stringify(members)})`;
    } else {
      await sql`UPDATE members SET data = ${JSON.stringify(members)}, updated_at = NOW() WHERE id = (SELECT id FROM members ORDER BY id LIMIT 1)`;
    }
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
