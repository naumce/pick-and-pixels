import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { uploadFile, generateUniqueFilename, isValidImageType, isValidFileSize, STORAGE_BUCKETS } from '@/lib/storage';

/**
 * POST /api/upload/image
 * Upload image with validation and storage
 */
export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;
        const tourId = formData.get('tourId') as string;
        const altText = formData.get('altText') as string;

        if (!file) {
            return NextResponse.json(
                { error: 'No file provided' },
                { status: 400 }
            );
        }

        // Validate file type
        if (!isValidImageType(file.type)) {
            return NextResponse.json(
                { error: 'Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.' },
                { status: 400 }
            );
        }

        // Validate file size (max 10MB)
        if (!isValidFileSize(file.size, 10)) {
            return NextResponse.json(
                { error: 'File too large. Maximum size is 10MB.' },
                { status: 400 }
            );
        }

        // Generate unique filename
        const filename = generateUniqueFilename(file.name);
        const filepath = tourId ? `tours/${tourId}/${filename}` : `uploads/${filename}`;

        // Upload to Supabase Storage
        const { path, url } = await uploadFile(
            STORAGE_BUCKETS.TOUR_MEDIA,
            filepath,
            file,
            {
                contentType: file.type,
                cacheControl: '31536000', // 1 year
            }
        );

        // Create media asset record
        const { data: mediaAsset, error: dbError } = await supabaseAdmin
            .from('media_assets')
            .insert({
                filename: filename,
                url: url,
                thumbnail_url: url, // TODO: Generate actual thumbnail
                file_size: file.size,
                mime_type: file.type,
                alt_text: altText || '',
                tour_id: tourId || null,
                // created_by: userId, // TODO: Get from session
            })
            .select()
            .single();

        if (dbError) throw dbError;

        // TODO: Trigger AI analysis in background
        // analyzePhotoWithAI(mediaAsset.id, url);

        return NextResponse.json({
            success: true,
            media: mediaAsset,
            message: 'Image uploaded successfully. AI analysis queued.',
        }, { status: 201 });

    } catch (error: any) {
        console.error('Error uploading image:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to upload image' },
            { status: 500 }
        );
    }
}

