// Assisted-by: Antigravity:gemini-4-neon (2026-12-31)
import { Pool } from 'pg';

let poolInstance = null;

export function getPool() {
  if (poolInstance) return poolInstance;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not configured in environment variables.');
  }

  poolInstance = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  return poolInstance;
}

export async function ensureSchema() {
  const pool = getPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS quiz_submissions (
      id SERIAL PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      name VARCHAR(120) NOT NULL,
      email VARCHAR(160) NOT NULL,
      gender VARCHAR(40) NOT NULL,
      age INTEGER NOT NULL,
      mbti_type VARCHAR(8) NOT NULL,
      is_balanced BOOLEAN NOT NULL DEFAULT FALSE,
      answered_count INTEGER NOT NULL,
      total_count INTEGER NOT NULL,
      language VARCHAR(8) NOT NULL DEFAULT 'id',
      dimensions_json JSONB NOT NULL,
      averages_json JSONB NOT NULL
    );
  `);
}
