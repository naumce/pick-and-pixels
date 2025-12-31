import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// GET: Fetch marketing page config
export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { data, error } = await supabaseAdmin
            .from('tour_marketing_pages')
            .select('*')
            .eq('tour_id', params.id)
            .single();

        if (error && error.code !== 'PGRST116') throw error; // Ignore "not found" error, return default

        return NextResponse.json(data || {
            tour_id: params.id,
            layout_config: { blocks: [] },
            theme_settings: {}
        });
    } catch (error) {
        console.error('Error fetching marketing page:', error);
        return NextResponse.json(
            { error: 'Failed to fetch marketing page' },
            { status: 500 }
        );
    }
}

// POST: Upsert marketing page config
export async function POST(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();

        const { data, error } = await supabaseAdmin
            .from('tour_marketing_pages')
            .upsert({
                tour_id: params.id,
                layout_config: body.layoutConfig,
                theme_settings: body.themeSettings,
                status: body.status || 'draft',
                updated_at: new Date().toISOString()
            })
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error('Error saving marketing page:', error);
        return NextResponse.json(
            { error: 'Failed to save marketing page' },
            { status: 500 }
        );
    }
}
