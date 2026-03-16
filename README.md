# Rajat Audit — ZIP File Manager

A production-ready Node.js REST API for creating, extracting, listing, and managing ZIP archives with built-in audit logging.

---

## Features

- **Create ZIP** — Upload multiple files and receive a `.zip` archive
- **Extract ZIP** — Unpack a `.zip` file and get the extracted file list
- **List ZIP contents** — Inspect all entries inside a `.zip` without extracting
- **Add to ZIP** — Insert a new file into an existing `.zip`
- **Delete from ZIP** — Remove a specific entry from a `.zip`
- **Audit logs** — Every operation is logged with timestamp and metadata

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/zip/create` | Create ZIP from uploaded files |
| POST | `/api/zip/extract` | Extract an uploaded ZIP |
| POST | `/api/zip/list` | List contents of an uploaded ZIP |
| POST | `/api/zip/add` | Add a file entry to an existing ZIP |
| DELETE | `/api/zip/delete` | Delete a file entry from a ZIP |
| GET | `/api/audit/logs` | View all audit log entries |
| DELETE | `/api/audit/logs` | Clear all audit logs |

---

## Deployment — Step by Step

### Option 1: Run Locally (Node.js)

**Prerequisites:** Node.js 18+ and npm installed.

```bash
# Step 1 — Clone the repository
git clone <your-repo-url>
cd Devnation-core

# Step 2 — Install dependencies
npm install

# Step 3 — Configure environment
cp .env.example .env
# Edit .env and set PORT if needed (default: 3000)

# Step 4 — Start the server
npm start

# Server is now running at http://localhost:3000
```

For development with auto-reload:
```bash
npm run dev
```

---

### Option 2: Deploy with Docker

**Prerequisites:** Docker installed and running.

```bash
# Step 1 — Clone the repository
git clone <your-repo-url>
cd Devnation-core

# Step 2 — Build the Docker image
docker build -t rajat-audit:latest .

# Step 3 — Run the container
docker run -d \
  --name rajat-audit \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -v rajat_uploads:/app/uploads \
  -v rajat_output:/app/output \
  rajat-audit:latest

# Step 4 — Verify it's running
curl http://localhost:3000/api/health
# Expected: {"status":"ok","service":"rajat-audit",...}
```

---

### Option 3: Deploy with Docker Compose (Recommended)

**Prerequisites:** Docker and Docker Compose installed.

```bash
# Step 1 — Clone the repository
git clone <your-repo-url>
cd Devnation-core

# Step 2 — Configure environment (optional)
cp .env.example .env

# Step 3 — Build and start all services
docker compose up -d --build

# Step 4 — Check status
docker compose ps

# Step 5 — View logs
docker compose logs -f rajat-audit

# Step 6 — Verify health
curl http://localhost:3000/api/health

# Stop the service
docker compose down

# Stop and remove volumes (clears all data)
docker compose down -v
```

---

### Option 4: Deploy to a Linux Server (Production)

```bash
# Step 1 — SSH into your server
ssh user@your-server-ip

# Step 2 — Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Step 3 — Clone and install
git clone <your-repo-url> /opt/rajat-audit
cd /opt/rajat-audit
npm ci --only=production

# Step 4 — Set environment
cp .env.example .env
echo "PORT=3000" >> .env
echo "NODE_ENV=production" >> .env

# Step 5 — Install PM2 process manager
sudo npm install -g pm2

# Step 6 — Start with PM2
pm2 start src/index.js --name rajat-audit
pm2 save
pm2 startup   # Follow the printed command to auto-start on reboot

# Step 7 — (Optional) Nginx reverse proxy
sudo apt install -y nginx
sudo tee /etc/nginx/sites-available/rajat-audit <<'EOF'
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        client_max_body_size 50M;
    }
}
EOF
sudo ln -s /etc/nginx/sites-available/rajat-audit /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

---

## Usage Examples

### Create a ZIP from files
```bash
curl -X POST http://localhost:3000/api/zip/create \
  -F "files=@file1.txt" \
  -F "files=@file2.txt" \
  -F "zipName=my-archive" \
  --output my-archive.zip
```

### Extract a ZIP
```bash
curl -X POST http://localhost:3000/api/zip/extract \
  -F "zipFile=@my-archive.zip"
```

### List ZIP contents
```bash
curl -X POST http://localhost:3000/api/zip/list \
  -F "zipFile=@my-archive.zip"
```

### Add a file to existing ZIP
```bash
curl -X POST http://localhost:3000/api/zip/add \
  -H "Content-Type: application/json" \
  -d '{"zipName":"my-archive.zip","fileName":"notes.txt","content":"Hello World"}'
```

### Delete a file from ZIP
```bash
curl -X DELETE http://localhost:3000/api/zip/delete \
  -H "Content-Type: application/json" \
  -d '{"zipName":"my-archive.zip","entryName":"notes.txt"}'
```

### View audit logs
```bash
curl http://localhost:3000/api/audit/logs
```

---

## Running Tests

```bash
npm test
```

---

## Project Structure

```
Devnation-core/
├── src/
│   ├── index.js        # Express app entry point
│   ├── routes.js       # All API route handlers
│   ├── zipUtils.js     # Core ZIP utility functions
│   └── auditLog.js     # Audit logging module
├── tests/
│   ├── zipUtils.test.js
│   └── routes.test.js
├── uploads/            # Temporary upload storage (gitignored)
├── output/             # Generated ZIPs and logs (gitignored)
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env.example
├── .gitignore
└── package.json
```

---

## License

MIT
