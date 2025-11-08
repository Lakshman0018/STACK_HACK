# MongoDB Atlas Setup Guide

## Step 1: Get Your MongoDB Atlas Credentials

1. **Go to MongoDB Atlas**: https://cloud.mongodb.com/
2. **Sign in** to your account
3. **Navigate to Database Access** (in the Security section on the left sidebar)

## Step 2: Create/Verify Database User

1. Click **"Add New Database User"** (or edit existing user)
2. **Authentication Method**: Password
3. **Username**: Choose a username (e.g., `mahotsav_user`)
4. **Password**: Choose a strong password (or auto-generate)
5. **Database User Privileges**: Select "Read and write to any database"
6. Click **"Add User"** or **"Update User"**

**IMPORTANT**: Copy your username and password - you'll need them for the connection string!

## Step 3: Configure Network Access

1. **Navigate to Network Access** (in the Security section)
2. Click **"Add IP Address"**
3. Choose one of:
   - **"Add Current IP Address"** - for your current location only
   - **"Allow Access from Anywhere"** (0.0.0.0/0) - for testing/development (NOT recommended for production)
4. Click **"Confirm"**

## Step 4: Get Your Connection String

1. **Navigate to Database** (Deployment section)
2. Click **"Connect"** on your cluster (Cluster0)
3. Choose **"Connect your application"**
4. **Driver**: Node.js
5. **Version**: 4.1 or later
6. **Copy the connection string** - it looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.ha3plwg.mongodb.net/?retryWrites=true&w=majority
   ```

## Step 5: Update Your .env File

1. Open `mahotsav-backend/.env`
2. Replace `<username>` and `<password>` in the MONGO_URI with your actual credentials
3. The connection string should look like:
   ```
   MONGO_URI=mongodb+srv://your_username:your_password@cluster0.ha3plwg.mongodb.net/mahotsav_db?retryWrites=true&w=majority&appName=Cluster0
   ```

**Example**:
```env
PORT=5000
MONGO_URI=mongodb+srv://mahotsav_user:MySecurePass123@cluster0.ha3plwg.mongodb.net/mahotsav_db?retryWrites=true&w=majority&appName=Cluster0
APP_ENV=production
JWT_SECRET=your-secret-key-change-this-in-production
```

## Step 6: Important Notes

⚠️ **Security Tips**:
- Never commit your `.env` file to version control
- Use strong passwords for database users
- Restrict IP access in production
- Change the JWT_SECRET to a random secure string

✅ **Database Name**: The connection string includes `/mahotsav_db` which is your database name

## Step 7: Test the Connection

After updating the `.env` file, run:
```bash
cd mahotsav-backend
npm run dev
```

You should see:
```
✅ MongoDB connected
✅ Server running on http://localhost:5000
```

## Troubleshooting

### "bad auth: authentication failed"
- Double-check username and password in connection string
- Ensure the database user exists in MongoDB Atlas
- Verify the password doesn't contain special characters that need URL encoding

### "connection timed out"
- Check Network Access settings in MongoDB Atlas
- Ensure your IP address is whitelisted
- Check your firewall settings

### Special Characters in Password
If your password contains special characters, you need to URL encode them:
- `@` → `%40`
- `:` → `%3A`
- `/` → `%2F`
- `?` → `%3F`
- `#` → `%23`

Example: Password `P@ss:word` becomes `P%40ss%3Aword`
