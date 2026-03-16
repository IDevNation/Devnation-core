/**
 * Storage Abstraction Layer
 *
 * Automatically uses AWS S3 when AWS_BUCKET_NAME is set in environment.
 * Falls back to local disk storage otherwise.
 *
 * Exports:
 *   getMulterStorage()     → multer storage engine
 *   saveFile(localPath, key) → uploads to S3 or keeps local
 *   getFileStream(key)     → readable stream from S3 or local
 *   deleteFile(key)        → removes from S3 or local
 *   isS3Enabled()          → boolean
 */

const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const multer = require('multer');

const USE_S3 = !!(process.env.AWS_BUCKET_NAME && process.env.AWS_REGION);

let S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand, Upload;

if (USE_S3) {
  try {
    ({ S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3'));
    ({ Upload } = require('@aws-sdk/lib-storage'));
  } catch (e) {
    console.warn('AWS SDK not available, falling back to local storage.');
  }
}

const s3 = USE_S3 && S3Client
  ? new S3Client({
      region: process.env.AWS_REGION,
      credentials: process.env.AWS_ACCESS_KEY_ID
        ? { accessKeyId: process.env.AWS_ACCESS_KEY_ID, secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY }
        : undefined, // uses instance role if no explicit creds
    })
  : null;

const BUCKET = process.env.AWS_BUCKET_NAME;
const LOCAL_UPLOAD = path.join(__dirname, '..', 'uploads');
const LOCAL_OUTPUT = path.join(__dirname, '..', 'output');

[LOCAL_UPLOAD, LOCAL_OUTPUT].forEach(d => { if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true }); });

// ─── Multer storage engine ────────────────────────────────────────────────────
function getMulterStorage(dest = LOCAL_UPLOAD) {
  return multer.diskStorage({
    destination: dest,
    filename: (req, file, cb) => cb(null, `${uuidv4()}-${file.originalname}`),
  });
}

// ─── Save a file (local path → S3 or keep local) ─────────────────────────────
async function saveFile(localPath, key) {
  if (s3 && BUCKET) {
    const stream = fs.createReadStream(localPath);
    const upload = new Upload({
      client: s3,
      params: { Bucket: BUCKET, Key: key, Body: stream },
    });
    await upload.done();
    fs.unlinkSync(localPath); // remove local temp file
    return `s3://${BUCKET}/${key}`;
  }
  // Local: move to output dir
  const dest = path.join(LOCAL_OUTPUT, path.basename(key));
  fs.copyFileSync(localPath, dest);
  return dest;
}

// ─── Get a readable stream for a file ────────────────────────────────────────
async function getFileStream(key) {
  if (s3 && BUCKET) {
    const { Body } = await s3.send(new GetObjectCommand({ Bucket: BUCKET, Key: key }));
    return Body;
  }
  const localPath = path.join(LOCAL_OUTPUT, path.basename(key));
  return fs.createReadStream(localPath);
}

// ─── Delete a file ────────────────────────────────────────────────────────────
async function deleteFile(key) {
  if (s3 && BUCKET) {
    await s3.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
    return;
  }
  const localPath = path.join(LOCAL_OUTPUT, path.basename(key));
  if (fs.existsSync(localPath)) fs.unlinkSync(localPath);
}

function isS3Enabled() {
  return !!(s3 && BUCKET);
}

module.exports = { getMulterStorage, saveFile, getFileStream, deleteFile, isS3Enabled, LOCAL_OUTPUT, LOCAL_UPLOAD };
