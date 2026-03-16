/* ── Rajat Audit — Frontend App ───────────────────────────────────────────── */
'use strict';

const API = '/api';

// ── Helpers ──────────────────────────────────────────────────────────────────
function getApiKey() {
  return document.getElementById('apiKeyInput').value.trim();
}

function buildHeaders(extra = {}) {
  const h = { ...extra };
  const key = getApiKey();
  if (key) h['X-API-Key'] = key;
  return h;
}

function showSpinner(msg = 'Processing...') {
  document.getElementById('spinnerMsg').textContent = msg;
  document.getElementById('spinner').classList.remove('hidden');
}
function hideSpinner() {
  document.getElementById('spinner').classList.add('hidden');
}

let toastTimer;
function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast' + (type ? ` ${type}` : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = 'toast hidden'; }, 3500);
}

function formatBytes(b) {
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

function setResult(elId, type, icon, title, bodyHtml) {
  const el = document.getElementById(elId);
  el.className = `result ${type}`;
  el.innerHTML = `
    <div class="result-header">${icon} ${title}</div>
    <div class="result-body">${bodyHtml}</div>
  `;
}

// ── Tab navigation ────────────────────────────────────────────────────────────
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => { t.classList.remove('active'); t.classList.add('hidden'); });
    btn.classList.add('active');
    const tab = document.getElementById(`tab-${btn.dataset.tab}`);
    tab.classList.remove('hidden');
    tab.classList.add('active');
  });
});

// ── Health check on load ──────────────────────────────────────────────────────
async function checkHealth() {
  try {
    const res = await fetch(`${API}/health`);
    const data = await res.json();
    if (data.status === 'ok') {
      document.getElementById('storageTag').textContent = data.storage === 's3' ? 'S3' : 'Local';
      document.getElementById('storageTag').className = `badge ${data.storage === 's3' ? 'badge-green' : 'badge-blue'}`;
      document.getElementById('authTag').textContent = data.authEnabled ? 'Auth On' : 'Auth Off';
      document.getElementById('authTag').className = `badge ${data.authEnabled ? 'badge-green' : 'badge-gray'}`;
    }
  } catch (_) {}
}
checkHealth();

// ── Drag & Drop helper ────────────────────────────────────────────────────────
function setupDropZone(dropEl, inputEl, onFiles, accept = null) {
  dropEl.addEventListener('click', () => inputEl.click());
  dropEl.addEventListener('dragover', e => { e.preventDefault(); dropEl.classList.add('drag-over'); });
  dropEl.addEventListener('dragleave', () => dropEl.classList.remove('drag-over'));
  dropEl.addEventListener('drop', e => {
    e.preventDefault();
    dropEl.classList.remove('drag-over');
    const files = accept
      ? [...e.dataTransfer.files].filter(f => f.name.endsWith('.zip'))
      : [...e.dataTransfer.files];
    if (files.length) onFiles(files);
  });
  inputEl.addEventListener('change', () => {
    if (inputEl.files.length) onFiles([...inputEl.files]);
  });
}

// ══════════════════════════════════════════════════════════════════════════════
// TAB 1: CREATE ZIP
// ══════════════════════════════════════════════════════════════════════════════
let createFiles = [];

function renderCreateFileList() {
  const listEl = document.getElementById('createFileList');
  const btn = document.getElementById('createBtn');
  if (createFiles.length === 0) { listEl.className = 'file-list hidden'; btn.disabled = true; return; }
  listEl.className = 'file-list';
  listEl.innerHTML = createFiles.map((f, i) => `
    <div class="file-item">
      <span class="file-name">📄 ${f.name}</span>
      <span class="file-size">${formatBytes(f.size)}</span>
      <button class="file-remove" data-i="${i}" title="Remove">✕</button>
    </div>`).join('');
  listEl.querySelectorAll('.file-remove').forEach(b => {
    b.addEventListener('click', e => {
      e.stopPropagation();
      createFiles.splice(+b.dataset.i, 1);
      renderCreateFileList();
    });
  });
  btn.disabled = false;
}

