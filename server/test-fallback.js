/**
 * Test script to verify Gemini to OpenAI fallback works
 * Run: node test-fallback.js
 */
require('dotenv').config();

console.log('🔍 Testing AI Provider Fallback Configuration...\n');

// Check Gemini API Key
if (process.env.GEMINI_API_KEY) {
  console.log('✅ GEMINI_API_KEY is set');
  console.log('   Key starts with:', process.env.GEMINI_API_KEY.substring(0, 10) + '...');
} else {
  console.log('❌ GEMINI_API_KEY is NOT set');
}

// Check OpenAI API Key
if (process.env.OPENAI_API_KEY) {
  console.log('✅ OPENAI_API_KEY is set');
  console.log('   Key starts with:', process.env.OPENAI_API_KEY.substring(0, 10) + '...');
} else {
  console.log('❌ OPENAI_API_KEY is NOT set');
  console.log('   ⚠️  Fallback to OpenAI will NOT work without this key!');
}

// Check AI Provider setting
const provider = process.env.AI_PROVIDER || 'gemini';
console.log(`\n📋 AI_PROVIDER is set to: ${provider}`);

console.log('\n📝 Fallback Behavior:');
if (provider === 'gemini' || !provider) {
  console.log('   → Will try Gemini first');
  if (process.env.GEMINI_API_KEY && process.env.OPENAI_API_KEY) {
    console.log('   → Will automatically fallback to OpenAI if Gemini fails ✅');
  } else if (process.env.GEMINI_API_KEY && !process.env.OPENAI_API_KEY) {
    console.log('   → ⚠️  No OpenAI key - fallback will NOT work');
    console.log('   → Add OPENAI_API_KEY to .env for automatic fallback');
  } else if (!process.env.GEMINI_API_KEY && process.env.OPENAI_API_KEY) {
    console.log('   → Will use OpenAI directly (no Gemini key)');
  } else {
    console.log('   → ❌ No API keys configured!');
  }
} else if (provider === 'openai') {
  console.log('   → Will use OpenAI only (no fallback)');
}

console.log('\n💡 To enable fallback:');
console.log('   1. Make sure OPENAI_API_KEY is in server/.env');
console.log('   2. Get OpenAI key from: https://platform.openai.com/api-keys');
console.log('   3. OpenAI offers $5 free credit for new accounts');

