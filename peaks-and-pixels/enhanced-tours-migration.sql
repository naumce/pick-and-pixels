-- Enhanced Tour Structure with Images, Itineraries, and Multi-Day Support
-- Run this AFTER supabase-setup.sql and supabase-routes-migration.sql

-- Add missing columns to tours table
ALTER TABLE tours ADD COLUMN IF NOT EXISTS cover_image_url TEXT;
ALTER TABLE tours ADD COLUMN IF NOT EXISTS gallery_images TEXT[];
ALTER TABLE tours ADD COLUMN IF NOT EXISTS highlights TEXT[];

-- Tour Experience Type (extends beyond just photography tours)
CREATE TYPE experience_type AS ENUM ('HIKING_TOUR', 'VILLAGE_EXPERIENCE', 'PHOTOGRAPHY_TOUR', 'CULTURAL_TOUR', 'MULTI_DAY_EXPEDITION');

ALTER TABLE tours ADD COLUMN IF NOT EXISTS experience_type experience_type DEFAULT 'PHOTOGRAPHY_TOUR';

-- Multi-day tour itineraries
CREATE TABLE IF NOT EXISTS tour_itineraries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    day_number INTEGER NOT NULL,
    day_title VARCHAR(255),
    description TEXT,
    activities TEXT[],
    
    -- Accommodation
    accommodation_name VARCHAR(255),
    accommodation_type VARCHAR(100), -- 'hotel', 'guesthouse', 'camping', 'mountain_hut'
    accommodation_location VARCHAR(255),
    accommodation_included BOOLEAN DEFAULT false,
    
    -- Meals
    breakfast_included BOOLEAN DEFAULT false,
    lunch_included BOOLEAN DEFAULT false,
    dinner_included BOOLEAN DEFAULT false,
    meal_details TEXT,
    
    -- Timing
    start_time VARCHAR(5), -- HH:MM
    end_time VARCHAR(5),
    duration_hours DECIMAL(4, 2),
    
    -- Distance/Difficulty
    hiking_distance_km DECIMAL(5, 2),
    elevation_gain_m INTEGER,
    difficulty_rating VARCHAR(50),
    
    order_index INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Meeting points for each day (for multi-day or complex tours)
CREATE TABLE IF NOT EXISTS tour_meeting_points (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    itinerary_id UUID REFERENCES tour_itineraries(id) ON DELETE CASCADE,
    point_type VARCHAR(50), -- 'start', 'end', 'pickup', 'dropoff'
    location_name VARCHAR(255),
    address TEXT,
    latitude DECIMAL(10, 6),
    longitude DECIMAL(10, 6),
    time VARCHAR(5), -- HH:MM
    instructions TEXT,
    order_index INTEGER
);

-- Who's involved (guides, hosts, local experts)
CREATE TABLE IF NOT EXISTS tour_personnel (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    itinerary_id UUID REFERENCES tour_itineraries(id) ON DELETE CASCADE,
    name VARCHAR(255),
    role VARCHAR(100), -- 'guide', 'photographer', 'local_host', 'driver', 'chef'
    bio TEXT,
    photo_url TEXT,
    languages TEXT[],
    qualifications TEXT[]
);

-- Accommodation details (for multi-day tours)
CREATE TABLE IF NOT EXISTS tour_accommodations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100), -- 'hotel', 'guesthouse', 'camping', 'mountain_hut', 'homestay'
    location VARCHAR(255),
    latitude DECIMAL(10, 6),
    longitude DECIMAL(10, 6),
    description TEXT,
    amenities TEXT[],
    room_type VARCHAR(100),
    nights INTEGER,
    included_in_price BOOLEAN DEFAULT true,
    photos TEXT[],
    website_url TEXT,
    phone VARCHAR(50),
    order_index INTEGER
);

-- Meal plans
CREATE TABLE IF NOT EXISTS tour_meals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    itinerary_id UUID REFERENCES tour_itineraries(id) ON DELETE CASCADE,
    meal_type VARCHAR(50), -- 'breakfast', 'lunch', 'dinner', 'snack'
    location_name VARCHAR(255),
    cuisine_type VARCHAR(100),
    description TEXT,
    dietary_options TEXT[], -- 'vegetarian', 'vegan', 'gluten-free'
    included_in_price BOOLEAN DEFAULT true,
    day_number INTEGER
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_tour_itineraries_tour_id ON tour_itineraries(tour_id);
CREATE INDEX IF NOT EXISTS idx_tour_itineraries_order ON tour_itineraries(tour_id, order_index);
CREATE INDEX IF NOT EXISTS idx_tour_meeting_points_tour_id ON tour_meeting_points(tour_id);
CREATE INDEX IF NOT EXISTS idx_tour_personnel_tour_id ON tour_personnel(tour_id);
CREATE INDEX IF NOT EXISTS idx_tour_accommodations_tour_id ON tour_accommodations(tour_id);
CREATE INDEX IF NOT EXISTS idx_tour_meals_tour_id ON tour_meals(tour_id);

-- RLS Policies
ALTER TABLE tour_itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE tour_meeting_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE tour_personnel ENABLE ROW LEVEL SECURITY;
ALTER TABLE tour_accommodations ENABLE ROW LEVEL SECURITY;
ALTER TABLE tour_meals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Itineraries are viewable by everyone" ON tour_itineraries FOR SELECT USING (true);
CREATE POLICY "Meeting points are viewable by everyone" ON tour_meeting_points FOR SELECT USING (true);
CREATE POLICY "Personnel are viewable by everyone" ON tour_personnel FOR SELECT USING (true);
CREATE POLICY "Accommodations are viewable by everyone" ON tour_accommodations FOR SELECT USING (true);
CREATE POLICY "Meals are viewable by everyone" ON tour_meals FOR SELECT USING (true);

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Enhanced tour structure created with itineraries, accommodations, and meals!';
END $$;

