# 🔧 Troubleshooting 500 Internal Server Error

## Quick Diagnosis Steps

### Step 1: Check Server Console

Look at your **server terminal/console** where you ran `npm run dev`. You should see detailed error messages there.

### Step 2: Test Configuration

Open in browser: **http://localhost:5000/api/test**

This will show you:
- ✅ Server status
- ✅ Database connection
- ✅ Gemini API key configuration
- ❌ Any errors

### Step 3: Check Common Issues

---

## 🔍 Common Causes & Solutions

### 1. MySQL Database Not Running

**Symptoms:**
- Error: "ECONNREFUSED" or "MySQL" in error message
- Database test fails

**Solution:**
```bash
# Start MySQL
# Option A: XAMPP Control Panel → Start MySQL
# Option B: Services → Start MySQL80
# Option C: net start MySQL80
```

**Verify:**
- Check XAMPP shows green status
- Or test: `mysql -u root -p`

---

### 2. Wrong MySQL Password

**Symptoms:**
- Error: "Access denied" or "MySQL" in error
- Database test fails

**Solution:**
1. Open `server/.env`
2. Update: `DB_PASSWORD=your_actual_password`
3. Restart server: `npm run dev`

---

### 3. Gemini API Key Issue

**Symptoms:**
- Error: "GEMINI_API_KEY" or "API key" in error
- Gemini test fails

**Solution:**
1. Check `server/.env` has:
   ```env
   GEMINI_API_KEY=AIzaSyC4BLtetcC1h9HgpuZq7fDQa4t80B9LGDg
   AI_PROVIDER=gemini
   ```
2. Make sure no extra spaces
3. Restart server after editing `.env`

**Verify:**
- Visit: http://localhost:5000/api/test
- Check "gemini" status

---

### 4. Missing Dependencies

**Symptoms:**
- Error: "Cannot find module" or "Module not found"

**Solution:**
```bash
cd server
npm install @google/generative-ai
npm install
cd ..
```

Or reinstall everything:
```bash
npm run install-all
```

---

### 5. Amazon Scraper Blocked

**Symptoms:**
- Error: "Failed to fetch product details" or "Amazon" in error
- Product fetch fails

**Solution:**
- Try a different ASIN: `B08N5WRWNW`
- Amazon might be blocking requests
- Wait a few minutes and try again
- Check internet connection

---

### 6. Port Already in Use

**Symptoms:**
- Error: "EADDRINUSE" or port conflict

**Solution:**
- Change `PORT=5001` in `server/.env`
- Or stop the process using port 5000

---

## 🛠️ Step-by-Step Fix

### 1. Check Server Logs

Look at your **server terminal** output. It should show:
```
Server is running on port 5000
Database initialized successfully
```

If you see errors, note them down.

### 2. Test Configuration

Visit: **http://localhost:5000/api/test**

Expected response:
```json
{
  "server": "OK",
  "database": "Connected",
  "gemini": "API Key configured",
  "errors": []
}
```

If you see errors, fix them:

**Database Error:**
- Start MySQL
- Check password in `.env`

**Gemini Error:**
- Check API key in `.env`
- Verify key starts with "AIza"

### 3. Check .env File

Open `server/.env` and verify:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password  ← Update this!
DB_NAME=amazon_optimizer

AI_PROVIDER=gemini
GEMINI_API_KEY=AIzaSyC4BLtetcC1h9HgpuZq7fDQa4t80B9LGDg  ← Should be here
```

### 4. Restart Server

After making changes:
1. Stop server (Ctrl+C)
2. Start again: `npm run dev`

---

## 📋 Diagnostic Checklist

Run through this checklist:

- [ ] **Server is running** (check terminal)
- [ ] **MySQL is running** (XAMPP or Services)
- [ ] **MySQL password correct** in `.env`
- [ ] **Gemini API key present** in `.env`
- [ ] **API key format correct** (starts with "AIza")
- [ ] **Dependencies installed** (`npm run install-all`)
- [ ] **Port 5000 available** (not in use)
- [ ] **Internet connection** working
- [ ] **Test endpoint works** (http://localhost:5000/api/test)

---

## 🔍 Detailed Error Messages

The improved error handling now shows specific errors:

### Database Error:
```
Database connection error: [error message]
Please check MySQL is running and credentials in server/.env are correct.
```

### Gemini API Error:
```
Gemini API key error: [error message]
Please check your GEMINI_API_KEY in server/.env file.
```

### Amazon Scraping Error:
```
Amazon scraping error: [error message]
The product might not be available or Amazon is blocking the request.
```

---

## 🚀 Quick Fix Commands

```bash
# 1. Check if MySQL is running
net start MySQL80

# 2. Test MySQL connection
mysql -u root -p

# 3. Reinstall dependencies
npm run install-all
cd server
npm install @google/generative-ai
cd ..

# 4. Check .env file
# Open server/.env and verify all settings

# 5. Restart server
npm run dev
```

---

## 📞 Still Having Issues?

1. **Check server console** - Look for detailed error messages
2. **Test endpoint** - Visit http://localhost:5000/api/test
3. **Check .env file** - Verify all settings
4. **Check MySQL** - Make sure it's running
5. **Check dependencies** - Reinstall if needed

---

## ✅ After Fixing

Once fixed, test again:
1. Go to: http://localhost:3000
2. Enter ASIN: `B08N5WRWNW`
3. Click "Optimize"
4. Should work now! 🎉

---

**The improved error handling will now show you exactly what's wrong!**




