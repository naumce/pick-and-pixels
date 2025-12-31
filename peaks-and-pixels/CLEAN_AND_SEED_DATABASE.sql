-- ============================================
-- CLEAN UP BAD DATA & ADD REAL TOURS
-- ============================================
-- Run this in Supabase SQL Editor
-- This will DELETE all existing tours and add fresh real ones
-- ============================================

-- Step 1: Delete ALL existing tours (and cascade to related data)
DELETE FROM tours;

-- Step 2: Reset the sequence (optional, for clean IDs)
-- This ensures we start fresh

-- Step 3: Insert REAL mountain tours with actual data
INSERT INTO tours (
    name,
    slug,
    short_description,
    description,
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
    cover_image_url,
    gallery_images,
    inclusions,
    exclusions,
    what_to_bring,
    highlights,
    is_active,
    featured
) VALUES 
-- Tour 1: Sunrise Summit
(
    'Jablanica Peak Sunrise Summit',
    'jablanica-sunrise-summit',
    'Witness the Balkans awaken from 2,465m. Alpine start at 3 AM for golden hour magic.',
    'Experience the ultimate mountain sunrise as you push to the summit of Jablanica Peak. Starting with an alpine start at 3:00 AM, you''ll climb through pre-dawn darkness, reaching the 2,465m summit just as the first light breaks. The 360° views span from the Adriatic to Albania''s peaks, with the valleys still wrapped in morning mist below. This is mountaineering at its purest - challenging, rewarding, and utterly unforgettable.',
    'SUNRISE',
    'CHALLENGING',
    480,
    8,
    4,
    8900,
    'Jablanica Peak, North Macedonia',
    'Mavrovo National Park Entrance',
    41.6086,
    20.7314,
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&q=80',
        'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&auto=format&q=80'
    ],
    ARRAY[
        'Professional mountain guide',
        'Safety equipment (helmet, harness)',
        'Hot coffee at summit',
        'Photography tips and guidance',
        'Insurance coverage'
    ],
    ARRAY[
        'Personal meals and snacks',
        'Transportation to meeting point',
        'Gratuities'
    ],
    ARRAY[
        'Hiking boots (ankle support required)',
        'Headlamp with extra batteries',
        'Warm layers (fleece, down jacket)',
        'Water (2L minimum)',
        'Snacks/energy bars',
        'Camera with extra batteries',
        'Sunglasses and sunscreen'
    ],
    ARRAY[
        '360° panoramic views at 2,465m',
        'Golden hour photography opportunities',
        'Alpine wilderness experience',
        'Witness sunrise over the Balkans',
        'Small group for personalized experience'
    ],
    true,
    true
),

-- Tour 2: Golden Hour Ridge
(
    'Galičica Ridge Golden Hour',
    'galicica-ridge-golden-hour',
    'Sunset over two UNESCO lakes - Ohrid & Prespa. The most photographed view in Macedonia.',
    'Stand on the knife-edge ridge between Lake Ohrid and Lake Prespa as the sun sets, painting both UNESCO World Heritage lakes in gold and crimson. This moderately challenging hike rewards you with one of Europe''s most spectacular vistas. Watch eagles soar below your feet as ancient peaks turn purple in the fading light.',
    'SUNSET',
    'MODERATE',
    300,
    12,
    4,
    6900,
    'Galičica National Park, North Macedonia',
    'Velestovo Village',
    41.0631,
    20.8764,
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&auto=format&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&q=80'
    ],
    ARRAY[
        'Professional photography guide',
        'Sunset picnic with local wine',
        'Binoculars for wildlife spotting',
        'Return transportation',
        'Insurance'
    ],
    ARRAY[
        'Personal meals',
        'Alcoholic beverages',
        'Gratuities'
    ],
    ARRAY[
        'Camera with tripod',
        'Hiking shoes',
        'Light jacket',
        'Water bottle',
        'Sunglasses'
    ],
    ARRAY[
        'View both UNESCO lakes simultaneously',
        'Golden hour photography masterclass',
        'Eagle watching',
        'Ridge walk with 360° views',
        'Local wine tasting at sunset'
    ],
    true,
    true
),

