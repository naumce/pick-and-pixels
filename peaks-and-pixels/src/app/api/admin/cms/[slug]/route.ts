import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// GET: Fetch CMS page config by slug
// GET: Fetch CMS page config by slug
export async function GET(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;
        const { data, error } = await supabaseAdmin
            .from('cms_pages')
            .select('*')
            .eq('slug', slug)
            .single();

        // If not found, return empty config but success (for builder initialization)
        if (error && error.code === 'PGRST116') {
            return NextResponse.json({
                slug: slug,
                layout_config: { blocks: [] },
                theme_settings: {}
            });
        }

        if (error) throw error;

        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching CMS page:', error);
        return NextResponse.json(
            { error: 'Failed to fetch CMS page' },
            { status: 500 }
        );
    }
}

// POST: Upsert CMS page config
export async function POST(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;
        const body = await request.json();

        const { data, error } = await supabaseAdmin
            .from('cms_pages')
            .upsert({
                slug: slug,
                layout_config: body.layoutConfig,
                theme_settings: body.themeSettings,
                is_published: body.isPublished !== undefined ? body.isPublished : false,
                updated_at: new Date().toISOString()
            })
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error('Error saving CMS page:', error);
        return NextResponse.json(
            { error: 'Failed to save CMS page' },
            { status: 500 }
        );
    }
}
