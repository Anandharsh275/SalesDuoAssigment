const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

/**
 * Optimizes Amazon product listing using Google Gemini (FREE)
 * Get free API key from: https://makersuite.google.com/app/apikey
 */
const optimizeProductListing = async (productData) => {
  try {
    const { title, bullets, description } = productData;

    // Validate API key
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set in environment variables');
    }

    if (!process.env.GEMINI_API_KEY.startsWith('AIza')) {
      throw new Error('Invalid GEMINI_API_KEY format. Key should start with "AIza"');
    }

    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // Try multiple model names in order of preference
    // The latest models use -latest suffix, older ones use specific versions
    const modelsToTry = [
      'gemini-1.5-flash-latest',  // Latest flash model (fast, free)
      'gemini-1.5-flash',         // Stable flash model
      'gemini-1.5-pro-latest',   // Latest pro model
      'gemini-1.5-pro',           // Stable pro model
      'gemini-pro',               // Legacy model name
      'gemini-1.0-pro'            // Older model name
    ];
    
    let model;
    let modelName = null;
    let lastError = null;
    
    // Try each model until one works
    for (const testModelName of modelsToTry) {
      try {
        model = genAI.getGenerativeModel({ model: testModelName });
        modelName = testModelName;
        console.log(`✅ Attempting to use Gemini model: ${modelName}`);
        break;
      } catch (e) {
        lastError = e;
        console.log(`❌ Model ${testModelName} initialization failed: ${e.message}`);
        // Continue to next model
      }
    }
    
    // If no model could be initialized, provide helpful error message
    if (!model || !modelName) {
      const errorMsg = lastError?.message || 'Unknown error';
      throw new Error(`Failed to initialize Gemini model. ${errorMsg}. Please verify your API key at https://aistudio.google.com/app/apikey`);
    }

    const prompt = `You are an expert Amazon product listing optimizer. Your task is to improve the following product listing while maintaining compliance with Amazon's policies.

Original Product Details:
Title: ${title}
Bullet Points: ${bullets.join('\n- ')}
Description: ${description}

Please provide optimized versions that are:
1. Keyword-rich but natural and readable
2. Compliant with Amazon's guidelines
3. Persuasive and conversion-focused
4. Clear and concise

Return your response in the following JSON format ONLY (no other text):
{
  "optimized_title": "optimized title here (max 200 characters, keyword-rich)",
  "optimized_bullets": ["bullet 1", "bullet 2", "bullet 3", "bullet 4", "bullet 5"],
  "optimized_description": "optimized description here (persuasive, compliant, well-structured)",
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"]
}

Important:
- The title should be under 200 characters and include main keywords naturally
- Provide 3-5 bullet points that highlight key features and benefits
- The description should be engaging and include relevant keywords naturally
- Provide 3-5 high-value keyword suggestions
- Do not use any prohibited claims or misleading information
- Keep the tone professional and trustworthy
- Respond with ONLY valid JSON, no markdown, no code blocks`;

    let result;
    let response;
    let responseText;
    
    try {
      result = await model.generateContent(prompt);
      response = await result.response;
      responseText = response.text().trim();
    } catch (apiError) {
      // If the API call fails, try the next model
      console.error(`API call failed with model ${modelName}:`, apiError.message);
      
      // Extract error details
      const errorMsg = apiError?.message || 'Unknown error';
      const errorCode = apiError?.code || apiError?.status || '';
      const errorDetails = apiError?.response?.data || apiError?.cause || {};
      
      // Try next available model if this one failed
      const remainingModels = modelsToTry.slice(modelsToTry.indexOf(modelName) + 1);
      for (const nextModelName of remainingModels) {
        try {
          console.log(`🔄 Trying alternative model: ${nextModelName}`);
          const nextModel = genAI.getGenerativeModel({ model: nextModelName });
          result = await nextModel.generateContent(prompt);
          response = await result.response;
          responseText = response.text().trim();
          modelName = nextModelName;
          console.log(`✅ Successfully used model: ${modelName}`);
          break;
        } catch (nextError) {
          console.log(`❌ Model ${nextModelName} also failed: ${nextError.message}`);
          if (nextModelName === remainingModels[remainingModels.length - 1]) {
            // Last model failed, throw error
            throw apiError; // Throw original error for better error handling below
          }
        }
      }
      
      // If all models failed, throw the error
      if (!responseText) {
        throw apiError;
      }
    }

    // Extract JSON from response (remove markdown code blocks if present)
    let jsonText = responseText;
    
    // Remove markdown code blocks and extra whitespace
    jsonText = jsonText
      .replace(/```json\n?/gi, '')
      .replace(/```\n?/g, '')
      .replace(/^[^{]*/, '') // Remove text before first {
      .replace(/[^}]*$/, ''); // Remove text after last }
    
    // Extract JSON object
    let jsonMatch = jsonText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('Raw AI response:', responseText);
      throw new Error('Invalid response format from AI. Could not extract JSON.');
    }

    let optimized;
    try {
      optimized = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Attempted to parse:', jsonMatch[0]);
      throw new Error(`Failed to parse AI response as JSON: ${parseError.message}`);
    }

    // Validate and clean the response
    return {
      optimized_title: optimized.optimized_title || title,
      optimized_bullets: Array.isArray(optimized.optimized_bullets) 
        ? optimized.optimized_bullets 
        : [optimized.optimized_bullets || 'No bullets provided'],
      optimized_description: optimized.optimized_description || description,
      keywords: Array.isArray(optimized.keywords) 
        ? optimized.keywords 
        : [optimized.keywords || 'No keywords provided']
    };
  } catch (error) {
    console.error('AI optimization error:', error);
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error code:', error.code);
    console.error('Error status:', error.status);
    console.error('Full error details:', JSON.stringify(error, Object.getOwnPropertyNames(error), 2));
    
    // Extract error information
    const errorMsg = error?.message || 'Unknown error';
    const errorCode = error?.code || error?.status || '';
    const errorString = String(errorMsg).toLowerCase();
    
    // Check for specific error types
    if (errorString.includes('api_key') || errorString.includes('401') || errorString.includes('403') || 
        errorCode === 401 || errorCode === 403 || errorString.includes('invalid api key') || 
        errorString.includes('authentication')) {
      throw new Error('Invalid or missing Gemini API key. Please check your GEMINI_API_KEY in server/.env file. Get a new key from https://aistudio.google.com/app/apikey');
    } else if (errorString.includes('404') || errorString.includes('not found') || errorString.includes('not supported') || 
               errorString.includes('model') && errorString.includes('not available') || errorCode === 404) {
      throw new Error('Gemini model not available. Your API key might not have access to Gemini models. Please verify your API key at https://aistudio.google.com/app/apikey and ensure it has access to Gemini API. You may need to enable the Gemini API in your Google Cloud project.');
    } else if (errorString.includes('quota') || errorString.includes('rate limit') || errorString.includes('429') || errorCode === 429) {
      throw new Error('Gemini API rate limit exceeded. Please try again later.');
    } else if (errorString.includes('permission') || errorString.includes('permission_denied') || errorString.includes('access denied')) {
      throw new Error('Gemini API access denied. Please check your API key permissions at https://aistudio.google.com/app/apikey');
    } else if (errorString.includes('billing') || errorString.includes('payment') || errorString.includes('credit card')) {
      throw new Error('Billing not set up. Please visit https://aistudio.google.com/app/apikey and set up billing (even for free tier, billing setup may be required).');
    } else if (errorString.includes('safety') || errorString.includes('blocked') || errorString.includes('content filter')) {
      throw new Error('Content was blocked by safety filters. Please try with different product information.');
    }
    
    // Default error message
    throw new Error(`Failed to optimize product listing: ${errorMsg}. Please verify your API key at https://aistudio.google.com/app/apikey and ensure it has access to Gemini API.`);
  }
};

module.exports = {
  optimizeProductListing
};

