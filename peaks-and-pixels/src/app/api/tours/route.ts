import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// Cache for 60 seconds, revalidate in background
export const revalidate = 60;
export const maxDuration = 30;

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');
        const exclude = searchParams.get('exclude');
        const limit = parseInt(searchParams.get('limit') || '50'); // Increased default limit

        let query = supabase
            .from('tours')
            .select(`
                id,
                name,
                slug,
                short_description,
                location,
                type,
                difficulty,
                duration,
                base_price,
                max_participants,
                featured,
                cover_image_url,
                created_at
            `) // Only select needed fields for performance
            .eq('is_active', true)
            .order('featured', { ascending: false }) // Featured first
            .order('created_at', { ascending: false })
            .limit(limit);

        if (type) {
            query = query.eq('type', type);
        }

        if (exclude) {
            query = query.neq('id', exclude);
        }

        const { data: tours, error } = await query;

        if (error) throw error;

        // Add cache headers
        return NextResponse.json(tours || [], {
            headers: {
                'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120'
            }
        });
    } catch (error) {
        console.error('Error fetching tours:', error);

        // In development, fail SOFT: return empty list instead of 500
        // This lets the UI work even when Supabase isn't configured or reachable.
        if (process.env.NODE_ENV !== 'production') {
            return NextResponse.json([], {
                status: 200,
                headers: {
                    'Cache-Control': 'public, s-maxage=10, stale-while-revalidate=20',
                },
            });
        }

        // In production, still return a proper error
        return NextResponse.json(
            { error: 'Failed to fetch tours' },
            { status: 500 }
        );
    }
}
