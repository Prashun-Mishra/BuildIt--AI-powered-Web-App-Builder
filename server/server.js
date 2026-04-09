import 'dotenv/config';
import app from './app.js';
import connectDB from './src/config/db.config.js';
import { checkApiKey } from './src/config/gemini.config.js';

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    checkApiKey();
  });
}).catch(err => {
  console.error("Failed to connect to DB:", err);
});
