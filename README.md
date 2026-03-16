# Rajat Audit — ZIP File Manager v2

A production-ready Node.js REST API + **full web frontend** for creating, extracting, listing, and managing ZIP archives — with API key authentication, file validation, AWS S3 support, rate limiting, security headers, and CI/CD.

---

## Features

| Feature | Details |
|---------|---------|
| **Frontend UI** | Drag-and-drop web interface — create, extract, list, manage ZIPs |
| **Create ZIP** | Upload multiple files → download a `.zip` archive |
| **Extract ZIP** | Unpack a `.zip` on the server |
| **List ZIP** | Inspect all entries without extracting |
| **Add to ZIP** | Insert a new text file into an existing `.zip` |
| **Delete from ZIP** | Remove a specific entry from a `.zip` |
| **Audit Logs** | Every operation logged with timestamp + metadata |
| **API Key Auth** | Protect endpoints with `X-API-Key` header |
| **File Validation** | Only allowed extensions accepted |
| **Rate Limiting** | Per-IP limits on all endpoints |
| **Security Headers** | Helmet.js (CSP, HSTS, X-Frame, etc.) |
| **AWS S3 Storage** | Optional — falls back to local disk if not configured |
| **CI/CD** | GitHub Actions — lint, test, Docker build, deploy |

---

## Project Structure

```
Devnation-core/
├── .github/
│   └── workflows/
│       └── ci.yml          # GitHub Actions CI/CD
├── public/
│   ├── index.html          # Frontend SPA
│   ├── styles.css          # UI styles
│   └── app.js              # Frontend JavaScript
├── src/
│   ├── index.js            # Express entry point
│   ├── routes.js           # All API routes
│   ├── zipUtils.js         # Core ZIP operations
│   ├── auditLog.js         # Audit logging
│   ├── auth.js             # API key middleware
│   ├── fileValidator.js    # File type validation
│   └── storage.js          # Local / S3 storage abstraction
├── tests/
│   ├── zipUtils.test.js
│   └── routes.test.js
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env.example
└── package.json
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/health` | No | Health check + config status |
| POST | `/api/zip/create` | Yes | Upload files → download ZIP |
| POST | `/api/zip/extract` | Yes | Upload ZIP → extract on server |
| POST | `/api/zip/list` | Yes | Upload ZIP → list contents |
| POST | `/api/zip/add` | Yes | Add text file to existing ZIP |
| DELETE | `/api/zip/delete` | Yes | Delete entry from ZIP |
| GET | `/api/zip/files` | Yes | List stored ZIP files |
| GET | `/api/audit/logs` | Yes | View audit logs |
| DELETE | `/api/audit/logs` | Yes | Clear audit logs |

---

## Deployment — Step by Step

### Step 1 — Clone the repo

```bash
git clone <your-repo-url>
cd Devnation-core
```

### Step 2 — Configure environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
PORT=3000
NODE_ENV=production

# Optional: protect endpoints with an API key
API_KEY=your-secret-key

# Optional: use S3 instead of local storage
AWS_BUCKET_NAME=my-bucket
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
```

---

### Option A — Run locally (Node.js)

```bash
# Install dependencies
npm install

# Start server
npm start

# Development with auto-reload
npm run dev
```

Open → http://localhost:3000

---

### Option B — Docker

```bash
# Build image
docker build -t rajat-audit:latest .

# Run container
docker run -d \
  --name rajat-audit \
  -p 3000:3000 \
  --env-file .env \
  -v rajat_uploads:/app/uploads \
  -v rajat_output:/app/output \
  rajat-audit:latest

# Check logs
docker logs -f rajat-audit

# Stop
docker stop rajat-audit
```

---

### Option C — Docker Compose (recommended)

```bash
# Build & start
docker compose up -d --build

# View logs
docker compose logs -f

# Health check
curl http://localhost:3000/api/health

# Stop
docker compose down

# Stop + remove volumes
docker compose down -v
```

---

### Option D — Linux Server with PM2 + Nginx

```bash
# 1. Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 2. Clone and install
git clone <your-repo-url> /opt/rajat-audit
cd /opt/rajat-audit
npm ci --only=production

# 3. Configure environment
cp .env.example .env
nano .env   # set your values

# 4. Install PM2 and start
sudo npm install -g pm2
pm2 start src/index.js --name rajat-audit
pm2 save
pm2 startup   # follow the printed command

# 5. Nginx reverse proxy
sudo apt install -y nginx
sudo tee /etc/nginx/sites-available/rajat-audit <<'EOF'
server {
    listen 80;
    server_name your-domain.com;

    client_max_body_size 50M;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF
sudo ln -s /etc/nginx/sites-available/rajat-audit /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# 6. Add SSL (Let's Encrypt)
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## CI/CD (GitHub Actions)

The pipeline runs automatically on every push:

| Step | Trigger |
|------|---------|
| Lint + Test (Node 18 & 20) | All pushes & PRs |
| Docker build verification | After tests pass |
| Deploy to production | Push to `main` only |

**Required GitHub Secrets** (for production deploy):

| Secret | Purpose |
|--------|---------|
| `DOCKERHUB_TOKEN` | Push to Docker Hub |
| `DEPLOY_HOST` | SSH deployment server IP |
| `DEPLOY_USER` | SSH username |
| `DEPLOY_SSH_KEY` | Private SSH key |

**Required GitHub Variables:**

| Variable | Purpose |
|----------|---------|
| `DOCKERHUB_USERNAME` | Docker Hub username |

---

## Using the Frontend

1. Open `http://localhost:3000` in your browser
2. If `API_KEY` is set in `.env`, enter it in the **API Key** field top-right
3. Use the tabs:
   - **Create ZIP** — drag files → click Create → auto-downloads the ZIP
   - **Extract ZIP** — drag a `.zip` → click Extract
   - **List Contents** — drag a `.zip` → see all entries in a table
   - **Manage ZIP** — add/delete entries, browse stored ZIPs
   - **Audit Logs** — filter and view all operation history

---

## Using the API with curl

```bash
# Create ZIP
curl -X POST http://localhost:3000/api/zip/create \
  -H "X-API-Key: your-key" \
  -F "files=@file1.txt" -F "files=@file2.txt" \
  -F "zipName=my-archive" --output my-archive.zip

# Extract ZIP
curl -X POST http://localhost:3000/api/zip/extract \
  -H "X-API-Key: your-key" -F "zipFile=@my-archive.zip"

# List ZIP contents
curl -X POST http://localhost:3000/api/zip/list \
  -H "X-API-Key: your-key" -F "zipFile=@my-archive.zip"

# Add file to ZIP
curl -X POST http://localhost:3000/api/zip/add \
  -H "X-API-Key: your-key" -H "Content-Type: application/json" \
  -d '{"zipName":"my-archive.zip","fileName":"notes.txt","content":"Hello!"}'

# Delete entry from ZIP
curl -X DELETE http://localhost:3000/api/zip/delete \
  -H "X-API-Key: your-key" -H "Content-Type: application/json" \
  -d '{"zipName":"my-archive.zip","entryName":"notes.txt"}'

# View audit logs (last 20, CREATE actions only)
curl "http://localhost:3000/api/audit/logs?action=CREATE&limit=20" \
  -H "X-API-Key: your-key"
```

---

## Run Tests

```bash
npm test
```

---

## License

MIT
