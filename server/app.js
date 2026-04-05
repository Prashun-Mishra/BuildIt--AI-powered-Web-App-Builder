import express from 'express';
import cors from 'cors';
import routes from './src/routes/index.js';
import errorMiddleware from './src/middleware/error.middleware.js';

const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));
app.use(express.json());

app.use('/api', routes);

app.use(errorMiddleware);

export default app;
