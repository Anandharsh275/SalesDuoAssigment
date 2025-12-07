const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

/**
 * Test which Gemini models are available with the current API key
 */
const testAvailableModels = async () => {
  try {
    // Check if API key is set
    if (!process.env.GEMINI_API_KEY) {
      console.error('❌ ERROR: GEMINI_API_KEY is not set in environment variables');
      console.error('Please add GEMINI_API_KEY to server/.env file');
      console.error('Get your API key from: https://aistudio.google.com/app/apikey');
      return null;
    }
    
    // Check API key format
    if (!process.env.GEMINI_API_KEY.startsWith('AIza')) {
      console.error('❌ ERROR: Invalid GEMINI_API_KEY format');
      console.error('API key should start with "AIza"');
      console.error('Current key starts with:', process.env.GEMINI_API_KEY.substring(0, 10) + '...');
      console.error('Get a new key from: https://aistudio.google.com/app/apikey');
      return null;
    }
    
    console.log('✅ API Key found and format looks correct');
    console.log('🔑 Key starts with:', process.env.GEMINI_API_KEY.substring(0, 10) + '...');
    console.log('\nTesting available Gemini models...\n');
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // Common model names to try
    const modelsToTest = [
      'gemini-1.5-flash-latest',
      'gemini-1.5-flash',
      'gemini-1.5-pro-latest',
      'gemini-1.5-pro',
      'gemini-pro',
      'gemini-1.0-pro'
    ];
    
    for (const modelName of modelsToTest) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        // Try a simple test generation
        const result = await model.generateContent('Say "test"');
        const response = await result.response;
        const text = response.text();
        
        if (text) {
          console.log(`✅ ${modelName} - WORKS!`);
          return modelName; // Return first working model
        }
      } catch (error) {
        const errorMsg = error?.message || 'Unknown error';
        const errorCode = error?.code || error?.status || '';
        console.log(`❌ ${modelName} - ${errorMsg}${errorCode ? ` (Code: ${errorCode})` : ''}`);
        
        // Provide specific guidance for common errors
        if (errorMsg.includes('404') || errorMsg.includes('not found')) {
          console.log('   → This model is not available with your API key');
        } else if (errorMsg.includes('401') || errorMsg.includes('403') || errorMsg.includes('API_KEY')) {
          console.log('   → Invalid API key. Please check your key at https://aistudio.google.com/app/apikey');
          return null; // Stop testing if API key is invalid
        } else if (errorMsg.includes('quota') || errorMsg.includes('rate limit')) {
          console.log('   → Rate limit exceeded. Please try again later.');
        } else if (errorMsg.includes('billing')) {
          console.log('   → Billing not set up. Visit https://aistudio.google.com/app/apikey to set up billing.');
        }
      }
    }
    
    console.log('\n❌ No working models found.');
    console.log('\nTroubleshooting steps:');
    console.log('1. Verify your API key at: https://aistudio.google.com/app/apikey');
    console.log('2. Make sure the key has access to Gemini API');
    console.log('3. Check if billing needs to be set up (even for free tier)');
    console.log('4. Try creating a new API key');
    return null;
  } catch (error) {
    console.error('❌ Error testing models:', error.message);
    console.error('Full error:', error);
    return null;
  }
};

// Run if called directly
if (require.main === module) {
  testAvailableModels().then(model => {
    if (model) {
      console.log(`\n✅ Use this model: ${model}`);
    } else {
      console.log('\n❌ No working models found');
    }
    process.exit(0);
  });
}

module.exports = { testAvailableModels };



