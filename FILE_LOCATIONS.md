# File Locations Guide

Complete guide to where all ResolveAI files are saved on your system.

## 📍 Project Root Directory

```
/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter
```

## 📂 Main Directories

### Chrome Extension
**Location:** `chrome-extension/`

**Files:**
- `manifest.json` - Extension configuration
- `background.js` - Service worker (API calls)
- `content.js` - Content script (floating button)
- `content.css` - Extension styles
- `popup.html` - Extension popup UI
- `popup.js` - Popup logic
- `options.html` - Settings page
- `options.js` - Settings logic
- `README.md` - Extension documentation
- `CHROME_EXTENSION_SETUP.md` - Setup guide

**Icons:**
- `chrome-extension/icons/` - Extension icons (16, 48, 128)

### Assets (Icons & Images)
**Location:** `assets/`

**Files:**
- `icon-source.svg` - SVG logo template
- `icon-source.png` - Source icon (1024x1024) - **YOU CREATE THIS**
- `ios/` - iOS app icons (generated)
- `android/` - Android app icons (generated)

### Public (Web Assets)
**Location:** `public/`

**Files:**
- `favicon-16x16.png` - Browser tab icon (generated)
- `favicon-32x32.png` - Browser tab icon high DPI (generated)
- `apple-touch-icon.png` - Apple touch icon (generated)
- `android-chrome-192x192.png` - Android icon (generated)
- `android-chrome-512x512.png` - Android splash (generated)

### Scripts
**Location:** `scripts/`

**Files:**
- `generate-icons.js` - Icon generation script

### Documentation
**Location:** Root directory

**Files:**
- `ICON_GENERATION_GUIDE.md` - Complete icon guide
- `QUICK_ICON_SETUP.md` - Quick icon setup
- `MOBILE_BUILD_GUIDE.md` - Mobile build guide
- `REVENUECAT_PRICING_PLAN.md` - Pricing setup
- `README.md` - Main documentation

## 🗂️ Full Path Examples

### Chrome Extension Files
```
/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/chrome-extension/manifest.json
/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/chrome-extension/background.js
/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/chrome-extension/content.js
/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/chrome-extension/popup.html
```

### Icon Files
```
/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/assets/icon-source.svg
/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/assets/icon-source.png (create this)
/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/chrome-extension/icons/icon16.png
/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/public/favicon-16x16.png
```

### Scripts
```
/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/scripts/generate-icons.js
```

## 📦 Sharing Options

### Option 1: Share Entire Project
Zip the entire project folder:
```bash
cd /Users/williammacomber/Desktop/resolveai
zip -r resolveai-project.zip resolveai---relationship-rewriter
```

### Option 2: Share Chrome Extension Only
Zip just the extension:
```bash
cd /Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter
zip -r resolveai-extension.zip chrome-extension/
```

### Option 3: Share Specific Files
Copy specific files to a shareable location:
```bash
# Create share folder
mkdir ~/Desktop/resolveai-share

# Copy Chrome extension
cp -r chrome-extension ~/Desktop/resolveai-share/

# Copy documentation
cp *.md ~/Desktop/resolveai-share/
```

## 🔗 Quick Access

**To open in Finder:**
```bash
open /Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter
```

**To open Chrome extension folder:**
```bash
open /Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/chrome-extension
```

**To open assets folder:**
```bash
open /Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter/assets
```

## 📝 Git Repository

All files are also saved in git. To share via git:

```bash
# View remote (if configured)
git remote -v

# Push to GitHub/GitLab
git push origin main
```

## 💾 Backup Locations

Your files are saved in:
1. **Local disk:** `/Users/williammacomber/Desktop/resolveai/resolveai---relationship-rewriter`
2. **Git repository:** Same location (with version history)

---

**Note:** All paths are absolute. You can copy/paste these paths directly into Finder or Terminal.

