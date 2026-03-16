/**
 * API Key Authentication Middleware
 *
 * Reads API_KEY from environment. If not set, auth is disabled (dev mode).
 * Clients must send:  X-API-Key: <key>  or  ?apiKey=<key>
 */

const API_KEY = process.env.API_KEY;

function requireApiKey(req, res, next) {
  // Skip auth if no API key configured (local dev)
  if (!API_KEY) return next();

  const provided = req.headers['x-api-key'] || req.query.apiKey;

  if (!provided) {
    return res.status(401).json({ error: 'Missing API key. Send X-API-Key header.' });
  }

  if (provided !== API_KEY) {
    return res.status(403).json({ error: 'Invalid API key.' });
  }

  next();
}

module.exports = { requireApiKey };
