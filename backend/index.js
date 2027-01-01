// Assisted-by: Antigravity:gemini-4-neon (2026-12-31)
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { getPool, ensureSchema } from './db.js';
import { verifyAdminCredentials, createAdminToken, requireAdminAuth } from './auth.js';

const app = express();
const PORT = Number(process.env.PORT || 4000);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true
  })
);
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', async (_req, res) => {
  try {
    const pool = getPool();
    await pool.query('SELECT 1');
    return res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    console.error('[server] Health check failed:', err);
    return res.status(500).json({ status: 'error', error: err.message });
  }
});

app.post('/api/submissions', async (req, res) => {
  try {
    const { participant, result, language } = req.body || {};
    const name = typeof participant?.name === 'string' ? participant.name.trim() : '';
    const email = typeof participant?.email === 'string' ? participant.email.trim() : '';
    const gender = typeof participant?.gender === 'string' ? participant.gender.trim() : '';
    const age = Number(participant?.age);

    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ error: 'Nama lengkap harus 2–120 karakter.' });
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return res.status(400).json({ error: 'Alamat email tidak valid.' });
    }
    if (!gender || gender.length > 40) {
      return res.status(400).json({ error: 'Jenis kelamin wajib diisi.' });
    }
    if (!Number.isInteger(age) || age < 10 || age > 100) {
      return res.status(400).json({ error: 'Umur harus bilangan bulat 10–100.' });
    }

    const mbtiType = typeof result?.type === 'string' ? result.type.trim().toUpperCase() : '';
    if (!mbtiType || mbtiType.length > 8) {
      return res.status(400).json({ error: 'Tipe MBTI tidak valid.' });
    }

    const isBalanced = Boolean(result?.hasTie || mbtiType.includes('?'));
    const answeredCount = Number(result?.answeredCount ?? 0);
    const totalCount = Number(result?.totalCount ?? 93);
    const safeLang = language === 'en' ? 'en' : 'id';
    const dimensionsJson = result?.dimensions && typeof result.dimensions === 'object' ? result.dimensions : {};
    const averagesJson = result?.averages && typeof result.averages === 'object' ? result.averages : {};

    const pool = getPool();
    const { rows } = await pool.query(
      `INSERT INTO quiz_submissions
        (name, email, gender, age, mbti_type, is_balanced, answered_count, total_count, language, dimensions_json, averages_json)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11::jsonb)
       RETURNING id, created_at`,
      [
        name,
        email,
        gender,
        age,
        mbtiType,
        isBalanced,
        answeredCount,
        totalCount,
        safeLang,
        JSON.stringify(dimensionsJson),
        JSON.stringify(averagesJson)
      ]
    );

    return res.status(201).json({
      id: rows[0].id,
      createdAt: rows[0].created_at
    });
  } catch (err) {
    console.error('[server] Failed to save submission:', err);
    return res.status(500).json({ error: 'Gagal menyimpan hasil tes ke database.' });
  }
});

app.post('/api/admin/login', (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!verifyAdminCredentials(email, password)) {
      return res.status(401).json({ error: 'Email atau password admin salah.' });
    }
    const { token, expiresAt } = createAdminToken(email);
    return res.json({
      token,
      email: String(email).trim().toLowerCase(),
      expiresAt
    });
  } catch (err) {
    console.error('[server] Admin login error:', err);
    return res.status(500).json({ error: err.message || 'Konfigurasi autentikasi admin belum lengkap.' });
  }
});

app.get('/api/admin/submissions', requireAdminAuth, async (req, res) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const typeFilter = typeof req.query.type === 'string' ? req.query.type.trim().toUpperCase() : '';
    const genderFilter = typeof req.query.gender === 'string' ? req.query.gender.trim() : '';

    const conditions = [];
    const params = [];

    if (search) {
      params.push(`%${search}%`);
      conditions.push(`(name ILIKE $${params.length} OR email ILIKE $${params.length})`);
    }
    if (typeFilter && typeFilter !== 'ALL') {
      params.push(typeFilter);
      conditions.push(`mbti_type = $${params.length}`);
    }
    if (genderFilter && genderFilter !== 'ALL') {
      params.push(genderFilter);
      conditions.push(`gender = $${params.length}`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const pool = getPool();

    const { rows } = await pool.query(
      `SELECT id, created_at, name, email, gender, age, mbti_type, is_balanced,
              answered_count, total_count, language, dimensions_json, averages_json
       FROM quiz_submissions
       ${whereClause}
       ORDER BY created_at DESC
       LIMIT 500`,
      params
    );

    const typeCounts = {};
    const genderCounts = {};
    let ageSum = 0;

    for (const row of rows) {
      typeCounts[row.mbti_type] = (typeCounts[row.mbti_type] || 0) + 1;
      genderCounts[row.gender] = (genderCounts[row.gender] || 0) + 1;
      ageSum += Number(row.age || 0);
    }

    return res.json({
      items: rows,
      summary: {
        total: rows.length,
        averageAge: rows.length > 0 ? Math.round((ageSum / rows.length) * 10) / 10 : 0,
        typeCounts,
        genderCounts
      }
    });
  } catch (err) {
    console.error('[server] Failed to list submissions:', err);
    return res.status(500).json({ error: 'Gagal mengambil rekap hasil peserta.' });
  }
});

app.delete('/api/admin/submissions/:id', requireAdminAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'ID submission tidak valid.' });
    }
    const pool = getPool();
    const { rowCount } = await pool.query('DELETE FROM quiz_submissions WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Data tidak ditemukan.' });
    }
    return res.json({ deleted: true, id });
  } catch (err) {
    console.error('[server] Failed to delete submission:', err);
    return res.status(500).json({ error: 'Gagal menghapus data peserta.' });
  }
});

async function start() {
  await ensureSchema();
  app.listen(PORT, () => {
    console.log(`[server] Psychora API listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('[server] Fatal startup error:', err);
  process.exit(1);
});
