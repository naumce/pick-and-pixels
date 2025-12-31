-- =====================================================
-- CLEAN DATABASE & SEED WITH REAL DATA
-- Run this in Supabase SQL Editor
-- =====================================================

-- Step 1: DELETE ALL EXISTING DATA
-- =====================================================
DELETE FROM bookings;
DELETE FROM reviews;
DELETE FROM tour_instances;
DELETE FROM tours;
DELETE FROM customers;

-- Reset sequences
ALTER SEQUENCE IF EXISTS tours_id_seq RESTART WITH 1;
ALTER SEQUENCE IF EXISTS tour_instances_id_seq RESTART WITH 1;
ALTER SEQUENCE IF EXISTS bookings_id_seq RESTART WITH 1;

-- Step 2: INSERT REAL TOURS WITH BEAUTIFUL IMAGES
-- =====================================================

-- 🌅 SUNRISE TOURS
INSERT INTO tours (
    name, 
    slug, 
    description, 
    short_description,
    type, 
    difficulty, 
    duration,
    max_participants,
    min_participants,
    base_price,
    location,
    meeting_point,
    latitude,
    longitude,
    inclusions,
    exclusions,
    what_to_bring,
    highlights,
    cover_image_url,
    gallery_images,
    featured,
    is_active
) VALUES
(
    'Jablanica Peak Sunrise Expedition',
    'jablanica-sunrise',
    'Witness the Balkans awaken from 2,465 meters. This challenging sunrise hike rewards you with 360° views of Albania, Kosovo, and Macedonia as golden light bathes the peaks. Professional photography guidance included.',
    'Summit North Macedonia''s dramatic peaks for an unforgettable sunrise at 2,465m',
    'SUNRISE',
    'CHALLENGING',
    480,
    8,
    4,
    8900,
    'Jablanica Peak, Mavrovo National Park',
    'Mavrovo National Park Entrance',
    41.6086,
    20.7314,
    ARRAY['Professional mountain guide', 'Safety equipment', 'Photography tips', 'Hot drinks at summit', 'Insurance'],
    ARRAY['Personal meals', 'Transportation to meeting point', 'Camera equipment'],
    ARRAY['Hiking boots', 'Headlamp (essential)', 'Warm layers', 'Camera with extra batteries', 'Water (2L minimum)'],
    ARRAY['360° panoramic sunrise views', 'Professional photography guidance', 'Summit certificate', 'Small group (max 8)', 'See 3 countries from one peak'],
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&auto=format&q=75',
    ARRAY[
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75'
    ],
    true,
    true
),
(
    'Šar Mountain Golden Hour',
    'sar-mountain-sunrise',
    'Experience the mystical beauty of Šar Mountains as dawn breaks over pristine alpine meadows. This moderate sunrise tour takes you through flower-filled valleys to viewpoints showcasing the raw beauty of the Balkans.',
    'Capture golden hour magic in Šar Mountains'' alpine paradise',
    'SUNRISE',
    'MODERATE',
    360,
    10,
    4,
    7500,
    'Šar Mountains, near Tetovo',
    'Popova Šapka Resort Parking',
    42.0497,
    20.8611,
    ARRAY['Expert guide', 'Morning tea/coffee', 'Photography workshop', 'Local insights'],
    ARRAY['Breakfast', 'Transport', 'Personal gear'],
    ARRAY['Comfortable hiking shoes', 'Light jacket', 'Camera', 'Snacks', 'Water bottle'],
    ARRAY['Alpine meadows at sunrise', 'Photography workshop included', 'Wildflower valleys', 'Traditional shepherd huts'],
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&auto=format&q=75',
    ARRAY[
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75'
    ],
    true,
    true
),

