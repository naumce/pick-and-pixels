# 🗄️ Database Schema

**Complete database structure, relationships, and data dictionaries**

---

## 📊 Schema Overview

**Database**: PostgreSQL 15 (Supabase)  
**Tables**: 15 core tables  
**Total Columns**: ~150 fields  
**Relationships**: 20+ foreign keys

### **Entity Relationship Diagram**

```
┌─────────────┐       ┌──────────────────┐       ┌────────────┐
│   tours     │──1:N──│  tour_instances  │──1:N──│  bookings  │
└─────────────┘       └──────────────────┘       └────────────┘
      │                                                   │
      │1:N                                               N:1
      ↓                                                   ↓
┌─────────────┐                                   ┌────────────┐
│   posts     │                                   │ customers  │
└─────────────┘                                   └────────────┘
      │
      │1:N
      ↓
┌─────────────┐
│   media     │
└─────────────┘
```

---

## 📋 Core Tables

### **1. `tours` Table**

Primary table for tour definitions.

```sql
CREATE TABLE tours (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    short_description VARCHAR(500),
    
    -- Tour specs
    type tour_type NOT NULL,  -- ENUM: SUNRISE, SUNSET, FULL_DAY, MULTI_DAY, WORKSHOP
    difficulty tour_difficulty NOT NULL,  -- ENUM: EASY, MODERATE, CHALLENGING, EXPERT
    duration INTEGER NOT NULL,  -- in minutes
    
    -- Capacity & pricing
    max_participants INTEGER NOT NULL,
    min_participants INTEGER NOT NULL DEFAULT 1,
    base_price INTEGER NOT NULL,  -- in cents (EUR)
    
    -- Location
    location VARCHAR(255),
    meeting_point VARCHAR(255),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    
    -- Lists (stored as arrays)
    inclusions TEXT[],
    exclusions TEXT[],
    what_to_bring TEXT[],
    highlights TEXT[],
    
    -- Policies
    cancellation_policy TEXT,
    
    -- Media
    cover_image_url TEXT,
    gallery_images TEXT[],
    
    -- Metadata
    experience_type VARCHAR(50) DEFAULT 'PHOTOGRAPHY_TOUR',
    is_active BOOLEAN DEFAULT true,
    featured BOOLEAN DEFAULT false,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Indexes**:
```sql
CREATE INDEX idx_tours_slug ON tours(slug);
CREATE INDEX idx_tours_type ON tours(type);
CREATE INDEX idx_tours_active ON tours(is_active);
CREATE INDEX idx_tours_featured ON tours(featured);
CREATE INDEX idx_tours_created ON tours(created_at DESC);
```

**Example Data**:
| id | name | slug | type | difficulty | base_price | is_active |
|----|------|------|------|------------|------------|-----------|
| uuid-1 | Jablanica Peak Sunrise | jablanica-sunrise | SUNRISE | CHALLENGING | 8900 | true |
| uuid-2 | Lake Ohrid Photography | lake-ohrid-photo | WORKSHOP | EASY | 15900 | true |

---

### **2. `tour_instances` Table**

Scheduled dates for tours.

```sql
CREATE TABLE tour_instances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    
    -- Schedule
    scheduled_date DATE NOT NULL,
    start_time VARCHAR(5),  -- HH:MM format
    end_time VARCHAR(5),
    
    -- Availability
    available_spots INTEGER NOT NULL,
    status instance_status DEFAULT 'SCHEDULED',  -- ENUM: SCHEDULED, CONFIRMED, CANCELLED, COMPLETED
    
    -- Pricing (can override tour base price)
    price INTEGER NOT NULL,  -- in cents
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Indexes**:
```sql
CREATE INDEX idx_instances_tour_id ON tour_instances(tour_id);
CREATE INDEX idx_instances_date ON tour_instances(scheduled_date);
CREATE INDEX idx_instances_status ON tour_instances(status);
```

**Relationship**:
- One tour → Many instances
- Each instance = one scheduled date

---

### **3. `customers` Table**

Customer/guest information.

```sql
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    emergency_contact VARCHAR(255),
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Indexes**:
```sql
CREATE INDEX idx_customers_email ON customers(email);
```

---

### **4. `bookings` Table**

Tour reservations.

```sql
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_reference VARCHAR(50) UNIQUE NOT NULL,  -- e.g., BOOK-12345
    
    -- Relationships
    tour_instance_id UUID REFERENCES tour_instances(id),
    customer_id UUID REFERENCES customers(id),
    
    -- Booking details
    participant_count INTEGER NOT NULL DEFAULT 1,
    total_amount INTEGER NOT NULL,  -- in cents
    
    -- Status
    status booking_status DEFAULT 'PENDING',  -- ENUM: PENDING, CONFIRMED, CANCELLED, COMPLETED
    payment_status payment_status DEFAULT 'PENDING',  -- ENUM: PENDING, PAID, REFUNDED, FAILED
    
    -- Customer notes
    special_requests TEXT,
    dietary_restrictions TEXT,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Indexes**:
