import express from 'express';
import cors from 'cors';
import { randomUUID } from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Data file path
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'responses.json');

// Ensure data directory and file exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

// Helpers
function readResponses() {
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

function writeResponses(responses) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(responses, null, 2));
}

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend build in production
const DIST_DIR = path.join(__dirname, '..', 'dist');
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
}

// Routes
app.get('/api/responses', (_req, res) => {
  try {
    const responses = readResponses();
    res.json(responses);
  } catch (err) {
    console.error('Error reading responses:', err);
    res.status(500).json({ error: 'Failed to read responses' });
  }
});

app.post('/api/responses', (req, res) => {
  try {
    const { rating, comment } = req.body;

    // Validation
    if (rating == null || typeof rating !== 'number' || rating < 1 || rating > 10) {
      return res.status(400).json({ error: 'Rating must be a number between 1 and 10' });
    }
    if (comment != null && typeof comment !== 'string') {
      return res.status(400).json({ error: 'Comment must be a string' });
    }

    const newResponse = {
      id: randomUUID(),
      rating: Math.round(rating),
      comment: comment?.trim() || '',
      createdAt: new Date().toISOString(),
    };

    const responses = readResponses();
    responses.push(newResponse);
    writeResponses(responses);

    res.status(201).json(newResponse);
  } catch (err) {
    console.error('Error saving response:', err);
    res.status(500).json({ error: 'Failed to save response' });
  }
});

app.delete('/api/responses', (_req, res) => {
  try {
    writeResponses([]);
    res.json({ message: 'All responses deleted' });
  } catch (err) {
    console.error('Error deleting responses:', err);
    res.status(500).json({ error: 'Failed to delete responses' });
  }
});

// SPA fallback — serve index.html for any non-API route (must be after API routes)
if (fs.existsSync(DIST_DIR)) {
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`✅ API server running on http://localhost:${PORT}`);
});
