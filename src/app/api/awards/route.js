import { sql } from '@vercel/postgres';

export async function GET() {
  try {
    const { rows } = await sql`
      SELECT id, from_name, to_name, reason, value, note, points, final_points, is_gene, created_at
      FROM awards
      ORDER BY created_at DESC
    `;
    return Response.json(rows.map(r => ({
      id: r.id,
      from: r.from_name,
      to: r.to_name,
      reason: r.reason,
      value: r.value,
      note: r.note,
      points: r.points,
      finalPoints: r.final_points,
      isGene: r.is_gene,
      time: timeAgo(r.created_at),
    })));
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { from, to, reason, value, note, points, finalPoints, isGene } = await req.json();
    await sql`
      INSERT INTO awards (from_name, to_name, reason, value, note, points, final_points, is_gene)
      VALUES (${from}, ${to}, ${reason}, ${value}, ${note}, ${points}, ${finalPoints}, ${isGene})
    `;
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}

function timeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
