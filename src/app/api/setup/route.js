import { sql } from '@vercel/postgres';

export async function GET() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS members (
        id SERIAL PRIMARY KEY,
        data JSONB NOT NULL,
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS awards (
        id SERIAL PRIMARY KEY,
        from_name TEXT NOT NULL,
        to_name TEXT NOT NULL,
        reason TEXT NOT NULL,
        value TEXT NOT NULL,
        note TEXT NOT NULL,
        points INTEGER NOT NULL,
        final_points INTEGER NOT NULL,
        is_gene BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value JSONB NOT NULL,
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `;

    // Always overwrite members with the canonical team list
    const defaultMembers = [
      { name: "Gene",    emoji: "👑", color: "#EF4444", title: "President" },
      { name: "Emily",   emoji: "🌻", color: "#0EA5E9", title: "CEO" },
      { name: "Jess",    emoji: "⚡", color: "#F59E0B", title: "Leadership" },
      { name: "Nathifa", emoji: "🌸", color: "#EC4899", title: "Leadership" },
      { name: "Kelsey",  emoji: "🦋", color: "#8B5CF6", title: "Leadership" },
      { name: "Ben",     emoji: "🔥", color: "#F97316", title: "Leadership" },
      { name: "Shama",   emoji: "💫", color: "#A855F7", title: "Leadership" },
      { name: "Justin",  emoji: "🚀", color: "#06B6D4", title: "Leadership" },
      { name: "Pat",     emoji: "🎯", color: "#10B981", title: "Leadership" },
      { name: "Jabari",  emoji: "🦁", color: "#3B82F6", title: "Leadership" },
      { name: "Cyndia",  emoji: "🌊", color: "#14B8A6", title: "Leadership" },
      { name: "Annie",   emoji: "🍀", color: "#84CC16", title: "Leadership" },
      { name: "Jen",     emoji: "🌈", color: "#FF6B6B", title: "Leadership" },
    ];
    await sql`DELETE FROM members`;
    await sql`INSERT INTO members (data) VALUES (${JSON.stringify(defaultMembers)})`;

    // Seed default settings if none exist
    const defaults = {
      questName: "The Honest Crusade",
      wildcardValue: "bighearted",
      wildcardRevealed: false,
      nookType: "quote",
      nookQuote: "Every child deserves a teacher who believes in their potential — and every teacher deserves a leader who believes in theirs.",
      nookAttr: "Instruction Partners",
      nookImageUrl: "",
    };
    for (const [key, value] of Object.entries(defaults)) {
      await sql`
        INSERT INTO settings (key, value)
        VALUES (${key}, ${JSON.stringify(value)})
        ON CONFLICT (key) DO NOTHING
      `;
    }

    return Response.json({ ok: true, message: "Database ready" });
  } catch (e) {
    return Response.json({ ok: false, error: e.message }, { status: 500 });
  }
}
