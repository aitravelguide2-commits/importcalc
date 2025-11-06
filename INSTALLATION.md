# 🚀 Installation Guide

## Quick Start

### Prerequisites

- **Node.js** 18.0.0 or higher
- **npm** 9.0.0 or higher (comes with Node.js)
- **Git** (optional, for version control)

Verify your setup:
```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be 9.0.0 or higher
```

---

## Step-by-Step Installation

### 1. Navigate to Project Directory

```bash
cd "Import Kalk"
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- React & React DOM
- Vite (build tool)
- Tailwind CSS
- Lucide React (icons)
- All development dependencies

**Time**: ~2-3 minutes depending on internet speed

### 3. Verify Configuration

Check that the N8N webhook URL is configured in `config/constants.js`:

```javascript
export const CONFIG = {
  N8N_WEBHOOK_URL: 'https://n8n.tripvega.com/webhook/product-analysis',
  // ...
};
```

---

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

The app will start at:
- **URL**: `http://localhost:5174`
- **Auto-opens**: Browser should open automatically

**Features in dev mode**:
- Hot reload (changes update instantly)
- Source maps (better debugging)
- Error overlay

### Stop the Server

Press `Ctrl + C` in the terminal

---

## 🏗️ Building for Production

### Create Production Build

```bash
npm run build
```

This creates an optimized build in the `dist/` folder:
- Minified code
- Optimized assets
- Tree shaking (removes unused code)

### Preview Production Build

```bash
npm run preview
```

Test the production build locally before deploying.

---

## 📦 Deployment

### Deploy to Any Static Hosting

You can deploy the `dist/` folder to:

- **Vercel**: `vercel deploy dist`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Upload `dist/` contents
- **AWS S3**: Upload `dist/` folder
- **Cloudflare Pages**: Connect repository

### Environment Variables (Optional)

For production, you might want to use environment variables:

1. Create `.env` file:
```
VITE_N8N_WEBHOOK_URL=https://n8n.tripvega.com/webhook/product-analysis
```

2. Update `config/constants.js`:
```javascript
export const CONFIG = {
  N8N_WEBHOOK_URL: import.meta.env.VITE_N8N_WEBHOOK_URL || 'https://n8n.tripvega.com/webhook/product-analysis',
};
```

---

## 🐛 Troubleshooting

### Port Already in Use

If port 5173 is taken:

1. Kill the process:
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill -9
```

2. Or change port in `vite.config.js`:
```javascript
server: {
  port: 5174,  // Change to available port
},
```

### Module Not Found Errors

Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Tailwind Not Working

1. Check `tailwind.config.js` includes all files:
```javascript
content: [
  "./index.html",
  "./*.{js,jsx}",
  "./components/**/*.{js,jsx}",
  "./hooks/**/*.{js,jsx}",
],
```

2. Check `index.css` has Tailwind directives:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### N8N Webhook Not Responding

1. Verify webhook URL is correct
2. Check N8N workflow is active
3. Test webhook in Postman or curl:
```bash
curl -X POST https://n8n.tripvega.com/webhook/product-analysis \
  -H "Content-Type: application/json" \
  -d '{"product_input":"test"}'
```

---

## 📋 Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Building
npm run build        # Create production build
npm run preview      # Preview production build

# Code Quality
npm run lint         # Check for linting errors
```

---

## 🧪 Testing Setup (Optional)

To add testing:

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

Create `vitest.config.js`:
```javascript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
})
```

Add test script:
```json
{
  "scripts": {
    "test": "vitest"
  }
}
```

---

## 📝 Project Files Created

After installation, you'll have:

```
Import Kalk/
├── node_modules/          # Dependencies (auto-generated)
├── dist/                  # Build output (auto-generated)
├── .gitignore             # Git ignore rules
├── package.json           # Dependencies & scripts
├── package-lock.json      # Lock file (auto-generated)
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
├── index.html             # HTML entry point
├── main.jsx               # React entry point
├── index.css              # Global styles
├── importcalculator.jsx   # Main component
├── config/                # Configuration
├── services/              # Business logic
├── components/            # UI components
├── hooks/                 # Custom hooks
├── utils/                 # Utilities
├── README.md              # Documentation
├── PROJECT_STRUCTURE.md   # Structure docs
└── INSTALLATION.md        # This file
```

---

## ✅ Verify Installation

After installation, verify everything works:

1. **Start dev server**: `npm run dev`
2. **Open browser**: Should see "Import-Kalkulator"
3. **Type in search**: Should show suggestions
4. **Test form**: Fill and submit
5. **Check console**: No errors

---

## 🆘 Need Help?

Common issues and solutions:

### "Cannot find module"
→ Run `npm install` again

### "Port 3000 already in use"
→ Change port in `vite.config.js` or kill process

### "Tailwind styles not working"
→ Check `tailwind.config.js` and restart dev server

### "N8N webhook error"
→ Verify URL is correct and workflow is active

---

## 🎉 You're All Set!

Your Import Calculator is now ready to use!

Next steps:
1. Customize configuration in `config/constants.js`
2. Add your N8N workflows
3. Implement web scraping in `services/webScraperService.js`
4. Deploy to production

Happy coding! 🚀

