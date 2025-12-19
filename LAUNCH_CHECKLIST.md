# Launch Checklist

## ✅ Pre-Launch Verification

### Environment Variables
- [ ] Create `.env` file with all required keys:
  - `VITE_GEMINI_API_KEY` - Google Gemini API key
  - `VITE_SUPABASE_URL` - Supabase project URL
  - `VITE_SUPABASE_ANON_KEY` - Supabase anonymous key
  - `VITE_REVENUECAT_IOS_KEY` - RevenueCat iOS public key (starts with `appl_`)
  - `VITE_REVENUECAT_ANDROID_KEY` - RevenueCat Android public key (starts with `goog_`)

### RevenueCat Setup
- [ ] Create RevenueCat project
- [ ] Configure entitlements:
  - `premium_access` for Individual Premium
  - `couples_access` for Couples Plan
- [ ] Set up products in App Store Connect (iOS)
- [ ] Set up products in Google Play Console (Android)
- [ ] Link products to RevenueCat entitlements
- [ ] Test purchases with sandbox/test accounts

### Supabase Setup
- [ ] Run database schema SQL (see `services/supabase.ts` REQUIRED_SCHEMA_SQL)
- [ ] Verify all tables exist:
  - `profiles`
  - `relationships`
  - `relationship_members`
  - `subscriptions`
  - `rewrites`
  - `coach_messages`
- [ ] Enable Row Level Security (RLS) on all tables
- [ ] Verify RLS policies are correct
- [ ] Test authentication flow

### Code Quality
- [x] Removed all `alert()` calls - replaced with toast notifications
- [x] Removed mock mode from purchases service
- [x] Removed placeholder API keys
- [x] Removed console.log/warn (kept only console.error for debugging)
- [x] Fixed navigation issues
- [x] Added proper error handling

### Testing
- [ ] Test message rewriting flow
- [ ] Test Wingman feature
- [ ] Test Conflict Mediator (Premium)
- [ ] Test Daily Rituals
- [ ] Test Partner linking
- [ ] Test subscription purchase flow
- [ ] Test subscription restoration
- [ ] Test offline mode
- [ ] Test haptic feedback on physical devices
- [ ] Test voice transcription

### iOS Build
- [ ] Update Bundle ID in Xcode
- [ ] Configure signing certificates
- [ ] Enable In-App Purchase capability
- [ ] Set app icons and splash screens
- [ ] Test on physical device
- [ ] Archive and upload to App Store Connect

### Android Build
- [ ] Update package name
- [ ] Configure signing keys
- [ ] Set app icons and splash screens
- [ ] Test on physical device/emulator
- [ ] Generate signed APK/AAB
- [ ] Upload to Google Play Console

### App Store Listings
- [ ] Write app description
- [ ] Prepare screenshots
- [ ] Set up privacy policy URL
- [ ] Set up terms of service URL
- [ ] Configure app categories
- [ ] Set age rating
- [ ] Add keywords

### Legal
- [ ] Privacy Policy published
- [ ] Terms of Service published
- [ ] GDPR compliance (if applicable)
- [ ] Data retention policy documented

## 🚀 Launch Steps

1. **Final Build**
   ```bash
   npm run build
   npm run cap:sync
   ```

2. **iOS**
   ```bash
   npm run cap:open
   # In Xcode: Archive → Upload to App Store
   ```

3. **Android**
   ```bash
   npx cap open android
   # In Android Studio: Build → Generate Signed Bundle
   ```

4. **Submit for Review**
   - Submit iOS app in App Store Connect
   - Submit Android app in Google Play Console
   - Monitor for any review feedback

## 📊 Post-Launch

- [ ] Monitor error logs
- [ ] Track subscription metrics
- [ ] Monitor API usage (Gemini, Supabase)
- [ ] Set up analytics (if applicable)
- [ ] Prepare customer support channels
- [ ] Monitor app store reviews

## ⚠️ Known Issues

None - all placeholders and mock features have been removed.

