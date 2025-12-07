# 📦 Amazon Product Advertising API (PA-API) Setup - LEGAL METHOD

## ⚖️ Why Use PA-API?

**Web scraping Amazon is against their Terms of Service!**

✅ **PA-API is the LEGAL and OFFICIAL way** to get Amazon product data
✅ **Free to use** (with Amazon Associates account)
✅ **Reliable and fast**
✅ **Compliant with Amazon's policies**

---

## 🎯 Step-by-Step Setup

### Step 1: Create Amazon Associates Account

1. **Go to Amazon Associates:**
   - Visit: https://affiliate-program.amazon.com/
   - Click **"Join Now for Free"**

2. **Sign In or Create Account:**
   - Use your Amazon account (or create one)
   - Complete the registration

3. **Complete Application:**
   - Fill in your website/blog (required)
   - Add payment information
   - Wait for approval (usually 1-2 days)

**Note:** You need an approved Associates account to use PA-API.

---

### Step 2: Get PA-API Credentials

1. **Go to Associates Central:**
   - Visit: https://affiliate-program.amazon.com/assoc_credentials/home
   - Sign in with your Associates account

2. **Create Access Key:**
   - Click **"Create Access Key"**
   - Copy the following:
     - **Access Key ID**
     - **Secret Access Key**
     - **Partner Tag** (also called Associate Tag)

3. **Save Credentials:**
   - ⚠️ **Save Secret Access Key immediately!** You won't see it again
   - Keep these credentials secure

---

### Step 3: Add Credentials to Project

1. **Open `server/.env` file**

2. **Add these lines:**
   ```env
   # Amazon Product Advertising API (PA-API) - LEGAL METHOD
   AWS_ACCESS_KEY_ID=your_access_key_id_here
   AWS_SECRET_ACCESS_KEY=your_secret_access_key_here
   AWS_PARTNER_TAG=your_partner_tag_here
   AWS_REGION=us-east-1
   ```

3. **Replace with your actual credentials:**
   ```env
   AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
   AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
   AWS_PARTNER_TAG=yourstore-20
   AWS_REGION=us-east-1
   ```

4. **Save the file**

---

### Step 4: Update Code to Use PA-API

The code will automatically use PA-API if credentials are set, otherwise it will fall back to scraping (not recommended).

---

## 📋 Complete .env Example

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=amazon_optimizer

# AI Configuration
AI_PROVIDER=gemini
GEMINI_API_KEY=AIzaSyC4BLtetcC1h9HgpuZq7fDQa4t80B9LGDg

# Amazon Product Advertising API (PA-API) - LEGAL METHOD
AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key
AWS_PARTNER_TAG=your_partner_tag
AWS_REGION=us-east-1
```

---

## ✅ Verification

1. **Check credentials are set:**
   - Visit: http://localhost:5000/api/test
   - Should show Amazon API status

2. **Test with ASIN:**
   - Use: `B08N5WRWNW`
   - Should fetch product details successfully

---

## 🆘 Troubleshooting

### "Amazon Associates account not approved"
**Solution:**
- Wait for approval (1-2 days)
- Make sure your website is active
- Complete all required information

### "Invalid credentials"
**Solution:**
- Double-check credentials in `.env`
- Make sure no extra spaces
- Verify Partner Tag is correct

### "Access denied"
**Solution:**
- Check your Associates account is active
- Verify credentials are correct
- Make sure you're using the right region

---

## 💰 Cost

**PA-API is FREE!** ✅

- No cost to use
- No per-request fees
- You only earn commissions on sales (if you make any)

---

## 📚 Resources

- **Amazon Associates:** https://affiliate-program.amazon.com/
- **PA-API Documentation:** https://webservices.amazon.com/paapi5/documentation/
- **Get Credentials:** https://affiliate-program.amazon.com/assoc_credentials/home

---

## ⚠️ Important Notes

1. **Associates Account Required:**
   - You must have an approved Amazon Associates account
   - Approval usually takes 1-2 days

2. **Website Required:**
   - Amazon requires a website/blog for Associates account
   - Can be a simple blog or portfolio site

3. **Compliance:**
   - Follow Amazon's API usage guidelines
   - Don't exceed rate limits
   - Use data responsibly

---

## 🎯 Alternative: Use Mock Data (For Testing)

If you can't get PA-API credentials right now, I can create a version that uses sample data for testing the UI.

---

**Once you have PA-API credentials, add them to `.env` and the app will use the legal method automatically!** ✅




