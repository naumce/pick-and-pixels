import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export const revalidate = 300;

/**
 * GET /api/analytics/top-content
 * Get top performing content
 */
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit') || '10');
        const type = searchParams.get('type'); // 'post' | 'reel' | 'story'

        let query = supabaseAdmin
            .from('posts')
            .select(`
                id,
                title,
                type,
                views_count,
                likes_count,
                comments_count,
                shares_count,
                created_at
            `)
            .order('views_count', { ascending: false })
            .limit(limit);

        if (type) {
            query = query.eq('type', type);
        }

        const { data: content, error } = await query;

        if (error) throw error;

        // Calculate engagement rate for each
        const contentWithEngagement = content.map(item => {
            const totalInteractions = (item.likes_count || 0) + (item.comments_count || 0) + (item.shares_count || 0);
            const engagementRate = item.views_count > 0
                ? ((totalInteractions / item.views_count) * 100).toFixed(2)
                : 0;

            return {
                ...item,
                engagementRate: parseFloat(engagementRate as string),
            };
        });

        return NextResponse.json({
            content: contentWithEngagement,
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
            }
        });

    } catch (error) {
        console.error('Error fetching top content:', error);
        return NextResponse.json(
            { error: 'Failed to fetch top content' },
            { status: 500 }
        );
    }
}

