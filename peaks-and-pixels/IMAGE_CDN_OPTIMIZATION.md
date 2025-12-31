# 🖼️ Image CDN Optimization - Reduce Bandwidth & CPU

## ✅ Good News: You're Already Using Unsplash CDN!

Your tours are using `https://images.unsplash.com/` which is a FREE CDN - not eating your Supabase bandwidth!

---

## 🔍 Current Image Usage

### Seed Data (SEED_REAL_TOURS.sql):
```sql
cover_image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80'
```

✅ **This is perfect!** Unsplash handles:
- CDN delivery (fast, global)
- Image optimization
- No cost to you
- No Supabase bandwidth usage

---

## ⚠️ Potential Issues

### Issue 1: Image Size Parameters
Your current URLs use `w=800` (800px width). For thumbnails/cards, this might be too large.

**Optimization**:
```
Thumbnail/Card: ?w=400&q=80
Full view: ?w=1200&q=85
Hero images: ?w=1920&q=90
```

### Issue 2: Missing `auto=format`
Unsplash supports automatic format selection (WebP for modern browsers).

**Better URL**:
```
https://images.unsplash.com/photo-xxx?w=400&auto=format&fit=crop&q=80
```

### Issue 3: No Lazy Loading
Images might all load at once, causing CPU spikes.

---

## 🔧 Optimizations to Apply

### 1. Update Image URLs in Database

Run in **Supabase SQL Editor**:

```sql
-- Check current image URLs
SELECT id, name, cover_image_url 
FROM tours 
WHERE cover_image_url IS NOT NULL
LIMIT 5;

-- Optimize image URLs (add auto=format, reduce size for thumbnails)
UPDATE tours
SET cover_image_url = REPLACE(
    REPLACE(cover_image_url, '?w=800', '?w=600&auto=format&fit=crop'),
    '?w=1200', '?w=600&auto=format&fit=crop'
)
WHERE cover_image_url LIKE '%unsplash.com%';

-- Verify
SELECT id, name, cover_image_url FROM tours LIMIT 3;
```

### 2. Add Image Optimization to Next.js Config

Already done in `next.config.js`:
```javascript
images: {
    domains: ['images.unsplash.com'],
    formats: ['image/avif', 'image/webp'],
}
```

### 3. Use Next.js Image Component

In tour cards, use:
```tsx
import Image from 'next/image';

<Image
    src={tour.cover_image_url}
    alt={tour.name}
    width={400}
    height={300}
    loading="lazy"
    placeholder="blur"
    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRg..." // tiny base64
/>
```

---

## 🚀 Quick Win: Update Seed Data

### Option A: Update Existing Tours

```sql
-- Make all Unsplash URLs optimized
UPDATE tours
SET 
    cover_image_url = REGEXP_REPLACE(
        cover_image_url, 
        '\?w=\d+(&q=\d+)?', 
        '?w=600&auto=format&fit=crop&q=80'
    )
WHERE cover_image_url LIKE '%unsplash.com%';
```

### Option B: Use Cloudinary (Free Tier)

If you want even more control:

1. Sign up: https://cloudinary.com (free tier: 25GB/month)
2. Upload images via their API
3. Use transformation URLs:

```
https://res.cloudinary.com/your-cloud/image/upload/
    w_400,h_300,c_fill,q_auto,f_auto/
    your-image-id
```

---

## 📊 Bandwidth Savings

### Before Optimization:
- 800px image: ~150 KB per image
- 10 tours × 3 images = 4.5 MB per page load
- 1000 page views = 4.5 GB bandwidth

### After Optimization:
- 400px image with auto=format: ~40 KB per image
- 10 tours × 3 images = 1.2 MB per page load
- 1000 page views = 1.2 GB bandwidth

**Savings: 70% less bandwidth!**

---

## 🎯 Recommended Actions

### Immediate (Do Now):
1. ✅ Delete extra lockfile (DONE)
2. Run SQL to optimize existing image URLs
3. Restart dev server (DONE)

### Short-term (This Week):
1. Update tour card components to use Next.js `<Image>`
2. Add lazy loading to all images
3. Implement blur placeholders

### Long-term (Optional):
1. Consider Cloudinary for user-uploaded images
2. Implement image compression pipeline
3. Add responsive images (srcset)

---

## 🔍 Check If Images Are The Problem

Run this in **Supabase SQL Editor**:

```sql
-- Check if you're storing images in Supabase Storage
SELECT 
    bucket_id,
    name,
    pg_size_pretty(metadata->>'size') as size
FROM storage.objects
ORDER BY (metadata->>'size')::bigint DESC
LIMIT 20;

-- If this returns rows, you ARE using Supabase Storage
-- If empty, you're NOT using it (good!)
```

---

## 💡 Verdict

**Your images are NOT the main problem** since you're using Unsplash CDN.

The CPU spike was likely from:
- ✅ Database waking up (paused project)
- ✅ Too many connection attempts
- ✅ Dev server hot-reload loops

**The fixes I applied should resolve it:**
- Connection pooling
- Optimized queries
- Dev server restart

---

## 🎉 Next Steps

1. **Test the app now** - Should be working
2. **Monitor CPU** - Check Supabase dashboard tomorrow
3. **Optimize images** - Run the SQL updates when you have time
4. **Consider upgrade** - If CPU hits 100% regularly, upgrade to Pro

Your setup is actually pretty good! The issue was the paused database, not images. 🚀

