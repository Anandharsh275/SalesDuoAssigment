const axios = require('axios');
const cheerio = require('cheerio');
require('dotenv').config();

/**
 * Fetches Amazon product details using Google Search
 * Searches Google for Amazon product page, then scrapes the Amazon page
 * This method uses Google search results to find Amazon product pages
 */
const fetchProductDetails = async (asin) => {
  try {
    console.log(`Searching Google for Amazon product ASIN: ${asin}...`);

    // Step 1: Search Google for Amazon product page
    const searchQuery = `site:amazon.com ${asin}`;
    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}&num=5`;

    // Set headers to mimic browser
    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9',
      'Accept-Encoding': 'gzip, deflate, br',
      'Connection': 'keep-alive',
      'Upgrade-Insecure-Requests': '1'
    };

    // Search Google for Amazon product
    const searchResponse = await axios.get(googleSearchUrl, { 
      headers, 
      timeout: 10000 
    });

    const $ = cheerio.load(searchResponse.data);

    // Extract Amazon product URL from Google search results
    let amazonUrl = null;
    
    // Try different selectors for Google search results
    $('a[href*="amazon.com"]').each((i, elem) => {
      const href = $(elem).attr('href');
      if (href && href.includes('/dp/') && href.includes(asin)) {
        // Extract clean URL
        const urlMatch = href.match(/https?:\/\/[^\s"']+/);
        if (urlMatch) {
          amazonUrl = urlMatch[0];
          return false; // Break loop
        }
      }
    });

    // Alternative: Try to find URL in search result text
    if (!amazonUrl) {
      const pageText = searchResponse.data;
      const urlRegex = /https?:\/\/[^\s"']*amazon\.com[^\s"']*\/dp\/[A-Z0-9]{10}[^\s"']*/gi;
      const matches = pageText.match(urlRegex);
      if (matches && matches.length > 0) {
        amazonUrl = matches[0].split('&')[0].split('"')[0].split("'")[0]; // Clean URL
      }
    }

    if (!amazonUrl) {
      throw new Error('Could not find Amazon product URL in Google search results');
    }

    console.log(`Found Amazon URL: ${amazonUrl}`);

    // Step 2: Fetch product details from Amazon page
    const amazonHeaders = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9',
      'Accept-Encoding': 'gzip, deflate, br',
      'Connection': 'keep-alive',
      'Referer': 'https://www.google.com/',
      'Upgrade-Insecure-Requests': '1'
    };

    const amazonResponse = await axios.get(amazonUrl, { 
      headers: amazonHeaders, 
      timeout: 15000,
      maxRedirects: 5
    });

    const $amazon = cheerio.load(amazonResponse.data);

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
      title = $amazon(selector).first().text().trim();
      if (title && title.length > 5) {
        break;
      }
    }

    // Try meta tags
    if (!title) {
      title = $amazon('meta[property="og:title"]').attr('content') || '';
    }
    if (!title) {
      title = $amazon('meta[name="title"]').attr('content') || '';
    }
    if (!title) {
      title = $amazon('title').text().trim();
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
      'ul.a-unordered-list.a-vertical.a-spacing-mini li',
      '.a-unordered-list li'
    ];

    for (const selector of bulletSelectors) {
      $amazon(selector).each((i, elem) => {
        const text = $amazon(elem).text().trim();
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
      'div#productDescription p',
      '#productDescription_feature_div p'
    ];

    for (const selector of descriptionSelectors) {
      const desc = $amazon(selector).text().trim();
      if (desc && desc.length > 50) {
        description = desc;
        break;
      }
    }

    console.log(`Extracted title: ${title ? title.substring(0, 50) + '...' : 'NOT FOUND'}`);

    if (!title || title.length < 5) {
      throw new Error('Could not extract product title from Amazon page. The page structure may have changed or Amazon is blocking the request.');
    }

    return {
      title: title || 'N/A',
      bullets: bullets.length > 0 ? bullets : ['No bullet points found'],
      description: description || 'No description available'
    };

  } catch (error) {
    console.error('Google Search method error:', error.message);
    
    if (error.message.includes('Could not find Amazon product URL')) {
      throw new Error('Product not found in Google search results. Please verify the ASIN is correct.');
    } else if (error.response && error.response.status === 403) {
      throw new Error('Google or Amazon is blocking requests. Please try again later.');
    } else {
      throw new Error(`Failed to fetch product details via Google Search: ${error.message}`);
    }
  }
};

module.exports = {
  fetchProductDetails
};

