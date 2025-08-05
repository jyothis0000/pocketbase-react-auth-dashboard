# PocketBase Setup Guide

## 🚀 Quick Start

### Option 1: Local PocketBase (Recommended for Development)

1. **Download PocketBase**
   ```bash
   # Download from https://pocketbase.io/
   # Extract and run:
   ./pocketbase serve
   ```

2. **Access Admin Panel**
   - Open: `http://127.0.0.1:8090/_/`
   - Create admin account

3. **Update Code**
   ```javascript
   // In src/lib/pb.js, change:
   const POCKETBASE_URL = 'http://127.0.0.1:8090';
   ```

### Option 2: PocketBase Cloud (Production)

1. **Create Account**
   - Go to https://cloud.pocketbase.io/
   - Create new project

2. **Update Code**
   ```javascript
   // In src/lib/pb.js, change:
   const POCKETBASE_URL = 'https://your-project.pockethost.io';
   ```

## 📋 PocketBase Admin Setup

### 1. Create Users Collection

1. **Login** to PocketBase admin panel
2. **Go to Collections** → **New Collection**
3. **Name**: `users`
4. **Type**: `Auth collection`
5. **Fields**:
   ```
   - email (type: email, required: true, unique: true)
   - password (type: password, required: true)
   - passwordConfirm (type: password, required: true)
   - full_name (type: text, required: true)
   - username (type: text, required: true, unique: true)
   ```

### 2. Configure Authentication

1. **Go to Settings** → **Auth providers**
2. **Enable Email/Password**
3. **Optional**: Configure email templates

### 3. Create Test User

1. **Go to Collections** → **users**
2. **Click "New record"**
3. **Add test user**:
   ```
   Email: test@devpgs.app
   Password: Test@1234!
   Full Name: Test User
   Username: testuser
   ```

## 🔧 Code Configuration

### Update PocketBase URL

```javascript
// In src/lib/pb.js
const POCKETBASE_URL = 'http://127.0.0.1:8090'; // Local
// OR
const POCKETBASE_URL = 'https://your-project.pockethost.io'; // Cloud
```

### Test Connection

Open browser console to see connection status:
- ✅ **Success**: "PocketBase connected successfully!"
- ❌ **Failure**: "PocketBase connection failed" (uses fallback)

## 🎯 Current Status

### What Works Now:
- ✅ **Fallback Authentication** - Works with test credentials
- ✅ **Mock User System** - Simulates real authentication
- ✅ **Error Handling** - Graceful degradation
- ✅ **Toast Notifications** - Success/error feedback

### What You Need to Add:
- 🔧 **Real PocketBase Server** - Set up your own instance
- 🔧 **Update URL** - Change `POCKETBASE_URL` in code
- 🔧 **Create Collection** - Set up users collection in admin
- 🔧 **Test Connection** - Verify it works with real data

## 🧪 Testing

### Test Credentials (Always Work):
```
Email: test@devpgs.app
Password: Test@1234!
```

### Real PocketBase Test:
1. Create user in PocketBase admin
2. Try logging in with those credentials
3. Check console for connection status

## 📊 Console Output

When working correctly, you should see:
```
✅ PocketBase connected successfully!
Available collections: ['users', 'posts', ...]
✅ Login successful via PocketBase
```

When using fallback:
```
❌ PocketBase connection failed
📝 Using fallback authentication for demo purposes
✅ Login successful via fallback auth
```

## 🚨 Troubleshooting

### Common Issues:

1. **404 Error**
   - Check PocketBase URL is correct
   - Ensure server is running
   - Verify collection name is `users`

2. **CORS Error**
   - Add your domain to PocketBase CORS settings
   - Or use localhost for development

3. **Authentication Failed**
   - Check user exists in PocketBase admin
   - Verify email/password are correct
   - Check collection permissions

### Debug Steps:

1. **Check Console** - Look for connection messages
2. **Test URL** - Visit PocketBase admin panel
3. **Verify Collection** - Check users collection exists
4. **Test Credentials** - Try logging in with admin panel

## 🎉 Success Indicators

You'll know it's working when:
- ✅ Console shows "PocketBase connected successfully!"
- ✅ Login works with real PocketBase users
- ✅ Registration creates actual users in admin panel
- ✅ No more fallback authentication messages 