-- Tour 3: Full Day National Park
(
    'Pelister National Park Full Day',
    'pelister-national-park-full-day',
    'Ancient pine forests, glacial lakes, and 2,601m summit. Macedonia''s oldest national park.',
    'Immerse yourself in Pelister National Park, home to 1,000-year-old Molika pines and crystal-clear glacial lakes known as "Mountain Eyes". This full-day adventure takes you through diverse ecosystems - from dense forests to alpine meadows - culminating in the summit of Pelister Peak at 2,601m. Perfect for nature lovers and photographers seeking pristine wilderness.',
    'FULL_DAY',
    'MODERATE',
    540,
    10,
    5,
    11900,
    'Pelister National Park, North Macedonia',
    'Brajcino Village',
    40.9981,
    21.2083,
    'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1200&auto=format&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&q=80'
    ],
    ARRAY[
        'Professional naturalist guide',
        'Packed lunch with local specialties',
        'Park entrance fees',
        'Transportation',
        'First aid kit',
        'Insurance'
    ],
    ARRAY[
        'Extra snacks',
        'Personal gear',
        'Gratuities'
    ],
    ARRAY[
        'Hiking boots',
        'Daypack (20-30L)',
        'Water (3L)',
        'Rain jacket',
        'Warm layers',
        'Hat and gloves',
        'Camera',
        'Sunscreen'
    ],
    ARRAY[
        'Visit the famous "Mountain Eyes" glacial lakes',
        'Walk among 1,000-year-old Molika pines',
        'Summit Pelister Peak (2,601m)',
        'Spot endemic Balkan chamois',
        'Traditional Macedonian lunch'
    ],
    true,
    false
),

-- Tour 4: Multi-Day Expedition
(
    'Šar Mountain 3-Day Expedition',
    'sar-mountain-3-day-expedition',
    'Conquer the Balkans'' highest range. Mountain huts, pristine peaks, and total immersion.',
    'This 3-day mountaineering expedition takes you deep into the Šar Mountains, the highest range in the region. Sleep in authentic mountain huts, wake to alpine sunrises, and summit multiple peaks over 2,500m. This is for serious adventurers seeking true wilderness immersion, far from roads and civilization. Experience the Balkans as few ever will.',
    'MULTI_DAY',
    'EXPERT',
    4320,
    6,
    4,
    34900,
    'Šar Mountain Range, North Macedonia',
    'Popova Šapka Ski Resort',
    41.9667,
    20.7333,
    'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1200&auto=format&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&q=80',
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&auto=format&q=80'
    ],
    ARRAY[
        'Certified mountain guide',
        'All meals (breakfast, lunch, dinner)',
        'Mountain hut accommodation',
        'Safety equipment',
        'Group camping gear',
        'First aid and emergency equipment',
        'Insurance'
    ],
    ARRAY[
        'Personal climbing gear',
        'Sleeping bag (can be rented)',
        'Transportation to/from start point',
        'Alcoholic beverages',
        'Gratuities'
    ],
    ARRAY[
        'Backpack (50-60L)',
        'Hiking boots (waterproof)',
        'Trekking poles',
        'Warm sleeping bag (-5°C rated)',
        'Full rain gear',
        'Down jacket',
        'Multiple water bottles',
        'High-energy food',
        'Headlamp',
        'Personal medication'
    ],
    ARRAY[
        'Summit 3+ peaks over 2,500m',
        '3 days of wilderness immersion',
        'Authentic mountain hut experience',
        'Spot wildlife: bears, wolves, eagles',
        'Photography of untouched landscapes',
        'Small group expeditionary feel'
    ],
    true,
    true
),

-- Tour 5: Photography Workshop
(
    'Lake Ohrid Photography Workshop',
    'lake-ohrid-photography-workshop',
    'Master landscape photography at a UNESCO site. Technique, composition, and post-processing.',
    'Join a professional landscape photographer for an intensive workshop around Lake Ohrid. Learn advanced techniques including golden hour shooting, long exposure, HDR bracketing, and composition mastery. We''ll cover multiple iconic locations including ancient churches, fishing villages, and mountain vistas. Includes hands-on field work and post-processing session.',
    'WORKSHOP',
    'EASY',
    360,
    8,
    3,
    15900,
    'Lake Ohrid, North Macedonia',
    'Ohrid Old Town',
    41.1170,
    20.8018,
    'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200&auto=format&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&q=80'
    ],
    ARRAY[
        'Professional photography instructor',
        'All location access fees',
        'Post-processing tutorial session',
        'Coffee and refreshments',
        'Digital course materials',
        'Insurance'
    ],
    ARRAY[
        'Camera and lenses',
        'Tripod (required)',
        'Memory cards',
        'Laptop for post-processing session',
        'Meals',
        'Transportation'
    ],
    ARRAY[
        'DSLR or mirrorless camera',
        'Wide-angle lens (16-35mm recommended)',
        'Tripod (sturdy, required)',
        'Neutral density filters',
        'Extra batteries',
        'Memory cards (32GB+)',
        'Laptop with Lightroom/Photoshop',
        'Comfortable walking shoes',
        'Weather protection for gear'
    ],
    ARRAY[
        'Shoot 5+ iconic Lake Ohrid locations',
        'Master long exposure techniques',
        'Learn advanced composition',
        'HDR and bracketing workshop',
        'Post-processing masterclass',
        'Small group for personalized instruction'
    ],
    true,
    false
);

-- Verify the insert
SELECT 
    name, 
    type, 
    difficulty, 
    base_price/100 as price_eur,
    is_active,
    featured
FROM tours
ORDER BY featured DESC, created_at DESC;

