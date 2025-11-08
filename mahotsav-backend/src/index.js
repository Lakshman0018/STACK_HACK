const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const participantsRouter = require('./routes/participants');
const authRouter = require('./routes/auth');
const adminRouter = require('./routes/admin');

const app = express();

// middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Mahotsav API running' });
});

// routes
app.use('/api/participants', participantsRouter);
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);

// db connect + start
const PORT = process.env.PORT || 5000;

// Start server first
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

// Try MongoDB connection but don't exit if it fails
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('⚠️  Server running without database. Update MONGO_URI in .env file.');
  });
