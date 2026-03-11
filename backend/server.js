const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// In-memory storage (for production, use a database like MongoDB, PostgreSQL, etc.)
const urlStore = new Map(); // shortCode -> { originalUrl, customAlias, expiresAt, clicks, createdAt }

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Utility functions
function generateShortCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function isValidUrl(urlString) {
  try {
    new URL(urlString);
    return true;
  } catch {
    return false;
  }
}

function isExpired(expiresAt) {
  if (!expiresAt) return false;
  return Date.now() > expiresAt;
}

// 1. POST /shorten - Create Short URL
app.post('/shorten', (req, res) => {
  const { url, customAlias, expiresIn } = req.body;

  // Validate URL
  if (!url || !isValidUrl(url)) {
    return res.status(400).json({ error: 'Invalid URL format' });
  }

  let shortCode = customAlias;

  // Generate code if not provided
  if (!customAlias) {
    shortCode = generateShortCode();
  } else {
    // Check if custom alias already exists
    if (urlStore.has(customAlias)) {
      return res.status(409).json({ error: 'Custom alias already taken' });
    }
  } 

  // Check if same URL was shortened before
  for (let [code, data] of urlStore) {
    if (data.originalUrl === url) {
      return res.status(200).json({
        shortCode: code,
        originalUrl: url,
        customAlias: data.customAlias || null,
        expiresAt: data.expiresAt || null,
        message: 'URL already shortened'
      });
    }
  }

  // Calculate expiration
  let expiresAt = null;
  if (expiresIn) {
    expiresAt = Date.now() + expiresIn * 1000;
  }

  // Store the URL
  urlStore.set(shortCode, {
    originalUrl: url,
    customAlias: customAlias || null,
    expiresAt,
    clicks: 0,
    createdAt: new Date().toISOString()
  });

  res.status(201).json({
    shortCode,
    originalUrl: url,
    customAlias: customAlias || null,
    expiresAt: expiresAt ? new Date(expiresAt).toISOString() : null,
    shortUrl: `http://localhost:${PORT}/${shortCode}`
  });
});

// 2. GET /:shortCode - Redirect
app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const data = urlStore.get(shortCode);

  if (!data) {
    return res.status(404).json({ error: 'Short code not found' });
  }

  // Check if expired
  if (isExpired(data.expiresAt)) {
    return res.status(410).json({ error: 'URL has expired' });
  }

  // Increment click count
  data.clicks++;

  // Redirect with 302
  res.redirect(302, data.originalUrl);
});

// 3. GET /stats/:shortCode - Statistics
app.get('/stats/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const data = urlStore.get(shortCode);

  if (!data) {
    return res.status(404).json({ error: 'Short code not found' });
  }

  res.json({
    shortCode,
    originalUrl: data.originalUrl,
    clicks: data.clicks,
    createdAt: data.createdAt,
    expiresAt: data.expiresAt ? new Date(data.expiresAt).toISOString() : null,
    isExpired: isExpired(data.expiresAt)
  });
});

app.listen(PORT, () => {
  console.log(`URL Shortener API running on http://localhost:${PORT}`);
});
