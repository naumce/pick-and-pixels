import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export const revalidate = 300; // 5 minutes

/**
 * GET /api/analytics/stats
 * Get aggregated analytics stats
 */
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const timeRange = searchParams.get('range') || '30d';

        // Calculate date range
        const now = new Date();
        const startDate = new Date();
        switch (timeRange) {
            case '7d':
                startDate.setDate(now.getDate() - 7);
                break;
            case '30d':
                startDate.setDate(now.getDate() - 30);
                break;
            case '90d':
                startDate.setDate(now.getDate() - 90);
                break;
            default:
                startDate.setFullYear(2020); // All time
        }

        // Get post stats
        const { data: postStats, error: postError } = await supabaseAdmin
            .from('posts')
            .select('views_count, likes_count, comments_count, shares_count')
            .gte('created_at', startDate.toISOString());

        if (postError) throw postError;

        // Get media count
        const { count: mediaCount, error: mediaError } = await supabaseAdmin
            .from('media_assets')
            .select('*', { count: 'exact', head: true })
            .gte('created_at', startDate.toISOString());

        if (mediaError) throw mediaError;

        // Get reels count
        const { count: reelsCount, error: reelsError } = await supabaseAdmin
            .from('reels')
            .select('*', { count: 'exact', head: true })
            .gte('created_at', startDate.toISOString());

        if (reelsError) throw reelsError;

        // Calculate totals
        const totals = postStats.reduce(
            (acc, post) => ({
                views: acc.views + (post.views_count || 0),
                likes: acc.likes + (post.likes_count || 0),
                comments: acc.comments + (post.comments_count || 0),
                shares: acc.shares + (post.shares_count || 0),
            }),
            { views: 0, likes: 0, comments: 0, shares: 0 }
        );

        // Calculate engagement rate
        const totalInteractions = totals.likes + totals.comments + totals.shares;
        const engagementRate = totals.views > 0 
            ? ((totalInteractions / totals.views) * 100).toFixed(2)
            : 0;

        return NextResponse.json({
            stats: {
                totalViews: totals.views,
                totalLikes: totals.likes,
                totalComments: totals.comments,
                totalShares: totals.shares,
                totalMedia: mediaCount || 0,
                totalReels: reelsCount || 0,
                engagementRate: parseFloat(engagementRate as string),
            },
            timeRange,
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
            }
        });

    } catch (error) {
        console.error('Error fetching analytics:', error);
        return NextResponse.json(
            { error: 'Failed to fetch analytics' },
            { status: 500 }
        );
    }
}

