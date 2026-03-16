const archiver = require('archiver');
const AdmZip = require('adm-zip');
const fs = require('fs');
const path = require('path');

/**
 * Create a ZIP archive from a list of files or a directory
 * @param {string[]} sourcePaths - Array of file/folder paths to zip
 * @param {string} outputPath - Destination .zip file path
 * @returns {Promise<string>} Resolves with output path on success
 */
function createZip(sourcePaths, outputPath) {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(outputPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => resolve(outputPath));
    archive.on('error', reject);
    archive.pipe(output);

    for (const src of sourcePaths) {
      const stat = fs.statSync(src);
      if (stat.isDirectory()) {
        archive.directory(src, path.basename(src));
      } else {
        archive.file(src, { name: path.basename(src) });
      }
    }

    archive.finalize();
  });
}

/**
 * Extract a ZIP archive to a destination directory
 * @param {string} zipPath - Path to the .zip file
 * @param {string} destDir - Directory to extract into
 * @returns {string[]} List of extracted file paths
 */
function extractZip(zipPath, destDir) {
  const zip = new AdmZip(zipPath);
  zip.extractAllTo(destDir, true);
  return zip.getEntries().map(e => path.join(destDir, e.entryName));
}

/**
 * List all entries inside a ZIP file
 * @param {string} zipPath - Path to the .zip file
 * @returns {object[]} Array of entry metadata objects
 */
function listZipContents(zipPath) {
  const zip = new AdmZip(zipPath);
  return zip.getEntries().map(entry => ({
    name: entry.name,
    entryName: entry.entryName,
    isDirectory: entry.isDirectory,
    size: entry.header.size,
    compressedSize: entry.header.compressedSize,
    date: entry.header.time,
  }));
}

/**
 * Add a single file (as Buffer or string content) into an existing or new ZIP
 * @param {string} zipPath - Path to the .zip file (created if not exists)
 * @param {string} fileName - Name to store inside zip
 * @param {string|Buffer} content - File content
 */
function addFileToZip(zipPath, fileName, content) {
  const zip = fs.existsSync(zipPath) ? new AdmZip(zipPath) : new AdmZip();
  zip.addFile(fileName, Buffer.isBuffer(content) ? content : Buffer.from(content, 'utf8'));
  zip.writeZip(zipPath);
}

/**
 * Delete a file entry from an existing ZIP
 * @param {string} zipPath - Path to the .zip file
 * @param {string} entryName - Entry name to delete
 */
function deleteFromZip(zipPath, entryName) {
  const zip = new AdmZip(zipPath);
  zip.deleteFile(entryName);
  zip.writeZip(zipPath);
}

module.exports = { createZip, extractZip, listZipContents, addFileToZip, deleteFromZip };
