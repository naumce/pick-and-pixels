-- 🚀 PEAKS & PIXELS - CONTENT MACHINE DATABASE SCHEMA
-- The foundation for the content revolution

-- ========================================
-- 1. FEED SYSTEM
-- ========================================

-- Content posts (Instagram-style feed)
CREATE TABLE content_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    tour_instance_id UUID REFERENCES tour_instances(id) ON DELETE CASCADE,
    
    -- Post details
    title VARCHAR(200),
    caption TEXT,
    status VARCHAR(20) DEFAULT 'draft', -- draft, published, archived
    type VARCHAR(50) DEFAULT 'photo_grid', -- photo_grid, story, reel, highlight
    
    -- Visibility
    is_live BOOLEAN DEFAULT false, -- Currently happening tour
    is_featured BOOLEAN DEFAULT false,
    is_highlight BOOLEAN DEFAULT false, -- Saved after 24h
    expires_at TIMESTAMP, -- For stories (24h expiry)
    
    -- Engagement
    views_count INTEGER DEFAULT 0,
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    shares_count INTEGER DEFAULT 0,
    
    -- Location & tags
    location VARCHAR(255),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    tags TEXT[], -- ['sunrise', 'mavrovo', 'epic']
    
    -- Author
    author_id UUID REFERENCES profiles(id),
    author_type VARCHAR(50) DEFAULT 'guide', -- guide, customer, admin
    
    -- Metadata
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    published_at TIMESTAMP
);

CREATE INDEX idx_content_posts_tour ON content_posts(tour_id);
CREATE INDEX idx_content_posts_status ON content_posts(status);
CREATE INDEX idx_content_posts_live ON content_posts(is_live);
CREATE INDEX idx_content_posts_published ON content_posts(published_at DESC);
CREATE INDEX idx_content_posts_tags ON content_posts USING GIN(tags);

-- ========================================
-- 2. MEDIA LIBRARY
-- ========================================

-- Media assets (photos, videos)
CREATE TABLE media_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- File details
    filename VARCHAR(500),
    original_url TEXT NOT NULL,
    thumbnail_url TEXT,
    cdn_url TEXT,
    file_size INTEGER, -- bytes
    file_type VARCHAR(50), -- image/jpeg, video/mp4
    mime_type VARCHAR(100),
    width INTEGER,
    height INTEGER,
    duration INTEGER, -- for videos, in seconds
    
    -- Relationships
    post_id UUID REFERENCES content_posts(id) ON DELETE CASCADE,
    tour_id UUID REFERENCES tours(id),
    uploaded_by UUID REFERENCES profiles(id),
    
    -- AI Analysis
    ai_tags TEXT[], -- Auto-generated: ['smiling_people', 'golden_hour', 'mountain_peak']
    ai_caption TEXT, -- AI-generated description
    ai_score DECIMAL(3, 2), -- Quality score 0-10
    has_faces BOOLEAN DEFAULT false,
    face_count INTEGER DEFAULT 0,
    dominant_colors TEXT[], -- ['#FF5733', '#3498DB']
    mood VARCHAR(50), -- epic, peaceful, energetic, inspiring
    
    -- Organization
    collections TEXT[], -- User-created collections
    is_featured BOOLEAN DEFAULT false,
    is_cover_photo BOOLEAN DEFAULT false,
    
    -- Usage & Performance
    usage_count INTEGER DEFAULT 0, -- How many times used in reels/posts
    conversion_score DECIMAL(5, 2), -- How well it converts (bookings)
    engagement_score DECIMAL(5, 2), -- Likes, shares, etc.
    
    -- Rights & Consent
    consent_given BOOLEAN DEFAULT false,
    consent_type VARCHAR(50), -- marketing, social_media, website
    customer_id UUID REFERENCES customers(id),
    
    -- Metadata
    exif_data JSONB, -- Camera settings, GPS, etc.
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_media_tour ON media_assets(tour_id);
CREATE INDEX idx_media_post ON media_assets(post_id);
CREATE INDEX idx_media_tags ON media_assets USING GIN(ai_tags);
CREATE INDEX idx_media_score ON media_assets(ai_score DESC);
CREATE INDEX idx_media_featured ON media_assets(is_featured);

-- ========================================
-- 3. REEL SYSTEM
-- ========================================

