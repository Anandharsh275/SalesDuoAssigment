# 🚀 Getting Started - MySQL & OpenAI Setup Guide

## Part 1: Setting Up MySQL

### Option A: Install MySQL (If Not Installed)

#### For Windows:

1. **Download MySQL:**
   - Go to: https://dev.mysql.com/downloads/installer/
   - Download "MySQL Installer for Windows"
   - Choose the "Full" or "Developer Default" installation

2. **Install MySQL:**
   - Run the installer
   - Choose "Developer Default" or "Server only"
   - During installation, you'll be asked to set a **root password**
   - **Remember this password!** You'll need it for `server/.env`
   - Complete the installation

3. **Verify Installation:**
   - Open Command Prompt or PowerShell
   - Run: `mysql --version`
   - If it shows a version, MySQL is installed!

4. **Start MySQL Service:**
   - Press `Win + R`, type `services.msc`, press Enter
   - Find "MySQL80" or "MySQL" service
   - Right-click → Start (if not running)
   - Or set it to "Automatic" so it starts on boot

#### Alternative: Use XAMPP (Easier for Beginners)

1. **Download XAMPP:**
   - Go to: https://www.apachefriends.org/download.html
   - Download XAMPP for Windows
   - Install it

2. **Start MySQL:**
   - Open XAMPP Control Panel
   - Click "Start" next to MySQL
   - MySQL will run on port 3306

3. **Set Root Password (Optional but Recommended):**
   - Open: http://localhost/phpmyadmin
   - Go to "User accounts" → "root" → "Change password"
   - Set a password (remember it!)

4. **Use in .env:**
   ```env
   DB_PASSWORD=your_new_password
   ```
   Or if you didn't set a password:
   ```env
   DB_PASSWORD=
   ```

### Option B: Use Existing MySQL

If MySQL is already installed:

1. **Find Your Password:**
   - Check if you remember setting it during installation
   - If you forgot, you can reset it (see below)

2. **Test Connection:**
   ```bash
   mysql -u root -p
   ```
   - Enter your password when prompted
   - If it works, use that password in `.env`

3. **If You Forgot Password:**
   - See "Reset MySQL Password" section below

### Option C: Use MySQL Without Password (For Testing Only)

**⚠️ Not recommended for production!**

If you want to test without a password:

1. Edit `server/.env`:
   ```env
   DB_PASSWORD=
   ```
   (Leave it empty)

2. Make sure MySQL allows root login without password
   - This is usually the default for fresh installations

---

## Part 2: Getting OpenAI API Key

### Step-by-Step Guide:

1. **Create OpenAI Account:**
   - Go to: https://platform.openai.com/
   - Click "Sign up" or "Log in"
   - Use your email or Google/Microsoft account

2. **Add Payment Method:**
   - OpenAI requires a payment method (credit card)
   - Go to: https://platform.openai.com/account/billing
   - Click "Add payment method"
   - Enter your card details
   - **Note:** You get $5 free credit to start!

3. **Create API Key:**
   - Go to: https://platform.openai.com/api-keys
   - Click "Create new secret key"
   - Give it a name (e.g., "Amazon Optimizer")
   - Click "Create secret key"
   - **IMPORTANT:** Copy the key immediately! It starts with `sk-`
   - You won't be able to see it again

4. **Use the Key:**
   - Open `server/.env`
   - Paste your key:
   ```env
   OPENAI_API_KEY=sk-proj-abc123def456ghi789...
   ```

### OpenAI Pricing:

- **GPT-3.5-turbo**: ~$0.0015 per 1K tokens (very cheap)
- **GPT-4**: ~$0.03 per 1K tokens
- **Free Credit**: $5 when you sign up
- **Typical Cost**: Optimizing one product costs ~$0.01-0.05

**Example:** With $5 credit, you can optimize 100-500 products!

---

## Part 3: Alternative Solutions

### If You Can't Get OpenAI API Key Right Now:

#### Option 1: Use Free AI Alternatives (Requires Code Changes)

You could modify the code to use:
- **Hugging Face API** (free tier available)
- **Anthropic Claude** (requires API key but has free tier)
- **Google Gemini** (free tier available)

**Note:** This requires modifying `server/services/aiOptimizer.js`

#### Option 2: Use Mock Data (For Testing UI Only)

I can create a version that uses sample data without AI, just to test the interface.

---

## Part 4: Quick Setup Checklist

### MySQL Setup:
- [ ] MySQL installed OR XAMPP installed
- [ ] MySQL service is running
- [ ] I know my MySQL root password (or using no password)
- [ ] Password added to `server/.env`

### OpenAI Setup:
- [ ] Account created at platform.openai.com
- [ ] Payment method added
- [ ] API key created and copied
- [ ] API key added to `server/.env`

### Ready to Run:
- [ ] Both credentials in `server/.env`
- [ ] Run `npm run dev`

---

## Troubleshooting

### MySQL Issues:

**"MySQL command not found"**
→ MySQL not installed or not in PATH
→ Install MySQL or use XAMPP

**"Access denied for user 'root'"**
→ Wrong password in `.env`
→ Try empty password or reset MySQL password

**"Can't connect to MySQL server"**
→ MySQL service not running
→ Start it from Services or XAMPP

### OpenAI Issues:

**"Invalid API key"**
→ Check for extra spaces in `.env`
→ Make sure key starts with `sk-`
→ Verify key is active in OpenAI dashboard

**"Insufficient quota"**
→ Add payment method
→ Check billing at platform.openai.com/account/billing

---

## Need Help?

1. **MySQL Help:**
   - Official docs: https://dev.mysql.com/doc/
   - XAMPP docs: https://www.apachefriends.org/docs/

2. **OpenAI Help:**
   - Docs: https://platform.openai.com/docs
   - Support: https://help.openai.com/

3. **Project Issues:**
   - Check `README.md` for detailed troubleshooting
   - Check `SETUP_GUIDE.md` for setup steps

---

## Quick Commands Reference

```bash
# Check MySQL version
mysql --version

# Connect to MySQL (test password)
mysql -u root -p

# Start MySQL service (Windows)
net start MySQL80

# Or use XAMPP Control Panel
```

---

**Ready?** Once you have both MySQL and OpenAI set up, edit `server/.env` and run `npm run dev`!

