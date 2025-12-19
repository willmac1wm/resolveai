# ResolveAI Mobile App Setup Guide

This guide will help you set up ResolveAI as a native mobile app for iOS and Android.

## Prerequisites

- Node.js 18+ installed
- Xcode 15+ (for iOS development)
- Android Studio (for Android development)
- CocoaPods (for iOS dependencies)
- RevenueCat account
- Google Gemini API key
- Supabase account

## 1. Environment Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Fill in your API keys in `.env`:
   - `VITE_GEMINI_API_KEY`: Get from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`: Get from your Supabase project
   - `VITE_REVENUECAT_IOS_KEY`: Get from RevenueCat dashboard (starts with `appl_`)
   - `VITE_REVENUECAT_ANDROID_KEY`: Get from RevenueCat dashboard (starts with `goog_`)

## 2. Install Dependencies

```bash
npm install
```

## 3. RevenueCat Setup

### Create Products in RevenueCat

1. Go to [RevenueCat Dashboard](https://app.revenuecat.com)
2. Create a new project or select existing
3. Add two products:
   - **Individual Premium**: Monthly subscription ($8.99/month)
   - **Couples Plan**: Monthly subscription ($14.99/month)

### Configure Entitlements

1. Create entitlements:
   - `premium_access` (for Individual Premium)
   - `couples_access` (for Couples Plan)

2. Link products to entitlements

### App Store Connect Setup (iOS)

1. Create your app in App Store Connect
2. Set up In-App Purchases:
   - Create two auto-renewable subscriptions
   - Match the product IDs with RevenueCat

### Google Play Console Setup (Android)

1. Create your app in Google Play Console
2. Set up subscriptions:
   - Create two subscription products
   - Match the product IDs with RevenueCat

## 4. Build for iOS

```bash
# Build the web app
npm run build

# Sync with Capacitor
npm run cap:sync

# Open in Xcode
npm run cap:open

# Or manually:
# npx cap open ios
```

### iOS Configuration

1. In Xcode:
   - Set your Team and Bundle Identifier
   - Configure Signing & Capabilities
   - Add In-App Purchase capability

2. Update `ios/App/App/Info.plist` if needed:
   - Add microphone permission for voice input
   - Add network permissions

3. Install CocoaPods dependencies:
   ```bash
   cd ios/App
   pod install
   cd ../..
   ```

## 5. Build for Android

```bash
# Build the web app
npm run build

# Sync with Capacitor
npm run cap:sync

# Open in Android Studio
npx cap open android
```

### Android Configuration

1. In Android Studio:
   - Set your package name
   - Configure signing
   - Set minimum SDK version (API 22+)

2. Update `android/app/build.gradle` if needed

3. Add permissions in `AndroidManifest.xml`:
   - Internet permission
   - Microphone permission (for voice input)

## 6. Testing Subscriptions

### iOS Testing

1. Use Sandbox test accounts in App Store Connect
2. Test on a physical device (subscriptions don't work in simulator)
3. Use RevenueCat's test mode

### Android Testing

1. Use Google Play Console test accounts
2. Test on a physical device or emulator
3. Use RevenueCat's test mode

## 7. Development Workflow

```bash
# Start dev server (web)
npm run dev

# Build for production
npm run build

# Sync Capacitor after changes
npm run cap:sync

# Open iOS project
npm run cap:open

# Open Android project
npx cap open android
```

## 8. Deployment

### iOS Deployment

1. Archive in Xcode
2. Upload to App Store Connect
3. Submit for review

### Android Deployment

1. Generate signed APK/AAB in Android Studio
2. Upload to Google Play Console
3. Submit for review

## Troubleshooting

### Haptic Feedback Not Working

- Ensure `@capacitor/haptics` is installed
- Test on a physical device (haptics don't work in simulators)
- Check that Capacitor is properly synced

### RevenueCat Not Working

- Verify API keys are correct
- Check that products are configured in RevenueCat
- Ensure entitlements match product IDs
- Test with RevenueCat's debugger

### Build Errors

- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Capacitor cache: `npx cap sync --clean`
- For iOS: `cd ios/App && pod deintegrate && pod install`

## Features

- ✅ Native haptic feedback
- ✅ Monthly subscriptions via RevenueCat
- ✅ Voice transcription
- ✅ Offline mode support
- ✅ Partner linking
- ✅ Daily rituals
- ✅ AI-powered message rewriting
- ✅ Conflict mediation

## Support

For issues or questions, check:
- [Capacitor Docs](https://capacitorjs.com/docs)
- [RevenueCat Docs](https://docs.revenuecat.com)
- [Google Gemini Docs](https://ai.google.dev/docs)

