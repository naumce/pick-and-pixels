import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export const revalidate = 60;

/**
 * GET /api/stories
 * List all stories/blog posts
 */
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const limit = parseInt(searchParams.get('limit') || '20');
        const offset = parseInt(searchParams.get('offset') || '0');

        let query = supabaseAdmin
            .from('posts')
            .select(`
                id,
                title,
                content,
                excerpt,
                location,
                elevation,
                read_time,
                cover_image_url,
                tags,
                likes_count,
                comments_count,
                created_at,
                published_at,
                author:created_by (
                    id,
                    email
                ),
                tour:tour_id (
                    id,
                    name,
                    slug
                )
            `)
            .eq('type', 'story')
            .eq('status', 'published')
            .order('published_at', { ascending: false })
            .range(offset, offset + limit - 1);

        if (category) {
            query = query.contains('tags', [category]);
        }

        const { data: stories, error } = await query;

        if (error) throw error;

        return NextResponse.json({
            stories,
            pagination: {
                limit,
                offset,
                hasMore: stories.length === limit,
            },
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120'
            }
        });

    } catch (error) {
        console.error('Error fetching stories:', error);
        return NextResponse.json(
            { error: 'Failed to fetch stories' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/stories
 * Create a new story
 */
export async function POST(request: Request) {
    try {
        const body = await request.json();

        const {
            title,
            content,
            excerpt,
            coverImageUrl,
            location,
            elevation,
            tags,
            tourId,
        } = body;

        // TODO: Get user from session
        // const session = await getServerSession();
        // const userId = session?.user?.id;

        const { data: story, error } = await supabaseAdmin
            .from('posts')
            .insert({
                title,
                content,
                excerpt,
                cover_image_url: coverImageUrl,
                location,
                elevation,
                tags,
                tour_id: tourId,
                type: 'story',
                status: 'draft',
                // created_by: userId,
            })
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({
            success: true,
            story,
        }, { status: 201 });

    } catch (error: any) {
        console.error('Error creating story:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create story' },
            { status: 500 }
        );
    }
}

