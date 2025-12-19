<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# ResolveAI: The AI Communication Architect for Couples

ResolveAI is a clinical-grade "relationship spell-check" designed to intercept toxic communication and replace it with constructive, empathy-driven dialogue. Available as:
- **Native Mobile App** for iOS and Android
- **Chrome Extension** for rewriting messages on any website (like Grammarly)

## 🚀 Features

- **Magic Wave Rewriter**: Real-time message analysis and rewriting using NVC and Gottman Method
- **Wingman**: Subtext decoder using Attachment Theory
- **Relationship Memory Bank™**: AI learns from interactions to personalize advice
- **AI Love Coach**: Persistent chat interface for relationship guidance
- **Daily Rituals**: AI-generated connection questions
- **Conflict Mediator Mode**: Premium feature for high-stakes arguments
- **Native Haptic Feedback**: Physical sensations for warnings and success
- **Monthly Subscriptions**: Individual ($8.99/mo) and Couples ($14.99/mo) plans via RevenueCat
- **Chrome Extension**: Rewrite messages on Gmail, WhatsApp Web, Slack, and more

## 🌐 Chrome Extension

**Use ResolveAI on any website!** The Chrome extension works just like Grammarly - select text and rewrite it with empathy and clarity.

### Quick Start (Extension)

1. **Install Extension:**
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `chrome-extension` folder

2. **Configure API Key:**
   - Click the extension icon
   - Enter your Google Gemini API key
   - Get your key from [Google AI Studio](https://aistudio.google.com/app/apikey)

3. **Start Using:**
   - Select text on any webpage
   - Click the floating "Resolve" button
   - View and replace rewritten text

📖 **Full Extension Guide**: See [chrome-extension/README.md](./chrome-extension/README.md)

## 📱 Mobile App Setup

**This is a native mobile app for iOS and Android.** The web version is for development/testing only.

### Prerequisites

- Node.js 18+
- **For iOS:** macOS with Xcode 15+ and Apple Developer account
- **For Android:** Android Studio and Java JDK 17+
- RevenueCat account
- Google Gemini API key
- Supabase account

### Quick Start (Mobile)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_REVENUECAT_IOS_KEY=appl_your_ios_key
   VITE_REVENUECAT_ANDROID_KEY=goog_your_android_key
   ```

3. **Build the app:**
   ```bash
   npm run build
   ```

4. **Initialize mobile projects (first time only):**
   ```bash
   # For iOS
   npm run cap:add:ios
   cd ios/App && pod install && cd ../..
   
   # For Android
   npm run cap:add:android
   ```

5. **Open in IDE and run:**
   ```bash
   # iOS
   npm run mobile:ios
   
   # Android
   npm run mobile:android
   ```

### 📖 Detailed Mobile Build Guide

- **[QUICK_START_MOBILE.md](./QUICK_START_MOBILE.md)** - Fast setup guide
- **[MOBILE_BUILD_GUIDE.md](./MOBILE_BUILD_GUIDE.md)** - Complete build instructions
- **[MOBILE_SETUP.md](./MOBILE_SETUP.md)** - RevenueCat and store setup

## 🛠 Tech Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Mobile**: Capacitor 5
- **AI**: Google Gemini 3 Pro & 2.5 Flash
- **Subscriptions**: RevenueCat
- **Backend**: Supabase
- **Haptics**: Capacitor Haptics

## 🧠 Psychological Frameworks

- **Nonviolent Communication (NVC)**: Observation → Feeling → Need → Request
- **Gottman Method**: Focus on "Softened Startups" and 5:1 positive-to-negative ratio
- **Emotionally Focused Therapy (EFT)**: Identifying negative cycles and vulnerable emotions
- **Attachment Theory**: Decoding partner needs and providing secure responses

## 📦 Project Structure

```
├── components/          # React components
│   ├── ChatInterface.tsx    # Main message rewriting interface
│   ├── CoachInterface.tsx   # AI Love Coach
│   ├── Pricing.tsx          # Subscription management
│   └── ...
├── services/            # Core services
│   ├── geminiService.ts     # Gemini AI integration
│   ├── purchases.ts         # RevenueCat integration
│   ├── supabase.ts          # Database & auth
│   └── haptics.ts           # Native haptic feedback
├── types.ts             # TypeScript definitions
└── constants.ts        # App constants & system prompts
```

## 🔐 Security & Privacy

- Zero-knowledge mode available (offline-only)
- Partner linking with secure 6-digit codes
- Private individual chat histories
- All data encrypted in transit and at rest

## 📄 License

Private - All rights reserved

## 🤝 Support

For setup help, see [MOBILE_SETUP.md](./MOBILE_SETUP.md) or contact support@resolveai.com
