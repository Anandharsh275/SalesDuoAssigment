const express = require('express');
const router = express.Router();
// Try PA-API first (legal), then amazon-buddy, then mock data, fallback to custom scraper
let fetchProductDetails;
const useMockData = process.env.USE_MOCK_DATA === 'true';

try {
  if (useMockData) {
    // Use mock data for testing UI
    fetchProductDetails = require('../services/amazonMockData').fetchProductDetails;
    console.log('📝 Using MOCK DATA for testing (USE_MOCK_DATA=true)');
  } else if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY && process.env.AWS_PARTNER_TAG) {
    // Use PA-API (legal method)
    fetchProductDetails = require('../services/amazonProductAPI').fetchProductDetails;
    console.log('✅ Using Amazon Product Advertising API (PA-API) - Legal method');
  } else {
    // Use SerpAPI (Google Search API) - free tier available
    // Falls back to direct Google search scraping if no API key
    try {
      if (process.env.SERPAPI_KEY) {
        fetchProductDetails = require('../services/amazonSerpAPI').fetchProductDetails;
        console.log('🔍 Using SerpAPI (Google Search API) to find Amazon products');
      } else {
        fetchProductDetails = require('../services/amazonGoogleSearch').fetchProductDetails;
        console.log('🔍 Using Google Search scraping method (direct)');
        console.log('💡 Tip: Get free SerpAPI key at https://serpapi.com/ for better results');
      }
    } catch (googleError) {
      // Fallback to improved custom scraper
      fetchProductDetails = require('../services/amazonScraper').fetchProductDetails;
      console.log('🔍 Using improved custom scraper with user-agent rotation and retries');
      console.warn('⚠️  NOTE: Web scraping violates Amazon ToS. For production, use PA-API.');
    }
    console.warn('⚠️  For testing, set USE_MOCK_DATA=true in .env');
  }
} catch (error) {
  // Final fallback
  console.error('Error loading product fetcher:', error);
  fetchProductDetails = require('../services/amazonMockData').fetchProductDetails;
  console.log('📝 Using MOCK DATA as fallback');
}
// Use multi-provider optimizer (supports OpenAI and Gemini)
const { optimizeProductListing } = require('../services/aiOptimizerMulti');
const db = require('../config/database');

/**
 * POST /api/products/optimize
 * Fetches product details and generates optimized version
 */
