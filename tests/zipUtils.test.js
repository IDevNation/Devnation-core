const fs = require('fs');
const path = require('path');
const { createZip, extractZip, listZipContents, addFileToZip, deleteFromZip } = require('../src/zipUtils');

const TMP = path.join(__dirname, 'tmp');
beforeAll(() => fs.mkdirSync(TMP, { recursive: true }));
afterAll(() => fs.rmSync(TMP, { recursive: true, force: true }));

test('createZip — creates a valid zip file', async () => {
  const src = path.join(TMP, 'hello.txt');
  fs.writeFileSync(src, 'Hello, Rajat Audit!');
  const zipPath = path.join(TMP, 'test.zip');
  await createZip([src], zipPath);
  expect(fs.existsSync(zipPath)).toBe(true);
  expect(fs.statSync(zipPath).size).toBeGreaterThan(0);
});

test('listZipContents — returns entries', async () => {
  const zipPath = path.join(TMP, 'test.zip');
  const entries = listZipContents(zipPath);
  expect(Array.isArray(entries)).toBe(true);
  expect(entries.length).toBeGreaterThan(0);
  expect(entries[0]).toHaveProperty('name');
});

test('addFileToZip — adds a new entry', () => {
  const zipPath = path.join(TMP, 'test.zip');
  addFileToZip(zipPath, 'added.txt', 'New content');
  const entries = listZipContents(zipPath);
  expect(entries.some(e => e.name === 'added.txt')).toBe(true);
});

test('extractZip — extracts all files', () => {
  const zipPath = path.join(TMP, 'test.zip');
  const dest = path.join(TMP, 'extracted');
  const files = extractZip(zipPath, dest);
  expect(files.length).toBeGreaterThan(0);
  expect(fs.existsSync(dest)).toBe(true);
});

test('deleteFromZip — removes an entry', () => {
  const zipPath = path.join(TMP, 'test.zip');
  deleteFromZip(zipPath, 'added.txt');
  const entries = listZipContents(zipPath);
  expect(entries.some(e => e.name === 'added.txt')).toBe(false);
});
