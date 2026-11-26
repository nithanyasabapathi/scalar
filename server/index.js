import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRouter from './routes/api.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// API Endpoints
app.use('/api', apiRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'NEER Full-Stack Engine',
    version: '1.0.0',
    time: new Date().toISOString()
  });
});

// Serve frontend static build if built
const clientDist = path.join(__dirname, '../client/dist');
app.use(express.static(clientDist));

// Catch-all fallback for SPA client routing
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    const indexPath = path.join(clientDist, 'index.html');
    return res.sendFile(indexPath, (err) => {
      if (err) {
        res.status(404).send('NEER API running. Client build in progress.');
      }
    });
  }
  next();
});

app.listen(PORT, () => {
  console.log(`[NEER Server] Full-Stack platform active on http://localhost:${PORT}`);
});