-- Generated reels/videos
CREATE TABLE reels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Reel details
    title VARCHAR(200) NOT NULL,
    description TEXT,
    template_name VARCHAR(100), -- 'sunrise_magic', 'summit_victory', 'journey_unfolds'
    duration INTEGER NOT NULL, -- seconds (15, 30, 60)
    
    -- Relationships
    tour_id UUID REFERENCES tours(id),
    post_id UUID REFERENCES content_posts(id),
    
    -- Source media
    media_asset_ids UUID[], -- Array of media used
    media_count INTEGER,
    
    -- Video details
    video_url TEXT,
    thumbnail_url TEXT,
    file_size INTEGER,
    resolution VARCHAR(20), -- '1080x1920', '1080x1080'
    format VARCHAR(20), -- 'mp4', 'mov'
    
    -- Customization
    music_track VARCHAR(200),
    music_url TEXT,
    captions TEXT[], -- Array of text overlays
    branding JSONB, -- {logo: true, watermark: position, cta: text}
    style_config JSONB, -- Template-specific settings
    
    -- Generation
    status VARCHAR(50) DEFAULT 'pending', -- pending, processing, completed, failed
    generation_started_at TIMESTAMP,
    generation_completed_at TIMESTAMP,
    generation_duration INTEGER, -- seconds
    error_message TEXT,
    
    -- Publishing
    is_published BOOLEAN DEFAULT false,
    published_platforms TEXT[], -- ['instagram', 'tiktok', 'youtube']
    published_at TIMESTAMP,
    
    -- Performance
    views_count INTEGER DEFAULT 0,
    likes_count INTEGER DEFAULT 0,
    shares_count INTEGER DEFAULT 0,
    conversions_count INTEGER DEFAULT 0, -- Bookings from this reel
    
    -- Metadata
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_reels_tour ON reels(tour_id);
CREATE INDEX idx_reels_status ON reels(status);
CREATE INDEX idx_reels_published ON reels(is_published);
CREATE INDEX idx_reels_performance ON reels(conversions_count DESC);

-- ========================================
-- 4. ENGAGEMENT SYSTEM
-- ========================================

-- Likes on posts
CREATE TABLE post_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES content_posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(post_id, user_id)
);

CREATE INDEX idx_post_likes_post ON post_likes(post_id);
CREATE INDEX idx_post_likes_user ON post_likes(user_id);

-- Comments on posts
CREATE TABLE post_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES content_posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    
    content TEXT NOT NULL,
    parent_comment_id UUID REFERENCES post_comments(id) ON DELETE CASCADE, -- For replies
    
    -- Moderation
    is_approved BOOLEAN DEFAULT true,
    is_flagged BOOLEAN DEFAULT false,
    
    -- Metadata
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_post_comments_post ON post_comments(post_id);
CREATE INDEX idx_post_comments_user ON post_comments(user_id);
CREATE INDEX idx_post_comments_parent ON post_comments(parent_comment_id);

-- ========================================
-- 5. COLLECTIONS (Netflix-style)
-- ========================================

-- Smart collections
CREATE TABLE media_collections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    name VARCHAR(200) NOT NULL,
    description TEXT,
    slug VARCHAR(200) UNIQUE,
    
    -- Type
    type VARCHAR(50) DEFAULT 'manual', -- manual, smart, auto
    
    -- Smart collection rules
    rules JSONB, -- {tags: ['sunrise'], minScore: 8.0, mood: 'epic'}
    auto_update BOOLEAN DEFAULT false,
    
    -- Display
    cover_media_id UUID REFERENCES media_assets(id),
    sort_order VARCHAR(50) DEFAULT 'created_desc', -- created_desc, score_desc, engagement_desc
    
    -- Stats
    media_count INTEGER DEFAULT 0,
    total_views INTEGER DEFAULT 0,
    
    -- Metadata
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Collection items (many-to-many)
CREATE TABLE collection_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    collection_id UUID REFERENCES media_collections(id) ON DELETE CASCADE,
    media_id UUID REFERENCES media_assets(id) ON DELETE CASCADE,
    position INTEGER, -- Manual ordering
    added_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(collection_id, media_id)
);

CREATE INDEX idx_collection_items_collection ON collection_items(collection_id);
CREATE INDEX idx_collection_items_media ON collection_items(media_id);

-- ========================================
-- 6. ANALYTICS & TRACKING
-- ========================================

-- Track which content drives conversions
CREATE TABLE content_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- What content
    post_id UUID REFERENCES content_posts(id) ON DELETE CASCADE,
    reel_id UUID REFERENCES reels(id) ON DELETE CASCADE,
    media_id UUID REFERENCES media_assets(id) ON DELETE CASCADE,
    
    -- Event
    event_type VARCHAR(50) NOT NULL, -- view, like, share, click, booking
    
    -- Context
    user_id UUID REFERENCES profiles(id),
    session_id VARCHAR(100),
    source VARCHAR(100), -- feed, instagram, tiktok, website
    device VARCHAR(50), -- mobile, desktop, tablet
    
    -- Conversion
    booking_id UUID REFERENCES bookings(id),
    revenue_amount INTEGER, -- in cents
    
    -- Metadata
    metadata JSONB, -- Additional tracking data
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_content_analytics_post ON content_analytics(post_id);
CREATE INDEX idx_content_analytics_reel ON content_analytics(reel_id);
CREATE INDEX idx_content_analytics_event ON content_analytics(event_type);
CREATE INDEX idx_content_analytics_date ON content_analytics(created_at DESC);

