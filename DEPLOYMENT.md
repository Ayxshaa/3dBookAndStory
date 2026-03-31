# Deployment Guide

## Pre-Deployment Checklist

- [ ] All tests pass
- [ ] TypeScript type checking passes (`npm run lint`)
- [ ] Build completes without errors (`npm run build`)
- [ ] Environment variables configured
- [ ] Gemini API key is valid
- [ ] Documentation is up-to-date

## Environment Variables

Set these on your deployment platform:

```
VITE_GEMINI_API_KEY=your_api_key_here
VITE_APP_ENV=production
VITE_API_TIMEOUT=30000
VITE_MAX_FILE_SIZE=10485760
```

## Vercel Deployment

### Automatic Deployment
1. Push to main branch
2. Vercel automatically builds and deploys

### Manual Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Configure on Vercel Dashboard
1. Go to Settings → Environment Variables
2. Add all required environment variables
3. Redeploy with the new variables

## Other Platforms

### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

Set environment variables in Netlify dashboard → Site settings → Build & deploy.

### AWS Amplify
1. Connect GitHub repository
2. Configure build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Set environment variables in App settings
4. Deploy

### Railway.app
1. Connect GitHub repository
2. Set environment variables
3. Railway auto-detects and builds with Vite
4. Auto-deploys on push

### Render
1. Create new Static Site
2. Connect GitHub repository
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Set environment variables
6. Deploy

## Production Build

```bash
# Create optimized production build
npm run build

# Test production build locally
npm run preview
```

The `dist/` folder contains your production-ready application.

## Performance Optimization

### Already Configured
- Code splitting by Vite
- CSS minification
- JavaScript minification
- Asset optimization
- Tree-shaking

### Additional Optimization
1. **Image Optimization**
   - Use WebP format when possible
   - Lazy load images with `loading="lazy"`

2. **Caching**
   - Use service workers (future enhancement)
   - Configure cache headers on CDN

3. **Monitoring**
   - Set up error tracking (Sentry)
   - Monitor performance metrics

## Troubleshooting

### Build Fails
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install

# Clear Vite cache
rm -rf dist .vite
npm run build
```

### API Key Not Working
- Verify key is valid in Gemini API console
- Check key is set in environment variables
- Ensure no extra whitespace in key

### Blank Page in Production
- Check browser console for errors
- Verify all environment variables are set
- Check that build completed without errors

### Performance Issues
- Check Network tab in DevTools
- Verify images are optimized
- Check for unnecessary re-renders
- Monitor bundle size: `npm run build` shows sizes

## Security

1. **Never commit secrets**
   - Use `.env.local` for local development
   - Set environment variables on deployment platform

2. **Update dependencies**
   ```bash
   npm update
   npm audit fix
   ```

3. **HTTPS**
   - All deployment platforms provide HTTPS by default
   - Always use HTTPS in production

4. **Content Security Policy**
   - Consider adding CSP headers
   - Configure on your deployment platform

## Rollback

If deployment has issues:

### Vercel
```bash
vercel rollback
```

### Netlify
- Go to Deployments tab
- Click on previous deployment
- Publish it

### Other platforms
- Redeploy previous commit
- Or restore from backup

## Analytics & Monitoring

### Add Google Analytics
1. Get tracking ID from GA4
2. Add to environment variables
3. Initialize in `main.tsx`

### Error Tracking (Sentry)
```bash
npm install @sentry/react @sentry/tracing
```

Initialize in `main.tsx` before rendering app.

## Scheduled Deployments

To deploy at specific times:
- Use GitHub Actions workflows
- Netlify Scheduled Deployments
- Vercel Cron Jobs (Pro only)

## CI/CD Pipeline

Example GitHub Actions workflow in `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: 20
      - run: npm install
      - run: npm run lint
      - run: npm run build
      - run: npm run preview
```

## Support

For deployment issues:
1. Check platform documentation
2. Review build logs
3. Test locally with `npm run preview`
4. Check environment variables
5. Contact platform support if needed
