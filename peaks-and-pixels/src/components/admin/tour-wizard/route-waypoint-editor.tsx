'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Input } from '@/components/ui/input';
import { X, Upload, Image as ImageIcon, MapPin, Flag, Camera, Trash2 } from 'lucide-react';

interface WaypointEditorProps {
    waypoint: any;
    index: number;
    onUpdate: (updates: any) => void;
    onClose: () => void;
    onDelete: () => void;
    isStart?: boolean;
    isMeeting?: boolean;
}

export function RouteWaypointEditor({ 
    waypoint, 
    index, 
    onUpdate, 
    onClose, 
    onDelete,
    isStart = false,
    isMeeting = false
}: WaypointEditorProps) {
    const [uploading, setUploading] = useState(false);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);

        try {
            const uploadedUrls: string[] = [];

            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                
                // Upload to imgbb (free CDN service)
                const formData = new FormData();
                formData.append('image', file);
                
                try {
                    // Using imgbb free API - 32MB limit per image
                    const response = await fetch('https://api.imgbb.com/1/upload?key=f79b46a36760110170bf719327f25a6e', {
                        method: 'POST',
                        body: formData
                    });
                    
                    if (response.ok) {
                        const data = await response.json();
                        // Use the direct image URL from imgbb
                        uploadedUrls.push(data.data.display_url || data.data.url);
                        console.log('✅ Uploaded to imgbb:', data.data.display_url);
                    } else {
                        const error = await response.text();
                        console.error('❌ imgbb API error:', error);
                        throw new Error('Upload failed');
                    }
                } catch (error) {
                    console.error('❌ Upload failed:', error);
                    throw error; // Re-throw to show user
                }
            }

            if (uploadedUrls.length > 0) {
                const currentImages = waypoint.images || [];
                onUpdate({ images: [...currentImages, ...uploadedUrls] });
                console.log('✅ All images uploaded:', uploadedUrls);
            }
        } catch (error) {
            console.error('❌ Upload failed:', error);
            alert(`❌ Upload failed: ${error}\n\nPlease try again or use smaller images.`);
        } finally {
            setUploading(false);
        }
    };

    const removeImage = (imgIndex: number) => {
        const newImages = [...(waypoint.images || [])];
        newImages.splice(imgIndex, 1);
        onUpdate({ images: newImages });
    };

    const getPointType = () => {
        if (isStart) return 'Starting Point';
        if (isMeeting) return 'Meeting Point';
        return waypoint.type || 'Waypoint';
    };

    return (
        <GlassCard className="h-full overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                    {isStart && <Flag className="w-5 h-5 text-success" />}
                    {isMeeting && <MapPin className="w-5 h-5 text-error" />}
                    {!isStart && !isMeeting && <Camera className="w-5 h-5 text-primary-600" />}
                    <h3 className="font-bold">
                        {getPointType()} #{index + 1}
                    </h3>
                </div>
                <button
                    onClick={onClose}
                    className="p-1 hover:bg-white/20 rounded transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="space-y-4">
                {/* Coordinates */}
                <div className="p-3 rounded-lg glass-card">
                    <p className="text-xs text-foreground-tertiary mb-1">Coordinates</p>
                    <p className="text-sm font-mono">
                        {waypoint.lat.toFixed(6)}, {waypoint.lng.toFixed(6)}
                    </p>
                </div>

                {/* Type Selector */}
                {!isStart && !isMeeting && (
                    <div>
                        <label className="block text-sm font-medium mb-2">Point Type</label>
                        <select
                            className="w-full px-3 py-2 rounded-lg glass-card"
                            value={waypoint.type || 'waypoint'}
                            onChange={(e) => onUpdate({ type: e.target.value })}
                        >
                            <option value="waypoint">Waypoint</option>
                            <option value="photo">Photo Spot</option>
                            <option value="viewpoint">Viewpoint</option>
                            <option value="rest">Rest Stop</option>
                            <option value="danger">Danger/Warning</option>
                            <option value="info">Information</option>
                        </select>
                    </div>
                )}

                {/* Title */}
                <div>
                    <label className="block text-sm font-medium mb-2">Title</label>
                    <Input
                        value={waypoint.title || ''}
                        onChange={(e) => onUpdate({ title: e.target.value })}
                        placeholder="Summit viewpoint"
                        className="glass-card"
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                        className="w-full min-h-20 px-3 py-2 rounded-lg glass-card"
                        value={waypoint.description || ''}
                        onChange={(e) => onUpdate({ description: e.target.value })}
                        placeholder="Perfect spot for sunrise photos..."
                    />
                </div>

                {/* Elevation */}
                <div>
                    <label className="block text-sm font-medium mb-2">Elevation (m)</label>
                    <Input
                        type="number"
                        value={waypoint.elevation || ''}
                        onChange={(e) => onUpdate({ elevation: parseInt(e.target.value) || 0 })}
                        placeholder="1250"
                        className="glass-card"
                    />
                </div>

                {/* Photos - Upload to CDN automatically */}
                <div>
                    <label className="block text-sm font-medium mb-2">Photos</label>
                    
                    <div className="grid grid-cols-2 gap-2 mb-2">
                        {waypoint.images && waypoint.images.length > 0 && waypoint.images.map((img: string, i: number) => (
                            <div key={i} className="relative group">
                                <img 
                                    src={img} 
                                    alt={`Photo ${i + 1}`}
                                    className="w-full h-20 object-cover rounded-lg"
                                />
                                <button
                                    onClick={() => removeImage(i)}
                                    className="absolute top-1 right-1 p-1 rounded-full bg-error text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </div>
                        ))}
                    </div>

                    <label className="flex items-center justify-center gap-2 p-4 rounded-lg glass-card hover:bg-white/20 cursor-pointer transition-colors">
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleImageUpload}
                            className="hidden"
                            disabled={uploading}
                        />
                        {uploading ? (
                            <>
                                <div className="w-4 h-4 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
                                <span className="text-sm">Uploading to CDN...</span>
                            </>
                        ) : (
                            <>
                                <Upload className="w-4 h-4" />
                                <span className="text-sm">Upload Photos</span>
                            </>
                        )}
                    </label>
                    
                    <p className="text-xs text-foreground-tertiary mt-2">
                        📸 Upload images → Auto CDN URLs (no base64!)
                    </p>
                </div>

                {/* Delete Button */}
                {!isStart && !isMeeting && (
                    <div className="pt-4 border-t border-white/20 dark:border-gray-800/50">
                        <GradientButton
                            onClick={onDelete}
                            gradient="sunset"
                            className="w-full"
                        >
                            <Trash2 className="w-4 h-4" />
                            Delete Waypoint
                        </GradientButton>
                    </div>
                )}
            </div>
        </GlassCard>
    );
}

