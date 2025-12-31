import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

/**
 * PATCH /api/media/:id
 * Update media asset metadata
 */
export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();

        const { data: media, error } = await supabaseAdmin
            .from('media_assets')
            .update({
                ai_tags: body.ai_tags,
                ai_caption: body.ai_caption,
                ai_score: body.ai_score,
                has_faces: body.has_faces,
                face_count: body.face_count,
                dominant_colors: body.dominant_colors,
                mood: body.mood,
                collections: body.collections,
                is_featured: body.is_featured,
                updated_at: new Date().toISOString(),
            })
            .eq('id', params.id)
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({
            success: true,
            media,
        });

    } catch (error) {
        console.error('Error updating media:', error);
        return NextResponse.json(
            { error: 'Failed to update media' },
            { status: 500 }
        );
    }
}

/**
 * GET /api/media/:id
 * Get media asset details
 */
export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { data: media, error } = await supabaseAdmin
            .from('media_assets')
            .select(`
                *,
                post:post_id (
                    id,
                    title
                ),
                tour:tour_id (
                    id,
                    name,
                    slug
                )
            `)
            .eq('id', params.id)
            .single();

        if (error) throw error;

        return NextResponse.json({ media });

    } catch (error) {
        console.error('Error fetching media:', error);
        return NextResponse.json(
            { error: 'Failed to fetch media' },
            { status: 500 }
        );
    }
}

/**
 * DELETE /api/media/:id
 * Delete media asset
 */
export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        // Get media to find storage path
        const { data: media } = await supabaseAdmin
            .from('media_assets')
            .select('filename')
            .eq('id', params.id)
            .single();

        // Delete from storage
        if (media?.filename) {
            await supabaseAdmin
                .storage
                .from('tour-media')
                .remove([media.filename]);
        }

        // Delete from database
        const { error } = await supabaseAdmin
            .from('media_assets')
            .delete()
            .eq('id', params.id);

        if (error) throw error;

        return NextResponse.json({
            success: true,
            message: 'Media deleted',
        });

    } catch (error) {
        console.error('Error deleting media:', error);
        return NextResponse.json(
            { error: 'Failed to delete media' },
            { status: 500 }
        );
    }
}

