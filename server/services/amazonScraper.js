const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Fetches product details from Amazon product page
 * ⚠️ WARNING: Web scraping violates Amazon's Terms of Service!
 * 
 * This is a FALLBACK method only. For production, use Amazon Product Advertising API (PA-API).
 * See AMAZON_API_SETUP.md for legal setup instructions.
 * 
 * Note: This method is unreliable and may be blocked by Amazon.
 * Uses mobile view, user-agent rotation, and retries for better success rate.
 */

// User-Agent rotation pool
const userAgents = [
  'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1',
  'Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  'Mozilla/5.0 (Linux; Android 12; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
];

// Get random user agent
const getRandomUserAgent = () => {
  return userAgents[Math.floor(Math.random() * userAgents.length)];
};

// Retry function with exponential backoff
const retryRequest = async (fn, retries = 3, delay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries - 1) throw error;
      console.log(`Retry attempt ${i + 1}/${retries} after ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2; // Exponential backoff
    }
  }
};

const fetchProductDetails = async (asin) => {
  try {
    // Try mobile view first (often less protected)
    const mobileUrl = `https://www.amazon.in/dp/${asin}`;
    const desktopUrl = `https://www.amazon.com/dp/${asin}`;
    
    const urls = [mobileUrl, desktopUrl]; // Try mobile first, then desktop
    
    let lastError = null;
    
    for (const url of urls) {
      try {
        // Set headers with random user agent
        const headers = {
          'User-Agent': getRandomUserAgent(),
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
          'Accept-Encoding': 'gzip, deflate, br',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1',
          'Sec-Fetch-Dest': 'document',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'none',
          'Cache-Control': 'max-age=0'
        };

        // Retry with exponential backoff
        const response = await retryRequest(async () => {
          return await axios.get(url, { 
            headers, 
            timeout: 15000,
            maxRedirects: 5,
            validateStatus: (status) => status < 500 // Don't throw on 4xx
          });
        }, 3, 1000);

        // Check if we got blocked
        if (response.status === 403 || response.status === 503) {
          console.log(`Blocked with status ${response.status}, trying next URL...`);
          lastError = new Error(`Amazon blocked request (Status: ${response.status})`);
          continue;
        }

        // Check for CAPTCHA or bot detection
        if (response.data.includes('captcha') || response.data.includes('robot') || response.data.includes('unusual traffic')) {
          console.log('CAPTCHA or bot detection detected, trying next URL...');
          lastError = new Error('Amazon detected automated access');
          continue;
        }

        const $ = cheerio.load(response.data);

        // Extract title - try multiple selectors
        let title = $('#productTitle').text().trim();
        if (!title) {
          title = $('h1.a-size-large').text().trim();
        }
        if (!title) {
          title = $('h1#title').text().trim();
        }
        if (!title) {
          title = $('span#productTitle').text().trim();
        }
        if (!title) {
          title = $('.product-title').text().trim();
        }

        // Extract bullet points - try multiple selectors
        const bullets = [];
        const bulletSelectors = [
          '#feature-bullets ul li',
          'div#feature-bullets ul.a-unordered-list li',
          '#feature-bullets ul.a-unordered-list li',
          'ul.a-unordered-list.a-vertical.a-spacing-mini li',
          '.a-unordered-list li',
          '#productDescription_feature_div ul li'
        ];

        for (const selector of bulletSelectors) {
          $(selector).each((i, elem) => {
            const text = $(elem).text().trim();
            // Skip the "Make sure this fits" and similar non-product bullets
            if (text && 
                !text.includes('Make sure') && 
                !text.includes('See more') &&
                !text.includes('To see') &&
                text.length > 10) {
              bullets.push(text);
            }
          });
          if (bullets.length > 0) break; // Stop if we found bullets
        }

        // Extract description - try multiple selectors
        let description = '';
        const descriptionSelectors = [
          '#productDescription',
          '#aplus_feature_div',
          '#productDescription_feature_div',
          'div#productDescription p',
          '#productDescription_feature_div p',
          '.a-section.a-spacing-medium p',
          '#feature-bullets-unordered_feature_div'
        ];

        for (const selector of descriptionSelectors) {
          const desc = $(selector).text().trim();
          if (desc && desc.length > 50) {
            description = desc;
            break;
          }
        }

        // If still no description, try to get from A+ content
        if (!description) {
          $('div.a-section.a-spacing-medium').each((i, elem) => {
            const text = $(elem).text().trim();
            if (text.length > 100 && !description) {
              description = text.substring(0, 2000); // Limit description length
            }
          });
        }

        if (!title) {
          lastError = new Error('Could not extract product title from page');
          continue; // Try next URL
        }

        // Success! Return the data
        return {
          title: title || 'N/A',
          bullets: bullets.length > 0 ? bullets : ['No bullet points found'],
          description: description || 'No description available'
        };
      } catch (urlError) {
        console.log(`Error with URL ${url}:`, urlError.message);
        lastError = urlError;
        continue; // Try next URL
      }
    }

    // If all URLs failed, throw the last error
    throw lastError || new Error('Could not fetch product details from any source');

  } catch (error) {
    console.error('Error fetching product details:', error.message);
    
    if (error.response) {
      if (error.response.status === 404) {
        throw new Error('Product not found. Please check the ASIN.');
      } else if (error.response.status === 403 || error.response.status === 503) {
        throw new Error('Amazon is blocking requests. Please use mock data (USE_MOCK_DATA=true) or set up PA-API credentials.');
      }
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please try again.');
    } else if (error.message.includes('blocked') || error.message.includes('CAPTCHA')) {
      throw new Error('Amazon detected automated access. Please use mock data (USE_MOCK_DATA=true) or set up PA-API credentials.');
    } else {
      throw new Error(`Failed to fetch product details: ${error.message}`);
    }
  }
};

module.exports = {
  fetchProductDetails
};