setupDropZone(
  document.getElementById('createDropZone'),
  document.getElementById('createFileInput'),
  files => { createFiles.push(...files); renderCreateFileList(); }
);

document.getElementById('createBtn').addEventListener('click', async () => {
  if (!createFiles.length) return;
  showSpinner('Creating ZIP...');
  try {
    const fd = new FormData();
    const name = document.getElementById('createZipName').value.trim();
    if (name) fd.append('zipName', name);
    createFiles.forEach(f => fd.append('files', f));

    const res = await fetch(`${API}/zip/create`, { method: 'POST', headers: buildHeaders(), body: fd });

    if (res.ok) {
      const blob = await res.blob();
      const fname = res.headers.get('content-disposition')?.match(/filename="?([^"]+)"?/)?.[1] || 'archive.zip';
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = fname; a.click();
      URL.revokeObjectURL(url);
      setResult('createResult', 'ok', '✅', `ZIP created: ${fname}`,
        `<p>Downloaded <strong>${fname}</strong> (${formatBytes(blob.size)})</p>`);
      createFiles = [];
      renderCreateFileList();
      showToast('ZIP created & downloaded!', 'success');
    } else {
      const data = await res.json();
      setResult('createResult', 'err', '❌', 'Error', `<pre>${data.error}</pre>`);
      showToast(data.error, 'error');
    }
  } catch (e) {
    setResult('createResult', 'err', '❌', 'Network Error', `<pre>${e.message}</pre>`);
  } finally {
    hideSpinner();
  }
});

// ══════════════════════════════════════════════════════════════════════════════
// TAB 2: EXTRACT ZIP
// ══════════════════════════════════════════════════════════════════════════════
let extractFile = null;

setupDropZone(
  document.getElementById('extractDropZone'),
  document.getElementById('extractFileInput'),
  files => {
    extractFile = files[0];
    const el = document.getElementById('extractFileName');
    el.className = 'selected-file';
    el.innerHTML = `📦 ${extractFile.name} <span style="color:var(--muted)">(${formatBytes(extractFile.size)})</span>`;
    document.getElementById('extractBtn').disabled = false;
  },
  '.zip'
);

document.getElementById('extractBtn').addEventListener('click', async () => {
  if (!extractFile) return;
  showSpinner('Extracting...');
  try {
    const fd = new FormData();
    fd.append('zipFile', extractFile);
    const res = await fetch(`${API}/zip/extract`, { method: 'POST', headers: buildHeaders(), body: fd });
    const data = await res.json();

    if (res.ok) {
      const rows = data.files.map(f => `<li style="font-family:monospace;font-size:12px;padding:2px 0">📄 ${f}</li>`).join('');
      setResult('extractResult', 'ok', '✅', `Extracted ${data.count} files`,
        `<ul style="list-style:none;padding:0">${rows}</ul>`);
      showToast(`Extracted ${data.count} files`, 'success');
    } else {
      setResult('extractResult', 'err', '❌', 'Error', `<pre>${data.error}</pre>`);
      showToast(data.error, 'error');
    }
  } catch (e) {
    setResult('extractResult', 'err', '❌', 'Network Error', `<pre>${e.message}</pre>`);
  } finally {
    hideSpinner();
  }
});

// ══════════════════════════════════════════════════════════════════════════════
// TAB 3: LIST ZIP
// ══════════════════════════════════════════════════════════════════════════════
let listFile = null;

setupDropZone(
  document.getElementById('listDropZone'),
  document.getElementById('listFileInput'),
  files => {
    listFile = files[0];
    const el = document.getElementById('listFileName');
    el.className = 'selected-file';
    el.innerHTML = `🔍 ${listFile.name} <span style="color:var(--muted)">(${formatBytes(listFile.size)})</span>`;
    document.getElementById('listBtn').disabled = false;
  },
  '.zip'
);

