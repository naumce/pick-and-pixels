-- =====================================================
-- UPDATE EACH TOUR WITH UNIQUE, BEAUTIFUL IMAGES
-- Different image for each tour type
-- =====================================================

-- 🌅 Jablanica Peak Sunrise (Dramatic mountain sunrise)
UPDATE tours 
SET 
    cover_image_url = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&auto=format&q=75',
    gallery_images = ARRAY[
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75'
    ]
WHERE slug = 'jablanica-sunrise';

-- 🌅 Šar Mountain Sunrise (Alpine meadow sunrise)
UPDATE tours 
SET 
    cover_image_url = 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200&h=800&fit=crop&auto=format&q=75',
    gallery_images = ARRAY[
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop&auto=format&q=75'
    ]
WHERE slug = 'sar-mountain-sunrise';

-- 🌄 Galičica Sunset (Lake sunset)
UPDATE tours 
SET 
    cover_image_url = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=800&fit=crop&auto=format&q=75',
    gallery_images = ARRAY[
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop&auto=format&q=75'
    ]
WHERE slug = 'galicica-sunset';

-- 🏔️ Pelister Full Day (Mountain peak)
UPDATE tours 
SET 
    cover_image_url = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&h=800&fit=crop&auto=format&q=75',
    gallery_images = ARRAY[
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop&auto=format&q=75'
    ]
WHERE slug = 'pelister-full-day';

-- 📸 Lake Ohrid Workshop (Lake/water scene)
UPDATE tours 
SET 
    cover_image_url = 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&h=800&fit=crop&auto=format&q=75',
    gallery_images = ARRAY[
        'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=800&h=600&fit=crop&auto=format&q=75'
    ]
WHERE slug = 'ohrid-photo-workshop';

-- 🎒 Šar 3-Day Expedition (Mountain camping/hiking)
UPDATE tours 
SET 
    cover_image_url = 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1200&h=800&fit=crop&auto=format&q=75',
    gallery_images = ARRAY[
        'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop&auto=format&q=75',
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop&auto=format&q=75'
    ]
WHERE slug = 'sar-3-day-expedition';

-- Verify the changes
SELECT 
    name,
    slug,
    cover_image_url
FROM tours
ORDER BY name;

