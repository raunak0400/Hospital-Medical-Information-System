# Healthcare Staff Portal - Deployment Guide

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Backend API server running

## Environment Configuration

1. Copy `.env.example` to `.env`
2. Update the environment variables:
   ```
   REACT_APP_API_BASE_URL=https://your-api-domain.com/api
   ```

## Build for Production

### Option 1: Using the build script
```bash
# Windows
./build-production.bat

# Linux/Mac
chmod +x build-production.sh
./build-production.sh
```

### Option 2: Manual build
```bash
# Install dependencies
npm install

# Build for production
npm run build
```

## Deployment Options

### 1. Vercel Deployment (Recommended)
- Use the `vercel-build` script to handle permission issues
- Configure environment variables in Vercel dashboard
- See `VERCEL-DEPLOYMENT.md` for detailed instructions

### 2. Static File Hosting (Netlify, etc.)
- Upload the `build` folder contents to your hosting provider
- Configure redirects for React Router (see _redirects file)

### 2. Web Server (Apache, Nginx)
- Copy `build` folder contents to your web server directory
- Configure server to serve `index.html` for all routes

### 3. Docker Deployment
```dockerfile
FROM nginx:alpine
COPY build/ /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_BASE_URL` | Backend API base URL | `http://localhost:5000/api` |
| `REACT_APP_APP_NAME` | Application name | `Healthcare Staff Portal` |
| `REACT_APP_VERSION` | Application version | `1.0.0` |
| `GENERATE_SOURCEMAP` | Generate source maps | `false` |

## Troubleshooting

### Build Errors
1. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Check Node.js version compatibility
3. Verify all environment variables are set correctly

### Runtime Errors
1. Check browser console for JavaScript errors
2. Verify API endpoints are accessible
3. Check network requests in browser dev tools

## Post-Deployment Checklist

- [ ] Application loads without errors
- [ ] Login functionality works
- [ ] All routes are accessible
- [ ] API calls are successful
- [ ] Role-based access control works
- [ ] Responsive design works on mobile devices
