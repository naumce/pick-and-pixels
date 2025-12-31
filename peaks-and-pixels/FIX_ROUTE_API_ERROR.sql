-- ============================================
-- FIX: Route API 500 Error
-- ============================================
-- This creates the missing tour_routes tables
-- Run in Supabase SQL Editor
-- ============================================

-- Create tour_routes table
CREATE TABLE IF NOT EXISTS tour_routes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    route_data JSONB,
    distance_km DECIMAL(10, 2),
    elevation_gain_m INTEGER,
    elevation_loss_m INTEGER,
    max_elevation_m INTEGER,
    min_elevation_m INTEGER,
    meeting_point_lat DECIMAL(10, 8),
    meeting_point_lng DECIMAL(11, 8),
    meeting_point_address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create route_waypoints table
CREATE TABLE IF NOT EXISTS route_waypoints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    route_id UUID REFERENCES tour_routes(id) ON DELETE CASCADE,
    order_index INTEGER NOT NULL,
    name VARCHAR(255),
    description TEXT,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    elevation_m INTEGER,
    type VARCHAR(50),
    images TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_tour_routes_tour_id ON tour_routes(tour_id);
CREATE INDEX IF NOT EXISTS idx_route_waypoints_route_id ON route_waypoints(route_id);
CREATE INDEX IF NOT EXISTS idx_route_waypoints_order ON route_waypoints(route_id, order_index);

-- Verify tables created
SELECT 'tour_routes' as table_name, COUNT(*) as row_count FROM tour_routes
UNION ALL
SELECT 'route_waypoints', COUNT(*) FROM route_waypoints;

