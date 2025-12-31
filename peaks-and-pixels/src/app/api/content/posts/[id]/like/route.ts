import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

/**
 * POST /api/content/posts/:id/like
 * Like or unlike a post
 */
export async function POST(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { userId } = await request.json();

        // TODO: Get userId from session instead
        // const session = await getServerSession();
        // if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        // const userId = session.user.id;

        if (!userId) {
            return NextResponse.json(
                { error: 'User ID required' },
                { status: 400 }
            );
        }

        const postId = params.id;

        // Check if already liked
        const { data: existingLike } = await supabaseAdmin
            .from('post_likes')
            .select('id')
            .eq('post_id', postId)
            .eq('user_id', userId)
            .single();

        if (existingLike) {
            // Unlike - remove the like
            const { error } = await supabaseAdmin
                .from('post_likes')
                .delete()
                .eq('post_id', postId)
                .eq('user_id', userId);

            if (error) throw error;

            return NextResponse.json({
                success: true,
                liked: false,
                message: 'Post unliked'
            });
        } else {
            // Like - add the like
            const { error } = await supabaseAdmin
                .from('post_likes')
                .insert({
                    post_id: postId,
                    user_id: userId
                });

            if (error) throw error;

            return NextResponse.json({
                success: true,
                liked: true,
                message: 'Post liked'
            });
        }

    } catch (error) {
        console.error('Error toggling like:', error);
        return NextResponse.json(
            { error: 'Failed to toggle like' },
            { status: 500 }
        );
    }
}

/**
 * GET /api/content/posts/:id/like
 * Check if user has liked the post
 */
export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');

        if (!userId) {
            return NextResponse.json({ liked: false });
        }

        const { data: like } = await supabaseAdmin
            .from('post_likes')
            .select('id')
            .eq('post_id', params.id)
            .eq('user_id', userId)
            .single();

        return NextResponse.json({
            liked: !!like
        });

    } catch (error) {
        console.error('Error checking like:', error);
        return NextResponse.json({ liked: false });
    }
}

