# Deployment Guide

Complete step-by-step instructions for deploying your portfolio to Vercel or Netlify.

## Prerequisites

- Project code pushed to a Git repository (GitHub, GitLab, or Bitbucket)
- Account on Vercel or Netlify (free tier available)

## Option 1: Deploy to Vercel (Recommended)

Vercel offers the best experience for Vite/React applications with automatic HTTPS, global CDN, and instant deployments.

### Step-by-Step Instructions

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Sign up for Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Sign Up"
   - Choose "Continue with GitHub" (recommended)

3. **Import Project**
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Click "Import"

4. **Configure Project**
   - Framework Preset: Vite (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `dist` (default)
   - Install Command: `npm install` (default)

5. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes for deployment to complete
   - Your site is now live!

6. **Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed
   - HTTPS is automatically configured

### Automatic Deployments

Every push to your main branch will automatically trigger a new deployment.

### Environment Variables (if needed)

- Go to Project Settings → Environment Variables
- Add any secrets (API keys, etc.)
- Redeploy for changes to take effect

---

## Option 2: Deploy to Netlify

Netlify is another excellent option with similar features and easy form handling.

### Step-by-Step Instructions

1. **Push to GitHub** (if not done already)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Sign up for Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Sign Up"
   - Choose "GitHub" (recommended)

3. **Create New Site**
   - Click "Add new site" → "Import an existing project"
   - Click "GitHub"
   - Authorize Netlify
   - Select your repository

4. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

5. **Wait for Deployment**
   - First build takes 2-3 minutes
   - You'll get a random subdomain like `random-name-123.netlify.app`

6. **Custom Domain (Optional)**
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Follow DNS configuration instructions
   - Free HTTPS included

### Netlify Forms Setup

If using Netlify Forms for the contact form:

1. Update `src/components/ContactForm.tsx`:
   - Add `data-netlify="true"` to the `<form>` element
   - Add `name="contact"` attribute

2. Create a hidden form in `public/index.html` (for form detection):
   ```html
   <form name="contact" netlify netlify-honeypot="bot-field" hidden>
     <input type="text" name="name" />
     <input type="email" name="email" />
     <textarea name="message"></textarea>
   </form>
   ```

3. Redeploy
4. View form submissions in Netlify dashboard

### Automatic Deployments

Every push to your main branch triggers a new deployment automatically.

---

## Option 3: GitHub Pages

Free hosting directly from your GitHub repository.

### Setup Instructions

1. **Install gh-pages package**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add these scripts:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts**
   Add base path (replace with your repo name):
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` / `root`
   - Save

6. **Access Your Site**
   - URL: `https://yourusername.github.io/your-repo-name/`

### Limitations

- No custom domain on free plan
- Slower build/deploy process
- No automatic HTTPS for custom domains

---

## Troubleshooting

### Build Fails

**Issue**: "Module not found" errors
- **Solution**: Run `npm install` locally and commit `package-lock.json`

**Issue**: Build succeeds locally but fails in deployment
- **Solution**: Check Node.js version. Update in build settings to match local version.

### Routing Issues (404 on Refresh)

**Vercel**: Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Netlify**: Create `public/_redirects`:
```
/*    /index.html   200
```

### Contact Form Not Working

- **Vercel**: Must use external service (Formspree, etc.)
- **Netlify**: Ensure `data-netlify="true"` is on form element
- Check browser console for errors

### Slow Initial Load

- Enable caching headers
- Optimize images (use WebP)
- Consider lazy loading components
- Check Lighthouse report for specifics

---

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All pages are accessible
- [ ] Images load properly
- [ ] Contact form works
- [ ] Mobile responsive
- [ ] Theme toggle persists
- [ ] Social links work
- [ ] Resume download works
- [ ] SEO tags are correct
- [ ] No console errors
- [ ] Run Lighthouse audit (aim for 90+ scores)

---

## Monitoring & Analytics

### Google Analytics

1. Create property at [analytics.google.com](https://analytics.google.com)
2. Get tracking ID
3. Add to `index.html`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_TRACKING_ID');
   </script>
   ```

### Vercel Analytics

- Enable in project settings (free for hobby plan)
- Provides Web Vitals monitoring

### Netlify Analytics

- Enable in site settings (paid feature)
- Server-side analytics, no JavaScript required

---

## Updating Your Site

1. Make changes locally
2. Test with `npm run dev`
3. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push
   ```
4. Deployment happens automatically!

---

## Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **Vite Docs**: https://vitejs.dev
- **Community**: Join Discord communities for support

---

Happy deploying! 🚀
