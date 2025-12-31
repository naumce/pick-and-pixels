import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Cache configuration
export const revalidate = 30; // Revalidate every 30 seconds

/**
 * GET /api/content/posts
 * Fetch feed posts with filters
 */
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        
        // Filters
        const filter = searchParams.get('filter') || 'all'; // all, live, trending, recent
        const tags = searchParams.get('tags')?.split(',').filter(Boolean) || [];
        const limit = parseInt(searchParams.get('limit') || '20');
        const offset = parseInt(searchParams.get('offset') || '0');
        const tourId = searchParams.get('tourId');

        let query = supabaseAdmin
            .from('content_posts')
            .select(`
                id,
                title,
                caption,
                status,
                type,
                is_live,
                is_featured,
                location,
                latitude,
                longitude,
                tags,
                views_count,
                likes_count,
                comments_count,
                shares_count,
                created_at,
                published_at,
                tours:tour_id (
                    id,
                    name,
                    slug
                ),
                media_assets (
                    id,
                    cdn_url,
                    thumbnail_url,
                    width,
                    height
                ),
                profiles:author_id (
                    id,
                    full_name,
                    avatar_url
                )
            `)
            .eq('status', 'published')
            .order('published_at', { ascending: false });

        // Apply filters
        if (filter === 'live') {
            query = query.eq('is_live', true);
        } else if (filter === 'trending') {
            // Trending = most likes in last 7 days
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            query = query
                .gte('published_at', sevenDaysAgo.toISOString())
                .order('likes_count', { ascending: false });
        } else if (filter === 'recent') {
            query = query.order('published_at', { ascending: false });
        }

        // Filter by tags
        if (tags.length > 0) {
            query = query.contains('tags', tags);
        }

        // Filter by tour
        if (tourId) {
            query = query.eq('tour_id', tourId);
        }

        // Pagination
        query = query.range(offset, offset + limit - 1);

        const { data: posts, error } = await query;

        if (error) throw error;

        // Increment view counts (async, don't wait)
        if (posts && posts.length > 0) {
            const postIds = posts.map(p => p.id);
            supabaseAdmin
                .from('content_posts')
                .update({ views_count: supabaseAdmin.raw('views_count + 1') })
                .in('id', postIds)
                .then(() => {}).catch(console.error);
        }

        return NextResponse.json({
            posts,
            pagination: {
                limit,
                offset,
                hasMore: posts?.length === limit
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60'
            }
        });

    } catch (error) {
        console.error('Error fetching posts:', error);
        return NextResponse.json(
            { error: 'Failed to fetch posts' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/content/posts
 * Create a new feed post
 */
export async function POST(request: Request) {
    try {
        const body = await request.json();

        // TODO: Add authentication check
        // const session = await getServerSession();
        // if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { data: post, error } = await supabaseAdmin
            .from('content_posts')
            .insert({
                tour_id: body.tourId,
                tour_instance_id: body.tourInstanceId,
                title: body.title,
                caption: body.caption,
                status: body.status || 'draft',
                type: body.type || 'photo_grid',
                is_live: body.isLive || false,
                location: body.location,
                latitude: body.latitude,
                longitude: body.longitude,
                tags: body.tags || [],
                author_id: body.authorId,
                author_type: body.authorType || 'guide',
                published_at: body.status === 'published' ? new Date().toISOString() : null,
            })
            .select()
            .single();

        if (error) throw error;

        // If media assets provided, link them
        if (body.mediaAssets && body.mediaAssets.length > 0) {
            const mediaUpdates = body.mediaAssets.map((assetId: string) => ({
                id: assetId,
                post_id: post.id
            }));

            await supabaseAdmin
                .from('media_assets')
                .upsert(mediaUpdates);
        }

        return NextResponse.json({ success: true, post }, { status: 201 });

    } catch (error) {
        console.error('Error creating post:', error);
        return NextResponse.json(
            { error: 'Failed to create post' },
            { status: 500 }
        );
    }
}

