require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api', routes);

// Root
app.get('/', (req, res) => {
  res.json({
    service: 'Rajat Audit - ZIP File Manager',
    version: '1.0.0',
    endpoints: {
      health:   'GET  /api/health',
      create:   'POST /api/zip/create   (multipart: files[], body: zipName)',
      extract:  'POST /api/zip/extract  (multipart: zipFile)',
      list:     'POST /api/zip/list     (multipart: zipFile)',
      add:      'POST /api/zip/add      (json: zipName, fileName, content)',
      delete:   'DELETE /api/zip/delete (json: zipName, entryName)',
      auditGet: 'GET  /api/audit/logs',
      auditDel: 'DELETE /api/audit/logs',
    },
  });
});

// ─── 404 handler ──────────────────────────────────────────────────────────────
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// ─── Error handler ────────────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Rajat Audit ZIP Service running on http://localhost:${PORT}`);
});

module.exports = app;
