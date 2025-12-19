# 🚀 Quick Start: Build Mobile App

## One-Time Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Create `.env` file
```bash
# Copy this template and fill in your keys
cat > .env << EOF
VITE_GEMINI_API_KEY=your_key_here
VITE_SUPABASE_URL=your_url_here
VITE_SUPABASE_ANON_KEY=your_key_here
VITE_REVENUECAT_IOS_KEY=appl_your_key_here
VITE_REVENUECAT_ANDROID_KEY=goog_your_key_here
EOF
```

### 3. Build the App
```bash
npm run build
```

## For iOS

### First Time Setup
```bash
# Add iOS platform (one-time)
npm run cap:add:ios

# Install CocoaPods dependencies
cd ios/App && pod install && cd ../..
```

### Build & Open
```bash
# Sync and open in Xcode
npm run mobile:ios
```

Then in Xcode:
1. Select your team for signing
2. Choose a device/simulator
3. Click Run ▶️

## For Android

### First Time Setup
```bash
# Add Android platform (one-time)
npm run cap:add:android
```

### Build & Open
```bash
# Sync and open in Android Studio
npm run mobile:android
```

Then in Android Studio:
1. Wait for Gradle sync
2. Choose a device/emulator
3. Click Run ▶️

## After Making Code Changes

1. **Build:**
   ```bash
   npm run build
   ```

2. **Sync:**
   ```bash
   npm run cap:sync
   ```

3. **Run in Xcode/Android Studio**

## Need More Help?

See [MOBILE_BUILD_GUIDE.md](./MOBILE_BUILD_GUIDE.md) for detailed instructions.