router.post('/optimize', async (req, res) => {
  try {
    const { asin } = req.body;

    if (!asin || asin.trim().length === 0) {
      return res.status(400).json({ error: 'ASIN is required' });
    }

    // Validate ASIN format (10 alphanumeric characters)
    const trimmedAsin = asin.trim().toUpperCase();
    const asinRegex = /^[A-Z0-9]{10}$/;
    
    if (!asinRegex.test(trimmedAsin)) {
      return res.status(400).json({ 
        error: 'Invalid ASIN format. ASIN must be exactly 10 alphanumeric characters (e.g., B08N5WRWNW)' 
      });
    }

    // Fetch product details from Amazon
    const productData = await fetchProductDetails(trimmedAsin);

    // Optimize using AI
    const optimized = await optimizeProductListing(productData);

    // Save to database
    try {
      const pool = db.getPool();
      const [result] = await pool.execute(
        `INSERT INTO optimizations 
         (asin, original_title, optimized_title, original_bullets, optimized_bullets, 
          original_description, optimized_description, keywords)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          trimmedAsin,
          productData.title,
          optimized.optimized_title,
          JSON.stringify(productData.bullets),
          JSON.stringify(optimized.optimized_bullets),
          productData.description,
          optimized.optimized_description,
          JSON.stringify(optimized.keywords)
        ]
      );
    } catch (dbError) {
      console.error('Database save error:', dbError);
      // Continue even if database save fails - still return the optimization results
      console.warn('Warning: Could not save to database, but optimization completed successfully');
    }

    // Get result ID if database save was successful
    let resultId = null;
    try {
      const pool = db.getPool();
      const [saved] = await pool.execute(
        'SELECT id FROM optimizations WHERE asin = ? ORDER BY created_at DESC LIMIT 1',
        [trimmedAsin]
      );
      if (saved.length > 0) {
        resultId = saved[0].id;
      }
    } catch (e) {
      // Ignore if we can't get the ID
    }

    res.json({
      success: true,
      asin: trimmedAsin,
      original: productData,
      optimized: {
        title: optimized.optimized_title,
        bullets: optimized.optimized_bullets,
        description: optimized.optimized_description,
        keywords: optimized.keywords
      },
      id: resultId,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Optimization error:', error);
    console.error('Error stack:', error.stack);
    
    // Provide more detailed error messages
    let errorMessage = error.message || 'Failed to optimize product listing';
    
    // Check for specific error types
    if (error.message.includes('Both Gemini and OpenAI failed')) {
      errorMessage = error.message; // Keep the detailed message about both failing
    } else if (error.message.includes('Gemini AI is not available') && error.message.includes('OPENAI_API_KEY')) {
      errorMessage = 'Gemini API is not available and no OpenAI fallback configured. ' + 
                     'Please add OPENAI_API_KEY to server/.env for automatic fallback, or fix your Gemini API key. ' +
                     'Get OpenAI key (free $5 credit): https://platform.openai.com/api-keys';
    } else if (error.message.includes('GEMINI_API_KEY') || error.message.includes('OPENAI_API_KEY') || 
        (error.message.includes('API key') && !error.message.includes('Both'))) {
      errorMessage = 'AI API key error: ' + error.message + '. Please check your API keys in server/.env file.';
    } else if (error.message.includes('MySQL') || error.message.includes('database') || error.message.includes('ECONNREFUSED')) {
      errorMessage = 'Database connection error: ' + error.message + '. Please check MySQL is running and credentials in server/.env are correct.';
    } else if (error.message.includes('fetch product details') || error.message.includes('Amazon')) {
      errorMessage = 'Amazon scraping error: ' + error.message + '. The product might not be available or Amazon is blocking the request.';
    } else if (error.message.includes('rate limit') || error.message.includes('quota')) {
      errorMessage = 'API rate limit exceeded: ' + error.message + '. Please try again in a few moments.';
    }
    
    res.status(500).json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

/**
 * GET /api/products/history/:asin
 * Get optimization history for a specific ASIN
 */
router.get('/history/:asin', async (req, res) => {
  try {
    const { asin } = req.params;
    const pool = db.getPool();

    const [rows] = await pool.execute(
      `SELECT * FROM optimizations 
       WHERE asin = ? 
       ORDER BY created_at DESC`,
      [asin]
    );

    const history = rows.map(row => ({
      id: row.id,
      asin: row.asin,
      original: {
        title: row.original_title,
        bullets: JSON.parse(row.original_bullets || '[]'),
        description: row.original_description
      },
      optimized: {
        title: row.optimized_title,
        bullets: JSON.parse(row.optimized_bullets || '[]'),
        description: row.optimized_description,
        keywords: JSON.parse(row.keywords || '[]')
      },
      created_at: row.created_at,
      updated_at: row.updated_at
    }));

    res.json({ success: true, history });
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to fetch history' 
    });
  }
});

/**
 * GET /api/products/history
 * Get all optimization history
 */
router.get('/history', async (req, res) => {
  try {
    const pool = db.getPool();
    const [rows] = await pool.execute(
      `SELECT * FROM optimizations 
       ORDER BY created_at DESC 
       LIMIT 50`
    );

    const history = rows.map(row => ({
      id: row.id,
      asin: row.asin,
      original: {
        title: row.original_title,
        bullets: JSON.parse(row.original_bullets || '[]'),
        description: row.original_description
      },
      optimized: {
        title: row.optimized_title,
        bullets: JSON.parse(row.optimized_bullets || '[]'),
        description: row.optimized_description,
        keywords: JSON.parse(row.keywords || '[]')
      },
      created_at: row.created_at,
      updated_at: row.updated_at
    }));

    res.json({ success: true, history });
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to fetch history' 
    });
  }
});

module.exports = router;

