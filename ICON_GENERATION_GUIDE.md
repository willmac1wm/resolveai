# Icon Generation Guide

Complete guide to generate all required icons and favicons for ResolveAI.

## 📋 Required Icons

### Chrome Extension
- `16x16` - Toolbar icon
- `48x48` - Extension management
- `128x128` - Chrome Web Store

### Web App (Favicons)
- `16x16` - Browser tab
- `32x32` - Browser tab (high DPI)
- `180x180` - Apple touch icon
- `192x192` - Android home screen
- `512x512` - Android splash screen

### iOS App
- `20x20` - Notification (small)
- `29x29` - Settings
- `40x40` - Spotlight (small)
- `58x58` - Settings (2x)
- `60x60` - App icon (small)
- `76x76` - App icon (iPad)
- `80x80` - Spotlight (2x)
- `87x87` - Settings (3x)
- `120x120` - App icon (2x)
- `152x152` - App icon (iPad 2x)
- `167x167` - App icon (iPad Pro)
- `180x180` - App icon (3x)
- `1024x1024` - App Store

### Android App
- `36x36` - Launcher (ldpi)
- `48x48` - Launcher (mdpi)
- `72x72` - Launcher (hdpi)
- `96x96` - Launcher (xhdpi)
- `144x144` - Launcher (xxhdpi)
- `192x192` - Launcher (xxxhdpi)
- `512x512` - Google Play Store

## 🎨 Step 1: Create Source Icon

You need a **1024x1024 PNG** source image with your logo.

### Option A: Use the SVG Template

1. Open `assets/icon-source.svg` in a design tool (Figma, Illustrator, etc.)
2. Customize the design
3. Export as PNG at 1024x1024 resolution
4. Save as `assets/icon-source.png`

### Option B: Create from Scratch

1. Create a 1024x1024 PNG image
2. Use a transparent background (or white/colored background)
3. Ensure the logo is centered and has padding (about 10-15% on all sides)
4. Save as `assets/icon-source.png`

### Design Guidelines

- **Square format**: 1024x1024 pixels
- **Padding**: Leave 10-15% padding around edges
- **Colors**: Use your brand colors (purple gradient: #6366f1 to #8b5cf6)
- **Style**: Simple, recognizable icon that works at small sizes
- **Format**: PNG with transparency (or solid background)

## 🛠 Step 2: Generate All Icons

### Method 1: Using the Script (Recommended)

1. **Install dependencies:**
   ```bash
   npm install sharp
   # OR
   brew install imagemagick  # macOS
   ```

2. **Run the generator:**
   ```bash
   node scripts/generate-icons.js assets/icon-source.png
   ```

   The script will:
   - Generate all Chrome extension icons
   - Generate all favicons
   - Generate all iOS app icons
   - Generate all Android app icons
   - Place them in the correct directories

### Method 2: Using Capacitor Assets (For Mobile Only)

1. **Install Capacitor Assets:**
   ```bash
   npm install -D @capacitor/assets
   ```

2. **Generate mobile icons:**
   ```bash
   npx @capacitor/assets generate \
     --iconPath assets/icon-source.png \
     --splashPath assets/splash-source.png
   ```

   This only generates mobile icons, not Chrome extension or favicons.

### Method 3: Manual Generation

Use an online tool or design software:

1. **Favicon Generator**: https://realfavicongenerator.net/
   - Upload your 1024x1024 source
   - Download all favicon formats
   - Place in `public/` directory

2. **Icon Generator**: https://www.appicon.co/
   - Upload your source
   - Select iOS and Android
   - Download and extract to `assets/ios/` and `assets/android/`

3. **Chrome Extension Icons**: Use ImageMagick or online tool
   - Generate 16x16, 48x48, 128x128
   - Place in `chrome-extension/icons/`

## 📁 Directory Structure

After generation, your icons should be organized like this:

```
assets/
├── icon-source.png          # Your 1024x1024 source
├── icon-source.svg          # SVG template
├── ios/
│   ├── icon-20.png
│   ├── icon-29.png
│   └── ... (all iOS sizes)
└── android/
    ├── icon-36.png
    ├── icon-48.png
    └── ... (all Android sizes)

chrome-extension/
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png

public/
├── favicon-16x16.png
├── favicon-32x32.png
├── apple-touch-icon.png
├── android-chrome-192x192.png
└── android-chrome-512x512.png
```

## ✅ Step 3: Verify Icons

1. **Chrome Extension:**
   - Load extension in Chrome
   - Check toolbar icon appears correctly
   - Check extension popup icon

2. **Web App:**
   - Open `index.html` in browser
   - Check favicon appears in tab
   - Test on mobile (Apple touch icon)

3. **Mobile Apps:**
   - Run `npm run cap:sync`
   - Open in Xcode/Android Studio
   - Verify icons appear correctly

## 🔧 Troubleshooting

### Icons Not Appearing

1. **Clear cache**: Hard refresh browser (Cmd+Shift+R)
2. **Check paths**: Verify icon paths in manifest.json and index.html
3. **Check format**: Ensure icons are PNG format
4. **Check size**: Verify icons are correct dimensions

### Icons Look Blurry

1. **Use high-res source**: Start with 1024x1024 or larger
2. **Avoid upscaling**: Don't scale up small images
3. **Use vector source**: Start with SVG if possible

### Script Errors

1. **Install Sharp**: `npm install sharp`
2. **Or install ImageMagick**: `brew install imagemagick`
3. **Check source file**: Ensure source image exists and is valid PNG

## 📝 Quick Reference

### Generate All Icons
```bash
node scripts/generate-icons.js assets/icon-source.png
```

### Generate Mobile Icons Only
```bash
npx @capacitor/assets generate --iconPath assets/icon-source.png
```

### Generate Favicons Only
Use https://realfavicongenerator.net/ and place files in `public/`

## 🎨 Design Resources

- **Icon Design Tools**: Figma, Sketch, Adobe Illustrator
- **Online Generators**: 
  - https://realfavicongenerator.net/ (Favicons)
  - https://www.appicon.co/ (Mobile icons)
  - https://www.favicon-generator.org/ (Favicons)

## 📚 Next Steps

1. ✅ Create source icon (1024x1024 PNG)
2. ✅ Run icon generator script
3. ✅ Verify icons in all platforms
4. ✅ Update manifest.json and index.html with icon paths
5. ✅ Test on all platforms

---

**Note**: The SVG template in `assets/icon-source.svg` is a starting point. Customize it with your actual logo design.

