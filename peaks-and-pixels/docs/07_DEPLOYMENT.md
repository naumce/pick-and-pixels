# 🚀 Deployment Guide

**Complete guide to deploying Peaks & Pixels to production**

---

## 📋 Pre-Deployment Checklist

### **1. Environment Setup**
- [ ] Supabase project created (production)
- [ ] All database tables created
- [ ] Seed data populated
- [ ] Storage buckets configured
- [ ] Row-Level Security (RLS) enabled

### **2. API Keys Collected**
- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] `STRIPE_PUBLIC_KEY`
- [ ] `STRIPE_SECRET_KEY`
- [ ] `OPENAI_API_KEY`
- [ ] `RESEND_API_KEY`

### **3. Code Ready**
- [ ] No linter errors
- [ ] All tests passing
- [ ] Production build works locally
- [ ] Environment variables documented
- [ ] .gitignore configured

---

## 🌐 Deployment Options

### **Option 1: Vercel (Recommended)** ⭐

**Why Vercel**:
- ✅ Zero-config Next.js deployment
- ✅ Automatic HTTPS
- ✅ Edge functions globally
- ✅ Instant rollbacks
- ✅ Preview deployments for PRs
- ✅ Free tier: 100 GB bandwidth

**Steps**:

#### **1. Install Vercel CLI**
```bash
npm install -g vercel
```

#### **2. Login to Vercel**
```bash
vercel login
```

#### **3. Link Project**
```bash
cd peaks-and-pixels
vercel link
```

#### **4. Set Environment Variables**
```bash
# Set production environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add STRIPE_PUBLIC_KEY
vercel env add STRIPE_SECRET_KEY
vercel env add OPENAI_API_KEY
vercel env add RESEND_API_KEY
```

#### **5. Deploy**
```bash
# Deploy to production
vercel --prod
```

**Expected Output**:
```
✅ Production: https://peaks-and-pixels.vercel.app [1m 45s]
```

---

### **Option 2: Self-Hosted (VPS)**

**Requirements**:
- Ubuntu 22.04+ or similar
- Node.js 20+
- Nginx or Apache
- PM2 for process management
- SSL certificate (Let's Encrypt)

**Steps**:

#### **1. Set Up Server**
```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
npm install -g pm2

# Install Nginx
sudo apt-get install nginx
```

#### **2. Clone & Build**
```bash
git clone <your-repo> /var/www/peaks-and-pixels
cd /var/www/peaks-and-pixels
npm install
npm run build
```

#### **3. Set Environment Variables**
```bash
# Create .env.local
nano .env.local

# Add all production keys
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
# ... etc
```

#### **4. Start with PM2**
```bash
pm2 start npm --name "peaks-pixels" -- start
pm2 save
pm2 startup
```

#### **5. Configure Nginx**
```nginx
server {
    listen 80;
    server_name peaksandpixels.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### **6. Enable HTTPS**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d peaksandpixels.com
```

---

## 🗄️ Database Deployment

### **Supabase Production Setup**

#### **1. Create Production Project**
1. Go to https://app.supabase.com
2. Click "New Project"
3. Choose region (Europe for Macedonia)
4. Strong password
5. Wait for provisioning (~2 minutes)

#### **2. Run Database Migrations**

**In SQL Editor, run in this order**:

```sql
-- 1. Core setup
-- Paste and run: supabase-setup.sql

-- 2. Enhanced fields
-- Paste and run: enhanced-tours-migration.sql

-- 3. Content machine
-- Paste and run: CONTENT_MACHINE_SCHEMA.sql

-- 4. Route tables
-- Paste and run: FIX_ROUTE_API_ERROR.sql

-- 5. Create indexes
CREATE INDEX IF NOT EXISTS idx_tours_created_at ON tours(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tours_is_active ON tours(is_active);
CREATE INDEX IF NOT EXISTS idx_tours_featured ON tours(featured);
CREATE INDEX IF NOT EXISTS idx_bookings_created ON bookings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_created ON posts(created_at DESC);

-- 6. Analyze tables
ANALYZE tours;
ANALYZE bookings;
ANALYZE posts;
```

#### **3. Set Up Storage Buckets**

In Supabase Dashboard:
1. Go to **Storage**
2. Create buckets:
   - `tour-media` (public)
   - `generated-reels` (public)
   - `avatars` (public)
3. Set policies:
   ```sql
   -- Allow public read
   CREATE POLICY "Public read access"
   ON storage.objects FOR SELECT
   USING (bucket_id IN ('tour-media', 'generated-reels', 'avatars'));
   
   -- Allow authenticated upload
   CREATE POLICY "Authenticated upload"
   ON storage.objects FOR INSERT
   WITH CHECK (auth.uid() IS NOT NULL);
   ```

#### **4. Enable Realtime**

In Supabase Dashboard:
1. Go to **Database** → **Replication**
2. Enable for tables:
   - `posts`
   - `likes`
   - `comments`

---

## 🔑 Environment Variables

### **Production `.env.local`**

```bash
# Supabase (Production)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Stripe (Production)
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# OpenAI
OPENAI_API_KEY=sk-...

# Resend
RESEND_API_KEY=re_...

# App
NEXT_PUBLIC_APP_URL=https://peaksandpixels.com
```

**⚠️ NEVER commit these to git!**

---

## 🧪 Pre-Production Testing

### **1. Build Test**
```bash
npm run build
npm start
```

Visit http://localhost:3000 and test:
- [ ] Homepage loads
- [ ] Tours page loads
- [ ] Tour detail pages load
- [ ] Booking flow works
- [ ] Admin login works
- [ ] All images load
- [ ] Dark mode works

### **2. Lighthouse Audit**
```bash
npm install -g lighthouse
lighthouse https://localhost:3000 --view
```

**Target Scores**:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

### **3. Browser Testing**
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Chrome
- [ ] Mobile Safari

---

## 📊 Post-Deployment

### **1. Monitoring Setup**

**Vercel Dashboard**:
- Monitor build times
- Check error rates
- Review analytics

**Supabase Dashboard**:
- Monitor database size
- Check API usage
- Review query performance

### **2. Set Up Alerts**

**Vercel**:
- Deploy failure notifications
- Error spike alerts

**Supabase**:
- Database size warnings (> 400 MB)
- Connection limit warnings

### **3. Performance Monitoring**

**Add Sentry** (optional):
```bash
npm install @sentry/nextjs
```

```javascript
// sentry.config.js
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,
});
```

---

## 🔄 Continuous Deployment

### **GitHub Actions Workflow**

`.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 🔧 Troubleshooting Deployment

### **Issue: Build Fails**

**Error**: `Module not found`
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### **Issue: API Routes Return 500**

**Check**:
1. Environment variables set correctly
2. Supabase connection working
3. Check Vercel function logs

### **Issue: Images Not Loading**

**Check**:
1. `next.config.js` has correct image domains
2. Unsplash URLs are accessible
3. Next.js Image Optimization not disabled

---

## 📚 Related Documentation

- [Development Guide](./08_DEVELOPMENT.md)
- [Architecture Overview](./01_ARCHITECTURE.md)
- [Troubleshooting](./12_TROUBLESHOOTING.md)

---

**Last Updated**: December 2025  
**Deployment Version**: 1.0

