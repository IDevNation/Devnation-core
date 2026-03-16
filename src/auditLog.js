const fs = require('fs');
const path = require('path');

const LOG_DIR = path.join(__dirname, '..', 'output', 'logs');

if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

const LOG_FILE = path.join(LOG_DIR, 'audit.log');

/**
 * Write an audit log entry
 * @param {string} action - Action performed (CREATE, EXTRACT, LIST, ADD, DELETE)
 * @param {string} zipFile - ZIP file involved
 * @param {object} meta - Additional metadata
 */
function logAudit(action, zipFile, meta = {}) {
  const entry = {
    timestamp: new Date().toISOString(),
    action,
    zipFile,
    ...meta,
  };
  fs.appendFileSync(LOG_FILE, JSON.stringify(entry) + '\n');
  return entry;
}

/**
 * Read all audit log entries
 * @returns {object[]} Array of log entries
 */
function getAuditLogs() {
  if (!fs.existsSync(LOG_FILE)) return [];
  return fs
    .readFileSync(LOG_FILE, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map(line => JSON.parse(line));
}

/**
 * Clear all audit logs
 */
function clearAuditLogs() {
  fs.writeFileSync(LOG_FILE, '');
}

module.exports = { logAudit, getAuditLogs, clearAuditLogs };
