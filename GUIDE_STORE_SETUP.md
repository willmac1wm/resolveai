# ResolveAI Store Setup Guide

## 1. App Store Connect (Apple)
1. Log in to [App Store Connect](https://appstoreconnect.apple.com).
2. Go to **My Apps** > **ResolveAI**.
3. Select **Subscriptions** on the left sidebar.
4. Create a **Subscription Group** named "ResolveAI Plans".
5. Click **Create** and enter the details from `iap_products.json`:
   - **Product 1:** `resolveai_premium_monthly` ($8.99)
   - **Product 2:** `resolveai_couples_monthly` ($14.99)

## 2. RevenueCat (The Middleman)
1. Log in to [RevenueCat](https://app.revenuecat.com).
2. Go to **Project Settings** > **Apps** > **App Store Shared Secret**.
   - *Get this secret from App Store Connect > App Information.*
3. Go to **Entitlements** and create:
   - `premium_access`
   - `couples_access`
4. Go to **Offerings** > **Default**:
   - Create a package named "Monthly" -> Attach `resolveai_premium_monthly` -> Unlock `premium_access`.
   - Create a package named "Couples" -> Attach `resolveai_couples_monthly` -> Unlock `couples_access`.

## 3. Fastlane (Optional Automation)
If you have Ruby installed on your Mac:
1. Open terminal in this project folder.
2. Run `gem install fastlane`.
3. Run `fastlane list_products` to verify your connection to Apple.
