import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export const revalidate = 60;

/**
 * GET /api/stories/:id
 * Get a single story
 */
export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { data: story, error } = await supabaseAdmin
            .from('posts')
            .select(`
                *,
                author:created_by (
                    id,
                    email
                ),
                tour:tour_id (
                    id,
                    name,
                    slug
                ),
                media:post_media (
                    media_assets (
                        id,
                        url,
                        thumbnail_url,
                        alt_text
                    )
                )
            `)
            .eq('id', params.id)
            .eq('type', 'story')
            .single();

        if (error) throw error;

        // Increment view count
        await supabaseAdmin
            .from('posts')
            .update({
                views_count: (story.views_count || 0) + 1,
            })
            .eq('id', params.id);

        return NextResponse.json({
            story,
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120'
            }
        });

    } catch (error) {
        console.error('Error fetching story:', error);
        return NextResponse.json(
            { error: 'Story not found' },
            { status: 404 }
        );
    }
}

/**
 * PATCH /api/stories/:id
 * Update a story
 */
export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();

        const { data: story, error } = await supabaseAdmin
            .from('posts')
            .update(body)
            .eq('id', params.id)
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({
            success: true,
            story,
        });

    } catch (error) {
        console.error('Error updating story:', error);
        return NextResponse.json(
            { error: 'Failed to update story' },
            { status: 500 }
        );
    }
}

/**
 * DELETE /api/stories/:id
 * Delete a story
 */
export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { error } = await supabaseAdmin
            .from('posts')
            .delete()
            .eq('id', params.id);

        if (error) throw error;

        return NextResponse.json({
            success: true,
            message: 'Story deleted',
        });

    } catch (error) {
        console.error('Error deleting story:', error);
        return NextResponse.json(
            { error: 'Failed to delete story' },
            { status: 500 }
        );
    }
}

