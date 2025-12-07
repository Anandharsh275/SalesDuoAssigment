const axios = require('axios');
const crypto = require('crypto');
require('dotenv').config();

/**
 * Fetches product details using Amazon Product Advertising API (PA-API) - LEGAL METHOD
 * Get credentials from: https://affiliate-program.amazon.com/assoc_credentials/home
 */
const fetchProductDetails = async (asin) => {
  try {
    const accessKey = process.env.AWS_ACCESS_KEY_ID;
    const secretKey = process.env.AWS_SECRET_ACCESS_KEY;
    const partnerTag = process.env.AWS_PARTNER_TAG;
    const region = process.env.AWS_REGION || 'us-east-1';

    // If PA-API credentials are not set, throw helpful error
    if (!accessKey || !secretKey || !partnerTag) {
      throw new Error('Amazon PA-API credentials not configured. Please set AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, and AWS_PARTNER_TAG in .env file. See AMAZON_API_SETUP.md for instructions.');
    }

    const endpoint = `webservices.amazon.${region === 'us-east-1' ? 'com' : region.split('-')[0]}.com`;
    const uri = '/paapi5/getitems';
    const target = `com.amazon.paapi5.v1.ProductAdvertisingAPIv1.GetItems`;

    // Request payload
    const payload = {
      PartnerTag: partnerTag,
      PartnerType: 'Associates',
      Marketplace: 'www.amazon.com',
      ItemIds: [asin],
      Resources: [
        'ItemInfo.Title',
        'ItemInfo.Features',
        'ItemInfo.ExternalIds',
        'ItemInfo.Classifications',
        'ItemInfo.ContentInfo',
        'ItemInfo.ManufactureInfo',
        'Offers.Listings.Price',
        'Images.Primary.Large',
        'CustomerReviews.StarRating'
      ]
    };

    // Create request
    const requestMethod = 'POST';
    const service = 'ProductAdvertisingAPI';
    const host = endpoint;
    const contentType = 'application/json; charset=utf-8';
    const timestamp = new Date().toISOString().replace(/[:\-]|\.\d{3}/g, '');

    // Create canonical request
    const canonicalUri = uri;
    const canonicalQueryString = '';
    const canonicalHeaders = `host:${host}\ncontent-type:${contentType}\nx-amz-date:${timestamp}\n`;
    const signedHeaders = 'host;content-type;x-amz-date';
    const payloadHash = crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex');
    const canonicalRequest = `${requestMethod}\n${canonicalUri}\n${canonicalQueryString}\n${canonicalHeaders}\n${signedHeaders}\n${payloadHash}`;

    // Create string to sign
    const algorithm = 'AWS4-HMAC-SHA256';
    const credentialScope = `${timestamp.substr(0, 8)}/${region}/${service}/aws4_request`;
    const stringToSign = `${algorithm}\n${timestamp}\n${credentialScope}\n${crypto.createHash('sha256').update(canonicalRequest).digest('hex')}`;

    // Calculate signature
    const kDate = crypto.createHmac('sha256', `AWS4${secretKey}`).update(timestamp.substr(0, 8)).digest();
    const kRegion = crypto.createHmac('sha256', kDate).update(region).digest();
    const kService = crypto.createHmac('sha256', kRegion).update(service).digest();
    const kSigning = crypto.createHmac('sha256', kService).update('aws4_request').digest();
    const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex');

    // Create authorization header
    const authorization = `${algorithm} Credential=${accessKey}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

    // Make request
    const response = await axios.post(`https://${host}${uri}`, payload, {
      headers: {
        'Content-Type': contentType,
        'X-Amz-Date': timestamp,
        'Authorization': authorization
      },
      timeout: 10000
    });

    // Parse response
    if (response.data.Errors && response.data.Errors.length > 0) {
      const error = response.data.Errors[0];
      throw new Error(`Amazon PA-API Error: ${error.Message} (Code: ${error.Code})`);
    }

    if (!response.data.ItemsResult || !response.data.ItemsResult.Items || response.data.ItemsResult.Items.length === 0) {
      throw new Error('Product not found in Amazon PA-API');
    }

    const item = response.data.ItemsResult.Items[0];
    const itemInfo = item.ItemInfo || {};
    const title = itemInfo.Title?.DisplayValue || 'N/A';
    const features = itemInfo.Features?.DisplayValues || [];
    const classifications = itemInfo.Classifications || {};
    const contentInfo = itemInfo.ContentInfo || {};

    // Extract description from content info or classifications
    let description = '';
    if (contentInfo.PagesCount) {
      description = `Product with ${contentInfo.PagesCount} pages.`;
    }
    if (classifications.ProductGroup) {
      description += ` Product Group: ${classifications.ProductGroup.DisplayValue}.`;
    }

    return {
      title: title,
      bullets: features.length > 0 ? features : ['No features available'],
      description: description || 'No description available from Amazon PA-API'
    };
  } catch (error) {
    console.error('Amazon PA-API error:', error.message);
    throw error;
  }
};

module.exports = {
  fetchProductDetails
};




