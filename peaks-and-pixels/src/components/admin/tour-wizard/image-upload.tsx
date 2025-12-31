'use client';

import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';

interface ImageUploadProps {
    value: string | string[];
    onChange: (value: string | string[]) => void;
    multiple?: boolean;
    label: string;
}

export function ImageUpload({ value, onChange, multiple = false, label }: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);

        try {
            // TODO: Implement actual upload to Supabase Storage
            // For now, create data URLs for preview
            const uploadedUrls: string[] = [];

            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const reader = new FileReader();
                
                await new Promise((resolve) => {
                    reader.onload = (e) => {
                        uploadedUrls.push(e.target?.result as string);
                        resolve(null);
                    };
                    reader.readAsDataURL(file);
                });
            }

            if (multiple) {
                const currentImages = Array.isArray(value) ? value : [];
                onChange([...currentImages, ...uploadedUrls]);
            } else {
                onChange(uploadedUrls[0]);
            }
        } catch (error) {
            console.error('Upload failed:', error);
            alert('Upload failed. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const removeImage = (index: number) => {
        if (multiple && Array.isArray(value)) {
            const newImages = [...value];
            newImages.splice(index, 1);
            onChange(newImages);
        } else {
            onChange('');
        }
    };

    const images = multiple ? (Array.isArray(value) ? value : []) : (value ? [value] : []);

    return (
        <div>
            <label className="block text-sm font-medium mb-2">{label}</label>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Existing Images */}
                {images.map((img, index) => (
                    <div key={index} className="relative group">
                        <GlassCard className="aspect-square overflow-hidden">
                            <img src={img} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                            <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute top-2 right-2 p-1 rounded-full bg-error text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </GlassCard>
                    </div>
                ))}

                {/* Upload Button */}
                {(multiple || images.length === 0) && (
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="aspect-square glass-card hover:bg-white/20 dark:hover:bg-gray-800/50 transition-colors flex flex-col items-center justify-center gap-2"
                    >
                        {uploading ? (
                            <>
                                <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
                                <span className="text-sm">Uploading...</span>
                            </>
                        ) : (
                            <>
                                <Upload className="w-8 h-8 text-foreground-secondary" />
                                <span className="text-sm text-foreground-secondary">Upload</span>
                            </>
                        )}
                    </button>
                )}
            </div>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple={multiple}
                onChange={handleFileSelect}
                className="hidden"
            />

            <p className="text-xs text-foreground-tertiary mt-2">
                Recommended: 1920x1080px, max 5MB per image
            </p>
        </div>
    );
}

