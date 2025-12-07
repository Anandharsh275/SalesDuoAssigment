# 🆓 FREE AI Setup - Google Gemini (No Payment Required!)

## 🎯 Why Gemini?

- ✅ **100% FREE** - No credit card required!
- ✅ **Generous free tier** - 60 requests per minute
- ✅ **High quality** - Google's advanced AI model
- ✅ **Easy setup** - Just need a Google account

---

## 📝 Step-by-Step: Get FREE Gemini API Key

### Step 1: Sign In with Google

1. **Go to Google AI Studio:**
   - Visit: https://makersuite.google.com/app/apikey
   - Or: https://aistudio.google.com/app/apikey

2. **Sign In:**
   - Click "Sign in" or "Get API key"
   - Use your Google account (Gmail)
   - If you don't have one, create a free Gmail account

### Step 2: Create API Key

1. **Click "Create API Key"**
   - You'll see a button to create a new API key
   - Click it

2. **Select Project:**
   - Choose "Create API key in new project" (recommended)
   - Or select an existing project
   - Click "Create API key in new project"

3. **Copy Your Key:**
   - Your API key will appear
   - It looks like: `AIzaSyAbc123Def456Ghi789Jkl012Mno345Pqr678`
   - **Copy it immediately!**
   - You can see it again later, but it's easier to copy now

### Step 3: Add to Your Project

1. **Open `server/.env` file**

2. **Add these lines:**
   ```env
   AI_PROVIDER=gemini
   GEMINI_API_KEY=AIzaSyAbc123Def456Ghi789Jkl012Mno345Pqr678
   ```
   (Replace with your actual key!)

3. **If you want to use OpenAI instead, use:**
   ```env
   AI_PROVIDER=openai
   OPENAI_API_KEY=sk-proj-...
   ```

4. **Save the file**

---

## ✅ Complete .env Example (Using Gemini - FREE)

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=amazon_optimizer

# Use Gemini (FREE) - No payment required!
AI_PROVIDER=gemini
GEMINI_API_KEY=AIzaSyAbc123Def456Ghi789Jkl012Mno345Pqr678

# Or use OpenAI (paid, but has $5 free credit)
# AI_PROVIDER=openai
# OPENAI_API_KEY=sk-proj-abc123...
```

---

## 🚀 Install Gemini Package

Run this command to install the Gemini SDK:

```bash
cd server
npm install @google/generative-ai
cd ..
```

Or install all dependencies:

```bash
npm run install-all
```

---

## 🎯 Switch Between AI Providers

You can easily switch between providers by changing `AI_PROVIDER` in `.env`:

**For Gemini (FREE):**
```env
AI_PROVIDER=gemini
GEMINI_API_KEY=your_gemini_key
```

**For OpenAI (Paid, but $5 free credit):**
```env
AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_key
```

The code automatically uses the provider you specify!

---

## 💰 Gemini Free Tier Limits

- **60 requests per minute** (more than enough for testing)
- **1,500 requests per day** (plenty for personal use)
- **No credit card required**
- **No payment method needed**

**For production/higher limits:**
- You can upgrade to paid tier if needed
- But free tier is perfect for this project!

---

## 🔍 Verify It Works

1. **Make sure you have:**
   - ✅ Gemini API key in `server/.env`
   - ✅ `AI_PROVIDER=gemini` in `server/.env`
   - ✅ Installed package: `npm install @google/generative-ai`

2. **Run the project:**
   ```bash
   npm run dev
   ```

3. **Test it:**
   - Go to http://localhost:3000
   - Enter an ASIN
   - Click "Optimize"
   - If it works, you're all set! ✅

---

## 🆘 Troubleshooting

### "Invalid API key"
- Check you copied the full key (starts with `AIzaSy`)
- Make sure no extra spaces in `.env`
- Verify key is active at https://aistudio.google.com/app/apikey

### "Module not found: @google/generative-ai"
- Run: `cd server && npm install @google/generative-ai`
- Or: `npm run install-all`

### "AI_PROVIDER not set"
- Add `AI_PROVIDER=gemini` to `server/.env`
- Default is 'gemini' if not set

---

## 📊 Comparison: Gemini vs OpenAI

| Feature | Gemini (FREE) | OpenAI |
|---------|---------------|--------|
| **Cost** | 🆓 FREE | 💰 Paid ($5 free credit) |
| **Credit Card** | ❌ Not required | ✅ Required |
| **Free Tier** | 60 req/min, 1500/day | $5 credit |
| **Quality** | ⭐⭐⭐⭐ Excellent | ⭐⭐⭐⭐⭐ Excellent |
| **Setup** | ⭐⭐⭐ Very Easy | ⭐⭐⭐ Easy |

**Recommendation:** Start with Gemini (FREE), switch to OpenAI if you need more features later!

---

## 🎉 That's It!

You now have a **completely FREE** AI solution for your project!

1. Get Gemini API key (free, no card needed)
2. Add to `server/.env`
3. Install package: `npm install @google/generative-ai`
4. Run: `npm run dev`
5. Enjoy! 🚀

---

## 📚 More Info

- **Gemini API Docs:** https://ai.google.dev/docs
- **Google AI Studio:** https://aistudio.google.com/
- **API Key Management:** https://aistudio.google.com/app/apikey

---

**No payment, no credit card, just free AI!** 🎊

