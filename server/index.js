const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/database');
const productRoutes = require('./routes/productRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database
db.initializeDatabase();

// Routes
app.use('/api/products', productRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Test endpoint to check configuration
app.get('/api/test', async (req, res) => {
  const db = require('./config/database');
  const testResults = {
    server: 'OK',
    database: 'Unknown',
    gemini: 'Unknown',
    errors: []
  };

  // Test database
  try {
    const pool = db.getPool();
    await pool.execute('SELECT 1');
    testResults.database = 'Connected';
  } catch (error) {
    testResults.database = 'Error';
    testResults.errors.push(`Database: ${error.message}`);
  }

  // Test Gemini API key
  if (process.env.GEMINI_API_KEY) {
    if (process.env.GEMINI_API_KEY.startsWith('AIza')) {
      testResults.gemini = 'API Key configured';
    } else {
      testResults.gemini = 'Invalid API key format';
      testResults.errors.push('Gemini API key should start with "AIza"');
    }
  } else {
    testResults.gemini = 'API key not found';
    testResults.errors.push('GEMINI_API_KEY not set in .env');
  }

  res.json(testResults);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

