# Sharing & Publishing Storybook

Guide for sharing and publishing your Storybook to various platforms.

## 1. Build Static Storybook

### Production Build

```bash
npm run build-storybook
```

Output: `storybook-static/` directory containing static files.

### Build Options

```bash
# Custom output directory
npm run build-storybook -- -o ./dist/storybook

# Specify configuration directory
npm run build-storybook -- -c .storybook

# Stats file for webpack analysis
npm run build-storybook -- --webpack-stats-json
```

## 2. Deployment Options

### Vercel

1. **Via Vercel CLI**
   ```bash
   npm i -g vercel
   vercel --prod
   ```

2. **Via Git Integration**
   - Connect repository to Vercel
   - Set build command: `npm run build-storybook`
   - Set output directory: `storybook-static`

### Netlify

1. **Drag & Drop**
   - Build locally
   - Drag `storybook-static` to Netlify

2. **Git Integration**
   ```toml
   # netlify.toml
   [build]
     command = "npm run build-storybook"
     publish = "storybook-static"
   ```

### GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts
"deploy-storybook": "gh-pages -d storybook-static"

# Build and deploy
npm run build-storybook
npm run deploy-storybook
```

### Chromatic

Best for teams needing visual regression testing.

```bash
# Install Chromatic
npm install --save-dev chromatic

# Publish
npx chromatic --project-token=<your-token>

# With auto-accept
npx chromatic --auto-accept-changes
```

**Benefits:**
- Visual regression testing
- Built-in review workflow
- Automatic snapshots
- Collaboration features

### AWS S3

```bash
# Build
npm run build-storybook

# Upload to S3
aws s3 sync storybook-static/ s3://your-bucket-name --acl public-read

# Enable static website hosting
aws s3 website s3://your-bucket-name/ --index-document index.html
```

### Docker

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build-storybook

FROM nginx:alpine
COPY --from=0 /app/storybook-static /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
docker build -t my-storybook .
docker run -p 8080:80 my-storybook
```

## 3. Password Protection

### Netlify Password

```toml
# netlify.toml
[[headers]]
  for = "/*"
  [headers.values]
    Basic-Auth = "username:password"
```

### Vercel Password

Add to `vercel.json`:

```json
{
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1",
      "headers": {
        "WWW-Authenticate": "Basic realm=\"Storybook\""
      }
    }
  ]
}
```

### Custom Auth Wrapper

```typescript
// .storybook/middleware.js
module.exports = function expressMiddleware(router) {
  router.use((req, res, next) => {
    const auth = req.headers.authorization;
    
    if (!auth || !checkAuth(auth)) {
      res.setHeader('WWW-Authenticate', 'Basic realm="Storybook"');
      res.status(401).send('Authentication required');
      return;
    }
    
    next();
  });
};
```

## 4. Publishing as NPM Package

### Package Setup

```json
{
  "name": "@mycompany/design-system",
  "version": "1.0.0",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist",
    "README.md"
  ],
  "scripts": {
    "build": "tsc && vite build",
    "prepublishOnly": "npm run build"
  }
}
```

### Export Components

```typescript
// src/index.ts
export { default as Button } from './components/Button';
export { default as Input } from './components/Input';
export * from './types';
```

### Publish

```bash
# Login to npm
npm login

# Publish
npm publish --access public

# For scoped packages
npm publish --access public
```

### Versioning

```bash
# Patch release (1.0.0 -> 1.0.1)
npm version patch

# Minor release (1.0.0 -> 1.1.0)
npm version minor

# Major release (1.0.0 -> 2.0.0)
npm version major

# Custom version
npm version 1.2.3
```

## 5. Embed Storybook

### Iframe Embedding

```html
<iframe 
  src="https://your-storybook.com/?path=/story/button--primary"
  width="100%"
  height="600"
  frameborder="0"
></iframe>
```

### Specific Story

```html
<iframe 
  src="https://your-storybook.com/iframe.html?id=button--primary&viewMode=story"
  width="800"
  height="500"
></iframe>
```

### Parameters

- `?path=/story/button--primary` - Full UI
- `/iframe.html?id=button--primary` - Story only
- `&viewMode=docs` - Docs view
- `&viewMode=story` - Canvas view

## 6. Sharing Stories

### Export for Reuse

```typescript
// Button.stories.ts
export const Primary: Story = { /* ... */ };
export const Secondary: Story = { /* ... */ };

// Other file
import { Primary } from './Button.stories';
```

### Composition

```typescript
// .storybook/main.ts
export default {
  refs: {
    'design-system': {
      title: 'Design System',
      url: 'https://design-system.com/storybook',
    },
  },
};
```

## 7. CDN Distribution

### Using unpkg

```html
<script src="https://unpkg.com/@mycompany/design-system@1.0.0/dist/bundle.js"></script>
```

### Custom CDN

```bash
# Upload to CDN
aws cloudfront create-distribution \
  --origin-domain-name your-bucket.s3.amazonaws.com \
  --default-root-object index.html
```

## 8. Monitoring & Analytics

### Google Analytics

```typescript
// .storybook/preview.ts
import ReactGA from 'react-ga4';

ReactGA.initialize('G-XXXXXXXXXX');

export const decorators = [
  (Story) => {
    ReactGA.send({ hitType: 'pageview', page: window.location.pathname });
    return <Story />;
  },
];
```

### Custom Analytics

```typescript
// .storybook/manager.ts
import { addons } from '@storybook/manager-api';

addons.setConfig({
  sidebar: {
    renderLabel: (item) => {
      trackEvent('story-viewed', { story: item.id });
      return item.name;
    },
  },
});
```

## 9. Collaboration

### Review Process

1. **Build and Deploy**
   ```bash
   npm run build-storybook
   npx chromatic
   ```

2. **Share Link**
   - Chromatic: Get review URL
   - Netlify: Deploy preview per PR

3. **Feedback Loop**
   - Comment on specific components
   - Request changes
   - Approve designs

### Team Workflow

```yaml
# .github/workflows/chromatic.yml
name: Chromatic
on: [push, pull_request]
jobs:
  visual-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx chromatic --project-token=${{ secrets.CHROMATIC_TOKEN }}
```

## Best Practices

1. **Performance**
   - Enable compression
   - Use CDN
   - Cache static assets

2. **Security**
   - Use environment variables
   - Implement authentication
   - Sanitize content

3. **Accessibility**
   - Run a11y tests before deployment
   - Test on different devices
   - Verify keyboard navigation

4. **Documentation**
   - Include README
   - Maintain changelog
   - Document breaking changes

## Resources

- [Chromatic Documentation](https://www.chromatic.com/docs/)
- [Netlify Deploy Guide](https://docs.netlify.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [NPM Publishing Guide](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
