# 🚀 Complete Step-by-Step Guide to Run the Project

## 📋 Prerequisites Checklist

Before starting, make sure you have:
- [ ] Node.js installed (v14 or higher)
- [ ] MySQL installed and running
- [ ] Text editor (VS Code, Notepad++, etc.)

---

## Step 1: Install Node.js Dependencies

### 1.1 Install Root Dependencies

Open terminal in project root (`C:\Users\hp\Desktop\Amazonpro`) and run:

```bash
npm install
```

This installs the root package dependencies (like `concurrently` for running both server and client together).

### 1.2 Install Server Dependencies

```bash
cd server
npm install
cd ..
```

This installs:
- Express.js
- MySQL2
- Axios
- Cheerio
- Google Generative AI (Gemini)
- OpenAI (optional)
- Other server dependencies

### 1.3 Install Client Dependencies

```bash
cd client
npm install
cd ..
```

This installs:
- React
- React DOM
- Axios
- React Router
- Other frontend dependencies

### 1.4 Quick Install (All at Once)

Or run this single command to install everything:

```bash
npm run install-all
```

---

## Step 2: Configure Environment Variables

### 2.1 Open `.env` File

Navigate to: `server/.env`

### 2.2 Update Configuration

Make sure your `.env` file has:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_NAME=amazon_optimizer

# Using FREE Gemini AI
AI_PROVIDER=gemini
GEMINI_API_KEY=AIzaSyC4BLtetcC1h9HgpuZq7fDQa4t80B9LGDg
```

**Important:** Replace `your_actual_mysql_password` with your real MySQL password!

---

## Step 3: Start MySQL Database

### Option A: Using XAMPP

1. Open **XAMPP Control Panel**
2. Click **"Start"** next to **MySQL**
3. Wait until status turns **green** ✅

### Option B: Using MySQL Service

1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Find **"MySQL80"** or **"MySQL"**
4. Right-click → **Start**

### Option C: Using Command Line

```bash
net start MySQL80
```

### Verify MySQL is Running

Test connection:
```bash
mysql -u root -p
```
Enter your password. If it connects, MySQL is running! ✅

---

## Step 4: Install Gemini Package (If Not Already Installed)

```bash
cd server
npm install @google/generative-ai
cd ..
```

This installs the Google Gemini AI SDK.

---

## Step 5: Run the Project

### Option 1: Run Both Together (Recommended) ⭐

From project root (`C:\Users\hp\Desktop\Amazonpro`):

```bash
npm run dev
```

This command:
- Starts backend server on **http://localhost:5000**
- Starts frontend React app on **http://localhost:3000**
- Opens browser automatically (usually)

### Option 2: Run Separately

**Terminal 1 - Backend Server:**
```bash
cd server
npm start
```
Or for development with auto-reload:
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend Client:**
```bash
cd client
npm start
```

---

## Step 6: Access the Application

1. **Open your web browser**
2. **Go to:** http://localhost:3000
3. You should see the **Amazon Product Optimizer** interface

---

## Step 7: Test the Application

1. **Enter an Amazon ASIN** (e.g., `B08N5WRWNW`)
2. **Click "Optimize"**
3. **Wait for results** (it will fetch from Amazon and optimize with AI)
4. **View the side-by-side comparison**

---

## 📝 Complete Command Sequence

Here's the complete sequence of commands:

```bash
# 1. Navigate to project root
cd C:\Users\hp\Desktop\Amazonpro

# 2. Install all dependencies
npm run install-all

# 3. Install Gemini package (if needed)
cd server
npm install @google/generative-ai
cd ..

# 4. Make sure MySQL is running (check XAMPP or Services)

# 5. Run the project
npm run dev
```

---

## ✅ Verification Checklist

Before running, verify:

- [ ] Node.js is installed (`node --version`)
- [ ] All dependencies installed (`npm run install-all`)
- [ ] Gemini package installed (`@google/generative-ai`)
- [ ] MySQL server is running
- [ ] `server/.env` file is configured correctly
- [ ] MySQL password is correct in `.env`
- [ ] Gemini API key is in `.env`
- [ ] Ready to run: `npm run dev`

---

## 🆘 Troubleshooting

### "Module not found"
**Solution:** Run `npm run install-all` again

### "Port 5000 already in use"
**Solution:** 
- Change `PORT=5001` in `server/.env`
- Or stop the process using port 5000

### "Port 3000 already in use"
**Solution:**
- React will ask to use another port (usually 3001)
- Or stop the process using port 3000

### "Cannot connect to MySQL"
**Solution:**
- Make sure MySQL is running
- Check password in `server/.env`
- Verify MySQL service is started

### "GEMINI_API_KEY not found"
**Solution:**
- Check `server/.env` has `GEMINI_API_KEY=...`
- Make sure no extra spaces
- Restart server after editing `.env`

---

## 🎯 Quick Reference

| Step | Command | Location |
|------|---------|----------|
| Install all | `npm run install-all` | Project root |
| Install Gemini | `cd server && npm install @google/generative-ai` | server/ |
| Start MySQL | XAMPP Control Panel or `net start MySQL80` | - |
| Run project | `npm run dev` | Project root |
| Access app | Open http://localhost:3000 | Browser |

---

## 📚 What Each Step Does

1. **Install Dependencies:** Downloads all required packages (React, Express, MySQL, AI SDKs, etc.)
2. **Configure .env:** Sets up database connection and API keys
3. **Start MySQL:** Makes database available for the app
4. **Install Gemini:** Adds Google AI SDK for free AI optimization
5. **Run Project:** Starts both backend and frontend servers
6. **Access App:** Opens the web interface in your browser

---

## 🎉 You're Done!

Once you see the application running at http://localhost:3000, you're all set!

**Next:** Enter an Amazon ASIN and start optimizing products! 🚀




