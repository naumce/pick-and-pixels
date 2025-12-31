-- Delete ALL test/garbage data
DELETE FROM tours WHERE 
    name LIKE '%test%' 
    OR name LIKE '%sss%' 
    OR name LIKE '%hjy%'
    OR name LIKE '%hjgh%'
    OR name LIKE '%lov i%'
    OR name LIKE '%nesho%'
    OR name LIKE '%fgfgh%'
    OR name = 'test3'
    OR name = 'test2';

-- Insert REAL mountain tours with actual data
INSERT INTO tours (
    name,
    slug,
    short_description,
    description,
    type,
    difficulty,
    duration,
    max_group_size,
    min_group_size,
    base_price,
    location,
    elevation_gain,
    starting_point,
    cover_image_url,
    featured,
    active
) VALUES 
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
    850,
    'Mavrovo National Park',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    true,
    true
),
(
    'Golem Korab - Highest Peak Expedition',
    'golem-korab-summit',
    'Conquer the Balkans'' third-highest peak at 2,764m. Epic views, technical terrain, summit glory.',
    'Stand on top of North Macedonia at 2,764 meters. Golem Korab demands respect - this is a full-day alpine expedition with 1,200m of elevation gain, technical scrambling sections, and exposed ridges. The reward? Being on the roof of the country with Albania''s peaks surrounding you. Weather windows are crucial. Summit attempts only in clear conditions. This is for experienced mountain enthusiasts ready for a real challenge.',
    'FULL_DAY',
    'EXPERT',
    540,
    6,
    3,
    14900,
    'Golem Korab, Macedonia-Albania Border',
    1200,
    'Mavrovo Village',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    true,
    true
),
(
    'Sunset Photography - Šar Planina',
    'sar-planina-sunset',
    'Golden hour perfection. Chase the light across alpine meadows at 2,100m.',
    'For photographers and sunset lovers. We time this perfectly - arriving at our viewpoint with 90 minutes before sunset. You''ll have time to scout compositions, set up your gear, and capture the magic as the sun paints the Šar Mountains in gold and pink. The alpine meadows glow, the peaks turn crimson, and the valleys fill with shadow. This is easy hiking with spectacular results.',
    'SUNSET',
    'EASY',
    240,
    10,
    4,
    6900,
    'Šar Planina, Popova Šapka',
    350,
    'Popova Šapka Resort',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    false,
    true
),
(
    'Pelister Peak & Big Lake Loop',
    'pelister-peak-loop',
    'Classic Macedonian mountain day. Summit at 2,601m, glacial lakes, ancient forests.',
    'The perfect introduction to Macedonian mountains. Start from Pelister National Park, hike through ancient Molika pine forests (found nowhere else), reach the stunning glacial Big Lake, then push for the summit at 2,601m. The descent takes you past Small Lake - yes, there are two stunning glacial lakes. Moderate fitness required, but the trails are well-marked. This is Macedonia''s most iconic mountain experience.',
    'FULL_DAY',
    'MODERATE',
    420,
    10,
    4,
    7900,
    'Pelister National Park, Bitola',
    800,
    'Pelister Mountain Lodge',
    'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80',
    true,
    true
),
(
    'Via Ferrata - Lake Ohrid Cliffs',
    'ohrid-via-ferrata',
    'Adrenaline meets beauty. Climb the cliffs above Europe''s deepest lake with protection.',
    'This via ferrata (protected climbing route) takes you up the dramatic cliffs above Lake Ohrid. Steel cables, iron rungs, and spectacular exposure as you climb 200m above the crystal-clear water. No climbing experience needed - just courage and a head for heights. The views of the lake, the old town, and Albania across the water are unreal. Includes all gear and instruction.',
    'SUNRISE',
    'MODERATE',
    300,
    8,
    4,
    9900,
    'Lake Ohrid',
    250,
    'Ohrid Old Town',
    'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800&q=80',
    false,
    true
),
(
    'Three Peaks Challenge - Galicica',
    'galicica-three-peaks',
    'Summit three peaks in one epic day. Magaro (2,254m) and beyond. Ridge walking heaven.',
    'For strong hikers ready for a big day. The Galicica Ridge between Lake Ohrid and Lake Prespa offers one of the Balkans'' best ridge walks. We''ll tag three summits including Magaro at 2,254m, traverse exposed ridges with lakes on both sides, and cover 18km with 1,400m of elevation gain. Hard work, huge rewards. Pack lunch included. Start at sunrise, finish at sunset.',
    'FULL_DAY',
    'CHALLENGING',
    600,
    6,
    3,
    11900,
    'Galicica National Park',
    1400,
    'Galicica Mountain Lodge',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80',
    false,
    true
),
(
    'Photography Workshop - Mavrovo Autumn',
    'mavrovo-autumn-workshop',
    'Fall colors at their peak. Learn landscape photography while shooting pristine mountain light.',
    'A moving workshop through Mavrovo National Park during peak autumn colors. We''ll cover landscape composition, light reading, long exposures, and mountain photography techniques while shooting the golden larches, mirror-calm lakes, and dramatic peaks. Suitable for all skill levels. Small group (max 6) ensures personal instruction. Bring your camera and tripod - we provide the locations and knowledge.',
    'WORKSHOP',
    'EASY',
    360,
    6,
    3,
    12900,
    'Mavrovo National Park',
    200,
    'Mavrovo Village',
    'https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?w=800&q=80',
    true,
    true
);

-- Update all tours to have proper metadata
UPDATE tours SET
    what_to_bring = 'Hiking boots, warm layers, rain jacket, 2L water, snacks, headlamp, sunscreen',
    included = 'Certified mountain guide, park permits, group safety equipment, photo spots guidance',
    not_included = 'Personal equipment, meals, transport to/from starting point, travel insurance',
    cancellation_policy = 'Free cancellation up to 48 hours before start. Weather cancellations receive full refund or reschedule.',
    updated_at = NOW()
WHERE active = true;

