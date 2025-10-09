# Staff Portal Deployment Checklist

## Pre-Deployment Steps

### 1. Environment Setup
- [ ] Copy `.env.example` to `.env`
- [ ] Update `REACT_APP_API_BASE_URL` to production API endpoint
- [ ] Verify all environment variables are set correctly

### 2. Code Quality
- [ ] Run `npm run build` to check for build errors
- [ ] Fix any linting warnings or errors
- [ ] Test all major user flows locally
- [ ] Verify all routes work correctly

### 3. Dependencies
- [ ] Run `npm audit` to check for security vulnerabilities
- [ ] Update any critical security patches
- [ ] Verify all dependencies are compatible

## Build Process

### Option 1: Automated Build
```bash
# Run the automated fix script
./fix-build-issues.bat

# Or run the production build script
./build-production.bat
```

### Option 2: Manual Build
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Build for production
npm run build
```

## Deployment Options

### 1. Static Hosting (Netlify/Vercel)
- [ ] Upload `build` folder contents
- [ ] Configure environment variables in hosting dashboard
- [ ] Set up custom domain (if needed)
- [ ] Test all routes work with redirects

### 2. Docker Deployment
```bash
# Build Docker image
docker build -t staff-portal .

# Run container
docker run -p 80:80 staff-portal
```

### 3. Traditional Web Server
- [ ] Copy `build` folder to web server directory
- [ ] Configure server for SPA routing
- [ ] Set up SSL certificate
- [ ] Configure reverse proxy (if needed)

## Post-Deployment Verification

### Functionality Tests
- [ ] Application loads without console errors
- [ ] Login page is accessible
- [ ] Staff can log in with valid credentials
- [ ] Role-based routing works correctly
- [ ] API calls are successful
- [ ] All CRUD operations work
- [ ] File uploads work (if applicable)

### Performance Tests
- [ ] Page load times are acceptable
- [ ] Images and assets load correctly
- [ ] Mobile responsiveness works
- [ ] Cross-browser compatibility

### Security Tests
- [ ] HTTPS is enforced (production)
- [ ] Authentication redirects work
- [ ] Unauthorized access is blocked
- [ ] API endpoints are secured

## Troubleshooting

### Common Build Issues
1. **Heroicons Import Errors**
   - Run `fix-heroicons.ps1` script
   - Update to `@heroicons/react/24/outline`

2. **React Version Conflicts**
   - Downgrade to React 18.2.0
   - Update testing library versions

3. **Environment Variable Issues**
   - Ensure variables start with `REACT_APP_`
   - Restart development server after changes

### Common Runtime Issues
1. **Blank Page After Deployment**
   - Check browser console for errors
   - Verify build files are served correctly
   - Check routing configuration

2. **API Connection Issues**
   - Verify API endpoint is accessible
   - Check CORS configuration
   - Verify authentication tokens

3. **Route Not Found Errors**
   - Configure server for SPA routing
   - Add `_redirects` file for Netlify
   - Set up proper nginx configuration

## Monitoring

### Post-Deployment Monitoring
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Monitor API response times
- [ ] Track user authentication issues
- [ ] Monitor browser console errors

### Regular Maintenance
- [ ] Update dependencies monthly
- [ ] Monitor security advisories
- [ ] Backup user data regularly
- [ ] Review and rotate API keys