document.getElementById('listBtn').addEventListener('click', async () => {
  if (!listFile) return;
  showSpinner('Reading ZIP...');
  try {
    const fd = new FormData();
    fd.append('zipFile', listFile);
    const res = await fetch(`${API}/zip/list`, { method: 'POST', headers: buildHeaders(), body: fd });
    const data = await res.json();

    if (res.ok) {
      const rows = data.entries.map(e => `
        <tr>
          <td>${e.isDirectory
            ? `<span class="dir-badge">DIR</span>`
            : `<span class="file-badge">FILE</span>`} ${e.entryName}</td>
          <td>${e.isDirectory ? '—' : formatBytes(e.size)}</td>
          <td>${e.isDirectory ? '—' : formatBytes(e.compressedSize)}</td>
          <td>${e.isDirectory ? '—' : Math.round((1 - e.compressedSize / e.size) * 100) + '%'}</td>
        </tr>`).join('');

      setResult('listResult', 'info', '📋', `${data.totalEntries} entries in ${data.zipFile}`, `
        <table class="entry-table">
          <thead><tr><th>Name</th><th>Size</th><th>Compressed</th><th>Ratio</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>`);
      showToast(`Found ${data.totalEntries} entries`, 'success');
    } else {
      setResult('listResult', 'err', '❌', 'Error', `<pre>${data.error}</pre>`);
      showToast(data.error, 'error');
    }
  } catch (e) {
    setResult('listResult', 'err', '❌', 'Network Error', `<pre>${e.message}</pre>`);
  } finally {
    hideSpinner();
  }
});

// ══════════════════════════════════════════════════════════════════════════════
// TAB 4: MANAGE ZIP
// ══════════════════════════════════════════════════════════════════════════════

// Add file
document.getElementById('addBtn').addEventListener('click', async () => {
  const zipName = document.getElementById('addZipName').value.trim();
  const fileName = document.getElementById('addFileName').value.trim();
  const content = document.getElementById('addFileContent').value;
  if (!zipName || !fileName) { showToast('Fill in ZIP name and file name', 'error'); return; }

  showSpinner('Adding file...');
  try {
    const res = await fetch(`${API}/zip/add`, {
      method: 'POST',
      headers: buildHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ zipName, fileName, content }),
    });
    const data = await res.json();
    setResult('addResult', res.ok ? 'ok' : 'err', res.ok ? '✅' : '❌',
      res.ok ? 'Success' : 'Error', `<p>${data.message || data.error}</p>`);
    if (res.ok) showToast(data.message, 'success');
    else showToast(data.error, 'error');
  } catch (e) {
    setResult('addResult', 'err', '❌', 'Network Error', `<pre>${e.message}</pre>`);
  } finally {
    hideSpinner();
  }
});

// Delete entry
document.getElementById('delBtn').addEventListener('click', async () => {
  const zipName = document.getElementById('delZipName').value.trim();
  const entryName = document.getElementById('delEntryName').value.trim();
  if (!zipName || !entryName) { showToast('Fill in ZIP name and entry name', 'error'); return; }

  showSpinner('Deleting entry...');
  try {
    const res = await fetch(`${API}/zip/delete`, {
      method: 'DELETE',
      headers: buildHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ zipName, entryName }),
    });
    const data = await res.json();
    setResult('delResult', res.ok ? 'ok' : 'err', res.ok ? '✅' : '❌',
      res.ok ? 'Success' : 'Error', `<p>${data.message || data.error}</p>`);
    if (res.ok) showToast(data.message, 'success');
    else showToast(data.error, 'error');
  } catch (e) {
    setResult('delResult', 'err', '❌', 'Network Error', `<pre>${e.message}</pre>`);
  } finally {
    hideSpinner();
  }
});