-- ========================================
-- 7. REAL-TIME FEATURES
-- ========================================

-- Live tour updates (real-time feed)
CREATE TABLE live_tour_updates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_instance_id UUID REFERENCES tour_instances(id) ON DELETE CASCADE,
    post_id UUID REFERENCES content_posts(id) ON DELETE CASCADE,
    
    update_type VARCHAR(50), -- started, location_update, photo, completed
    message TEXT,
    
    -- Location
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    location_name VARCHAR(255),
    
    -- Engagement
    viewer_count INTEGER DEFAULT 0,
    
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_live_updates_instance ON live_tour_updates(tour_instance_id);
CREATE INDEX idx_live_updates_date ON live_tour_updates(created_at DESC);

-- ========================================
-- 8. SOCIAL MEDIA INTEGRATION
-- ========================================

-- Track social media posts
CREATE TABLE social_media_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Source
    reel_id UUID REFERENCES reels(id),
    post_id UUID REFERENCES content_posts(id),
    
    -- Platform
    platform VARCHAR(50) NOT NULL, -- instagram, tiktok, youtube, facebook
    platform_post_id VARCHAR(200), -- Platform's post ID
    platform_url TEXT,
    
    -- Status
    status VARCHAR(50) DEFAULT 'pending', -- pending, posted, failed
    posted_at TIMESTAMP,
    error_message TEXT,
    
    -- Performance (synced from platform)
    views_count INTEGER DEFAULT 0,
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    shares_count INTEGER DEFAULT 0,
    reach INTEGER DEFAULT 0,
    last_synced_at TIMESTAMP,
    
    -- Metadata
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_social_posts_platform ON social_media_posts(platform);
CREATE INDEX idx_social_posts_reel ON social_media_posts(reel_id);
CREATE INDEX idx_social_posts_posted ON social_media_posts(posted_at DESC);

-- ========================================
-- 9. TRIGGERS & FUNCTIONS
-- ========================================

-- Auto-update post counts
CREATE OR REPLACE FUNCTION update_post_engagement_counts()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        IF TG_TABLE_NAME = 'post_likes' THEN
            UPDATE content_posts SET likes_count = likes_count + 1 WHERE id = NEW.post_id;
        ELSIF TG_TABLE_NAME = 'post_comments' THEN
            UPDATE content_posts SET comments_count = comments_count + 1 WHERE id = NEW.post_id;
        END IF;
    ELSIF TG_OP = 'DELETE' THEN
        IF TG_TABLE_NAME = 'post_likes' THEN
            UPDATE content_posts SET likes_count = likes_count - 1 WHERE id = OLD.post_id;
        ELSIF TG_TABLE_NAME = 'post_comments' THEN
            UPDATE content_posts SET comments_count = comments_count - 1 WHERE id = OLD.post_id;
        END IF;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_post_likes_count
AFTER INSERT OR DELETE ON post_likes
FOR EACH ROW EXECUTE FUNCTION update_post_engagement_counts();

CREATE TRIGGER trigger_post_comments_count
AFTER INSERT OR DELETE ON post_comments
FOR EACH ROW EXECUTE FUNCTION update_post_engagement_counts();

-- Auto-expire stories after 24 hours
CREATE OR REPLACE FUNCTION expire_old_stories()
RETURNS void AS $$
BEGIN
    UPDATE content_posts 
    SET status = 'expired'
    WHERE type = 'story' 
    AND expires_at < NOW()
    AND status = 'published';
END;
$$ LANGUAGE plpgsql;

-- ========================================
-- 10. SEED DATA
-- ========================================

-- Smart collections (auto-created)
INSERT INTO media_collections (name, description, type, auto_update, rules) VALUES
('🌅 Golden Hour Magic', 'Best sunrise and sunset shots', 'smart', true, '{"tags": ["sunrise", "sunset"], "minScore": 8.0}'::jsonb),
('😊 Happy Customers', 'Photos with smiling people', 'smart', true, '{"hasFaces": true, "mood": "joyful", "minScore": 7.5}'::jsonb),
('🏔️ Epic Landscapes', 'Breathtaking mountain views', 'smart', true, '{"tags": ["mountain", "landscape"], "minScore": 8.5}'::jsonb),
('⭐ Best Performing', 'Content that drives bookings', 'smart', true, '{"minConversionScore": 5.0}'::jsonb),
('📸 Recent Uploads', 'Latest media from tours', 'smart', true, '{"daysAgo": 7}'::jsonb);

-- ========================================
-- SUCCESS! 🚀
-- ========================================
-- This schema powers:
-- ✅ Real-time feed system
-- ✅ AI-powered reel generation
-- ✅ Netflix-style content library
-- ✅ Engagement & analytics
-- ✅ Social media integration

-- Next steps:
-- 1. Run this migration on Supabase
-- 2. Build the APIs
-- 3. Create the UIs
-- 4. DOMINATE THE MARKET 💪

