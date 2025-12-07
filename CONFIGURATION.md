# ⚙️ Configuration Guide

## 📍 Where to Make Changes

### 🔴 REQUIRED: Backend Configuration

**File Location**: `server/.env`

**What to Change:**

```env
PORT=5000                    ← Usually OK, no change needed
DB_HOST=localhost            ← Usually OK, no change needed  
DB_USER=root                ← Usually OK, no change needed
DB_PASSWORD=your_password   ← ⚠️ CHANGE THIS to your MySQL password
DB_NAME=amazon_optimizer    ← Usually OK, no change needed
OPENAI_API_KEY=your_key     ← ⚠️ CHANGE THIS to your OpenAI API key
```

**How to Edit:**
1. Open `server/.env` in Notepad, VS Code, or any text editor
2. Replace `your_password` with your actual MySQL password
3. Replace `your_key` with your OpenAI API key (get from https://platform.openai.com/api-keys)
4. Save the file

**Example of completed `.env`:**
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=MySecurePass123
DB_NAME=amazon_optimizer
OPENAI_API_KEY=sk-proj-abc123def456ghi789jkl012mno345pqr678
```

---

### 🟢 OPTIONAL: Frontend Configuration

**No changes needed!** The frontend is already configured to connect to the backend.

**If you change the backend port**, update these files:
- `client/src/components/ProductOptimizer.js` (line 18)
- `client/src/components/HistoryView.js` (lines 20, 25)

Change `http://localhost:5000` to your new port.

---

## 🚀 How to Run the Project

### Method 1: Run Everything Together (Easiest)

```bash
npm run dev
```

This command:
- Starts backend server on port 5000
- Starts frontend on port 3000
- Opens browser automatically

### Method 2: Run Separately

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

---

## 📋 Complete Setup Checklist

### Before First Run:

1. ✅ **Install Dependencies**
   ```bash
   npm run install-all
   ```

2. ✅ **Create `.env` file** (Already created for you!)
   - Location: `server/.env`
   - Edit with your credentials

3. ✅ **Configure MySQL**
   - Start MySQL server
   - Database will be created automatically

4. ✅ **Get OpenAI API Key**
   - Visit: https://platform.openai.com/api-keys
   - Create new key
   - Copy to `server/.env`

5. ✅ **Run the Project**
   ```bash
   npm run dev
   ```

6. ✅ **Open Browser**
   - Go to: http://localhost:3000

---

## 🔑 Getting Your API Keys

### OpenAI API Key:
1. Go to: https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)
5. Paste in `server/.env` as `OPENAI_API_KEY`

### MySQL Password:
- Use the password you set when installing MySQL
- If you forgot, you can reset it or check MySQL configuration

---

## 🎯 Quick Reference

| What | Where | Required? |
|------|-------|-----------|
| OpenAI API Key | `server/.env` → `OPENAI_API_KEY` | ✅ Yes |
| MySQL Password | `server/.env` → `DB_PASSWORD` | ✅ Yes |
| MySQL Username | `server/.env` → `DB_USER` | Usually "root" |
| Server Port | `server/.env` → `PORT` | Default: 5000 |
| Frontend Port | Auto (React) | Default: 3000 |

---

## ⚠️ Common Issues

**"Cannot find module"**
→ Run: `npm run install-all`

**"MySQL connection error"**
→ Check MySQL is running and password in `.env` is correct

**"OpenAI API error"**
→ Verify API key in `.env` and check you have credits

**"Port 5000 already in use"**
→ Change `PORT` in `server/.env` to another number (e.g., 5001)

---

## 📁 File Structure

```
Amazonpro/
├── server/
│   ├── .env              ← ⚠️ EDIT THIS FILE (API keys, database)
│   ├── .env.example      ← Template (don't edit)
│   ├── index.js          ← Server entry point
│   └── ...
├── client/
│   ├── src/
│   │   └── components/   ← Frontend code (no changes needed)
│   └── ...
└── package.json          ← Root package file
```

**Only file you need to edit: `server/.env`**

