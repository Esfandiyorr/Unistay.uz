import modernCatalog from '../drizzle/0005_modern_catalog.sql';

// Cloudflare Workers Builds deploys new code but does not run D1 migrations. So that a
// deploy needs no manual step, the Worker brings an older database up to date itself
// before it serves the first request. Each entry names a column its migration adds to a
// table; a database that already has the column is left alone.
const upgrades = [
  { name: '0005_modern_catalog.sql', table: 'tours', column: 'background', sql: modernCatalog },
];

let ready;

function statements(sql) {
  return sql.split('--> statement-breakpoint')
    .map((part) => part.split('\n').filter((line) => !line.trim().startsWith('--')).join('\n').trim())
    .filter(Boolean);
}

async function tableExists(db, name) {
  return Boolean(await db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").bind(name).first());
}

async function hasColumn(db, table, column) {
  const row = await db.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ?").bind(table).first();
  return Boolean(row?.sql.includes(`\`${column}\``));
}

async function upgrade(db) {
  for (const { name, table, column, sql } of upgrades) {
    if (await hasColumn(db, table, column)) continue;
    // Wrangler's own history, when the database has one, so `migrations apply` skips it later.
    const record = await tableExists(db, 'd1_migrations')
      ? [db.prepare('INSERT INTO d1_migrations (name) SELECT ? WHERE NOT EXISTS (SELECT 1 FROM d1_migrations WHERE name = ?)').bind(name, name)]
      : [];
    try {
      // A D1 batch is one transaction: the upgrade applies completely or not at all.
      await db.batch([...statements(sql).map((statement) => db.prepare(statement)), ...record]);
    } catch (error) {
      // Another request may have finished the same upgrade a moment earlier.
      if (!(await hasColumn(db, table, column))) throw error;
    }
  }
}

export function ensureSchema(db) {
  ready ??= upgrade(db).catch((error) => {
    ready = undefined;
    throw error;
  });
  return ready;
}
