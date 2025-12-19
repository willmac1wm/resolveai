# Quick Icon Setup Guide

Fast guide to generate all icons for ResolveAI.

## 🚀 Quick Start

### 1. Create Source Icon

You need a **1024x1024 PNG** image of your logo.

**Option A: Use the SVG template**
1. Open `assets/icon-source.svg` in Figma/Illustrator
2. Customize the design
3. Export as PNG at 1024x1024
4. Save as `assets/icon-source.png`

**Option B: Use your existing logo**
1. Take your logo
2. Resize to 1024x1024 (square)
3. Add padding (10-15% on all sides)
4. Save as `assets/icon-source.png`

### 2. Install Dependencies

```bash
npm install sharp
```

Or if you prefer ImageMagick:

```bash
brew install imagemagick  # macOS
```

### 3. Generate All Icons

```bash
npm run icons:generate
```

This will generate:
- ✅ Chrome extension icons (16, 48, 128)
- ✅ Web favicons (16, 32, 180, 192, 512)
- ✅ iOS app icons (all sizes)
- ✅ Android app icons (all sizes)

### 4. Verify

- **Web**: Check `public/` directory has favicons
- **Chrome Extension**: Check `chrome-extension/icons/` has icons
- **Mobile**: Run `npm run cap:sync` to copy icons to iOS/Android projects

## 📁 What Gets Generated

```
assets/
├── icon-source.png          # Your source (you create this)
├── ios/                     # iOS icons (auto-generated)
│   ├── icon-20.png
│   ├── icon-29.png
│   └── ... (13 sizes)
└── android/                 # Android icons (auto-generated)
    ├── icon-36.png
    └── ... (7 sizes)

chrome-extension/icons/      # Extension icons (auto-generated)
├── icon16.png
├── icon48.png
└── icon128.png

public/                      # Web favicons (auto-generated)
├── favicon-16x16.png
├── favicon-32x32.png
├── apple-touch-icon.png
├── android-chrome-192x192.png
└── android-chrome-512x512.png
```

## ✅ Done!

Your icons are now ready. The script has:
- ✅ Generated all required sizes
- ✅ Placed them in correct directories
- ✅ Updated manifest.json and index.html references

## 🐛 Troubleshooting

**Script fails?**
- Install Sharp: `npm install sharp`
- Or install ImageMagick: `brew install imagemagick`

**Icons not appearing?**
- Clear browser cache (Cmd+Shift+R)
- Check file paths in manifest.json
- Verify icons exist in public/ directory

**Need help?**
See [ICON_GENERATION_GUIDE.md](./ICON_GENERATION_GUIDE.md) for detailed instructions.

