# 📦 MySQL Setup Guide - Step by Step

## 🎯 Quick Decision: Which Method?

**Choose one:**
1. **XAMPP** (Easiest for beginners) ⭐ Recommended
2. **MySQL Installer** (Official, more control)
3. **Already have MySQL** (Just need password)

---

## Method 1: XAMPP (Easiest) ⭐

### Step 1: Download XAMPP
1. Go to: https://www.apachefriends.org/download.html
2. Download **XAMPP for Windows**
3. Choose the latest version (PHP 8.x)

### Step 2: Install XAMPP
1. Run the installer
2. Select components: **MySQL** (and optionally phpMyAdmin)
3. Choose installation folder (default is fine)
4. Click "Next" and complete installation

### Step 3: Start MySQL
1. Open **XAMPP Control Panel**
2. Find **MySQL** in the list
3. Click **"Start"** button
4. Status should turn green ✅

### Step 4: Set Root Password (Optional but Recommended)

**Option A: Using phpMyAdmin (Easier)**
1. In XAMPP Control Panel, start **Apache** (if not running)
2. Open browser: http://localhost/phpmyadmin
3. Click **"User accounts"** tab
4. Find **"root"** user, click **"Edit privileges"**
5. Click **"Change password"**
6. Enter new password (remember it!)
7. Click **"Go"**

**Option B: Using Command Line**
1. Open Command Prompt
2. Navigate to XAMPP MySQL: `cd C:\xampp\mysql\bin`
3. Run: `mysql -u root`
4. Run SQL:
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'YourNewPassword';
   FLUSH PRIVILEGES;
   EXIT;
   ```

### Step 5: Configure Your Project
Edit `server/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YourNewPassword  # Or leave empty if no password
DB_NAME=amazon_optimizer
```

**If you didn't set a password:**
```env
DB_PASSWORD=
```

### Step 6: Test Connection
```bash
cd C:\xampp\mysql\bin
mysql -u root -p
# Enter password when prompted
```

---

## Method 2: MySQL Installer (Official)

### Step 1: Download MySQL
1. Go to: https://dev.mysql.com/downloads/installer/
2. Download **"MySQL Installer for Windows"**
3. Choose **"mysql-installer-community"** (free version)

### Step 2: Install MySQL
1. Run installer
2. Choose **"Developer Default"** or **"Server only"**
3. Click "Execute" to install required components
4. Click "Next" through configuration

### Step 3: Configure MySQL Server
1. **Type and Networking:**
   - Choose "Standalone MySQL Server"
   - Port: 3306 (default)

2. **Authentication:**
   - Choose **"Use Strong Password Encryption"**
   - **IMPORTANT:** Set a root password here!
   - **Remember this password!**

3. **Windows Service:**
   - Check "Start the MySQL Server at System Startup"
   - Service name: MySQL80 (default)

4. Complete installation

### Step 4: Verify Installation
1. Open Command Prompt
2. Run: `mysql --version`
3. Should show version number

### Step 5: Start MySQL Service
**Option A: Automatic (Recommended)**
- MySQL should start automatically if you checked the box

**Option B: Manual**
- Press `Win + R`, type `services.msc`
- Find "MySQL80"
- Right-click → Start

### Step 6: Test Connection
```bash
mysql -u root -p
# Enter the password you set during installation
```

### Step 7: Configure Your Project
Edit `server/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=ThePasswordYouSetDuringInstallation
DB_NAME=amazon_optimizer
```

---

## Method 3: Already Have MySQL

### Find Your Password

**Option 1: Remember It**
- Use the password you set during installation

**Option 2: Test If No Password**
```bash
mysql -u root
# If this works without password, use empty password in .env
```

**Option 3: Reset Password** (See below)

### Configure Your Project
Edit `server/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YourPassword
DB_NAME=amazon_optimizer
```

---

## 🔐 Reset MySQL Root Password (If Forgotten)

### For XAMPP:

1. Stop MySQL in XAMPP Control Panel
2. Open Command Prompt as Administrator
3. Navigate to: `cd C:\xampp\mysql\bin`
4. Start MySQL in safe mode:
   ```bash
   mysqld --skip-grant-tables
   ```
5. Open another Command Prompt:
   ```bash
   cd C:\xampp\mysql\bin
   mysql -u root
   ```
6. Run SQL:
   ```sql
   USE mysql;
   UPDATE user SET authentication_string=PASSWORD('NewPassword123') WHERE User='root';
   FLUSH PRIVILEGES;
   EXIT;
   ```
7. Stop the safe mode MySQL (close first terminal)
8. Restart MySQL from XAMPP

### For MySQL Installer:

1. Stop MySQL service
2. Create a text file `reset.txt` with:
   ```
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'NewPassword123';
   ```
3. Start MySQL with:
   ```bash
   mysqld --init-file=C:\path\to\reset.txt
   ```
4. Delete reset.txt after use

---

## ✅ Verification Checklist

- [ ] MySQL is installed
- [ ] MySQL service is running
- [ ] I can connect: `mysql -u root -p`
- [ ] Password is set (or using no password)
- [ ] `server/.env` has correct password

---

## 🚨 Common Issues

### "MySQL command not found"
**Solution:** Add MySQL to PATH or use full path:
- XAMPP: `C:\xampp\mysql\bin\mysql.exe`
- MySQL: Usually `C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe`

### "Access denied for user 'root'"
**Solution:** 
- Check password in `.env`
- Try empty password: `DB_PASSWORD=`
- Reset password (see above)

### "Can't connect to MySQL server"
**Solution:**
- Check MySQL service is running
- Check port 3306 is not blocked
- Verify `DB_HOST=localhost` in `.env`

### "Port 3306 already in use"
**Solution:**
- Another MySQL instance is running
- Stop other MySQL services
- Or change port in MySQL config (advanced)

---

## 📝 Quick Reference

| Method | Difficulty | Best For |
|--------|-----------|----------|
| XAMPP | ⭐ Easy | Beginners, quick setup |
| MySQL Installer | ⭐⭐ Medium | Production, full control |
| Existing MySQL | ⭐ Easy | Already installed |

---

**Once MySQL is set up, continue with OpenAI API key setup!**

