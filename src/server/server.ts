import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import grmRoutes from './api/grm';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json()); // parse application/json

// API routes
app.use('/api/grm', grmRoutes);

// Absolute path to the React build directory
const buildPath = path.resolve(__dirname, '..', '..', 'build');
const indexHtmlPath = path.join(buildPath, 'index.html');


if (!fs.existsSync(indexHtmlPath)) {
  console.error(`❌ Index.html not found:  ${indexHtmlPath}`);
} else {
  console.log(`✅ Frontend from: ${buildPath}`);

  app.use(express.static(buildPath));

  app.get('*', (_req, res) => {
    res.sendFile(indexHtmlPath);
  });
}

// Server start
app.listen(PORT, () => {
  console.log(`🚀 Server running in : http://localhost:${PORT}`);
});
