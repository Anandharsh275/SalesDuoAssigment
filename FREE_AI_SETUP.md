# 🆓 Use FREE AI Instead of Paid OpenAI

## Quick Answer

**Yes! You can use Google Gemini which is 100% FREE!**

No credit card required, no payment needed!

---

## 🎯 Two Options

### Option 1: Google Gemini (FREE) ⭐ Recommended

- ✅ **100% FREE** - No credit card needed
- ✅ **No payment required**
- ✅ **60 requests per minute** (free tier)
- ✅ **High quality results**

**Setup:** See `GEMINI_FREE_SETUP.md`

### Option 2: OpenAI (Paid, but $5 free credit)

- 💰 Requires credit card
- 💰 $5 free credit when you sign up
- 💰 Then pay per use (~$0.01-0.05 per optimization)

**Setup:** See `OPENAI_SETUP.md`

---

## 🚀 Quick Setup for FREE Gemini

### Step 1: Get FREE API Key

1. Go to: https://aistudio.google.com/app/apikey
2. Sign in with Google (free Gmail account)
3. Click "Create API key"
4. Copy your key (starts with `AIzaSy`)

### Step 2: Update `server/.env`

Add these lines:

```env
AI_PROVIDER=gemini
GEMINI_API_KEY=AIzaSyAbc123Def456Ghi789Jkl012Mno345Pqr678
```

(Replace with your actual key!)

### Step 3: Install Package

```bash
cd server
npm install @google/generative-ai
cd ..
```

### Step 4: Run Project

```bash
npm run dev
```

**That's it! You're using FREE AI!** 🎉

---

## 📝 Complete .env Example (FREE Setup)

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=amazon_optimizer

# FREE AI - No payment required!
AI_PROVIDER=gemini
GEMINI_API_KEY=AIzaSyAbc123Def456Ghi789Jkl012Mno345Pqr678
```

---

## 🔄 How to Switch

The code automatically detects which AI to use based on `AI_PROVIDER` in `.env`:

**For FREE Gemini:**
```env
AI_PROVIDER=gemini
GEMINI_API_KEY=your_key
```

**For OpenAI (if you want to use it later):**
```env
AI_PROVIDER=openai
OPENAI_API_KEY=your_key
```

---

## ✅ What Changed in the Code

I've updated the project to support both:

1. **`server/services/aiOptimizer.js`** - OpenAI (original)
2. **`server/services/aiOptimizerGemini.js`** - Gemini (NEW, FREE)
3. **`server/services/aiOptimizerMulti.js`** - Auto-selects based on `.env` (NEW)

The routes now use the multi-provider optimizer, so it automatically uses whichever you configure!

---

## 🎯 Summary

**To use FREE AI:**

1. Get Gemini API key: https://aistudio.google.com/app/apikey
2. Add to `server/.env`: `GEMINI_API_KEY=your_key` and `AI_PROVIDER=gemini`
3. Install: `cd server && npm install @google/generative-ai`
4. Run: `npm run dev`

**No payment, no credit card, completely FREE!** 🎊

---

## 📚 Detailed Guides

- **Gemini Setup:** `GEMINI_FREE_SETUP.md` (Complete guide)
- **OpenAI Setup:** `OPENAI_SETUP.md` (If you want paid option)

---

**Start with FREE Gemini - it's perfect for this project!** 🚀

