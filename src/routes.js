const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const rateLimit = require('express-rate-limit');

const { createZip, extractZip, listZipContents, addFileToZip, deleteFromZip } = require('./zipUtils');
const { logAudit, getAuditLogs, clearAuditLogs } = require('./auditLog');
const { requireApiKey } = require('./auth');
const { validateUploadedFiles, validateZipFile } = require('./fileValidator');
const { getMulterStorage, saveFile, LOCAL_OUTPUT, LOCAL_UPLOAD } = require('./storage');

const router = express.Router();

// ─── Rate Limiters ─────────────────────────────────────────────────────────────
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { error: 'Too many upload requests, please try again in 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

router.use(generalLimiter);

// ─── Multer upload ─────────────────────────────────────────────────────────────
const upload = multer({
  storage: getMulterStorage(LOCAL_UPLOAD),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

// ─── Health Check ──────────────────────────────────────────────────────────────
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'rajat-audit',
    version: '2.0.0',
    timestamp: new Date().toISOString(),
    storage: require('./storage').isS3Enabled() ? 's3' : 'local',
    authEnabled: !!process.env.API_KEY,
  });
});

// ─── Apply API key auth to all /zip and /audit routes ─────────────────────────
router.use(['/zip', '/audit'], requireApiKey);

// ─── CREATE ZIP ────────────────────────────────────────────────────────────────
router.post('/zip/create', uploadLimiter, upload.array('files', 20), validateUploadedFiles, async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded.' });
    }

    const zipName = (req.body.zipName || `archive-${uuidv4()}`).replace(/[^a-zA-Z0-9._-]/g, '_');
    const finalName = zipName.endsWith('.zip') ? zipName : `${zipName}.zip`;
    const tempZipPath = path.join(LOCAL_OUTPUT, finalName);

    await createZip(req.files.map(f => f.path), tempZipPath);
    const storedPath = await saveFile(tempZipPath, finalName);

    logAudit('CREATE', finalName, {
      files: req.files.map(f => f.originalname),
      size: fs.existsSync(tempZipPath) ? fs.statSync(tempZipPath).size : null,
      storage: storedPath,
    });

    // Clean up uploaded source files
    req.files.forEach(f => fs.existsSync(f.path) && fs.unlinkSync(f.path));

    if (fs.existsSync(tempZipPath)) {
      res.download(tempZipPath, finalName, () => {
        try { fs.unlinkSync(tempZipPath); } catch (_) {}
      });
    } else {
      res.json({ message: 'ZIP created and stored.', path: storedPath });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── EXTRACT ZIP ───────────────────────────────────────────────────────────────
router.post('/zip/extract', uploadLimiter, upload.single('zipFile'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No zip file uploaded.' });

    const validation = validateZipFile(req.file);
    if (!validation.valid) return res.status(400).json({ error: validation.message });

    const destDir = path.join(LOCAL_OUTPUT, `extracted-${uuidv4()}`);
    const extracted = extractZip(req.file.path, destDir);

    logAudit('EXTRACT', req.file.originalname, { destination: destDir, count: extracted.length });
    fs.existsSync(req.file.path) && fs.unlinkSync(req.file.path);

    res.json({
      message: 'Extracted successfully.',
      count: extracted.length,
      files: extracted.map(f => path.relative(LOCAL_OUTPUT, f)),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── LIST ZIP CONTENTS ─────────────────────────────────────────────────────────
router.post('/zip/list', uploadLimiter, upload.single('zipFile'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No zip file uploaded.' });

    const validation = validateZipFile(req.file);
    if (!validation.valid) return res.status(400).json({ error: validation.message });

    const contents = listZipContents(req.file.path);
    logAudit('LIST', req.file.originalname, { entries: contents.length });
    fs.existsSync(req.file.path) && fs.unlinkSync(req.file.path);

    res.json({
      zipFile: req.file.originalname,
      totalEntries: contents.length,
      entries: contents,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── ADD FILE TO EXISTING ZIP ──────────────────────────────────────────────────
router.post('/zip/add', express.json(), (req, res) => {
  try {
    const { zipName, fileName, content } = req.body;
    if (!zipName || !fileName || content === undefined) {
      return res.status(400).json({ error: 'zipName, fileName, and content are required.' });
    }

    const { validateFileExtension } = require('./fileValidator');
    const check = validateFileExtension(fileName);
    if (!check.valid) return res.status(400).json({ error: check.message });

    const zipPath = path.join(LOCAL_OUTPUT, path.basename(zipName));
    addFileToZip(zipPath, fileName, content);
    logAudit('ADD', zipName, { fileName });

    res.json({ message: `"${fileName}" added to "${zipName}" successfully.` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── DELETE FILE FROM ZIP ──────────────────────────────────────────────────────
router.delete('/zip/delete', express.json(), (req, res) => {
  try {
    const { zipName, entryName } = req.body;
    if (!zipName || !entryName) {
      return res.status(400).json({ error: 'zipName and entryName are required.' });
    }

    const zipPath = path.join(LOCAL_OUTPUT, path.basename(zipName));
    if (!fs.existsSync(zipPath)) return res.status(404).json({ error: 'ZIP file not found.' });

    deleteFromZip(zipPath, entryName);
    logAudit('DELETE', zipName, { entryName });

    res.json({ message: `"${entryName}" deleted from "${zipName}" successfully.` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── LIST AVAILABLE ZIPS ───────────────────────────────────────────────────────
router.get('/zip/files', (req, res) => {
  try {
    if (!fs.existsSync(LOCAL_OUTPUT)) return res.json({ files: [] });
    const files = fs.readdirSync(LOCAL_OUTPUT)
      .filter(f => f.endsWith('.zip'))
      .map(f => {
        const stat = fs.statSync(path.join(LOCAL_OUTPUT, f));
        return { name: f, size: stat.size, modified: stat.mtime };
      });
    res.json({ files });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── AUDIT LOGS ────────────────────────────────────────────────────────────────
router.get('/audit/logs', (req, res) => {
  const logs = getAuditLogs();
  const limit = parseInt(req.query.limit) || logs.length;
  const action = req.query.action;
  const filtered = action ? logs.filter(l => l.action === action.toUpperCase()) : logs;
  res.json({ total: filtered.length, logs: filtered.slice(-limit) });
});

router.delete('/audit/logs', (req, res) => {
  clearAuditLogs();
  res.json({ message: 'Audit logs cleared.' });
});

module.exports = router;
