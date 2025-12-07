require('dotenv').config();

/**
 * Multi-provider AI optimizer - supports OpenAI and Google Gemini
 * Automatically falls back to OpenAI if Gemini is not available
 * Set AI_PROVIDER in .env to 'openai' or 'gemini' (default: 'gemini')
 */
const optimizeProductListing = async (productData) => {
  const provider = (process.env.AI_PROVIDER || 'gemini').toLowerCase();

  // If explicitly set to OpenAI, use OpenAI only
  if (provider === 'openai') {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not set in environment variables. Please add it to .env file or switch to Gemini (AI_PROVIDER=gemini)');
    }
    const { optimizeProductListing: openaiOptimize } = require('./aiOptimizer');
    return await openaiOptimize(productData);
  }

  // Default: Try Gemini first, fallback to OpenAI if Gemini fails
  if (provider === 'gemini' || !provider) {
    // Try Gemini first (FREE)
    if (process.env.GEMINI_API_KEY) {
      try {
        const { optimizeProductListing: geminiOptimize } = require('./aiOptimizerGemini');
        console.log('🤖 Attempting to use Gemini AI...');
        const result = await geminiOptimize(productData);
        console.log('✅ Successfully used Gemini AI');
        return result;
      } catch (geminiError) {
        const errorMsg = geminiError?.message || String(geminiError);
        const errorString = errorMsg.toLowerCase();
        const errorCode = geminiError?.code || geminiError?.status || '';
        
        console.error('🔍 Gemini error details:', {
          message: errorMsg,
          code: errorCode,
          string: errorString
        });
        
        // Check if it's a recoverable error (model not available, API issues, etc.)
        // Be very aggressive - catch ALL API-related errors and attempt fallback
        // Only skip fallback for clearly non-API errors (JSON parsing, invalid response format)
        const isNonRecoverableError = 
          errorString.includes('invalid response format') ||
          errorString.includes('could not extract json') ||
          errorString.includes('failed to parse') ||
          errorString.includes('json parse error');
        
        // Check for the specific error message the user is seeing
        const isSpecificGeminiError = 
          errorString.includes('gemini model not available') ||
          errorString.includes('model not available') ||
          errorString.includes('might not have access to gemini models') ||
          errorString.includes('verify your api key') ||
          errorString.includes('ensure it has access');
        
        const isRecoverableError = !isNonRecoverableError && (
          isSpecificGeminiError ||
          errorString.includes('not available') ||
          errorString.includes('model') ||
          errorString.includes('not found') ||
          errorString.includes('404') ||
          errorString.includes('not supported') ||
          errorString.includes('billing') ||
          errorString.includes('permission') ||
          errorString.includes('access denied') ||
          errorString.includes('might not have access') ||
          errorString.includes('verify your api key') ||
          errorString.includes('ensure it has access') ||
          errorString.includes('quota') ||
          errorString.includes('rate limit') ||
          errorString.includes('api key') ||
          errorString.includes('api_key') ||
          errorString.includes('authentication') ||
          errorString.includes('invalid') ||
          errorString.includes('gemini') ||
          errorCode === 404 ||
          errorCode === 403 ||
          errorCode === 401 ||
          errorCode === 429 ||
          (errorCode && errorCode >= 400) // Any 4xx or 5xx error
        );
        
        console.log(`🔍 Error analysis:`, {
          isNonRecoverable: isNonRecoverableError,
          isRecoverable: isRecoverableError,
          errorMessage: errorMsg.substring(0, 100)
        });
        
        // Attempt fallback for ALL recoverable errors (API-related issues)
        if (isRecoverableError) {
          console.warn('⚠️  Gemini AI failed:', errorMsg);
          
          // Fallback to OpenAI if available
          if (process.env.OPENAI_API_KEY) {
            console.log('🔄 Attempting to fallback to OpenAI...');
            console.log('✅ OpenAI API key found, attempting fallback...');
            try {
              const { optimizeProductListing: openaiOptimize } = require('./aiOptimizer');
              const result = await openaiOptimize(productData);
              console.log('✅ Successfully used OpenAI as fallback');
              return result;
            } catch (openaiError) {
              console.error('❌ OpenAI fallback also failed:', openaiError.message);
              throw new Error(`Both Gemini and OpenAI failed. Gemini error: ${errorMsg}. OpenAI error: ${openaiError.message}`);
            }
          } else {
            // Gemini failed but no OpenAI key available
            console.error('❌ Gemini failed and no OpenAI API key available for fallback');
            console.error('💡 Tip: Add OPENAI_API_KEY to server/.env for automatic fallback');
            throw new Error(`Gemini AI is not available: ${errorMsg}. Please set up OpenAI API key (OPENAI_API_KEY) in .env for automatic fallback, or fix your Gemini API key.`);
          }
        } else {
          // Non-recoverable error (like invalid response format), throw it
          console.error('❌ Non-recoverable Gemini error, not attempting fallback');
          throw geminiError;
        }
      }
    } else {
      // No Gemini key, try OpenAI if available
      if (process.env.OPENAI_API_KEY) {
        console.log('⚠️  GEMINI_API_KEY not set, using OpenAI instead');
        const { optimizeProductListing: openaiOptimize } = require('./aiOptimizer');
        return await openaiOptimize(productData);
      } else {
        throw new Error('Neither GEMINI_API_KEY nor OPENAI_API_KEY is set. Please add at least one API key to .env file.');
      }
    }
  }

  throw new Error(`Unknown AI provider: "${provider}". Use 'openai' or 'gemini' in AI_PROVIDER`);
};

module.exports = {
  optimizeProductListing
};

