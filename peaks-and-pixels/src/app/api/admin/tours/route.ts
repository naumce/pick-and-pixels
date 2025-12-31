import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Cache for 30 seconds
export const revalidate = 30;

// Increase timeout for slow Supabase connections
export const maxDuration = 30;

export async function GET() {
    try {
        console.log('[Admin Tours API] Fetching tours...');
        const startTime = Date.now();

        const { data: tours, error } = await supabaseAdmin
            .from('tours')
            .select(`
                id,
                name,
                slug,
                short_description,
                type,
                difficulty,
                base_price,
                max_participants,
                location,
                is_active,
                featured,
                cover_image_url,
                created_at
            `)
            .order('created_at', { ascending: false })
            .limit(100); // Limit for faster load

        const duration = Date.now() - startTime;
        console.log(`[Admin Tours API] Query completed in ${duration}ms`);

        if (error) {
            console.error('[Admin Tours API] Error:', error);
            throw error;
        }

        // Always return an array
        const result = Array.isArray(tours) ? tours : [];
        console.log(`[Admin Tours API] Returning ${result.length} tours`);

        return NextResponse.json(result, {
            headers: {
                'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
            },
        });
    } catch (error) {
        console.error('[Admin Tours API] Fatal error:', error);
        
        // Always return an array on error
        return NextResponse.json([], {
            status: 500,
            headers: {
                'X-Error': 'Failed to fetch tours',
            },
        });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const { data: tour, error } = await supabaseAdmin
            .from('tours')
            .insert(body)
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json(tour, { status: 201 });
    } catch (error) {
        console.error('[Admin Tours API] POST error:', error);
        return NextResponse.json(
            { error: 'Failed to create tour' },
            { status: 500 }
        );
    }
}
