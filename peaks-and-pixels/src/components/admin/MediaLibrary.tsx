'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Loader2, Upload, X, Copy, Check, Trash2 } from 'lucide-react';
import { ImageUpload } from './ImageUpload';

interface MediaLibraryProps {
    onSelect?: (url: string) => void;
}

export function MediaLibrary({ onSelect }: MediaLibraryProps) {
    const [images, setImages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        loadImages();
    }, []);

    const loadImages = async () => {
        setLoading(true);
        const { data, error } = await supabase.storage.from('cms-media').list('', {
            limit: 100,
            offset: 0,
            sortBy: { column: 'created_at', order: 'desc' },
        });

        if (data) {
            setImages(data);
        }
        setLoading(false);
    };

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;
        setUploading(true);
        const file = e.target.files[0];
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;

        await supabase.storage.from('cms-media').upload(fileName, file);
        await loadImages();
        setUploading(false);
    };

    const deleteImage = async (name: string) => {
        if (!confirm('Delete this image?')) return;
        await supabase.storage.from('cms-media').remove([name]);
        await loadImages();
    }

    const getUrl = (name: string) => {
        const { data } = supabase.storage.from('cms-media').getPublicUrl(name);
        return data.publicUrl;
    };

    return (
        <div className="h-full flex flex-col bg-white border-l">
            <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                <h3 className="font-bold text-sm text-gray-700">Photo Bucket</h3>
                <label className="cursor-pointer bg-black text-white px-3 py-1.5 rounded text-xs font-medium flex items-center gap-2 hover:bg-gray-800 transition-colors">
                    {uploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
                    Upload
                    <input type="file" className="hidden" accept="image/*" onChange={handleUpload} disabled={uploading} />
                </label>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
                {loading ? (
                    <div className="flex justify-center p-8"><Loader2 className="w-6 h-6 animate-spin text-gray-400" /></div>
                ) : images.length === 0 ? (
                    <div className="text-center text-gray-400 text-sm mt-10">Bucket is empty.</div>
                ) : (
                    <div className="grid grid-cols-2 gap-2">
                        {images.map((img) => {
                            const url = getUrl(img.name);
                            return (
                                <div key={img.id} className="relative group aspect-square rounded-md overflow-hidden bg-gray-100 border cursor-pointer" onClick={() => onSelect && onSelect(url)}>
                                    <img src={url} alt={img.name} className="w-full h-full object-cover" />

                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                        <button onClick={(e) => { e.stopPropagation(); deleteImage(img.name); }} className="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600">
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                        {!onSelect && (
                                            <button onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText(url); }} className="p-1.5 bg-white text-gray-800 rounded-full hover:bg-gray-200" title="Copy URL">
                                                <Copy className="w-3 h-3" />
                                            </button>
                                        )}
                                        {onSelect && (
                                            <div className="p-1.5 bg-green-500 text-white rounded-full">
                                                <Check className="w-3 h-3" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
