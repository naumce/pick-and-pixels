# 🚨 Supabase Resource Limits - Diagnosis & Fix

## ⚠️ The Problem

Your Supabase free tier project is hitting resource limits, causing:
- Query timeouts
- Slow performance
- Error code 57014 (statement timeout)

---

## 📊 Step 1: Check What's Hitting Limits

### Go to Supabase Dashboard:
1. Visit: https://app.supabase.com
2. Select your project: `cwzislaayqpvlxyishgc`
3. Click **"Settings"** → **"Usage"**

### Common Free Tier Limits:
- **Database Size**: 500 MB
- **Bandwidth**: 5 GB/month
- **API Requests**: 500k/month
- **Auth Users**: 50k MAU (Monthly Active Users)
- **Storage**: 1 GB
- **Database Connections**: 60 concurrent

---

## 🔍 Most Likely Issues

### Issue 1: Database Connections Not Closing
**Symptom**: "Too many connections" or timeouts

**Fix**: Use connection pooling

```typescript
// In src/lib/supabase.ts - Add pooler mode
export const supabaseAdmin = serviceRoleKey
    ? createClient(supabaseUrl, serviceRoleKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
        db: {
            schema: 'public',
        },
        global: {
            headers: {
                'x-connection-pooler': 'true', // Use connection pooler
            },
        },
    })
    : supabase;
```

### Issue 2: Database Size Over 500 MB
**Symptom**: Slow queries, storage warnings

**Check size**:
```sql
-- Run in Supabase SQL Editor
SELECT 
    pg_size_pretty(pg_database_size(current_database())) as database_size;

-- Find largest tables
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC
LIMIT 10;
```

**Fix**: Clean up old data
```sql
-- Delete old test data if any
DELETE FROM tours WHERE name LIKE '%test%';
DELETE FROM bookings WHERE created_at < NOW() - INTERVAL '90 days';

-- Vacuum to reclaim space
VACUUM FULL;
```

### Issue 3: Too Many API Requests
**Symptom**: 429 errors, slow responses

**Fix**: Add caching to API routes

### Issue 4: Realtime Connections
**Symptom**: Connection errors

**Fix**: We're not using Realtime heavily, so this is unlikely

---

## 🔧 Quick Fixes to Try Now

### Fix 1: Clean Up Database (Most Likely)

Run this in **Supabase SQL Editor**:

```sql
-- Check database size
SELECT pg_size_pretty(pg_database_size(current_database()));

-- Check table sizes
SELECT 
    tablename,
    pg_size_pretty(pg_total_relation_size('public.'||tablename)) as size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size('public.'||tablename) DESC;

-- If you have test data, clean it:
DELETE FROM tours WHERE 
    name LIKE '%test%' 
    OR name LIKE '%sss%';

-- Vacuum to reclaim space
VACUUM FULL;
```

### Fix 2: Restart Database Connections

In your Supabase Dashboard:
1. Go to **Settings** → **Database**
2. Scroll to **Connection Pooling**
3. Enable **Transaction Mode** or **Session Mode**
4. Use the **Pooler** connection string in your app

### Fix 3: Reduce Query Load

Let me optimize the tours query:

```typescript
// Optimized query - only fetch what we need
const { data: tours, error } = await supabaseAdmin
    .from('tours')
    .select('id, name, slug, type, difficulty, base_price, location, is_active, featured, cover_image_url')
    .eq('is_active', true) // Only active tours
    .order('created_at', { ascending: false })
    .limit(50); // Limit to 50 tours
```

---

## 🚀 Permanent Solutions

### Solution 1: Upgrade to Supabase Pro ($25/mo)
**Benefits**:
- 8 GB database (16x more)
- 50 GB bandwidth (10x more)
- 5M API requests (10x more)
- Guaranteed uptime
- No pausing

### Solution 2: Optimize Database
- Add proper indexes
- Use pagination
- Implement caching
- Clean up old data regularly

### Solution 3: Use CDN for Images
- Host images on Cloudinary/Imgix instead of Supabase Storage
- Reduces bandwidth usage dramatically

---

## 📋 Action Checklist

- [ ] Check Usage page in Supabase Dashboard
- [ ] Identify which resource is hitting limits
- [ ] Run database size check query
- [ ] Clean up any test/old data
- [ ] Enable connection pooling
- [ ] Optimize API queries (add limits/filters)
- [ ] Consider upgrading if hitting limits regularly

---

## 🆘 If Still Having Issues

Try this diagnostic query in Supabase SQL Editor:

```sql
-- Check active connections
SELECT 
    count(*) as active_connections,
    max_conn,
    max_conn - count(*) as available_connections
FROM pg_stat_activity
CROSS JOIN (SELECT setting::int AS max_conn FROM pg_settings WHERE name = 'max_connections') mc
GROUP BY max_conn;

-- Check slow queries
SELECT 
    pid,
    now() - pg_stat_activity.query_start AS duration,
    query,
    state
FROM pg_stat_activity
WHERE (now() - pg_stat_activity.query_start) > interval '5 seconds'
AND state != 'idle';
```

---

## 💡 Most Common Fix

**90% of the time**, it's the database size hitting 500 MB or too many open connections.

**Quick win**: Clean up test data and run `VACUUM FULL;`

