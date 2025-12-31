import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { uploadFile, generateUniqueFilename, isValidImageType, isValidFileSize, STORAGE_BUCKETS } from '@/lib/storage';

/**
 * POST /api/upload/bulk
 * Bulk upload multiple images
 */
export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const files = formData.getAll('files') as File[];
        const tourId = formData.get('tourId') as string;

        if (!files || files.length === 0) {
            return NextResponse.json(
                { error: 'No files provided' },
                { status: 400 }
            );
        }

        if (files.length > 50) {
            return NextResponse.json(
                { error: 'Too many files. Maximum 50 files per upload.' },
                { status: 400 }
            );
        }

        const results = await Promise.allSettled(
            files.map(async (file) => {
                // Validate
                if (!isValidImageType(file.type)) {
                    throw new Error(`Invalid file type: ${file.name}`);
                }

                if (!isValidFileSize(file.size, 10)) {
                    throw new Error(`File too large: ${file.name}`);
                }

                // Upload
                const filename = generateUniqueFilename(file.name);
                const filepath = tourId ? `tours/${tourId}/${filename}` : `uploads/${filename}`;

                const { url } = await uploadFile(
                    STORAGE_BUCKETS.TOUR_MEDIA,
                    filepath,
                    file,
                    {
                        contentType: file.type,
                    }
                );

                // Create record
                const { data: mediaAsset, error } = await supabaseAdmin
                    .from('media_assets')
                    .insert({
                        filename: filename,
                        url: url,
                        thumbnail_url: url,
                        file_size: file.size,
                        mime_type: file.type,
                        tour_id: tourId || null,
                        original_filename: file.name,
                    })
                    .select()
                    .single();

                if (error) throw error;

                return mediaAsset;
            })
        );

        const successful = results.filter(r => r.status === 'fulfilled').length;
        const failed = results.filter(r => r.status === 'rejected').length;

        const media = results
            .filter(r => r.status === 'fulfilled')
            .map(r => (r as PromiseFulfilledResult<any>).value);

        const errors = results
            .filter(r => r.status === 'rejected')
            .map(r => (r as PromiseRejectedResult).reason.message);

        return NextResponse.json({
            success: successful > 0,
            summary: {
                total: files.length,
                successful,
                failed,
            },
            media,
            errors: failed > 0 ? errors : undefined,
            message: `Uploaded ${successful}/${files.length} files successfully.`,
        }, { status: successful > 0 ? 201 : 400 });

    } catch (error: any) {
        console.error('Error in bulk upload:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to upload files' },
            { status: 500 }
        );
    }
}

