import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

/**
 * POST /api/reels/generate
 * Generate a video reel from selected photos
 */
export async function POST(request: Request) {
    try {
        const body = await request.json();

        const {
            tourId,
            photoIds,
            template,
            duration,
            music,
            captions,
            branding,
        } = body;

        // Validate inputs
        if (!photoIds || photoIds.length < 10) {
            return NextResponse.json(
                { error: 'At least 10 photos required' },
                { status: 400 }
            );
        }

        // Create reel record
        const { data: reel, error: reelError } = await supabaseAdmin
            .from('reels')
            .insert({
                tour_id: tourId,
                title: captions?.opening || 'Adventure Reel',
                description: captions?.closing || '',
                template_name: template,
                duration: duration,
                media_asset_ids: photoIds,
                media_count: photoIds.length,
                music_track: music,
                captions: [captions?.opening, captions?.closing].filter(Boolean),
                branding: { logo: branding, watermark: 'bottom-right', cta: 'Book Now' },
                status: 'processing',
                generation_started_at: new Date().toISOString(),
                // created_by: userId, // TODO: Get from session
            })
            .select()
            .single();

        if (reelError) throw reelError;

        // TODO: Trigger actual video generation
        // This would be a serverless function or background job:
        // 1. Fetch photos from storage
        // 2. Use Remotion to render video
        // 3. Upload to Cloudinary/Mux
        // 4. Update reel record with video_url
        // 5. Update status to 'completed'

        // For now, simulate async generation
        setTimeout(async () => {
            try {
                await supabaseAdmin
                    .from('reels')
                    .update({
                        status: 'completed',
                        video_url: 'https://example.com/reel.mp4', // Mock URL
                        thumbnail_url: 'https://example.com/thumb.jpg',
                        generation_completed_at: new Date().toISOString(),
                        generation_duration: 120, // 2 minutes
                    })
                    .eq('id', reel.id);
            } catch (error) {
                console.error('Error updating reel:', error);
            }
        }, 120000); // 2 minutes

        return NextResponse.json({
            success: true,
            reel,
            message: 'Reel generation started',
            estimatedTime: 120, // seconds
        }, { status: 202 }); // 202 Accepted

    } catch (error: any) {
        console.error('Error generating reel:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to generate reel' },
            { status: 500 }
        );
    }
}

/**
 * GET /api/reels/generate/:id
 * Get generation status
 */
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { error: 'Reel ID required' },
                { status: 400 }
            );
        }

        const { data: reel, error } = await supabaseAdmin
            .from('reels')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;

        return NextResponse.json({
            reel,
            progress: reel.status === 'completed' ? 100 : 
                      reel.status === 'processing' ? 50 : 0,
        });

    } catch (error: any) {
        console.error('Error fetching reel status:', error);
        return NextResponse.json(
            { error: 'Failed to fetch reel status' },
            { status: 500 }
        );
    }
}

