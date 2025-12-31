import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Revalidate every 10 seconds for live content
export const revalidate = 10;

/**
 * GET /api/content/live
 * Fetch currently active live tours
 */
export async function GET(request: Request) {
    try {
        // Get live posts
        const { data: livePosts, error: postsError } = await supabaseAdmin
            .from('content_posts')
            .select(`
                id,
                title,
                caption,
                location,
                latitude,
                longitude,
                tags,
                views_count,
                likes_count,
                comments_count,
                created_at,
                published_at,
                tours:tour_id (
                    id,
                    name,
                    slug
                ),
                tour_instances:tour_instance_id (
                    id,
                    start_date_time,
                    actual_participants
                ),
                media_assets (
                    id,
                    cdn_url,
                    thumbnail_url
                ),
                profiles:author_id (
                    id,
                    full_name,
                    avatar_url
                )
            `)
            .eq('status', 'published')
            .eq('is_live', true)
            .order('published_at', { ascending: false })
            .limit(10);

        if (postsError) throw postsError;

        // Get recent live updates
        const { data: liveUpdates, error: updatesError } = await supabaseAdmin
            .from('live_tour_updates')
            .select(`
                id,
                update_type,
                message,
                latitude,
                longitude,
                location_name,
                viewer_count,
                created_at,
                tour_instances:tour_instance_id (
                    id,
                    tours:tour_id (
                        name,
                        slug
                    )
                )
            `)
            .gte('created_at', new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()) // Last 6 hours
            .order('created_at', { ascending: false })
            .limit(20);

        if (updatesError) throw updatesError;

        // Calculate live stats
        const totalViewers = livePosts?.reduce((sum, post) => sum + (post.views_count || 0), 0) || 0;
        const totalLiveTours = livePosts?.length || 0;

        return NextResponse.json({
            livePosts,
            liveUpdates,
            stats: {
                totalLiveTours,
                totalViewers
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=10, stale-while-revalidate=20'
            }
        });

    } catch (error) {
        console.error('Error fetching live content:', error);
        return NextResponse.json(
            { error: 'Failed to fetch live content' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/content/live
 * Create a live tour update
 */
export async function POST(request: Request) {
    try {
        const body = await request.json();

        // TODO: Verify this is from a guide on an active tour

        const { data: update, error } = await supabaseAdmin
            .from('live_tour_updates')
            .insert({
                tour_instance_id: body.tourInstanceId,
                post_id: body.postId,
                update_type: body.updateType, // started, location_update, photo, completed
                message: body.message,
                latitude: body.latitude,
                longitude: body.longitude,
                location_name: body.locationName
            })
            .select()
            .single();

        if (error) throw error;

        // Trigger real-time notification
        // Supabase Realtime will automatically broadcast this

        return NextResponse.json({
            success: true,
            update
        }, { status: 201 });

    } catch (error) {
        console.error('Error creating live update:', error);
        return NextResponse.json(
            { error: 'Failed to create live update' },
            { status: 500 }
        );
    }
}

