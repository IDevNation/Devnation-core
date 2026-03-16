const path = require('path');

/**
 * Allowed file extensions that can be zipped / uploaded.
 * Add or remove extensions as needed.
 */
const ALLOWED_EXTENSIONS = new Set([
  '.txt', '.csv', '.json', '.xml', '.yaml', '.yml',
  '.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx',
  '.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp',
  '.zip', '.tar', '.gz',
  '.js', '.ts', '.py', '.java', '.go', '.rb', '.php',
  '.html', '.css', '.md', '.sh',
  '.log', '.env',
]);

/**
 * Allowed MIME types for uploaded ZIP files (for extract/list endpoints)
 */
const ALLOWED_ZIP_MIMES = new Set([
  'application/zip',
  'application/x-zip-compressed',
  'application/octet-stream',
  'multipart/x-zip',
]);

/**
 * Validate that a file's extension is allowed
 * @param {string} filename
 * @returns {{ valid: boolean, ext: string, message?: string }}
 */
function validateFileExtension(filename) {
  const ext = path.extname(filename).toLowerCase();
  if (!ext) {
    return { valid: false, ext, message: `File "${filename}" has no extension.` };
  }
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return { valid: false, ext, message: `File type "${ext}" is not allowed.` };
  }
  return { valid: true, ext };
}

/**
 * Validate that an uploaded file is a ZIP
 * @param {object} file - multer file object
 * @returns {{ valid: boolean, message?: string }}
 */
function validateZipFile(file) {
  if (!file) return { valid: false, message: 'No file provided.' };

  const ext = path.extname(file.originalname).toLowerCase();
  if (ext !== '.zip') {
    return { valid: false, message: 'Only .zip files are accepted for this operation.' };
  }

  if (!ALLOWED_ZIP_MIMES.has(file.mimetype)) {
    return { valid: false, message: `Invalid MIME type "${file.mimetype}" for a ZIP file.` };
  }

  return { valid: true };
}

/**
 * Express middleware: validate all uploaded files' extensions
 */
function validateUploadedFiles(req, res, next) {
  const files = req.files || (req.file ? [req.file] : []);
  for (const file of files) {
    const result = validateFileExtension(file.originalname);
    if (!result.valid) {
      return res.status(400).json({ error: result.message });
    }
  }
  next();
}

module.exports = { validateFileExtension, validateZipFile, validateUploadedFiles, ALLOWED_EXTENSIONS };
