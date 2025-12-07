# 🚀 Quick Setup Guide - Amazon Product Optimizer

## 📋 Step-by-Step Configuration

### Step 1: Install Dependencies

Open terminal in the project root (`C:\Users\hp\Desktop\Amazonpro`) and run:

```bash
npm run install-all
```

This will install all dependencies for:
- Root project
- Backend server
- React frontend

---

### Step 2: Configure Backend (API Keys & Database)

#### 2.1 Create `.env` file in `server` folder

**Location**: `server/.env`

**On Windows PowerShell:**
```powershell
cd server
Copy-Item .env.example .env
```

**Or manually create** `server/.env` file with this content:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=amazon_optimizer
OPENAI_API_KEY=your_openai_api_key_here
```

#### 2.2 Edit `server/.env` file

Open `server/.env` in any text editor and replace:

1. **`DB_PASSWORD`**: Your MySQL root password
   - Example: `DB_PASSWORD=mypassword123`

2. **`OPENAI_API_KEY`**: Your OpenAI API key
   - Get it from: https://platform.openai.com/api-keys
   - Example: `OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxx`

**Final `.env` should look like:**
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=mypassword123
DB_NAME=amazon_optimizer
OPENAI_API_KEY=sk-proj-abc123def456ghi789
```

---

### Step 3: Setup MySQL Database

1. **Start MySQL Server** (if not running)
   - Windows: Check Services or MySQL Workbench
   - Or run: `net start MySQL` (if MySQL is installed as service)

2. **Create Database** (optional - will be created automatically)
   ```sql
   CREATE DATABASE amazon_optimizer;
   ```

3. **Verify MySQL is accessible**
   - Make sure you can connect with the credentials in your `.env` file

---

### Step 4: Run the Project

#### Option A: Run Both Together (Recommended)

From project root:
```bash
npm run dev
```

This starts:
- Backend server on: http://localhost:5000
- Frontend app on: http://localhost:3000

#### Option B: Run Separately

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

### Step 5: Access the Application

1. Open your browser
2. Go to: **http://localhost:3000**
3. You should see the Amazon Product Optimizer interface

---

## 🔧 Configuration Summary

### Backend Configuration (`server/.env`)
- ✅ **PORT**: Server port (default: 5000)
- ✅ **DB_HOST**: MySQL host (default: localhost)
- ✅ **DB_USER**: MySQL username (default: root)
- ✅ **DB_PASSWORD**: ⚠️ **CHANGE THIS** - Your MySQL password
- ✅ **DB_NAME**: Database name (default: amazon_optimizer)
- ✅ **OPENAI_API_KEY**: ⚠️ **CHANGE THIS** - Your OpenAI API key

### Frontend Configuration
- ✅ **No changes needed!** Frontend automatically connects to backend on port 5000
- The `client/package.json` has `"proxy": "http://localhost:5000"` configured

---

## 📝 Where to Make Changes

### Backend Changes:
- **API Keys & Database**: `server/.env` file
- **Server Port**: `server/.env` → `PORT=5000`
- **API Routes**: `server/routes/productRoutes.js`
- **AI Model**: `server/services/aiOptimizer.js` (line 45 - model name)

### Frontend Changes:
- **API Endpoint**: `client/src/components/ProductOptimizer.js` (line 20)
- **API Endpoint**: `client/src/components/HistoryView.js` (line 20, 25)
- **Styling**: `client/src/components/*.css` files
- **UI Components**: `client/src/components/*.js` files

---

## ⚠️ Troubleshooting

### Error: "Cannot connect to MySQL"
- Check MySQL is running
- Verify credentials in `server/.env`
- Test connection: `mysql -u root -p`

### Error: "OpenAI API key invalid"
- Verify API key in `server/.env`
- Check you have credits in OpenAI account
- Ensure no extra spaces in the key

### Error: "Port already in use"
- Change `PORT` in `server/.env` to another port (e.g., 5001)
- Update frontend API calls if needed

### Error: "Module not found"
- Run `npm run install-all` again
- Delete `node_modules` folders and reinstall

---

## ✅ Verification Checklist

Before running, make sure:
- [ ] Dependencies installed (`npm run install-all`)
- [ ] `server/.env` file created and configured
- [ ] MySQL server is running
- [ ] OpenAI API key is valid
- [ ] No port conflicts (5000, 3000)

---

## 🎯 Quick Start Commands

```bash
# 1. Install everything
npm run install-all

# 2. Create .env file (Windows PowerShell)
cd server; Copy-Item .env.example .env; cd ..

# 3. Edit server/.env with your credentials

# 4. Start MySQL server

# 5. Run the app
npm run dev
```

---

## 📞 Need Help?

1. Check `README.md` for detailed documentation
2. Verify all environment variables in `server/.env`
3. Check console for error messages
4. Ensure MySQL and Node.js are properly installed

