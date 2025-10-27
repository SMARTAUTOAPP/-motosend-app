# Deployment Guide

## Quick Deploy to Vercel (Recommended)

This project is optimized for Vercel deployment.

### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"

Your site will be live in minutes!

## Deploy to Netlify

```bash
# Build the project
npm run build

# Deploy the .next folder
netlify deploy --prod --dir=.next
```

Or connect your Git repository to Netlify:
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Choose your repository
4. Build command: `npm run build`
5. Publish directory: `.next`
6. Click "Deploy site"

## Deploy to Other Platforms

### AWS Amplify
1. Connect your Git repository
2. Build settings:
   - Build command: `npm run build`
   - Output directory: `.next`
3. Deploy

### DigitalOcean App Platform
1. Create new app from GitHub
2. Configure build:
   - Build command: `npm run build`
   - Run command: `npm start`
3. Deploy

### Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

## Self-Hosting

### Using Node.js

```bash
# Build the application
npm run build

# Start the production server
npm start
```

The application will run on `http://localhost:3000`

### Using PM2 (Process Manager)

```bash
# Install PM2
npm install -g pm2

# Build the application
npm run build

# Start with PM2
pm2 start npm --name "ecu-course" -- start

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

### Using Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t ecu-course .
docker run -p 3000:3000 ecu-course
```

## Environment Variables

This project doesn't require environment variables for basic functionality. If you add features that need them:

1. Create `.env.local` file
2. Add your variables:
   ```
   NEXT_PUBLIC_API_URL=your_api_url
   ```
3. Add to `.gitignore` (already included)
4. Configure in your hosting platform

## Custom Domain

### Vercel
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Netlify
1. Go to "Domain settings"
2. Add custom domain
3. Configure DNS records

## Performance Optimization

The site is already optimized with:
- ✓ Static generation
- ✓ Automatic code splitting
- ✓ Image optimization (if you add images)
- ✓ Minified CSS and JS
- ✓ Gzip compression

## Monitoring

Consider adding:
- **Vercel Analytics**: Built-in with Vercel
- **Google Analytics**: Add tracking code
- **Sentry**: Error tracking
- **LogRocket**: Session replay

## SSL/HTTPS

All recommended platforms provide free SSL certificates automatically:
- Vercel: Automatic
- Netlify: Automatic
- AWS Amplify: Automatic

## Build Verification

Before deploying, always verify:

```bash
# Type check
npx tsc --noEmit

# Build
npm run build

# Test production build locally
npm start
```

## Troubleshooting

### Build fails
- Check Node.js version (18+ recommended)
- Clear cache: `rm -rf .next node_modules && npm install`
- Check for TypeScript errors: `npx tsc --noEmit`

### Styles not loading
- Verify Tailwind config paths
- Check `globals.css` imports
- Clear build cache

### 404 errors
- Ensure all routes are in `app/` directory
- Check file naming conventions
- Verify build completed successfully

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All navigation links work
- [ ] Mobile responsive design works
- [ ] Forms submit properly (if added)
- [ ] Images load (if added)
- [ ] SSL certificate active
- [ ] Custom domain configured (if applicable)
- [ ] Analytics tracking (if added)
- [ ] SEO meta tags present

## Continuous Deployment

Most platforms support automatic deployments:

1. **Push to main branch** → Automatic deployment
2. **Pull request** → Preview deployment
3. **Merge PR** → Production deployment

Configure branch settings in your hosting platform.

## Scaling

This static site can handle high traffic with minimal configuration:
- Vercel: Automatic scaling
- Netlify: Automatic scaling
- CDN: Content delivered from edge locations worldwide

## Cost Estimates

### Free Tier Options
- **Vercel**: Free for personal projects
- **Netlify**: Free for personal projects
- **GitHub Pages**: Free (requires static export)

### Paid Options
- **Vercel Pro**: $20/month
- **Netlify Pro**: $19/month
- **AWS Amplify**: Pay per use (~$5-20/month)

## Support

For deployment issues:
- Check platform documentation
- Review build logs
- Contact platform support
- Check Next.js deployment docs

## Updates

To update the deployed site:

```bash
# Make changes
git add .
git commit -m "Update content"
git push

# Automatic deployment will trigger
```

Or manually:
```bash
npm run build
vercel --prod
```

---

**Ready to deploy?** Choose your platform and follow the steps above!