// Stored files
async function loadStoredFiles() {
  try {
    const res = await fetch(`${API}/zip/files`, { headers: buildHeaders() });
    const data = await res.json();
    const wrap = document.getElementById('storedFiles');
    if (!data.files.length) {
      wrap.innerHTML = '<p style="color:var(--muted);font-size:13px;margin-top:10px">No ZIP files stored on server.</p>';
      return;
    }
    wrap.innerHTML = `<div class="file-grid">${data.files.map(f => `
      <div class="file-card">
        <div class="file-card-name">📦 ${f.name}</div>
        <div class="file-card-meta">${formatBytes(f.size)}<br/>${new Date(f.modified).toLocaleString()}</div>
      </div>`).join('')}</div>`;
  } catch (_) {}
}

document.getElementById('refreshFilesBtn').addEventListener('click', loadStoredFiles);

// Auto-load when manage tab is opened
document.querySelector('[data-tab="manage"]').addEventListener('click', loadStoredFiles);

// ══════════════════════════════════════════════════════════════════════════════
// TAB 5: AUDIT LOGS
// ══════════════════════════════════════════════════════════════════════════════
async function loadLogs() {
  showSpinner('Loading logs...');
  try {
    const action = document.getElementById('auditFilter').value;
    const limit = document.getElementById('auditLimit').value;
    let url = `${API}/audit/logs?`;
    if (action) url += `action=${action}&`;
    if (limit) url += `limit=${limit}`;

    const res = await fetch(url, { headers: buildHeaders() });
    const data = await res.json();

    if (!res.ok) {
      setResult('auditResult', 'err', '❌', 'Error', `<pre>${data.error}</pre>`);
      return;
    }

    document.getElementById('auditResult').className = 'result hidden';

    if (!data.logs.length) {
      document.getElementById('logTable').innerHTML =
        '<p style="color:var(--muted);font-size:13px;margin-top:10px">No log entries found.</p>';
      return;
    }

    const rows = [...data.logs].reverse().map(l => `
      <tr>
        <td>${new Date(l.timestamp).toLocaleString()}</td>
        <td><span class="action-badge action-${l.action}">${l.action}</span></td>
        <td style="word-break:break-all">${l.zipFile}</td>
        <td><pre style="font-size:11px;white-space:pre-wrap">${JSON.stringify(
          Object.fromEntries(Object.entries(l).filter(([k]) => !['timestamp','action','zipFile'].includes(k))),
          null, 2)}</pre></td>
      </tr>`).join('');

    document.getElementById('logTable').innerHTML = `
      <p style="font-size:13px;color:var(--muted);margin-bottom:10px">${data.total} entries</p>
      <table class="log-table">
        <thead><tr><th>Time</th><th>Action</th><th>ZIP File</th><th>Details</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`;

    showToast(`Loaded ${data.total} log entries`, 'success');
  } catch (e) {
    setResult('auditResult', 'err', '❌', 'Network Error', `<pre>${e.message}</pre>`);
  } finally {
    hideSpinner();
  }
}

document.getElementById('loadLogsBtn').addEventListener('click', loadLogs);

document.getElementById('clearLogsBtn').addEventListener('click', async () => {
  if (!confirm('Are you sure you want to clear all audit logs?')) return;
  showSpinner('Clearing logs...');
  try {
    const res = await fetch(`${API}/audit/logs`, { method: 'DELETE', headers: buildHeaders() });
    const data = await res.json();
    document.getElementById('logTable').innerHTML = '';
    setResult('auditResult', 'ok', '✅', 'Logs cleared', `<p>${data.message}</p>`);
    showToast('Audit logs cleared', 'success');
  } catch (e) {
    setResult('auditResult', 'err', '❌', 'Error', `<pre>${e.message}</pre>`);
  } finally {
    hideSpinner();
  }
});

// Auto-load logs when audit tab is opened
document.querySelector('[data-tab="audit"]').addEventListener('click', loadLogs);
