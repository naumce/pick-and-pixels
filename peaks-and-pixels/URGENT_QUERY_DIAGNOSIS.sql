-- ============================================
-- URGENT: Diagnose Why Queries Are Taking 16+ Seconds
-- Run these in Supabase SQL Editor ONE BY ONE
-- ============================================

-- 1. Check how many tours you actually have
SELECT COUNT(*) as total_tours FROM tours;

-- Expected: 5-20 tours
-- If you see 1000+, you have too much data

-- ============================================
-- 2. Check database size
-- ============================================
SELECT pg_size_pretty(pg_database_size(current_database())) as database_size;

-- Expected: < 100 MB
-- If > 400 MB, you're hitting free tier limits

-- ============================================
-- 3. Check table sizes
-- ============================================
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size,
    pg_total_relation_size(schemaname||'.'||tablename) as bytes
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY bytes DESC
LIMIT 10;

-- Expected: tours table < 10 MB
-- If tours > 100 MB, there's bloat

-- ============================================
-- 4. Check for missing indexes
-- ============================================
SELECT 
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
AND tablename = 'tours';

-- Expected: At least an index on 'id' and 'created_at'
-- If NO indexes, that's the problem!

-- ============================================
-- 5. Check for bloat (dead tuples)
-- ============================================
SELECT 
    schemaname,
    tablename,
    n_live_tup as live_rows,
    n_dead_tup as dead_rows,
    round(100 * n_dead_tup / NULLIF(n_live_tup + n_dead_tup, 0), 2) as dead_percentage
FROM pg_stat_user_tables
WHERE schemaname = 'public'
AND tablename = 'tours';

-- Expected: dead_percentage < 10%
-- If > 50%, you need VACUUM

-- ============================================
-- 6. Check active queries (are others blocking?)
-- ============================================
SELECT 
    pid,
    now() - pg_stat_activity.query_start AS duration,
    state,
    query
FROM pg_stat_activity
WHERE state != 'idle'
AND query NOT LIKE '%pg_stat_activity%'
ORDER BY duration DESC;

-- Expected: Only your current queries
-- If you see old queries (> 1 minute), kill them

-- ============================================
-- 7. Analyze query plan for tours query
-- ============================================
EXPLAIN ANALYZE
SELECT id, name, slug, short_description, type, difficulty, 
       base_price, max_participants, location, is_active, 
       featured, created_at, cover_image_url
FROM tours
ORDER BY created_at DESC
LIMIT 100;

-- This shows HOW the query executes
-- Look for "Seq Scan" (bad) vs "Index Scan" (good)
-- Execution time should be < 100ms

-- ============================================
-- FIXES (Run these if needed)
-- ============================================

-- FIX 1: Create missing indexes
CREATE INDEX IF NOT EXISTS idx_tours_created_at ON tours(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tours_is_active ON tours(is_active);
CREATE INDEX IF NOT EXISTS idx_tours_featured ON tours(featured);

-- FIX 2: Clean up dead tuples
VACUUM ANALYZE tours;

-- FIX 3: If table is bloated, do full vacuum
-- WARNING: This locks the table temporarily
-- VACUUM FULL tours;

-- FIX 4: Update table statistics
ANALYZE tours;

-- ============================================
-- After running fixes, test the query again:
-- ============================================
SELECT id, name, slug, short_description, type, difficulty, 
       base_price, max_participants, location, is_active, 
       featured, created_at, cover_image_url
FROM tours
ORDER BY created_at DESC
LIMIT 100;

-- This should now be < 1 second