```sql
CREATE INDEX idx_bookings_reference ON bookings(booking_reference);
CREATE INDEX idx_bookings_customer ON bookings(customer_id);
CREATE INDEX idx_bookings_instance ON bookings(tour_instance_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_created ON bookings(created_at DESC);
```

**Business Logic**:
```sql
-- Trigger: Update available spots on booking
CREATE OR REPLACE FUNCTION update_available_spots()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE tour_instances
        SET available_spots = available_spots - NEW.participant_count
        WHERE id = NEW.tour_instance_id;
    ELSIF TG_OP = 'UPDATE' THEN
        UPDATE tour_instances
        SET available_spots = available_spots + OLD.participant_count - NEW.participant_count
        WHERE id = NEW.tour_instance_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE tour_instances
        SET available_spots = available_spots + OLD.participant_count
        WHERE id = OLD.tour_instance_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

---

### **5. `reviews` Table**

Customer reviews for tours.

```sql
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Relationships
    booking_id UUID REFERENCES bookings(id),
    customer_id UUID REFERENCES customers(id),
    tour_id UUID REFERENCES tours(id),
    
    -- Review content
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Indexes**:
```sql
CREATE INDEX idx_reviews_tour ON reviews(tour_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_created ON reviews(created_at DESC);
```

---

## 📱 Content Machine Tables

### **6. `posts` Table**

Instagram-style feed posts.

```sql
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Content
    caption TEXT,
    location VARCHAR(255),
    tour_id UUID REFERENCES tours(id),
    
    -- Stats
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    views_count INTEGER DEFAULT 0,
    
    -- Metadata
    tags TEXT[],
    is_live BOOLEAN DEFAULT false,
    featured BOOLEAN DEFAULT false,
    
    -- Author (operator)
    author_id UUID,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Indexes**:
```sql
CREATE INDEX idx_posts_tour ON posts(tour_id);
CREATE INDEX idx_posts_live ON posts(is_live);
CREATE INDEX idx_posts_created ON posts(created_at DESC);
CREATE INDEX idx_posts_tags ON posts USING gin(tags);
```

---

### **7. `media` Table**

Images/videos for posts.

```sql
CREATE TABLE media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Relationships
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    
    -- File info
    url TEXT NOT NULL,
    storage_path TEXT,
    type media_type NOT NULL,  -- ENUM: IMAGE, VIDEO
    
    -- Dimensions
    width INTEGER,
    height INTEGER,
    size_bytes INTEGER,
    
    -- AI Analysis
    ai_tags TEXT[],
    ai_caption TEXT,
    quality_score DECIMAL(3, 2),  -- 0.00 to 1.00
    
    -- Order in post
    order_index INTEGER DEFAULT 0,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Indexes**:
```sql
CREATE INDEX idx_media_post ON media(post_id);
CREATE INDEX idx_media_type ON media(type);
CREATE INDEX idx_media_tags ON media USING gin(ai_tags);
```

---

### **8. `comments` Table**

Comments on posts.

```sql
CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Relationships
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    author_id UUID,
    
    -- Content
    text TEXT NOT NULL,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

### **9. `likes` Table**

Post likes.

```sql
CREATE TABLE likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Unique constraint
    UNIQUE(post_id, user_id)
);
```

---

### **10. `reels` Table**

AI-generated video reels.

```sql
CREATE TABLE reels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Content
    title VARCHAR(255),
    description TEXT,
    video_url TEXT,
    thumbnail_url TEXT,
    
    -- Source
    source_media_ids UUID[],
    template_used VARCHAR(100),
    
    -- Stats
    views_count INTEGER DEFAULT 0,
    likes_count INTEGER DEFAULT 0,
    
    -- Status
    status generation_status DEFAULT 'PENDING',  -- ENUM: PENDING, PROCESSING, COMPLETED, FAILED
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE
);
```

---

### **11. `stories` Table**

Vertical-format stories (24-hour content).

```sql
CREATE TABLE stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Content
    title VARCHAR(255),
    media_url TEXT NOT NULL,
    media_type media_type NOT NULL,
    
    -- Metadata
    tour_id UUID REFERENCES tours(id),
    author_id UUID,
    
    -- Expiry (24 hours)
    expires_at TIMESTAMP WITH TIME ZONE,
    
    -- Stats
    views_count INTEGER DEFAULT 0,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## 🗺️ Route Tables

### **12. `tour_routes` Table**

GPS routes for tours.

