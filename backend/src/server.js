import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import debrisRoutes from './routes/debrisRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: '🛰️ ORBIT Scout Backend is running',
    version: '1.0.0',
    timestamp: new Date() 
  });
});

// API routes
app.use('/api/debris', debrisRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`🛰️ ORBIT Scout Backend listening on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📡 Debris API: http://localhost:${PORT}/api/debris`);
});