-- 🌄 SUNSET TOURS
(
    'Galičica Sunset Photography Tour',
    'galicica-sunset',
    'Watch the sun set over UNESCO-protected Lake Ohrid from the heights of Galičica National Park. Perfect for photographers of all levels, this tour includes professional guidance on golden hour photography techniques.',
    'Photograph the legendary Lake Ohrid bathed in golden sunset light',
    'SUNSET',
    'EASY',
    240,
    12,
    3,
    6500,
    'Galičica National Park, Ohrid',
    'Ohrid City Center (Hotel Metropol)',
    41.0833,
    20.8014,
    ARRAY['Professional photo guide', 'Sunset drinks', 'Photography tips', 'Transport from Ohrid', 'Snacks'],
    ARRAY['Dinner', 'Camera equipment', 'Tripod'],
    ARRAY['Camera', 'Comfortable shoes', 'Warm layer for evening', 'Tripod (recommended)'],
    ARRAY['UNESCO World Heritage views', 'Golden hour photography masterclass', 'Panoramic viewpoints', 'Albanian Alps backdrop', 'Perfect for all skill levels'],
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&auto=format&q=75',
    ARRAY[
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop&auto=format&q=75'
    ],
    true,
    true
),

-- 🏔️ FULL DAY TOURS
(
    'Pelister Peak Complete Traverse',
    'pelister-full-day',
    'Conquer North Macedonia''s second highest peak (2,601m) in this full-day adventure. Trek through ancient pine forests, discover glacial lakes, and reach the summit for breathtaking 360° views. Lunch included.',
    'Full-day summit adventure through ancient forests to Pelister''s 2,601m peak',
    'FULL_DAY',
    'CHALLENGING',
    540,
    8,
    4,
    9900,
    'Pelister National Park, Bitola',
    'Pelister National Park Main Entrance',
    40.9981,
    21.2083,
    ARRAY['Expert mountain guide', 'Packed lunch', 'Safety equipment', 'National park fees', 'Photos of your adventure'],
    ARRAY['Personal snacks', 'Transport to park', 'Trekking poles'],
    ARRAY['Hiking boots (essential)', 'Backpack', 'Layers (weather changes fast)', 'Rain jacket', 'Sun protection', 'Camera'],
    ARRAY['Summit of 2,601m peak', 'Glacial "Eyes of Pelister" lakes', '600+ year old Molika pines', 'Rich wildlife (chamois, eagles)', 'Traditional mountain lunch'],
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&auto=format&q=75',
    ARRAY[
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop&auto=format&q=75'
    ],
    true,
    true
),

-- 📸 PHOTOGRAPHY WORKSHOPS
(
    'Lake Ohrid Photography Masterclass',
    'ohrid-photo-workshop',
    'Full-day intensive photography workshop on the shores of ancient Lake Ohrid. Learn composition, lighting, and post-processing from a professional photographer. All skill levels welcome. UNESCO heritage sites included.',
    'Master photography at Europe''s oldest lake with professional guidance',
    'WORKSHOP',
    'EASY',
    480,
    8,
    3,
    15900,
    'Ohrid Old Town & Waterfront',
    'Hotel Unique, Ohrid Center',
    41.1172,
    20.8019,
    ARRAY['Professional photographer instructor', 'Lunch at traditional restaurant', 'Post-processing workshop', 'Access to historic sites', 'All entrance fees', 'Certificate of completion'],
    ARRAY['Camera and lenses', 'Laptop for editing session', 'Memory cards'],
    ARRAY['DSLR or mirrorless camera', 'Wide & telephoto lenses', 'Tripod', 'Laptop', 'Comfortable walking shoes', 'Sun protection'],
    ARRAY['UNESCO World Heritage locations', 'Composition techniques', 'Golden hour shooting', 'Post-processing masterclass', 'Ancient churches & monasteries', 'Waterfront photography'],
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&auto=format&q=75',
    ARRAY[
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75'
    ],
    true,
    true
),

