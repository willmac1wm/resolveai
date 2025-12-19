# RevenueCat Pricing Plan Configuration

Complete guide to set up ResolveAI's subscription pricing in RevenueCat.

## 📋 Pricing Plans Overview

| Plan | Price | Entitlement ID | Product ID | Features |
|------|-------|----------------|-------------|----------|
| **Free** | $0/month | None | None | 5 rewrites/day, basic templates |
| **Individual Premium** | $8.99/month | `premium_access` | `resolveai_premium_monthly` | Unlimited rewrites, all features |
| **Couples Plan** | $14.99/month | `couples_access` | `resolveai_couples_monthly` | 2 premium accounts, shared insights |

---

## 🚀 Step-by-Step RevenueCat Setup

### 1. Create RevenueCat Project

1. Go to [RevenueCat Dashboard](https://app.revenuecat.com)
2. Create a new project or select existing
3. Name it "ResolveAI" or your preferred name

### 2. Configure App Platforms

#### iOS Setup
1. Click **"Add App"** → Select **"iOS"**
2. Enter your **Bundle ID**: `com.resolveai.app`
3. Copy your **iOS Public API Key** (starts with `appl_`)
4. Add to `.env` file: `VITE_REVENUECAT_IOS_KEY=appl_your_key_here`

#### Android Setup
1. Click **"Add App"** → Select **"Android"**
2. Enter your **Package Name**: `com.resolveai.app`
3. Copy your **Android Public API Key** (starts with `goog_`)
4. Add to `.env` file: `VITE_REVENUECAT_ANDROID_KEY=goog_your_key_here`

### 3. Create Entitlements

Entitlements define what features users get access to.

1. Go to **Entitlements** in RevenueCat dashboard
2. Create two entitlements:

#### Entitlement 1: `premium_access`
- **Identifier**: `premium_access`
- **Display Name**: "Premium Access"
- **Description**: "Unlimited rewrites and premium features"

#### Entitlement 2: `couples_access`
- **Identifier**: `couples_access`
- **Display Name**: "Couples Plan"
- **Description**: "Premium access for two partners"

### 4. Create Products

#### Product 1: Individual Premium

1. Go to **Products** → **Add Product**
2. Configure:
   - **Product Identifier**: `resolveai_premium_monthly`
   - **Type**: Auto-renewable Subscription
   - **Duration**: 1 Month
   - **Price**: $8.99 USD
   - **Display Name**: "Individual Premium"
   - **Description**: "Unlimited rewrites and personal coaching"

3. **Link to Entitlement**: 
   - Attach to `premium_access` entitlement

#### Product 2: Couples Plan

1. Go to **Products** → **Add Product**
2. Configure:
   - **Product Identifier**: `resolveai_couples_monthly`
   - **Type**: Auto-renewable Subscription
   - **Duration**: 1 Month
   - **Price**: $14.99 USD
   - **Display Name**: "Couples Plan"
   - **Description**: "Premium access for two partners"

3. **Link to Entitlement**: 
   - Attach to `couples_access` entitlement

### 5. Create Offering

Offerings group products together for easy management.

1. Go to **Offerings** → **Create Offering**
2. Name it: **"Default Offering"**
3. Set as **Current Offering**
4. Add both products:
   - `resolveai_premium_monthly` → `premium_access`
   - `resolveai_couples_monthly` → `couples_access`

### 6. Configure App Store Connect (iOS)

1. Go to [App Store Connect](https://appstoreconnect.apple.com)
2. Select your app
3. Go to **Features** → **In-App Purchases**
4. Create two subscriptions:

#### Subscription 1: Individual Premium
- **Product ID**: `resolveai_premium_monthly`
- **Type**: Auto-Renewable Subscription
- **Subscription Group**: Create new group "ResolveAI Plans"
- **Duration**: 1 Month
- **Price**: $8.99 USD
- **Localizations**: Add display name and description

#### Subscription 2: Couples Plan
- **Product ID**: `resolveai_couples_monthly`
- **Type**: Auto-Renewable Subscription
- **Subscription Group**: Same group "ResolveAI Plans"
- **Duration**: 1 Month
- **Price**: $14.99 USD
- **Localizations**: Add display name and description

5. **Link to RevenueCat**:
   - In RevenueCat, go to your iOS app
   - Click **"Link App Store"**
   - Follow the authentication flow
   - RevenueCat will automatically sync products

### 7. Configure Google Play Console (Android)

1. Go to [Google Play Console](https://play.google.com/console)
2. Select your app
3. Go to **Monetize** → **Subscriptions**
4. Create subscription group: **"ResolveAI Plans"**
5. Create two subscriptions:

#### Subscription 1: Individual Premium
- **Product ID**: `resolveai_premium_monthly`
- **Name**: "Individual Premium"
- **Billing Period**: 1 month
- **Price**: $8.99 USD
- **Description**: "Unlimited rewrites and personal coaching"

#### Subscription 2: Couples Plan
- **Product ID**: `resolveai_couples_monthly`
- **Name**: "Couples Plan"
- **Billing Period**: 1 month
- **Price**: $14.99 USD
- **Description**: "Premium access for two partners"

6. **Link to RevenueCat**:
   - In RevenueCat, go to your Android app
   - Click **"Link Google Play"**
   - Follow the authentication flow
   - RevenueCat will automatically sync products

---

## ✅ Verification Checklist

- [ ] RevenueCat project created
- [ ] iOS app added with Bundle ID `com.resolveai.app`
- [ ] Android app added with Package `com.resolveai.app`
- [ ] API keys copied to `.env` file
- [ ] Entitlement `premium_access` created
- [ ] Entitlement `couples_access` created
- [ ] Product `resolveai_premium_monthly` created ($8.99/month)
- [ ] Product `resolveai_couples_monthly` created ($14.99/month)
- [ ] Products linked to correct entitlements
- [ ] Offering created with both products
- [ ] iOS: Products created in App Store Connect
- [ ] iOS: App Store Connect linked to RevenueCat
- [ ] Android: Products created in Google Play Console
- [ ] Android: Google Play Console linked to RevenueCat
- [ ] Test purchases work on physical devices

---

## 🧪 Testing Subscriptions

### iOS Testing

1. **Create Sandbox Test Account**:
   - App Store Connect → Users and Access → Sandbox Testers
   - Create test account (use unique email)

2. **Test on Device**:
   - Sign out of your Apple ID on test device
   - Open Settings → App Store → Sandbox Account
   - Sign in with test account
   - Open ResolveAI app
   - Try purchasing (won't charge real money)

### Android Testing

1. **Create Test Account**:
   - Google Play Console → Setup → License Testing
   - Add test email addresses

2. **Test on Device**:
   - Sign in with test account on device
   - Open ResolveAI app
   - Try purchasing (won't charge real money)

---

## 📊 Product Configuration Reference

### Individual Premium
```json
{
  "id": "resolveai_premium_monthly",
  "type": "auto_renewable_subscription",
  "price": "$8.99",
  "currency": "USD",
  "duration": "1 month",
  "entitlement": "premium_access",
  "features": [
    "Unlimited rewrites",
    "Advanced tone suggestions",
    "All templates unlocked",
    "History & Trends",
    "AI Love Coach access"
  ]
}
```

### Couples Plan
```json
{
  "id": "resolveai_couples_monthly",
  "type": "auto_renewable_subscription",
  "price": "$14.99",
  "currency": "USD",
  "duration": "1 month",
  "entitlement": "couples_access",
  "features": [
    "2 Premium Accounts included",
    "Shared 'Us' Insights",
    "Daily Connection Questions",
    "One bill, managed by you",
    "100% Private Chat History"
  ]
}
```

---

## 🔧 Troubleshooting

### Products Not Showing in App

1. **Check API Keys**: Verify `.env` file has correct keys
2. **Check Platform**: Ensure testing on physical device (not simulator)
3. **Check Offering**: Verify offering is set as "Current" in RevenueCat
4. **Check Product IDs**: Ensure product IDs match exactly in all platforms
5. **Check Entitlements**: Verify products are linked to entitlements

### Purchase Fails

1. **Check Sandbox Account**: Ensure using test account on iOS
2. **Check Test Mode**: Verify RevenueCat is in test mode
3. **Check Logs**: Check RevenueCat dashboard for error logs
4. **Check Network**: Ensure device has internet connection

### Entitlements Not Activating

1. **Check Product Link**: Verify product is linked to entitlement
2. **Check Offering**: Ensure product is in current offering
3. **Check Purchase**: Verify purchase completed successfully
4. **Check Customer Info**: Check RevenueCat dashboard for customer status

---

## 📱 App Integration

The app is already configured to use these products. Key files:

- **`services/purchases.ts`**: RevenueCat integration
- **`components/Pricing.tsx`**: Pricing UI component
- **`types.ts`**: Subscription tier definitions

### Code Reference

```typescript
// Entitlement IDs (already configured)
export const ENTITLEMENT_IDS = {
  PREMIUM: 'premium_access', 
  COUPLES: 'couples_access'
};

// Subscription Tiers
export enum SubscriptionTier {
  FREE = 'FREE',
  PREMIUM = 'PREMIUM',    // Individual ($8.99)
  COUPLES = 'COUPLES'      // Couples ($14.99)
}
```

---

## 💰 Pricing Strategy

- **Free Tier**: Limited features to encourage upgrades
- **Individual Premium**: Single user, full features ($8.99/mo)
- **Couples Plan**: Two users, shared features ($14.99/mo = ~20% savings vs 2x individual)

### Price Comparison
- Individual: $8.99/month
- Couples: $14.99/month (vs $17.98 for 2x individual)
- **Savings**: $2.99/month (~17% discount)

---

## 📚 Resources

- [RevenueCat Documentation](https://docs.revenuecat.com)
- [iOS In-App Purchase Guide](https://developer.apple.com/in-app-purchase/)
- [Android Subscription Guide](https://developer.android.com/google/play/billing/subscriptions)
- [RevenueCat Dashboard](https://app.revenuecat.com)

---

## ✅ Final Steps

1. Complete all checklist items above
2. Test purchases on both iOS and Android
3. Verify entitlements activate correctly
4. Test restore purchases functionality
5. Monitor RevenueCat dashboard for any issues
6. Set up webhooks (optional, for server-side validation)

---

**Last Updated**: Configuration ready for production use.

