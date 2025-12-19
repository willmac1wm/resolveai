# ResolveAI Mobile App Build Guide

Complete guide to build ResolveAI as a native iOS and Android app.

## 🚀 Quick Start

### Prerequisites

**For iOS:**
- macOS with Xcode 15+ installed
- Apple Developer account ($99/year)
- CocoaPods: `sudo gem install cocoapods`

**For Android:**
- Android Studio installed
- Java Development Kit (JDK) 17+
- Android SDK (API 22+)

**For Both:**
- Node.js 18+
- npm or yarn

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up Environment Variables

Create a `.env` file in the project root:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
VITE_REVENUECAT_IOS_KEY=appl_your_ios_key_here
VITE_REVENUECAT_ANDROID_KEY=goog_your_android_key_here
```

### Step 3: Build the Web App

```bash
npm run build
```

This creates the `dist` folder with your optimized web app.

### Step 4: Initialize Mobile Projects

**For iOS (first time only):**
```bash
npm run cap:add:ios
```

**For Android (first time only):**
```bash
npm run cap:add:android
```

### Step 5: Sync and Open

**For iOS:**
```bash
npm run mobile:ios
# Or manually:
npm run cap:sync:ios
npm run cap:open:ios
```

**For Android:**
```bash
npm run mobile:android
# Or manually:
npm run cap:sync:android
npm run cap:open:android
```

---

## 📱 iOS Setup (Detailed)

### 1. Configure Xcode Project

1. Open the project in Xcode:
   ```bash
   npm run cap:open:ios
   ```

2. **Set Team and Bundle Identifier:**
   - Select the project in Xcode
   - Go to "Signing & Capabilities"
   - Select your Apple Developer Team
   - Ensure Bundle Identifier is `com.resolveai.app` (or your custom ID)

3. **Configure App Icons:**
   - Use `@capacitor/assets` to generate icons:
     ```bash
     npx @capacitor/assets generate --iconPath ./assets/icon.png --splashPath ./assets/splash.png
     ```
   - Or manually add icons in `ios/App/App/Assets.xcassets/AppIcon.appiconset/`

4. **Add Capabilities:**
   - In-App Purchase (for RevenueCat subscriptions)
   - Push Notifications (optional, for future features)
   - Background Modes (optional)

### 2. Configure Info.plist

Edit `ios/App/App/Info.plist` to add:

```xml
<key>NSMicrophoneUsageDescription</key>
<string>ResolveAI needs microphone access for voice input features.</string>
<key>NSCameraUsageDescription</key>
<string>ResolveAI needs camera access for future features.</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>ResolveAI needs photo library access for future features.</string>
```

### 3. Install CocoaPods Dependencies

```bash
cd ios/App
pod install
cd ../..
```

### 4. Build and Run

1. Select a device or simulator in Xcode
2. Click the Play button or press `Cmd + R`
3. For physical device testing, connect your iPhone via USB

### 5. Test Subscriptions

1. Create a Sandbox test account in App Store Connect
2. Sign out of your Apple ID on the device
3. Sign in with the Sandbox account
4. Test purchases (they won't charge real money)

---

## 🤖 Android Setup (Detailed)

### 1. Configure Android Studio Project

1. Open the project in Android Studio:
   ```bash
   npm run cap:open:android
   ```

2. **Set Package Name:**
   - Open `android/app/build.gradle`
   - Ensure `applicationId` is `com.resolveai.app` (or your custom package)

3. **Configure App Icons:**
   - Use `@capacitor/assets`:
     ```bash
     npx @capacitor/assets generate --iconPath ./assets/icon.png --splashPath ./assets/splash.png
     ```
   - Or manually add icons in `android/app/src/main/res/`

### 2. Configure AndroidManifest.xml

Edit `android/app/src/main/AndroidManifest.xml` to ensure permissions:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
```

### 3. Configure Signing

1. Create a keystore for release builds:
   ```bash
   keytool -genkey -v -keystore resolveai-release.keystore -alias resolveai -keyalg RSA -keysize 2048 -validity 10000
   ```

2. Create `android/key.properties`:
   ```properties
   storePassword=your_store_password
   keyPassword=your_key_password
   keyAlias=resolveai
   storeFile=../resolveai-release.keystore
   ```

3. Update `android/app/build.gradle` to use the keystore for release builds

### 4. Build and Run

1. Select a device or emulator in Android Studio
2. Click the Run button or press `Shift + F10`
3. For physical device, enable USB debugging on your Android device

### 5. Test Subscriptions

