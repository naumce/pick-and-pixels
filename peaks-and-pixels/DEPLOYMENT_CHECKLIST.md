# 🚀 Deployment Checklist - Content Machine

## Pre-Deployment

### 1. Database Setup ✅
```bash
# Connect to your Supabase project
# Run the schema migration
psql -h your-db-url -U postgres -d postgres -f CONTENT_MACHINE_SCHEMA.sql
```

This will create:
- All tables (posts, media_assets, comments, likes, reels, collections)
- Indexes for performance
- RLS policies for security
- Triggers for updated_at timestamps

### 2. Environment Variables ⚙️

Create `.env.local` with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenAI (for AI photo analysis)
OPENAI_API_KEY=sk-your-openai-key

# Optional: Video Hosting
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-key
CLOUDINARY_API_SECRET=your-cloudinary-secret

# Optional: Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### 3. Storage Buckets 📦

In your Supabase dashboard, create these storage buckets:

1. **`tour-media`** (public)
   - For all photos/videos
   - File size limit: 10MB
   - Allowed MIME types: image/*, video/*

2. **`generated-reels`** (public)
   - For AI-generated videos
   - File size limit: 50MB
   - Allowed MIME types: video/*

### 4. Supabase Functions (Optional) 🔧

If you want server-side image processing:

```bash
supabase functions deploy analyze-image
supabase functions deploy generate-reel
```

## Build & Deploy

### Local Testing
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Test production build locally
npm start
```

### Vercel Deployment

1. **Push to GitHub**
```bash
git add .
git commit -m "feat: content machine complete"
git push origin main
```

2. **Connect Vercel**
- Go to vercel.com
- Import your repository
- Add environment variables
- Deploy

3. **Vercel Environment Variables**
Add all variables from `.env.local` in Vercel dashboard:
- Settings → Environment Variables
- Add each variable for Production, Preview, and Development

### Custom Domain (Optional)
- Settings → Domains
- Add your domain
- Update DNS records

## Post-Deployment

### 1. Smoke Tests 🧪

Test these pages:
- ✅ `/` - Homepage loads
- ✅ `/feed` - Feed page works
- ✅ `/admin/content` - Dashboard accessible
- ✅ `/admin/content/library` - Library loads
- ✅ `/admin/content/upload` - Upload works
- ✅ `/admin/content/reels/new` - Reel generator works

Test these APIs:
- ✅ `GET /api/content/posts` - Returns posts
- ✅ `POST /api/content/upload` - Upload succeeds
- ✅ `POST /api/ai/analyze-photo` - AI analysis works

### 2. Upload Test Content 📸

1. Go to `/admin/content/upload`
2. Upload 5-10 test photos
3. Verify AI auto-tagging works
4. Check photos appear in library
5. Create a test feed post
6. Generate a test reel

### 3. Performance Check ⚡

Use Lighthouse or WebPageTest:
- Target: 90+ Performance score
- Target: 100 Accessibility score
- Target: < 3s First Contentful Paint

### 4. Security Check 🔒

- ✅ RLS policies enabled on all tables
- ✅ Service role key is server-side only
- ✅ API routes validate inputs
- ✅ File upload size limits enforced
- ✅ CORS properly configured

## Monitoring

### Set up monitoring for:

1. **Error Tracking**
   - Vercel Analytics (built-in)
   - Optional: Sentry for detailed errors

2. **Performance**
   - Vercel Speed Insights
   - Core Web Vitals tracking

3. **Database**
   - Supabase Dashboard → Database
   - Monitor query performance
   - Check connection pool usage

4. **Storage**
   - Monitor storage usage
   - Set up alerts at 80% capacity

## Ongoing Maintenance

### Daily
- Check error logs
- Monitor storage usage

### Weekly
- Review analytics
- Check reel generation success rate
- Monitor API response times

### Monthly
- Database vacuum (Supabase auto-handles)
- Review and archive old media
- Update dependencies
- Performance audit

## Scaling Considerations

### When to scale:

**1. Database** (> 10,000 posts or > 100,000 media assets)
- Upgrade Supabase plan
- Add read replicas
- Implement Redis caching

**2. Storage** (> 100GB)
- Upgrade storage plan
- Implement CDN (Cloudflare)
- Compress old media

**3. API** (> 100 req/s)
- Add rate limiting
- Implement caching layer
- Use Vercel Edge Functions

**4. Video Generation** (> 100 reels/day)
- Move to dedicated workers
- Implement queue system (BullMQ)
- Use dedicated video service (Mux)

## Rollback Plan

If issues arise:

1. **Revert Deployment**
```bash
vercel rollback
```

2. **Restore Database** (if needed)
- Supabase → Database → Backups
- Restore to previous snapshot

3. **Clear Cache**
```bash
vercel env pull
npm run build
```

## Success Metrics

### Week 1 Targets:
- ✅ 50+ photos uploaded
- ✅ 5+ feed posts created
- ✅ 2+ reels generated
- ✅ 0 critical errors

### Month 1 Targets:
- ✅ 500+ photos in library
- ✅ 50+ feed posts
- ✅ 20+ reels created
- ✅ 1,000+ views
- ✅ < 2s page load time

## Support

### Common Issues:

**1. Upload fails**
- Check storage bucket permissions
- Verify file size limits
- Check CORS configuration

**2. AI tagging not working**
- Verify OPENAI_API_KEY is set
- Check API quota/billing
- Review API error logs

**3. Database connection errors**
- Check connection string
- Verify RLS policies
- Check connection pool limits

**4. Images not loading**
- Verify storage bucket is public
- Check CDN configuration
- Verify image optimization settings

## Contact

For issues or questions:
- GitHub Issues: [your-repo]/issues
- Email: support@your-domain.com
- Discord: [your-server]

---

## ✅ Ready to Deploy!

Once you've completed this checklist, your Content Machine is production-ready and will deliver a premium experience to your users. 🚀✨

**Remember:** Start small, monitor closely, and scale as needed. This system is built to grow with you!

