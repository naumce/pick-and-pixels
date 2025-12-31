'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase'; // Ensure client usage
import { Button } from '@/components/ui/button';
import { Loader2, Upload, X } from 'lucide-react';

interface ImageUploadProps {
    value?: string;
    onChange: (url: string) => void;
    className?: string;
}

export function ImageUpload({ value, onChange, className }: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        const file = e.target.files[0];
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${fileName}`;

        setUploading(true);

        try {
            const { error: uploadError } = await supabase.storage
                .from('cms-media')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            // Get Public URL
            const { data } = supabase.storage
                .from('cms-media')
                .getPublicUrl(filePath);

            onChange(data.publicUrl);
        } catch (error) {
            console.error('Upload failed', error);
            alert('Upload failed!');
        } finally {
            setUploading(false);
        }
    };

    if (value) {
        return (
            <div className={`relative aspect-video rounded-md overflow-hidden border group ${className}`}>
                <img src={value} alt="Uploaded" className="object-cover w-full h-full" />
                <button
                    onClick={() => onChange('')}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        );
    }

    return (
        <div className={`flex items-center justify-center w-full ${className}`}>
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    {uploading ? (
                        <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />
                    ) : (
                        <>
                            <Upload className="w-8 h-8 mb-2 text-gray-400" />
                            <p className="text-xs text-gray-500">Click to upload image</p>
                        </>
                    )}
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleUpload} disabled={uploading} />
            </label>
        </div>
    );
}