1. Create test accounts in Google Play Console
2. Add testers to your app's testing track
3. Test purchases (they won't charge real money)

---

## 🔄 Development Workflow

### Making Changes

1. **Edit your React code** in `components/`, `services/`, etc.
2. **Build the web app:**
   ```bash
   npm run build
   ```
3. **Sync to mobile projects:**
   ```bash
   npm run cap:sync
   # Or platform-specific:
   npm run cap:sync:ios
   npm run cap:sync:android
   ```
4. **Run in Xcode/Android Studio** to see changes

### Hot Reload (Web Only)

For faster web development:
```bash
npm run dev
```

Then test in browser. When ready for mobile, build and sync.

---

## 📦 App Store Deployment

### iOS (App Store)

1. **Archive in Xcode:**
   - Select "Any iOS Device" as target
   - Product → Archive
   - Wait for archive to complete

2. **Upload to App Store Connect:**
   - In Organizer, click "Distribute App"
   - Choose "App Store Connect"
   - Follow the wizard

3. **Submit for Review:**
   - Go to App Store Connect
   - Complete app information, screenshots, etc.
   - Submit for review

### Android (Google Play)

1. **Generate Signed Bundle:**
   - In Android Studio: Build → Generate Signed Bundle / APK
   - Choose "Android App Bundle"
   - Use your keystore

2. **Upload to Play Console:**
   - Go to Google Play Console
   - Create new release
   - Upload the AAB file

3. **Submit for Review:**
   - Complete store listing
   - Submit for review

---

## 🛠 Troubleshooting

### "Capacitor not found" or sync errors

```bash
npm install @capacitor/cli @capacitor/core @capacitor/ios @capacitor/android --save-dev
npx cap sync
```

### iOS build fails

1. Clean build folder: `Cmd + Shift + K` in Xcode
2. Delete derived data: `~/Library/Developer/Xcode/DerivedData`
3. Reinstall pods:
   ```bash
   cd ios/App
   pod deintegrate
   pod install
   cd ../..
   ```

### Android build fails

1. Clean project: Build → Clean Project in Android Studio
2. Invalidate caches: File → Invalidate Caches / Restart
3. Check Gradle sync: File → Sync Project with Gradle Files

### RevenueCat not working

- Verify API keys in `.env` file
- Check that products are configured in RevenueCat dashboard
- Ensure entitlements match product IDs
- Test on physical device (subscriptions don't work in simulators)

### Haptic feedback not working

- Test on physical device (haptics don't work in simulators)
- Ensure `@capacitor/haptics` is installed
- Check that Capacitor is properly synced

---

## 📋 Pre-Launch Checklist

- [ ] All environment variables set in `.env`
- [ ] App icons and splash screens generated
- [ ] iOS: Team and signing configured
- [ ] Android: Keystore created and configured
- [ ] RevenueCat products and entitlements set up
- [ ] App Store Connect / Play Console accounts ready
- [ ] Privacy policy URL added to app stores
- [ ] Terms of service URL added
- [ ] App screenshots prepared (required sizes)
- [ ] App description and keywords written
- [ ] Tested on physical devices (iOS and Android)
- [ ] Subscriptions tested with sandbox/test accounts
- [ ] All features tested and working

---

## 🎯 Next Steps

1. **Generate App Icons:**
   - Create a 1024x1024 PNG icon
   - Run: `npx @capacitor/assets generate --iconPath ./icon.png --splashPath ./splash.png`

2. **Set Up RevenueCat:**
   - Create products in RevenueCat dashboard
   - Configure entitlements
   - Set up products in App Store Connect / Play Console

3. **Configure Supabase:**
   - Set up your Supabase project
   - Run the database schema from `services/supabase.ts`
   - Configure authentication

4. **Test Everything:**
   - Test on physical devices
   - Test subscriptions
   - Test all features
   - Test offline mode

5. **Prepare for Submission:**
   - Take screenshots
   - Write app description
   - Prepare privacy policy
   - Set up app store listings

---

## 📚 Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [RevenueCat Documentation](https://docs.revenuecat.com)
- [Google Gemini API Docs](https://ai.google.dev/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [iOS App Store Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Google Play Policies](https://play.google.com/about/developer-content-policy/)

---

## 💡 Tips

- **Always test on physical devices** - Simulators don't support all features (haptics, subscriptions, etc.)
- **Use version control** - Commit before major changes
- **Test subscriptions early** - Set up sandbox/test accounts as soon as possible
- **Keep dependencies updated** - Regularly run `npm update`
- **Monitor app size** - Keep bundle size reasonable for faster downloads

---

Good luck with your mobile app! 🚀

