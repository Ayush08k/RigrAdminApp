require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { isCloudFirebase } = require('./config/firebase');

const authRoutes = require('./routes/auth');
const equipmentRoutes = require('./routes/equipment');
const ordersRoutes = require('./routes/orders');
const communityRoutes = require('./routes/community');
const parkingRoutes = require('./routes/parking');
const quotesRoutes = require('./routes/quotes');
const sparesRoutes = require('./routes/spares');
const logisticsRoutes = require('./routes/logistics');
const lessonsRoutes = require('./routes/lessons');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });
  next();
});

// Root API Health & Diagnostic Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'RIGR Heavy Machinery Owner Platform API',
    version: '1.0.0',
    database: {
      type: 'Google Cloud Firebase / Firestore',
      mode: isCloudFirebase() ? 'connected_cloud' : 'in_memory_firestore_adapter',
      status: 'operational'
    },
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/parking', parkingRoutes);
app.use('/api/quotes', quotesRoutes);
app.use('/api/spares', sparesRoutes);
app.use('/api/logistics', logisticsRoutes);
app.use('/api/lessons', lessonsRoutes);

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.method} ${req.originalUrl} not found on RIGR API Server.`
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled server exception:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error occurred',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start Server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log('====================================================');
    console.log(`🚀 RIGR Owner Platform Node.js Backend Server`);
    console.log(`📡 Listening on: http://localhost:${PORT}`);
    console.log(`🩺 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🔥 Database Mode: ${isCloudFirebase() ? 'Live Firebase Cloud' : 'Local Firestore In-Memory'}`);
    console.log('====================================================');
  });
}

module.exports = app;
