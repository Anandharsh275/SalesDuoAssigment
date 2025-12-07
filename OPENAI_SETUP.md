# 🤖 OpenAI API Key Setup - Complete Guide

## 🎯 What You Need

1. An email address (Gmail, Outlook, etc.)
2. A credit/debit card (for verification - you get $5 free credit!)
3. 5 minutes of your time

---

## 📝 Step-by-Step Guide

### Step 1: Create OpenAI Account

1. **Go to OpenAI Platform:**
   - Visit: https://platform.openai.com/
   - Click **"Sign up"** button (top right)

2. **Sign Up Options:**
   - **Option A:** Use email
     - Enter your email
     - Create a password
     - Verify email (check inbox)
   - **Option B:** Use Google/Microsoft account
     - Click "Continue with Google" or "Continue with Microsoft"
     - Sign in with your account

3. **Complete Registration:**
   - Enter your name
   - Verify phone number (for security)
   - Accept terms and conditions

### Step 2: Add Payment Method

**Why?** OpenAI requires a payment method, but:
- ✅ You get **$5 free credit** immediately
- ✅ You only pay for what you use
- ✅ Very cheap: ~$0.01-0.05 per product optimization
- ✅ You can set spending limits

1. **Go to Billing:**
   - After signing up, you'll be prompted
   - Or go to: https://platform.openai.com/account/billing

2. **Add Payment Method:**
   - Click **"Add payment method"**
   - Enter your credit/debit card details
   - Enter billing address
   - Click **"Save"**

3. **Verify:**
   - You should see **"$5.00 free credit"** or similar
   - Your card is saved for future use

### Step 3: Create API Key

1. **Go to API Keys Page:**
   - Visit: https://platform.openai.com/api-keys
   - Or: Dashboard → API keys (left sidebar)

2. **Create New Key:**
   - Click **"Create new secret key"** button
   - Give it a name (e.g., "Amazon Product Optimizer")
   - Click **"Create secret key"**

3. **⚠️ IMPORTANT - Copy the Key:**
   - A popup will show your API key
   - It starts with `sk-` followed by random characters
   - **COPY IT IMMEDIATELY!**
   - **You won't be able to see it again!**
   - Example: `sk-proj-abc123def456ghi789jkl012mno345pqr678`

4. **Save the Key:**
   - Paste it somewhere safe (temporarily)
   - Or directly paste into `server/.env` file

### Step 4: Add Key to Your Project

1. **Open `server/.env` file:**
   - Location: `server/.env`
   - Open in Notepad, VS Code, or any text editor

2. **Find this line:**
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. **Replace with your key:**
   ```env
   OPENAI_API_KEY=sk-proj-abc123def456ghi789jkl012mno345pqr678
   ```
   (Use your actual key, not this example!)

4. **Save the file**

### Step 5: Verify It Works

1. **Run your project:**
   ```bash
   npm run dev
   ```

2. **Test optimization:**
   - Go to http://localhost:3000
   - Enter an ASIN (e.g., B08N5WRWNW)
   - Click "Optimize"
   - If it works, your API key is correct! ✅

---

## 💰 Pricing & Costs

### How Much Does It Cost?

**GPT-3.5-turbo (Cheaper):**
- Input: ~$0.0015 per 1,000 tokens
- Output: ~$0.002 per 1,000 tokens
- **One product optimization: ~$0.01-0.02**

**GPT-4 (Better Quality):**
- Input: ~$0.03 per 1,000 tokens
- Output: ~$0.06 per 1,000 tokens
- **One product optimization: ~$0.03-0.05**

### Free Credit:
- **$5 free credit** when you sign up
- With $5, you can optimize **100-500 products**!

### Set Spending Limits:
1. Go to: https://platform.openai.com/account/billing/limits
2. Set **"Hard limit"** (e.g., $10/month)
3. You'll get notified before reaching limit

---

## 🔒 Security Best Practices

1. **Never Share Your API Key:**
   - Don't commit `.env` to Git (already in `.gitignore`)
   - Don't share it publicly
   - If exposed, delete and create a new one

2. **Use Different Keys for Different Projects:**
   - Create separate keys for each project
   - Easier to track usage and revoke if needed

3. **Monitor Usage:**
   - Check usage at: https://platform.openai.com/usage
   - Set up alerts for unusual activity

---

## 🚨 Troubleshooting

### "Invalid API key"
**Solutions:**
- Check for extra spaces in `.env` file
- Make sure key starts with `sk-`
- Verify key is copied completely
- Check if key is active in OpenAI dashboard

### "Insufficient quota"
**Solutions:**
- Add payment method (if not added)
- Check billing: https://platform.openai.com/account/billing
- Verify you have credits/balance

### "API key not found"
**Solutions:**
- Make sure `.env` file is in `server/` folder
- Check file name is exactly `.env` (not `.env.txt`)
- Restart server after editing `.env`

### "Rate limit exceeded"
**Solutions:**
- You're making too many requests too quickly
- Wait a few minutes and try again
- Check your usage limits

---

## 📊 Check Your Usage

1. **View Usage:**
   - Go to: https://platform.openai.com/usage
   - See tokens used, costs, etc.

2. **View Billing:**
   - Go to: https://platform.openai.com/account/billing
   - See current balance, payment method, etc.

3. **View API Keys:**
   - Go to: https://platform.openai.com/api-keys
   - See all your keys, create new ones, revoke old ones

---

## 🔄 Create Multiple Keys

If you need multiple keys:

1. Go to: https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Give it a descriptive name
4. Copy and save it
5. Use different keys for different projects

---

## ❌ Revoke/Delete a Key

If your key is compromised:

1. Go to: https://platform.openai.com/api-keys
2. Find the key you want to revoke
3. Click the **trash icon** or **"Revoke"** button
4. Confirm deletion
5. Create a new key

---

## ✅ Quick Checklist

- [ ] Account created at platform.openai.com
- [ ] Email verified
- [ ] Payment method added
- [ ] $5 free credit visible
- [ ] API key created and copied
- [ ] API key added to `server/.env`
- [ ] Tested and working!

---

## 🆘 Need Help?

- **OpenAI Support:** https://help.openai.com/
- **Documentation:** https://platform.openai.com/docs
- **Community:** https://community.openai.com/

---

## 💡 Pro Tips

1. **Start with GPT-3.5-turbo:**
   - Cheaper and still very good
   - Can switch to GPT-4 later if needed

2. **Monitor Usage:**
   - Check usage regularly
   - Set spending alerts

3. **Test First:**
   - Try with one product first
   - Verify everything works
   - Then optimize more

4. **Keep Keys Safe:**
   - Never commit to Git
   - Use environment variables
   - Rotate keys periodically

---

**Once you have your API key, add it to `server/.env` and you're ready to go!** 🚀

