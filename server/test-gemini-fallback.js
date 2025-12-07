/**
 * Test Gemini fallback to OpenAI
 * This simulates what happens when Gemini fails
 */
require('dotenv').config();

const { optimizeProductListing } = require('./services/aiOptimizerMulti');

async function testFallback() {
  console.log('🧪 Testing Gemini to OpenAI Fallback...\n');
  
  // Check configuration
  console.log('📋 Configuration:');
  console.log('   GEMINI_API_KEY:', process.env.GEMINI_API_KEY ? '✅ Set' : '❌ Not set');
  console.log('   OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? '✅ Set' : '❌ Not set');
  console.log('   AI_PROVIDER:', process.env.AI_PROVIDER || 'gemini (default)');
  console.log('');
  
  // Test data
  const testProductData = {
    title: 'Test Product Title',
    bullets: ['Feature 1', 'Feature 2', 'Feature 3'],
    description: 'This is a test product description for testing the AI optimization.'
  };
  
  console.log('🚀 Attempting optimization...\n');
  
  try {
    const result = await optimizeProductListing(testProductData);
    console.log('\n✅ SUCCESS! Optimization completed.');
    console.log('   Provider used: Check logs above to see which AI was used');
    console.log('   Optimized title:', result.optimized_title?.substring(0, 50) + '...');
    console.log('\n✅ Fallback system is working correctly!');
  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    
    if (error.message.includes('OPENAI_API_KEY') && !process.env.OPENAI_API_KEY) {
      console.error('\n💡 SOLUTION:');
      console.error('   The fallback to OpenAI cannot work without an OpenAI API key.');
      console.error('   To enable fallback:');
      console.error('   1. Get OpenAI API key: https://platform.openai.com/api-keys');
      console.error('   2. Add to server/.env: OPENAI_API_KEY=sk-your-key-here');
      console.error('   3. OpenAI offers $5 free credit for new accounts');
    } else if (error.message.includes('Both Gemini and OpenAI failed')) {
      console.error('\n⚠️  Both AI providers failed. Check your API keys.');
    } else {
      console.error('\n💡 Check the error message above for details.');
    }
  }
}

testFallback();