```sql
CREATE TABLE tour_routes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    
    -- Route data (GeoJSON)
    route_data JSONB,
    
    -- Stats
    distance_km DECIMAL(10, 2),
    elevation_gain_m INTEGER,
    elevation_loss_m INTEGER,
    max_elevation_m INTEGER,
    min_elevation_m INTEGER,
    
    -- Meeting point
    meeting_point_lat DECIMAL(10, 8),
    meeting_point_lng DECIMAL(11, 8),
    meeting_point_address TEXT,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

### **13. `route_waypoints` Table**

Points of interest along routes.

```sql
CREATE TABLE route_waypoints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    route_id UUID REFERENCES tour_routes(id) ON DELETE CASCADE,
    
    -- Position
    order_index INTEGER NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    elevation_m INTEGER,
    
    -- Info
    name VARCHAR(255),
    description TEXT,
    type VARCHAR(50),  -- photo_spot, rest_stop, viewpoint, etc.
    
    -- Media
    images TEXT[],
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## 📊 Analytics Tables

### **14. `analytics_events` Table**

Track user actions for analytics.

```sql
CREATE TABLE analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Event
    event_type VARCHAR(100) NOT NULL,  -- page_view, tour_view, booking_start, etc.
    event_data JSONB,
    
    -- Session
    session_id VARCHAR(100),
    user_id UUID,
    
    -- Context
    page_url TEXT,
    referrer TEXT,
    user_agent TEXT,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

### **15. `collections` Table**

Curated media collections.

```sql
CREATE TABLE collections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Info
    name VARCHAR(255) NOT NULL,
    description TEXT,
    cover_image_url TEXT,
    
    -- Content
    media_ids UUID[],
    
    -- Metadata
    tags TEXT[],
    is_public BOOLEAN DEFAULT true,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## 🔐 Row-Level Security (RLS)

### **Public Access**

```sql
-- Anyone can view active tours
CREATE POLICY "Public tours visible"
ON tours FOR SELECT
USING (is_active = true);

-- Anyone can view tour instances
CREATE POLICY "Public instances visible"
ON tour_instances FOR SELECT
USING (status = 'SCHEDULED');
```

### **Authenticated Access**

```sql
-- Users can create bookings
CREATE POLICY "Authenticated users can book"
ON bookings FOR INSERT
WITH CHECK (auth.uid() IS NOT NULL);

-- Users can view their own bookings
CREATE POLICY "Users view own bookings"
ON bookings FOR SELECT
USING (auth.uid() = customer_id);
```

### **Admin Access**

```sql
-- Admin can do everything on tours
CREATE POLICY "Admin full access"
ON tours FOR ALL
USING (auth.jwt() ->> 'role' = 'admin');
```

---

## 📈 Performance Optimization

### **Key Indexes**

All foreign keys have indexes for fast joins:
```sql
-- Tour lookups
CREATE INDEX idx_tours_slug ON tours(slug);
CREATE INDEX idx_tours_created ON tours(created_at DESC);

-- Booking queries
CREATE INDEX idx_bookings_customer ON bookings(customer_id);
CREATE INDEX idx_bookings_instance ON bookings(tour_instance_id);

-- Feed queries
CREATE INDEX idx_posts_created ON posts(created_at DESC);
CREATE INDEX idx_media_post ON media(post_id);
```

### **Materialized Views**

```sql
-- Tour stats (refreshed hourly)
CREATE MATERIALIZED VIEW tour_stats AS
SELECT 
    t.id,
    t.name,
    COUNT(DISTINCT b.id) as total_bookings,
    AVG(r.rating) as avg_rating,
    SUM(b.total_amount) as total_revenue
FROM tours t
LEFT JOIN tour_instances ti ON ti.tour_id = t.id
LEFT JOIN bookings b ON b.tour_instance_id = ti.id
LEFT JOIN reviews r ON r.tour_id = t.id
GROUP BY t.id, t.name;

-- Refresh schedule
REFRESH MATERIALIZED VIEW CONCURRENTLY tour_stats;
```

---

## 🔄 Database Migrations

### **Initial Setup**

Run in this order:
1. `supabase-setup.sql` - Create tables and enums
2. `enhanced-tours-migration.sql` - Add extra fields
3. `CONTENT_MACHINE_SCHEMA.sql` - Add content tables
4. `FIX_ROUTE_API_ERROR.sql` - Add route tables
5. `SEED_REAL_TOURS.sql` - Add sample data

### **Future Migrations**

Always:
1. Create migration file: `YYYY-MM-DD_description.sql`
2. Test in staging first
3. Backup production before running
4. Run during low-traffic hours

---

## 📚 Related Documentation

- [Architecture Overview](./01_ARCHITECTURE.md)
- [API Reference](./04_API_REFERENCE.md)
- [Performance Guide](./10_PERFORMANCE.md)

---

**Last Updated**: December 2025  
**Schema Version**: 1.0

