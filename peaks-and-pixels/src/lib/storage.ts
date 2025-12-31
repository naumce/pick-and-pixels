/**
 * Storage utilities for Supabase
 */

import { supabaseAdmin } from './supabase';

export const STORAGE_BUCKETS = {
    TOUR_MEDIA: 'tour-media',
    GENERATED_REELS: 'generated-reels',
    AVATARS: 'avatars',
} as const;

/**
 * Upload file to Supabase Storage
 */
export async function uploadFile(
    bucket: string,
    path: string,
    file: File | Buffer,
    options?: {
        contentType?: string;
        cacheControl?: string;
        upsert?: boolean;
    }
) {
    try {
        const { data, error } = await supabaseAdmin.storage
            .from(bucket)
            .upload(path, file, {
                contentType: options?.contentType,
                cacheControl: options?.cacheControl || '3600',
                upsert: options?.upsert || false,
            });

        if (error) throw error;

        // Get public URL
        const { data: urlData } = supabaseAdmin.storage
            .from(bucket)
            .getPublicUrl(data.path);

        return {
            path: data.path,
            url: urlData.publicUrl,
        };
    } catch (error) {
        console.error('Error uploading file:', error);
        throw error;
    }
}

/**
 * Delete file from storage
 */
export async function deleteFile(bucket: string, path: string) {
    try {
        const { error } = await supabaseAdmin.storage
            .from(bucket)
            .remove([path]);

        if (error) throw error;

        return true;
    } catch (error) {
        console.error('Error deleting file:', error);
        throw error;
    }
}

/**
 * Get signed URL for private files
 */
export async function getSignedUrl(
    bucket: string,
    path: string,
    expiresIn: number = 3600
) {
    try {
        const { data, error } = await supabaseAdmin.storage
            .from(bucket)
            .createSignedUrl(path, expiresIn);

        if (error) throw error;

        return data.signedUrl;
    } catch (error) {
        console.error('Error getting signed URL:', error);
        throw error;
    }
}

/**
 * Generate unique filename
 */
export function generateUniqueFilename(originalName: string): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(7);
    const extension = originalName.split('.').pop();
    return `${timestamp}-${random}.${extension}`;
}

/**
 * Get file size in MB
 */
export function getFileSizeMB(bytes: number): number {
    return bytes / (1024 * 1024);
}

/**
 * Validate file type
 */
export function isValidImageType(mimeType: string): boolean {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    return validTypes.includes(mimeType.toLowerCase());
}

/**
 * Validate file size (max 10MB for images)
 */
export function isValidFileSize(bytes: number, maxMB: number = 10): boolean {
    return getFileSizeMB(bytes) <= maxMB;
}

