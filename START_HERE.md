# 🎯 START HERE - Complete Setup Guide

## 📋 What You Need (2 Things)

1. ✅ **MySQL** - Database (FREE)
2. ✅ **OpenAI API Key** - AI service (FREE $5 credit to start)

---

## 🗺️ Quick Navigation

**Don't have MySQL?** → Read: `MYSQL_SETUP.md`
**Don't have OpenAI API key?** → Read: `OPENAI_SETUP.md`
**Have both?** → Skip to "Configure & Run" below

---

## Part 1: Get MySQL ⏱️ 10-15 minutes

### Easiest Method: XAMPP (Recommended for Beginners)

1. **Download:** https://www.apachefriends.org/download.html
2. **Install:** Run installer, select MySQL
3. **Start:** Open XAMPP Control Panel → Start MySQL
4. **Set Password (Optional):**
   - Open: http://localhost/phpmyadmin
   - User accounts → root → Change password
   - Or leave empty (for testing)

**Your MySQL Info:**
- Host: `localhost`
- User: `root`
- Password: `[the one you set, or empty]`

**📖 Detailed Guide:** See `MYSQL_SETUP.md`

---

## Part 2: Get OpenAI API Key ⏱️ 5 minutes

### Quick Steps:

1. **Sign Up:** https://platform.openai.com/
   - Use email or Google/Microsoft account

2. **Add Payment Method:**
   - Go to: https://platform.openai.com/account/billing
   - Add credit/debit card
   - **You get $5 free credit!**

3. **Create API Key:**
   - Go to: https://platform.openai.com/api-keys
   - Click "Create new secret key"
   - **Copy it immediately!** (starts with `sk-`)

**Your OpenAI Info:**
- API Key: `sk-proj-abc123...` (your actual key)

**📖 Detailed Guide:** See `OPENAI_SETUP.md`

---

## Part 3: Configure & Run ⏱️ 2 minutes

### Step 1: Edit `server/.env`

Open `server/.env` file and update:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YourMySQLPassword        ← Change this
DB_NAME=amazon_optimizer
OPENAI_API_KEY=sk-proj-abc123...    ← Change this
```

**Replace:**
- `YourMySQLPassword` → Your MySQL password (or leave empty if no password)
- `sk-proj-abc123...` → Your OpenAI API key

### Step 2: Install Dependencies

```bash
npm run install-all
```

### Step 3: Run the Project

```bash
npm run dev
```

### Step 4: Open Browser

Go to: **http://localhost:3000**

---

## ✅ Checklist

Before running, make sure:

- [ ] MySQL is installed and running
- [ ] I know my MySQL password (or using no password)
- [ ] OpenAI account created
- [ ] Payment method added to OpenAI
- [ ] API key created and copied
- [ ] `server/.env` file edited with both credentials
- [ ] Dependencies installed (`npm run install-all`)
- [ ] Ready to run `npm run dev`

---

## 🆘 Need Help?

| Issue | Solution |
|-------|----------|
| Don't have MySQL | Read `MYSQL_SETUP.md` |
| Don't have OpenAI key | Read `OPENAI_SETUP.md` |
| MySQL connection error | Check password in `.env`, verify MySQL is running |
| OpenAI API error | Verify API key in `.env`, check you have credits |
| Can't install dependencies | Make sure Node.js is installed |
| Port already in use | Change PORT in `.env` to another number |

---

## 📚 All Guides

1. **START_HERE.md** ← You are here
2. **MYSQL_SETUP.md** - Complete MySQL installation guide
3. **OPENAI_SETUP.md** - Complete OpenAI API key guide
4. **GET_STARTED.md** - Overview of both
5. **SETUP_GUIDE.md** - Detailed setup instructions
6. **CONFIGURATION.md** - Configuration details
7. **README.md** - Full project documentation

---

## 🚀 Quick Start (If You Have Everything)

```bash
# 1. Edit server/.env with your credentials

# 2. Install dependencies
npm run install-all

# 3. Run the app
npm run dev

# 4. Open http://localhost:3000
```

---

**That's it! Follow the guides above to get MySQL and OpenAI set up, then configure and run!** 🎉

