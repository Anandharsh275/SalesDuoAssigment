# 🚀 How to Run the Project - Complete Guide

## ✅ Prerequisites Check

**Node.js:** ✅ Installed (v24.11.1)  
**MySQL:** Need to verify  
**Project:** Ready at `C:\Users\hp\Desktop\Amazonpro`

---

## 📝 Step-by-Step Instructions

### **STEP 1: Install All Dependencies** ⏱️ 2-5 minutes

Open terminal/PowerShell in project root and run:

```bash
npm run install-all
```

**What this does:**
- Installs root package dependencies
- Installs all server dependencies (Express, MySQL, AI SDKs)
- Installs all client dependencies (React, etc.)

**Wait for:** All packages to download and install

---

### **STEP 2: Install Gemini AI Package** ⏱️ 30 seconds

```bash
cd server
npm install @google/generative-ai
cd ..
```

**What this does:**
- Installs Google Gemini AI SDK for free AI optimization

**Wait for:** Package installation to complete

---

### **STEP 3: Configure Environment File** ⏱️ 1 minute

1. **Open:** `server/.env` file in any text editor

2. **Update MySQL password:**
   ```env
   DB_PASSWORD=your_actual_mysql_password
   ```
   Replace `your_password` with your real MySQL password

3. **Verify Gemini key is there:**
   ```env
   GEMINI_API_KEY=AIzaSyC4BLtetcC1h9HgpuZq7fDQa4t80B9LGDg
   ```
   ✅ Already configured!

4. **Save the file**

---

### **STEP 4: Start MySQL Database** ⏱️ 30 seconds

**Choose one method:**

#### Method A: XAMPP (Easiest)
1. Open **XAMPP Control Panel**
2. Click **"Start"** button next to **MySQL**
3. Wait for status to turn **green** ✅

#### Method B: Windows Services
1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Find **"MySQL80"** or **"MySQL"**
4. Right-click → **Start**

#### Method C: Command Line
```bash
net start MySQL80
```

**Verify MySQL is running:**
- XAMPP: Green status ✅
- Services: Status shows "Running"
- Command: No error message

---

### **STEP 5: Run the Project** ⏱️ 10 seconds

From project root (`C:\Users\hp\Desktop\Amazonpro`):

```bash
npm run dev
```

**What this does:**
- Starts backend server on port 5000
- Starts frontend React app on port 3000
- Opens browser automatically (usually)

**You should see:**
```
Server is running on port 5000
Database initialized successfully
Compiled successfully!
```

---

### **STEP 6: Access the Application** ⏱️ Instant

1. **Open browser** (if not opened automatically)
2. **Go to:** http://localhost:3000
3. **You should see:** Amazon Product Optimizer interface

---

### **STEP 7: Test It!** ⏱️ 1-2 minutes

1. **Enter an ASIN:** `B08N5WRWNW` (or any Amazon ASIN)
2. **Click "Optimize"**
3. **Wait:** 
   - Fetches product from Amazon (~5-10 seconds)
   - Optimizes with AI (~10-20 seconds)
4. **View results:** Side-by-side comparison appears!

---

## 🎯 Complete Command Sequence

Copy and paste these commands one by one:

```bash
# 1. Go to project root
cd C:\Users\hp\Desktop\Amazonpro

# 2. Install all dependencies
npm run install-all

# 3. Install Gemini package
cd server
npm install @google/generative-ai
cd ..

# 4. (Start MySQL from XAMPP or Services - see Step 4)

# 5. Run the project
npm run dev
```

---

## ✅ Pre-Run Checklist

Before running `npm run dev`, make sure:

- [ ] **Dependencies installed** (`npm run install-all` completed)
- [ ] **Gemini package installed** (`@google/generative-ai` installed)
- [ ] **MySQL is running** (XAMPP or Services)
- [ ] **`.env` file configured** (MySQL password updated)
- [ ] **Gemini API key** in `.env` (already there ✅)
- [ ] **No port conflicts** (ports 3000 and 5000 available)

---

## 📊 What Runs When You Execute `npm run dev`

```
┌─────────────────────────────────────┐
│  npm run dev                        │
│                                     │
│  ┌──────────────┐  ┌──────────────┐ │
│  │   Backend    │  │   Frontend   │ │
│  │   Server     │  │   React App  │ │
│  │              │  │              │ │
│  │ Port: 5000   │  │ Port: 3000   │ │
│  │ http://      │  │ http://      │ │
│  │ localhost:   │  │ localhost:   │ │
│  │ 5000         │  │ 3000         │ │
│  └──────────────┘  └──────────────┘ │
│                                     │
│  ✓ Express API                     │
│  ✓ MySQL Database                   │
│  ✓ Gemini AI                        │
│  ✓ React UI                         │
└─────────────────────────────────────┘
```

---

## 🆘 Common Issues & Solutions

### Issue: "npm run install-all" fails
**Solution:**
- Make sure you're in project root
- Try: `npm install` then `cd server && npm install && cd ../client && npm install`

### Issue: "Module not found: @google/generative-ai"
**Solution:**
```bash
cd server
npm install @google/generative-ai
cd ..
```

### Issue: "Cannot connect to MySQL"
**Solution:**
- Check MySQL is running (XAMPP or Services)
- Verify password in `server/.env`
- Test connection: `mysql -u root -p`

### Issue: "Port 5000 already in use"
**Solution:**
- Change `PORT=5001` in `server/.env`
- Or stop the process using port 5000

### Issue: "Port 3000 already in use"
**Solution:**
- React will automatically use port 3001
- Or stop the process using port 3000

---

## 🎉 Success Indicators

You'll know everything is working when:

✅ **Terminal shows:**
```
Server is running on port 5000
Database initialized successfully
Compiled successfully!
```

✅ **Browser shows:**
- Amazon Product Optimizer interface
- "Enter Amazon ASIN" input field
- "Optimize" button

✅ **Test works:**
- Enter ASIN → Click Optimize → See results!

---

## 📚 Files Created

I've created these guides for you:

1. **`STEP_BY_STEP_RUN.md`** - Detailed step-by-step guide
2. **`QUICK_RUN.txt`** - Quick reference commands
3. **`RUN_PROJECT.md`** - This file (complete guide)

---

## 🚀 Quick Start (TL;DR)

```bash
# 1. Install everything
npm run install-all

# 2. Install Gemini
cd server && npm install @google/generative-ai && cd ..

# 3. Start MySQL (XAMPP or Services)

# 4. Run project
npm run dev

# 5. Open http://localhost:3000
```

---

**That's it! Follow these steps and your project will be running!** 🎊




