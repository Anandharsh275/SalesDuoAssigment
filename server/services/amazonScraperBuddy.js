const amazon = require('amazon-buddy');
require('dotenv').config();

/**
 * Fetches product details using amazon-buddy package
 * This package requires keyword parameter, not direct ASIN lookup
 */
const fetchProductDetails = async (asin) => {
  try {
    console.log(`Fetching product data for ASIN: ${asin} using amazon-buddy...`);

    // amazon-buddy requires keyword parameter
    // Search using ASIN as keyword and find matching product
    let products;
    
    try {
      // Search with ASIN as keyword (package requirement)
      products = await amazon.products({ 
        keyword: asin,
        number: 10, // Get multiple results to find exact ASIN match
        country: 'US'
      });
    } catch (e1) {
      try {
        // Try without country parameter
        products = await amazon.products({ 
          keyword: asin,
          number: 10
        });
      } catch (e2) {
        throw new Error(`amazon-buddy requires keyword parameter: ${e2.message}`);
      }
    }

    // Handle response structure
    let productList = [];
    if (products && products.result && Array.isArray(products.result)) {
      productList = products.result;
    } else if (Array.isArray(products)) {
      productList = products;
    } else if (products && products.product) {
      productList = [products.product];
    } else if (products && typeof products === 'object' && (products.title || products.product_title)) {
      productList = [products];
    }

    if (productList.length === 0) {
      throw new Error('No products found in search results.');
    }

    // Find product matching the exact ASIN
    let product = productList.find(p => {
      const productAsin = p.asin || p.product_id || p.amazon_asin || 
                         (p.url ? p.url.match(/\/dp\/([A-Z0-9]{10})/)?.[1] : null);
      return productAsin === asin;
    });

    // If no exact match, use first result (might still be the product)
    if (!product) {
      product = productList[0];
      console.log(`Warning: Could not find exact ASIN match, using first result`);
    }

    // Extract title
    const title = product.title || 
                  product.product_title || 
                  product.name ||
                  product.product_name ||
                  'N/A';

    // Extract bullet points
    let bullets = [];
    if (product.bullet_points && Array.isArray(product.bullet_points)) {
      bullets = product.bullet_points;
    } else if (product.bullets && Array.isArray(product.bullets)) {
      bullets = product.bullets;
    } else if (product.key_features && Array.isArray(product.key_features)) {
      bullets = product.key_features;
    } else if (product.features && Array.isArray(product.features)) {
      bullets = product.features;
    } else if (product.main_features && Array.isArray(product.main_features)) {
      bullets = product.main_features;
    }

    // If bullets is a string, convert to array
    if (typeof bullets === 'string') {
      bullets = bullets.split('\n').filter(b => b.trim().length > 0);
    }

    // Extract description
    let description = '';
    if (product.description) {
      description = product.description;
    } else if (product.product_description) {
      description = product.product_description;
    } else if (product.about_product && Array.isArray(product.about_product)) {
      description = product.about_product.join('\n\n');
    } else if (product.about_product && typeof product.about_product === 'string') {
      description = product.about_product;
    } else if (product.details && typeof product.details === 'string') {
      description = product.details;
    } else if (product.product_details) {
      description = typeof product.product_details === 'string' 
        ? product.product_details 
        : JSON.stringify(product.product_details);
    }

    // Validate we have at least a title
    if (!title || title === 'N/A') {
      throw new Error('Could not extract product title. The ASIN might be invalid or the product might not be available.');
    }

    return {
      title: title,
      bullets: bullets.length > 0 ? bullets : ['No bullet points available'],
      description: description || 'No description available'
    };

  } catch (error) {
    console.error('amazon-buddy error:', error.message);
    console.error('Full error:', error);
    
    // Provide helpful error messages
    if (error.message.includes('Keyword is missing') || error.message.includes('keyword')) {
      throw new Error('amazon-buddy package requires keyword parameter. This is a package limitation.');
    } else if (error.message.includes('not found') || error.message.includes('invalid')) {
      throw new Error('Product not found. Please check the ASIN is correct.');
    } else if (error.message.includes('timeout') || error.message.includes('ECONNABORTED')) {
      throw new Error('Request timeout. Please try again.');
    } else if (error.message.includes('blocked') || error.message.includes('403') || error.message.includes('503')) {
      throw new Error('Amazon is blocking requests. Please try again later or use mock data (USE_MOCK_DATA=true) for testing.');
    } else {
      throw new Error(`Failed to fetch product details: ${error.message}`);
    }
  }
};

module.exports = {
  fetchProductDetails
};
