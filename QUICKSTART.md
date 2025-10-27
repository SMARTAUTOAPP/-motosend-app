# Quick Start Guide

Get your ECU Repair & Diagnostic Course website up and running in minutes!

## 🚀 Fast Track (3 Steps)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

**That's it!** Your website is now running locally.

---

## 📦 What You'll See

When you open the site, you'll find:

1. **Navigation Bar** - Fixed at top with menu items
2. **Hero Section** - Main headline and call-to-action
3. **Features** - 6 key benefits of the course
4. **Curriculum** - All 12 modules with details
5. **Testimonials** - Student success stories
6. **Pricing** - 3 pricing tiers
7. **Footer** - Links and social media

---

## 🎨 Quick Customization

### Change the Brand Name
**File**: `components/Navigation.tsx`
```typescript
// Line 13
<span className="text-2xl font-bold text-primary-700">Your Brand</span>
```

### Update Course Title
**File**: `components/Hero.tsx`
```typescript
// Line 11
<h1>Your Course Title</h1>
```

### Modify Pricing
**File**: `components/Pricing.tsx`
```typescript
// Lines 5-50
const plans = [
  {
    name: "Your Plan",
    price: "999",
    // ... modify as needed
  }
]
```

### Change Colors
**File**: `tailwind.config.ts`
```typescript
colors: {
  primary: {
    600: '#your-color',
  }
}
```

---

## 🌐 Deploy in 5 Minutes

### Deploy to Vercel (Easiest)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push
   ```

2. **Go to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Click "Deploy"

3. **Done!** Your site is live.

### Deploy via CLI
```bash
npm i -g vercel
vercel
```

---

## 📱 Test Responsive Design

### Desktop View
- Open [http://localhost:3000](http://localhost:3000)
- Full navigation bar visible
- 3-column layouts

### Tablet View
- Open browser DevTools (F12)
- Toggle device toolbar
- Select iPad or similar
- 2-column layouts

### Mobile View
- Select iPhone or similar
- Hamburger menu appears
- Single column layouts
- Touch-friendly buttons

---

## ✅ Verify Everything Works

### Check Build
```bash
npm run build
```
Should complete without errors.

### Check Types
```bash
npx tsc --noEmit
```
Should show no errors.

### Check Linting
```bash
npm run lint
```
Should pass all checks.

---

## 🎯 Common Tasks

### Add a New Section
1. Create component in `/components/`
2. Import in `app/page.tsx`
3. Add to page layout

### Update Content
- Edit component files directly
- Changes auto-reload in dev mode
- Rebuild for production

### Change Images (when adding)
1. Add images to `/public/`
2. Use Next.js Image component
3. Update `next.config.ts` if needed

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Styles Not Loading
```bash
# Restart dev server
# Press Ctrl+C
npm run dev
```

### TypeScript Errors
```bash
# Check for errors
npx tsc --noEmit

# Fix errors in reported files
```

---

## 📚 Learn More

### Documentation Files
- **README.md** - Project overview
- **FEATURES.md** - Detailed features
- **DEPLOYMENT.md** - Deploy guide
- **PROJECT_SUMMARY.md** - Complete summary

### External Resources
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs)

---

## 🎓 Next Steps

### For Development
1. Customize content
2. Add your branding
3. Update pricing
4. Add real testimonials
5. Test thoroughly

### For Production
1. Build the project
2. Test production build
3. Deploy to hosting
4. Configure domain
5. Set up analytics

### For Enhancement
1. Add payment integration
2. Create user accounts
3. Add video hosting
4. Set up email
5. Add contact form

---

## 💡 Pro Tips

### Development
- Use `npm run dev` for hot reload
- Keep DevTools open for debugging
- Test on real devices
- Check mobile responsiveness

### Performance
- Optimize images before adding
- Keep bundle size small
- Use lazy loading when needed
- Monitor build size

### SEO
- Update meta tags in `layout.tsx`
- Add structured data
- Create sitemap
- Submit to search engines

### Maintenance
- Update dependencies regularly
- Monitor for security issues
- Backup your code
- Version control everything

---

## 🎉 You're Ready!

Your ECU Repair & Diagnostic Course website is ready to go. 

**Need help?** Check the documentation files or visit the Next.js community.

**Ready to launch?** Follow the deployment guide in `DEPLOYMENT.md`.

**Happy coding!** 🚀
