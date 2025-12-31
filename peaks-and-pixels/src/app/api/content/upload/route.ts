import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

/**
 * POST /api/content/upload
 * Upload media files (photos/videos) during tours
 * This endpoint handles file uploads to Supabase Storage
 */
export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        
        const file = formData.get('file') as File;
        const tourId = formData.get('tourId') as string;
        const postId = formData.get('postId') as string | null;
        const caption = formData.get('caption') as string | null;
        const latitude = formData.get('latitude') as string | null;
        const longitude = formData.get('longitude') as string | null;

        if (!file) {
            return NextResponse.json(
                { error: 'No file provided' },
                { status: 400 }
            );
        }

        // TODO: Validate file type and size
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (file.size > maxSize) {
            return NextResponse.json(
                { error: 'File too large. Max size is 10MB' },
                { status: 400 }
            );
        }

        // Generate unique filename
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(7);
        const extension = file.name.split('.').pop();
        const filename = `tour-${tourId}/${timestamp}-${randomString}.${extension}`;

        // Upload to Supabase Storage
        const { data: uploadData, error: uploadError } = await supabaseAdmin
            .storage
            .from('tour-media')
            .upload(filename, file, {
                contentType: file.type,
                cacheControl: '31536000', // 1 year
            });

        if (uploadError) throw uploadError;

        // Get public URL
        const { data: { publicUrl } } = supabaseAdmin
            .storage
            .from('tour-media')
            .getPublicUrl(filename);

        // Create media asset record
        const { data: mediaAsset, error: dbError } = await supabaseAdmin
            .from('media_assets')
            .insert({
                filename: file.name,
                original_url: publicUrl,
                cdn_url: publicUrl, // TODO: Use CDN URL (Cloudflare)
                thumbnail_url: publicUrl, // TODO: Generate thumbnail
                file_size: file.size,
                file_type: file.type.split('/')[0], // image or video
                mime_type: file.type,
                tour_id: tourId,
                post_id: postId,
                // uploaded_by: userId, // TODO: Get from session
                latitude: latitude ? parseFloat(latitude) : null,
                longitude: longitude ? parseFloat(longitude) : null,
            })
            .select()
            .single();

        if (dbError) throw dbError;

        // TODO: Trigger AI analysis in background
        // - Extract EXIF data
        // - Generate tags
        // - Detect faces
        // - Analyze composition
        // - Calculate quality score

        return NextResponse.json({
            success: true,
            mediaAsset,
            url: publicUrl
        }, { status: 201 });

    } catch (error) {
        console.error('Error uploading media:', error);
        return NextResponse.json(
            { error: 'Failed to upload media' },
            { status: 500 }
        );
    }
}

/**
 * DELETE /api/content/upload/:id
 * Delete a media asset
 */
export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { error: 'Media ID required' },
                { status: 400 }
            );
        }

        // Get media asset to find filename
        const { data: mediaAsset } = await supabaseAdmin
            .from('media_assets')
            .select('filename')
            .eq('id', id)
            .single();

        if (mediaAsset?.filename) {
            // Delete from storage
            await supabaseAdmin
                .storage
                .from('tour-media')
                .remove([mediaAsset.filename]);
        }

        // Delete from database
        const { error } = await supabaseAdmin
            .from('media_assets')
            .delete()
            .eq('id', id);

        if (error) throw error;

        return NextResponse.json({
            success: true,
            message: 'Media deleted'
        });

    } catch (error) {
        console.error('Error deleting media:', error);
        return NextResponse.json(
            { error: 'Failed to delete media' },
            { status: 500 }
        );
    }
}

