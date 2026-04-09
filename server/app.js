import express from 'express';
import cors from 'cors';
import routes from './src/routes/index.js';
import errorMiddleware from './src/middleware/error.middleware.js';

const app = express();

const defaultOrigins = ['http://localhost:5173', 'http://localhost:3000'];
const envOrigins = (process.env.CLIENT_URLS || process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = [...new Set([...defaultOrigins, ...envOrigins])];

app.use(cors({
  origin: (origin, callback) => {
    // Allow server-to-server requests and tools with no browser origin.
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
}));
app.use(express.json());

app.use('/api', routes);

app.use(errorMiddleware);

export default app;
