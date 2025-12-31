-- CMS Pages (Global Site Pages)
CREATE TABLE IF NOT EXISTS cms_pages (
    slug VARCHAR(50) PRIMARY KEY, -- e.g., 'home', 'about', 'contact'
    title VARCHAR(100),
    is_published BOOLEAN DEFAULT false,
    
    -- Visual Configuration
    layout_config JSONB DEFAULT '{"blocks": []}'::jsonb,
    theme_settings JSONB DEFAULT '{}'::jsonb,

    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE cms_pages ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Public can view published cms pages" 
ON cms_pages FOR SELECT 
USING (is_published = true);

CREATE POLICY "Admins can manage cms pages" 
ON cms_pages FOR ALL 
USING (auth.role() = 'authenticated');
