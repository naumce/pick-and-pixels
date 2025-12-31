-- Add route and waypoint tables to database

-- 1. Route/Track data for tours
CREATE TABLE IF NOT EXISTS tour_routes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
    route_name VARCHAR(255),
    route_data JSONB NOT NULL, -- GeoJSON LineString
    
    -- Stats
    distance_km DECIMAL(10, 2),
    elevation_gain_m INTEGER,
    elevation_loss_m INTEGER,
    max_elevation_m INTEGER,
    min_elevation_m INTEGER,
    
    -- New: Meeting Point
    meeting_point_lat DECIMAL(10, 6),
    meeting_point_lng DECIMAL(10, 6),
    meeting_point_address TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Photo waypoints along the route
CREATE TABLE IF NOT EXISTS route_waypoints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    route_id UUID REFERENCES tour_routes(id) ON DELETE CASCADE,
    position JSONB NOT NULL, -- {lat, lng}
    waypoint_type VARCHAR(50), -- 'photo', 'viewpoint', 'rest', 'danger', 'info'
    title VARCHAR(255),
    description TEXT,
    photo_url TEXT,
    elevation_m INTEGER,
    distance_from_start_km DECIMAL(10, 2),
    order_index INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Chat System Tables

-- Chat Rooms
CREATE TABLE IF NOT EXISTS chats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type TEXT NOT NULL CHECK (type IN ('group', 'direct')),
    tour_instance_id UUID REFERENCES tour_instances(id) ON DELETE CASCADE, -- For group chats
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Participants (Users in a chat)
CREATE TABLE IF NOT EXISTS chat_participants (
    chat_id UUID REFERENCES chats(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (chat_id, user_id)
);

-- Messages
CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chat_id UUID REFERENCES chats(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_tour_routes_tour_id ON tour_routes(tour_id);
CREATE INDEX IF NOT EXISTS idx_route_waypoints_route_id ON route_waypoints(route_id);
CREATE INDEX IF NOT EXISTS idx_route_waypoints_order ON route_waypoints(route_id, order_index);
CREATE INDEX IF NOT EXISTS idx_messages_chat_id ON messages(chat_id);
CREATE INDEX IF NOT EXISTS idx_chat_participants_user_id ON chat_participants(user_id);

-- RLS Policies
ALTER TABLE tour_routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE route_waypoints ENABLE ROW LEVEL SECURITY;
ALTER TABLE chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Route Policies
CREATE POLICY "Routes are viewable by everyone" ON tour_routes FOR SELECT USING (true);
CREATE POLICY "Waypoints are viewable by everyone" ON route_waypoints FOR SELECT USING (true);

-- Chat Policies
-- Users can view chats they are part of
CREATE POLICY "Users can view chats they are part of" ON chats
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM chat_participants
            WHERE chat_participants.chat_id = chats.id
            AND chat_participants.user_id = auth.uid()
        )
    );

-- Participants can view messages in their chats
CREATE POLICY "Users can view messages in their chats" ON messages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM chat_participants
            WHERE chat_participants.chat_id = messages.chat_id
            AND chat_participants.user_id = auth.uid()
        )
    );

-- Participants can insert messages
CREATE POLICY "Users can send messages to their chats" ON messages
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM chat_participants
            WHERE chat_participants.chat_id = messages.chat_id
            AND chat_participants.user_id = auth.uid()
        )
    );

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Route, Waypoint, and Chat tables created!';
END $$;
