const SerpApi = require('google-search-results-nodejs');
const axios = require('axios');
const cheerio = require('cheerio');
require('dotenv').config();

/**
 * Fetches Amazon product details using SerpAPI (Google Search API)
 * Free tier: 100 searches/month
 * Get API key from: https://serpapi.com/
 */
const fetchProductDetails = async (asin) => {
  try {
    const serpApiKey = process.env.SERPAPI_KEY;

    // If SerpAPI key is not set, use direct Google search scraping
    if (!serpApiKey) {
      console.log('SerpAPI key not found, using direct Google search scraping...');
      return await require('./amazonGoogleSearch').fetchProductDetails(asin);
    }

    console.log(`Using SerpAPI to search for Amazon product ASIN: ${asin}...`);

    // Search Google for Amazon product using SerpAPI
    const search = new SerpApi.GoogleSearch(serpApiKey);

    const params = {
      q: `site:amazon.com ${asin}`,
      location: 'United States',
      hl: 'en',
      gl: 'us',
      num: 5
    };

    // Use promise wrapper for SerpAPI
    const searchResults = await new Promise((resolve, reject) => {
      search.json(params, (data) => {
        if (data.error) {
          reject(new Error(data.error));
        } else {
          resolve(data);
        }
      });
    });

    // Extract Amazon product URL from search results
    let amazonUrl = null;

    if (searchResults.organic_results && searchResults.organic_results.length > 0) {
      for (const result of searchResults.organic_results) {
        if (result.link && result.link.includes('amazon.com') && result.link.includes('/dp/') && result.link.includes(asin)) {
          amazonUrl = result.link;
          break;
        }
      }
    }

    // If no URL found in search results, try direct Amazon URL
    if (!amazonUrl) {
      console.log('Amazon URL not found in search results, trying direct URL...');
      amazonUrl = `https://www.amazon.com/dp/${asin}`;
    } else {
      console.log(`Found Amazon URL via SerpAPI: ${amazonUrl}`);
    }

    // Fetch product details from Amazon page
    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9',
      'Accept-Encoding': 'gzip, deflate, br',
      'Connection': 'keep-alive',
      'Referer': 'https://www.google.com/',
      'Upgrade-Insecure-Requests': '1'
    };

    // Try to fetch Amazon page with retries
    let amazonResponse;
    let retries = 3;
    let delay = 1000;
    
    for (let i = 0; i < retries; i++) {
      try {
        amazonResponse = await axios.get(amazonUrl, { 
          headers, 
          timeout: 15000,
          maxRedirects: 5,
          validateStatus: (status) => status < 500 // Don't throw on 4xx
        });
        
        // Check if we got blocked
        if (amazonResponse.status === 403 || amazonResponse.status === 503) {
          if (i < retries - 1) {
            console.log(`Blocked (${amazonResponse.status}), retrying in ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
            delay *= 2;
            continue;
          }
        }
        
        // Check for CAPTCHA or bot detection
        if (amazonResponse.data.includes('captcha') || 
            amazonResponse.data.includes('robot') || 
            amazonResponse.data.includes('unusual traffic')) {
          if (i < retries - 1) {
            console.log('CAPTCHA detected, retrying...');
            await new Promise(resolve => setTimeout(resolve, delay));
            delay *= 2;
            continue;
          }
        }
        
        break; // Success
      } catch (error) {
        if (i === retries - 1) throw error;
        console.log(`Request failed, retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2;
      }
    }

    const $ = cheerio.load(amazonResponse.data);

    // Extract title - try many selectors
    let title = '';
    const titleSelectors = [
      '#productTitle',
      'h1.a-size-large',
      'h1#title',
      'span#productTitle',
      '#title_feature_div h1',
      '.product-title',
      'h1.product-title',
      '[data-automation-id="title"]',
      '#titleSection h1',
      '#title span',
      'h1.a-size-base-plus',
      '#productTitle_feature_div h1'
    ];

    for (const selector of titleSelectors) {
      title = $(selector).first().text().trim();
      if (title && title.length > 5) {
        break;
      }
    }

    // If still no title, try to get from meta tags
    if (!title) {
      title = $('meta[property="og:title"]').attr('content') || '';
    }
    if (!title) {
      title = $('meta[name="title"]').attr('content') || '';
    }
    if (!title) {
      title = $('title').text().trim();
      // Clean up title if it has extra text
      if (title.includes('Amazon.com')) {
        title = title.split(':')[0].trim();
      }
    }

    // Extract bullet points
    const bullets = [];
    const bulletSelectors = [
      '#feature-bullets ul li',
      'div#feature-bullets ul.a-unordered-list li',
      '#feature-bullets ul.a-unordered-list li',
      'ul.a-unordered-list.a-vertical.a-spacing-mini li'
    ];

    for (const selector of bulletSelectors) {
      $(selector).each((i, elem) => {
        const text = $(elem).text().trim();
        if (text && 
            !text.includes('Make sure') && 
            !text.includes('See more') &&
            !text.includes('To see') &&
            text.length > 10) {
          bullets.push(text);
        }
      });
      if (bullets.length > 0) break;
    }

    // Extract description
    let description = '';
    const descriptionSelectors = [
      '#productDescription',
      '#aplus_feature_div',
      '#productDescription_feature_div',
      'div#productDescription p'
    ];

    for (const selector of descriptionSelectors) {
      const desc = $(selector).text().trim();
      if (desc && desc.length > 50) {
        description = desc;
        break;
      }
    }

    // Log what we found for debugging
    console.log(`Extracted title: ${title ? title.substring(0, 50) + '...' : 'NOT FOUND'}`);
    console.log(`Page loaded: ${amazonResponse.data.length} characters`);

    if (!title || title.length < 5) {
      // Try one more time with direct ASIN URL
      console.log('Title not found, trying direct Amazon URL...');
      try {
        const directUrl = `https://www.amazon.com/dp/${asin}`;
        const directResponse = await axios.get(directUrl, { 
          headers, 
          timeout: 15000 
        });
        const $direct = cheerio.load(directResponse.data);
        
        for (const selector of titleSelectors) {
          title = $direct(selector).first().text().trim();
          if (title && title.length > 5) {
            console.log('Found title using direct URL');
            break;
          }
        }
      } catch (directError) {
        console.log('Direct URL also failed');
      }
    }

    if (!title || title.length < 5) {
      throw new Error('Could not extract product title from Amazon page. The page structure may have changed or Amazon is blocking the request.');
    }

    return {
      title: title || 'N/A',
      bullets: bullets.length > 0 ? bullets : ['No bullet points found'],
      description: description || 'No description available'
    };

  } catch (error) {
    console.error('SerpAPI method error:', error.message);
    
    // Fallback to direct Google search if SerpAPI fails
    if (error.message.includes('Could not find Amazon product URL') || !process.env.SERPAPI_KEY) {
      console.log('Falling back to direct Google search scraping...');
      return await require('./amazonGoogleSearch').fetchProductDetails(asin);
    }
    
    throw new Error(`Failed to fetch product details via SerpAPI: ${error.message}`);
  }
};

module.exports = {
  fetchProductDetails
};

