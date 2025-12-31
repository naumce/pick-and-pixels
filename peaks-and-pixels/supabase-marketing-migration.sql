-- Tour Marketing Pages (Visual Builder Data)
CREATE TABLE IF NOT EXISTS tour_marketing_pages (
    tour_id UUID PRIMARY KEY REFERENCES tours(id) ON DELETE CASCADE,
    is_published BOOLEAN DEFAULT false,
    
    -- Review Status
    status VARCHAR(20) DEFAULT 'draft', -- draft, published, archived

    -- Visual Configuration (JSONB for flexibility)
    -- Structure: { blocks: [ { type: 'hero', content: {...} }, { type: 'map', ... } ] }
    layout_config JSONB DEFAULT '{"blocks": []}'::jsonb,
    
    -- Theme Overrides (JSONB)
    -- Structure: { primaryColor: '#...', font: '...', heroHeight: 'fullscreen' }
    theme_settings JSONB DEFAULT '{}'::jsonb,

    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE tour_marketing_pages ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Public can view published marketing pages" 
ON tour_marketing_pages FOR SELECT 
USING (status = 'published');

CREATE POLICY "Admins can manage marketing pages" 
ON tour_marketing_pages FOR ALL 
USING (auth.role() = 'authenticated'); -- Logic simplified for prototype, implies logged in user is admin
