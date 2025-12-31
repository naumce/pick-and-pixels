import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

/**
 * GET /api/content/posts/:id/comment
 * Fetch comments for a post
 */
export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit') || '50');
        const offset = parseInt(searchParams.get('offset') || '0');

        const { data: comments, error } = await supabaseAdmin
            .from('post_comments')
            .select(`
                id,
                content,
                created_at,
                updated_at,
                profiles:user_id (
                    id,
                    full_name,
                    avatar_url
                )
            `)
            .eq('post_id', params.id)
            .eq('is_approved', true)
            .is('parent_comment_id', null) // Top-level comments only
            .order('created_at', { ascending: false })
            .range(offset, offset + limit - 1);

        if (error) throw error;

        return NextResponse.json({
            comments,
            pagination: {
                limit,
                offset,
                hasMore: comments?.length === limit
            }
        });

    } catch (error) {
        console.error('Error fetching comments:', error);
        return NextResponse.json(
            { error: 'Failed to fetch comments' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/content/posts/:id/comment
 * Add a comment to a post
 */
export async function POST(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();

        // TODO: Get userId from session
        // const session = await getServerSession();
        // if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        if (!body.userId || !body.content) {
            return NextResponse.json(
                { error: 'User ID and content required' },
                { status: 400 }
            );
        }

        const { data: comment, error } = await supabaseAdmin
            .from('post_comments')
            .insert({
                post_id: params.id,
                user_id: body.userId,
                content: body.content,
                parent_comment_id: body.parentCommentId || null,
                is_approved: true // Auto-approve for now, add moderation later
            })
            .select(`
                id,
                content,
                created_at,
                profiles:user_id (
                    id,
                    full_name,
                    avatar_url
                )
            `)
            .single();

        if (error) throw error;

        return NextResponse.json({
            success: true,
            comment
        }, { status: 201 });

    } catch (error) {
        console.error('Error adding comment:', error);
        return NextResponse.json(
            { error: 'Failed to add comment' },
            { status: 500 }
        );
    }
}