-- 🎒 MULTI-DAY EXPEDITIONS
(
    'Šar Mountains 3-Day Expedition',
    'sar-3-day-expedition',
    'Epic 3-day trek through Šar Mountains with overnight stays in traditional shepherd huts. Experience authentic mountain life, capture stunning landscapes, and summit multiple peaks. All meals included.',
    'Three-day backcountry adventure through Šar Mountains with mountain hut stays',
    'MULTI_DAY',
    'EXPERT',
    2880,
    6,
    4,
    34900,
    'Šar Mountains Range',
    'Popova Šapka Resort',
    42.0497,
    20.8611,
    ARRAY['Expert mountain guide', 'All meals (breakfast, lunch, dinner)', 'Mountain hut accommodation', 'Safety equipment', 'Porter service', 'Emergency evacuation insurance', 'Professional photos of expedition'],
    ARRAY['Personal gear', 'Sleeping bag (can rent)', 'Trekking poles', 'Personal snacks'],
    ARRAY['Backpack (40-50L)', 'Sleeping bag (or rent ours)', 'Trekking boots', 'Layers & rain gear', 'Camera & extra batteries', 'Headlamp', 'Personal first aid kit'],
    ARRAY['Summit 3 peaks over 2,500m', 'Stay in authentic mountain huts', 'Traditional shepherd cuisine', 'Remote wilderness camping', 'Wildlife spotting (bears, wolves)', 'Epic sunrise & sunset views', 'Small group adventure'],
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&auto=format&q=75',
    ARRAY[
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75'
    ],
    true,
    true
);

-- Step 3: CREATE TOUR INSTANCES (Scheduled Dates)
-- =====================================================

-- Get tour IDs (you'll need to adjust these after running above)
DO $$
DECLARE
    jablanica_id UUID;
    sar_id UUID;
    galicica_id UUID;
    pelister_id UUID;
    ohrid_id UUID;
    sar3day_id UUID;
BEGIN
    -- Get tour IDs
    SELECT id INTO jablanica_id FROM tours WHERE slug = 'jablanica-sunrise';
    SELECT id INTO sar_id FROM tours WHERE slug = 'sar-mountain-sunrise';
    SELECT id INTO galicica_id FROM tours WHERE slug = 'galicica-sunset';
    SELECT id INTO pelister_id FROM tours WHERE slug = 'pelister-full-day';
    SELECT id INTO ohrid_id FROM tours WHERE slug = 'ohrid-photo-workshop';
    SELECT id INTO sar3day_id FROM tours WHERE slug = 'sar-3-day-expedition';

    -- Create instances for next 30 days
    -- Jablanica Sunrise (Every Sunday & Wednesday)
    INSERT INTO tour_instances (tour_id, scheduled_date, start_time, end_time, available_spots, status, price)
    SELECT 
        jablanica_id,
        date::date,
        '03:00',
        '11:00',
        8,
        'SCHEDULED',
        8900
    FROM generate_series(
        CURRENT_DATE,
        CURRENT_DATE + INTERVAL '30 days',
        INTERVAL '1 day'
    ) AS date
    WHERE EXTRACT(DOW FROM date) IN (0, 3); -- Sunday & Wednesday

    -- Galičica Sunset (Every Friday & Saturday)
    INSERT INTO tour_instances (tour_id, scheduled_date, start_time, end_time, available_spots, status, price)
    SELECT 
        galicica_id,
        date::date,
        '16:00',
        '20:00',
        12,
        'SCHEDULED',
        6500
    FROM generate_series(
        CURRENT_DATE,
        CURRENT_DATE + INTERVAL '30 days',
        INTERVAL '1 day'
    ) AS date
    WHERE EXTRACT(DOW FROM date) IN (5, 6); -- Friday & Saturday

    -- Ohrid Workshop (Every Saturday)
    INSERT INTO tour_instances (tour_id, scheduled_date, start_time, end_time, available_spots, status, price)
    SELECT 
        ohrid_id,
        date::date,
        '08:00',
        '16:00',
        8,
        'SCHEDULED',
        15900
    FROM generate_series(
        CURRENT_DATE,
        CURRENT_DATE + INTERVAL '30 days',
        INTERVAL '7 days'
    ) AS date
    WHERE EXTRACT(DOW FROM date) = 6; -- Saturday only
END $$;

-- =====================================================
-- VERIFICATION
-- =====================================================

-- Check what we created
SELECT 
    'Tours' as table_name,
    COUNT(*) as count
FROM tours
UNION ALL
SELECT 
    'Tour Instances',
    COUNT(*)
FROM tour_instances;

-- Show sample of tours
SELECT 
    name,
    type,
    difficulty,
    base_price / 100.0 as price_eur,
    featured,
    is_active
FROM tours
ORDER BY featured DESC, name;

COMMIT;

