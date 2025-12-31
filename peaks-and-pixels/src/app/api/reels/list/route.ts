import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export const revalidate = 60;

/**
 * GET /api/reels/list
 * List all generated reels
 */
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const tourId = searchParams.get('tourId');
        const status = searchParams.get('status');
        const limit = parseInt(searchParams.get('limit') || '50');

        let query = supabaseAdmin
            .from('reels')
            .select(`
                id,
                title,
                description,
                template_name,
                duration,
                video_url,
                thumbnail_url,
                status,
                views_count,
                likes_count,
                shares_count,
                conversions_count,
                created_at,
                published_at,
                tours:tour_id (
                    id,
                    name,
                    slug
                )
            `)
            .order('created_at', { ascending: false })
            .limit(limit);

        if (tourId) {
            query = query.eq('tour_id', tourId);
        }

        if (status) {
            query = query.eq('status', status);
        }

        const { data: reels, error } = await query;

        if (error) throw error;

        return NextResponse.json({
            reels,
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120'
            }
        });

    } catch (error) {
        console.error('Error fetching reels:', error);
        return NextResponse.json(
            { error: 'Failed to fetch reels' },
            { status: 500 }
        );
    }
}

