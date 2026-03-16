const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const { createZip, extractZip, listZipContents, addFileToZip, deleteFromZip } = require('./zipUtils');
const { logAudit, getAuditLogs, clearAuditLogs } = require('./auditLog');

const router = express.Router();

const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
const OUTPUT_DIR = path.join(__dirname, '..', 'output');

[UPLOAD_DIR, OUTPUT_DIR].forEach(d => { if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true }); });

const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (req, file, cb) => cb(null, `${uuidv4()}-${file.originalname}`),
});
const upload = multer({ storage, limits: { fileSize: 50 * 1024 * 1024 } }); // 50MB limit

// ─── Health Check ─────────────────────────────────────────────────────────────
router.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'rajat-audit', timestamp: new Date().toISOString() });
});

// ─── CREATE ZIP ───────────────────────────────────────────────────────────────
// POST /api/zip/create  — upload multiple files, receive a .zip back
router.post('/zip/create', upload.array('files', 20), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }
    const zipName = req.body.zipName || `archive-${uuidv4()}.zip`;
    const outputPath = path.join(OUTPUT_DIR, zipName.endsWith('.zip') ? zipName : `${zipName}.zip`);
    const filePaths = req.files.map(f => f.path);

    await createZip(filePaths, outputPath);
    logAudit('CREATE', outputPath, { files: req.files.map(f => f.originalname) });

    res.download(outputPath, path.basename(outputPath), () => {
      // Cleanup uploaded source files
      filePaths.forEach(f => fs.existsSync(f) && fs.unlinkSync(f));
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── EXTRACT ZIP ──────────────────────────────────────────────────────────────
// POST /api/zip/extract  — upload a .zip, receive extracted file list
router.post('/zip/extract', upload.single('zipFile'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No zip file uploaded' });
    const destDir = path.join(OUTPUT_DIR, `extracted-${uuidv4()}`);
    const extracted = extractZip(req.file.path, destDir);
    logAudit('EXTRACT', req.file.originalname, { destination: destDir, count: extracted.length });

    res.json({ message: 'Extracted successfully', files: extracted, destination: destDir });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── LIST ZIP CONTENTS ────────────────────────────────────────────────────────
// POST /api/zip/list
router.post('/zip/list', upload.single('zipFile'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No zip file uploaded' });
    const contents = listZipContents(req.file.path);
    logAudit('LIST', req.file.originalname, { entries: contents.length });

    res.json({ zipFile: req.file.originalname, entries: contents });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── ADD FILE TO EXISTING ZIP ─────────────────────────────────────────────────
// POST /api/zip/add  — body: { zipName, fileName, content }
router.post('/zip/add', express.json(), (req, res) => {
  try {
    const { zipName, fileName, content } = req.body;
    if (!zipName || !fileName || content === undefined) {
      return res.status(400).json({ error: 'zipName, fileName, and content are required' });
    }
    const zipPath = path.join(OUTPUT_DIR, zipName);
    addFileToZip(zipPath, fileName, content);
    logAudit('ADD', zipName, { fileName });

    res.json({ message: `${fileName} added to ${zipName}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── DELETE FILE FROM ZIP ─────────────────────────────────────────────────────
// DELETE /api/zip/delete  — body: { zipName, entryName }
router.delete('/zip/delete', express.json(), (req, res) => {
  try {
    const { zipName, entryName } = req.body;
    if (!zipName || !entryName) {
      return res.status(400).json({ error: 'zipName and entryName are required' });
    }
    const zipPath = path.join(OUTPUT_DIR, zipName);
    if (!fs.existsSync(zipPath)) return res.status(404).json({ error: 'ZIP file not found' });
    deleteFromZip(zipPath, entryName);
    logAudit('DELETE', zipName, { entryName });

    res.json({ message: `${entryName} deleted from ${zipName}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── AUDIT LOGS ───────────────────────────────────────────────────────────────
router.get('/audit/logs', (req, res) => {
  res.json({ logs: getAuditLogs() });
});

router.delete('/audit/logs', (req, res) => {
  clearAuditLogs();
  res.json({ message: 'Audit logs cleared' });
});

module.exports = router;
