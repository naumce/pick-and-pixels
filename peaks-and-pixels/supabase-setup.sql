-- ============================================
-- PEAKS & PIXELS - SUPABASE DATABASE SETUP
-- ============================================
-- Run this in Supabase SQL Editor
-- Location: Struga/Ohrid, North Macedonia
-- ============================================

-- Create ENUM types
CREATE TYPE tour_type AS ENUM ('SUNRISE', 'SUNSET', 'FULL_DAY', 'MULTI_DAY', 'WORKSHOP');
CREATE TYPE tour_difficulty AS ENUM ('EASY', 'MODERATE', 'CHALLENGING', 'EXPERT');
CREATE TYPE instance_status AS ENUM ('SCHEDULED', 'CONFIRMED', 'CANCELLED', 'COMPLETED');
CREATE TYPE booking_status AS ENUM ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED');
CREATE TYPE payment_status AS ENUM ('PENDING', 'PAID', 'REFUNDED', 'FAILED');

-- ============================================
-- CREATE TABLES
-- ============================================

-- Tours table
CREATE TABLE tours (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    short_description VARCHAR(500),
    type tour_type NOT NULL,
    difficulty tour_difficulty NOT NULL,
    duration INTEGER NOT NULL, -- in minutes
    max_participants INTEGER NOT NULL,
    min_participants INTEGER NOT NULL DEFAULT 1,
    base_price INTEGER NOT NULL, -- in cents
    location VARCHAR(255),
    meeting_point VARCHAR(255),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    inclusions TEXT[],
    exclusions TEXT[],
    what_to_bring TEXT[],
    cancellation_policy TEXT,
    is_active BOOLEAN DEFAULT true,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tour Instances (scheduled dates)
CREATE TABLE tour_instances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    scheduled_date DATE NOT NULL,
    start_time VARCHAR(5), -- HH:MM format
    end_time VARCHAR(5),
    available_spots INTEGER NOT NULL,
    status instance_status DEFAULT 'SCHEDULED',
    price INTEGER NOT NULL, -- can override base price
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Customers table
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    emergency_contact VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bookings table
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_reference VARCHAR(50) UNIQUE NOT NULL,
    tour_instance_id UUID REFERENCES tour_instances(id),
    customer_id UUID REFERENCES customers(id),
    participant_count INTEGER NOT NULL DEFAULT 1,
    total_amount INTEGER NOT NULL, -- in cents
    status booking_status DEFAULT 'PENDING',
    payment_status payment_status DEFAULT 'PENDING',
    special_requests TEXT,
    dietary_restrictions TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews table
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES bookings(id),
    customer_id UUID REFERENCES customers(id),
    tour_id UUID REFERENCES tours(id),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- CREATE INDEXES
-- ============================================

CREATE INDEX idx_tours_slug ON tours(slug);
CREATE INDEX idx_tours_active ON tours(is_active);
CREATE INDEX idx_tours_featured ON tours(featured);
CREATE INDEX idx_tour_instances_tour_id ON tour_instances(tour_id);
CREATE INDEX idx_tour_instances_date ON tour_instances(scheduled_date);
CREATE INDEX idx_bookings_reference ON bookings(booking_reference);
CREATE INDEX idx_bookings_customer ON bookings(customer_id);
CREATE INDEX idx_reviews_tour ON reviews(tour_id);

-- ============================================
-- SEED DATA - REAL TOURS IN NORTH MACEDONIA
-- ============================================

-- Insert Tours
INSERT INTO tours (name, slug, description, short_description, type, difficulty, duration, max_participants, min_participants, base_price, location, meeting_point, latitude, longitude, inclusions, exclusions, what_to_bring, cancellation_policy, is_active, featured)
VALUES
-- Tour 1: Golden Hour Summit
('Golden Hour Summit', 'golden-hour-summit', 
'Capture the breathtaking beauty of Galičica National Park during the magical golden hour. This sunrise tour takes you to the best vantage points overlooking Lake Ohrid and Lake Prespa for stunning photography.',
'Sunrise photography tour with expert guidance in Galičica National Park',
'SUNRISE', 'MODERATE', 240, 8, 2, 8900,
'Galičica National Park, North Macedonia',
'Struga Town Square, near Lake Ohrid',
41.1783, 20.6783,
ARRAY['Professional photography guide', 'Transportation to summit', 'Hot beverages', 'Photography tips and techniques', 'Safety equipment'],
ARRAY['Personal camera equipment', 'Breakfast', 'Travel insurance'],
ARRAY['Camera with manual settings', 'Tripod', 'Warm clothing', 'Comfortable hiking boots', 'Water bottle', 'Extra batteries'],
'Free cancellation up to 48 hours before the tour. 50% refund for cancellations within 24-48 hours. No refund within 24 hours.',
true, true),

-- Tour 2: Mountain Explorer
('Mountain Explorer', 'mountain-explorer',
'A full-day adventure exploring the most photogenic mountain trails around Ohrid. Perfect for intermediate photographers looking to capture diverse landscapes, from alpine meadows to dramatic peaks.',
'Full-day mountain photography expedition in Jablanica Mountain',
'FULL_DAY', 'CHALLENGING', 480, 6, 3, 14900,
'Jablanica Mountain, North Macedonia',
'Ohrid Old Town, St. Sophia Church',
41.1171, 20.8019,
ARRAY['Expert mountain guide', 'Packed lunch', 'Transportation', 'Photography workshop', 'Safety gear', 'First aid kit'],
ARRAY['Camera equipment', 'Personal expenses', 'Insurance', 'Dinner'],
ARRAY['DSLR or mirrorless camera', 'Multiple lenses (wide-angle recommended)', 'Extra batteries and memory cards', 'Hiking gear', 'Sunscreen', 'Hat'],
'Free cancellation up to 72 hours before. 50% refund 48-72 hours before. No refund within 48 hours.',
true, true),

-- Tour 3: Alpine Expedition
('Alpine Expedition', 'alpine-expedition',
'Two-day intensive photography expedition for experienced photographers. Includes overnight camping at Galičica Peak with sunrise and sunset sessions. Capture the Balkans most stunning mountain landscapes.',
'Multi-day alpine photography adventure with camping',
'MULTI_DAY', 'EXPERT', 2880, 4, 2, 39900,
'Galičica Peak, North Macedonia',
'Struga Waterfront Promenade',
41.1783, 20.6783,
ARRAY['Professional guide', 'Camping equipment', 'All meals', 'Transportation', 'Advanced photography masterclass', 'Emergency satellite phone'],
ARRAY['Personal camera gear', 'Travel to meeting point', 'Personal items', 'Sleeping bag'],
ARRAY['Professional camera equipment', 'Multiple lenses', 'Camping clothes', 'Personal medication', 'Headlamp', 'Power bank'],
'Free cancellation up to 7 days before. 50% refund 3-7 days before. No refund within 3 days.',
true, false),

-- Tour 4: Sunset Photography Workshop
('Sunset Photography Workshop', 'sunset-photography-workshop',
'Learn advanced photography techniques while capturing stunning sunset views over Lake Ohrid. Perfect for beginners and intermediate photographers wanting to improve their skills.',
'Evening photography workshop at Lake Ohrid',
'SUNSET', 'EASY', 240, 10, 4, 7900,
'Lake Ohrid Waterfront, North Macedonia',
'Ohrid Port, near Ancient Theatre',
41.1171, 20.8019,
ARRAY['Photography instructor', 'Workshop materials', 'Light refreshments', 'Photo editing tips session'],
ARRAY['Camera equipment', 'Dinner', 'Transportation'],
ARRAY['Camera (smartphone OK for beginners)', 'Notebook', 'Comfortable shoes', 'Light jacket'],
'Free cancellation up to 24 hours before. No refund within 24 hours.',
true, true),

-- Tour 5: Via Egnatia Heritage Trail
('Via Egnatia Heritage Trail', 'via-egnatia-heritage',
'Follow the ancient Via Egnatia route through mountain villages, capturing cultural heritage and stunning landscapes. Includes visits to traditional Macedonian villages and interaction with locals.',
'Cultural photography tour along historic Via Egnatia route',
'FULL_DAY', 'EASY', 360, 12, 4, 9900,
'Via Egnatia Trail, North Macedonia',
'Struga Bus Station',
41.1783, 20.6783,
ARRAY['Cultural guide', 'Traditional lunch in village', 'Transportation', 'Village access permits', 'Local interactions'],
ARRAY['Camera equipment', 'Personal expenses', 'Souvenirs'],
ARRAY['Camera', 'Comfortable walking shoes', 'Sun protection', 'Respectful clothing for village visits'],
'Free cancellation up to 48 hours before. 50% refund within 48 hours.',
true, true),

-- Tour 6: Night Sky Photography
('Night Sky Photography', 'night-sky-photography',
'Escape light pollution and capture the Milky Way over Galičica mountains. Learn astrophotography techniques including long exposures, star trails, and night landscape composition.',
'Astrophotography workshop in dark sky location',
'WORKSHOP', 'MODERATE', 300, 6, 3, 11900,
'Galičica Dark Sky Area, North Macedonia',
'Struga Town Square',
41.1783, 20.6783,
ARRAY['Astrophotography expert', 'Transportation to dark site', 'Hot drinks', 'Star maps', 'Photo editing session'],
ARRAY['Camera with manual mode', 'Tripod (essential)', 'Insurance'],
ARRAY['Camera with manual controls', 'Sturdy tripod', 'Wide-angle lens', 'Remote shutter release', 'Warm clothing', 'Red flashlight'],
'Free cancellation up to 24 hours before (weather dependent). Full refund if cancelled due to clouds.',
true, true);

-- ============================================
-- CREATE TOUR INSTANCES (Next 30 days)
-- ============================================

-- Generate instances for each tour
DO $$
DECLARE
    tour_record RECORD;
    instance_date DATE;
    start_time VARCHAR(5);
BEGIN
    FOR tour_record IN SELECT id, type, base_price, max_participants FROM tours LOOP
        -- Set start time based on tour type
        CASE tour_record.type
            WHEN 'SUNRISE' THEN start_time := '05:30';
            WHEN 'SUNSET' THEN start_time := '16:00';
            WHEN 'FULL_DAY' THEN start_time := '07:00';
            WHEN 'MULTI_DAY' THEN start_time := '06:00';
            WHEN 'WORKSHOP' THEN start_time := '09:00';
        END CASE;

        -- Create instances for next 30 days (skip every 3rd day for variety)
        FOR i IN 1..30 LOOP
            IF i % 3 != 0 THEN
                instance_date := CURRENT_DATE + i;
                INSERT INTO tour_instances (tour_id, scheduled_date, start_time, available_spots, status, price)
                VALUES (tour_record.id, instance_date, start_time, tour_record.max_participants, 'SCHEDULED', tour_record.base_price);
            END IF;
        END LOOP;
    END LOOP;
END $$;

-- ============================================
-- ENABLE ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE tours ENABLE ROW LEVEL SECURITY;
ALTER TABLE tour_instances ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Public read access for tours and instances
CREATE POLICY "Tours are viewable by everyone" ON tours FOR SELECT USING (is_active = true);
CREATE POLICY "Tour instances are viewable by everyone" ON tour_instances FOR SELECT USING (true);
CREATE POLICY "Reviews are viewable by everyone" ON reviews FOR SELECT USING (true);

-- Customers can only see their own data
CREATE POLICY "Customers can view own data" ON customers FOR SELECT USING (auth.uid()::text = id::text);
CREATE POLICY "Customers can update own data" ON customers FOR UPDATE USING (auth.uid()::text = id::text);

-- Bookings policies
CREATE POLICY "Customers can view own bookings" ON bookings FOR SELECT USING (auth.uid()::text = customer_id::text);
CREATE POLICY "Customers can create bookings" ON bookings FOR INSERT WITH CHECK (true);

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
    RAISE NOTICE '✅ Database setup complete!';
    RAISE NOTICE '✅ Created 6 tours in Struga/Ohrid, North Macedonia';
    RAISE NOTICE '✅ Generated tour instances for next 30 days';
    RAISE NOTICE '✅ Row Level Security enabled';
    RAISE NOTICE '🚀 Ready to accept bookings!';
END $$;
