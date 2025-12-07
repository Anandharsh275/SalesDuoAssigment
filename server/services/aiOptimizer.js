const OpenAI = require('openai');
require('dotenv').config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Optimizes Amazon product listing using OpenAI
 * Uses GPT-3.5-turbo (cost-effective) with fallback to GPT-4
 */
const optimizeProductListing = async (productData) => {
  try {
    // Validate API key
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not set in environment variables');
    }

    if (!process.env.OPENAI_API_KEY.startsWith('sk-')) {
      throw new Error('Invalid OPENAI_API_KEY format. Key should start with "sk-"');
    }

    const { title, bullets, description } = productData;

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

Return your response in the following JSON format:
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
- Keep the tone professional and trustworthy`;

    // Use GPT-3.5-turbo first (most cost-effective, works with free tier)
    // Fallback to GPT-4 if 3.5 is not available
    let completion;
    try {
      completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert Amazon product listing optimizer. Always respond with valid JSON only."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      });
      console.log('✅ Using GPT-3.5-turbo (cost-effective model)');
    } catch (modelError) {
      // Fallback to GPT-4 if GPT-3.5 is not available
      console.log('⚠️  GPT-3.5-turbo not available, trying GPT-4-turbo');
      try {
        completion = await openai.chat.completions.create({
          model: "gpt-4-turbo-preview",
          messages: [
            {
              role: "system",
              content: "You are an expert Amazon product listing optimizer. Always respond with valid JSON only."
            },
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 2000
        });
        console.log('✅ Using GPT-4-turbo as fallback');
      } catch (gpt4Error) {
        throw new Error(`OpenAI API error: ${modelError.message}. GPT-4 fallback also failed: ${gpt4Error.message}`);
      }
    }

    const responseText = completion.choices[0].message.content.trim();
    
    // Extract JSON from response (in case there's extra text)
    let jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from AI');
    }

    const optimized = JSON.parse(jsonMatch[0]);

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
    
    const errorMsg = error?.message || 'Unknown error';
    const errorString = String(errorMsg).toLowerCase();
    
    // Provide more specific error messages
    if (errorString.includes('api_key') || errorString.includes('401') || errorString.includes('403') || 
        error?.status === 401 || error?.status === 403) {
      throw new Error('Invalid or missing OpenAI API key. Please check your OPENAI_API_KEY in server/.env file. Get a key from https://platform.openai.com/api-keys');
    } else if (errorString.includes('quota') || errorString.includes('rate limit') || errorString.includes('429') || 
               error?.status === 429) {
      throw new Error('OpenAI API rate limit exceeded. Please try again later or check your usage limits.');
    } else if (errorString.includes('insufficient_quota') || errorString.includes('billing')) {
      throw new Error('OpenAI API quota exceeded. Please add credits to your OpenAI account at https://platform.openai.com/account/billing');
    } else if (errorString.includes('model') && errorString.includes('not found')) {
      throw new Error('OpenAI model not available. Please check your API key has access to the requested model.');
    }
    
    throw new Error(`Failed to optimize product listing with OpenAI: ${errorMsg}`);
  }
};

module.exports = {
  optimizeProductListing
};

