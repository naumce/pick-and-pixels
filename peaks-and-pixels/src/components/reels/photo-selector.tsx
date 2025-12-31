'use client';

import { useState, useEffect } from 'react';
import { Check, Sparkles, Star, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface PhotoSelectorProps {
    selectedPhotos: string[];
    onPhotosChange: (photos: string[]) => void;
}

export function PhotoSelector({ selectedPhotos, onPhotosChange }: PhotoSelectorProps) {
    const [photos, setPhotos] = useState<any[]>([]);
    const [sortBy, setSortBy] = useState<'ai' | 'recent' | 'usage'>('ai');

    useEffect(() => {
        // TODO: Fetch from API
        const mockPhotos = Array.from({ length: 30 }, (_, i) => ({
            id: `photo-${i + 1}`,
            url: `https://images.unsplash.com/photo-${[
                '1506905925346-21bda4d32df4',
                '1464822759023-fed622ff2c3b',
                '1486870591958-9b9d0d1dda99',
                '1501594907352-04cda38ebc29',
                '1454391304352-2bf4678b1a7a',
            ][i % 5]}?w=400&q=75&auto=format`,
            aiScore: 7 + Math.random() * 3,
            usageCount: Math.floor(Math.random() * 20),
            isFeatured: i % 7 === 0,
        }));
        setPhotos(mockPhotos);
    }, []);

    const togglePhoto = (id: string) => {
        if (selectedPhotos.includes(id)) {
            onPhotosChange(selectedPhotos.filter(p => p !== id));
        } else {
            if (selectedPhotos.length < 30) {
                onPhotosChange([...selectedPhotos, id]);
            }
        }
    };

    const autoSelect = () => {
        // Auto-select top 15 photos by AI score
        const sorted = [...photos].sort((a, b) => b.aiScore - a.aiScore);
        const top15 = sorted.slice(0, 15).map(p => p.id);
        onPhotosChange(top15);
    };

    const sortedPhotos = [...photos].sort((a, b) => {
        switch (sortBy) {
            case 'ai':
                return b.aiScore - a.aiScore;
            case 'usage':
                return b.usageCount - a.usageCount;
            case 'recent':
            default:
                return 0;
        }
    });

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    Select Photos for Your Reel
                </h2>
                <p className="text-foreground-secondary mb-4">
                    Choose 10-30 photos. AI will help you pick the best ones.
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className={`text-lg font-semibold ${selectedPhotos.length >= 10 ? 'text-success' : 'text-foreground-secondary'}`}>
                            {selectedPhotos.length} / 30 selected
                            {selectedPhotos.length >= 10 && selectedPhotos.length <= 30 && (
                                <span className="ml-2 text-sm text-success">✓ Ready</span>
                            )}
                            {selectedPhotos.length < 10 && (
                                <span className="ml-2 text-sm text-warning">Need at least 10</span>
                            )}
                        </div>

                        <button
                            onClick={autoSelect}
                            className="px-4 py-2 bg-accent/10 text-accent rounded-lg font-medium hover:bg-accent/20 transition-colors flex items-center gap-2"
                        >
                            <Sparkles className="w-4 h-4" />
                            Auto-Select Best 15
                        </button>
                    </div>

                    {/* Sort */}
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-foreground-secondary">Sort by:</span>
                        {[
                            { id: 'ai', label: 'AI Score', icon: Sparkles },
                            { id: 'usage', label: 'Most Used', icon: TrendingUp },
                            { id: 'recent', label: 'Recent', icon: Star },
                        ].map((sort) => {
                            const Icon = sort.icon;
                            return (
                                <button
                                    key={sort.id}
                                    onClick={() => setSortBy(sort.id as any)}
                                    className={`
                                        px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5
                                        ${sortBy === sort.id
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-background-elevated hover:bg-background-overlay'
                                        }
                                    `}
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                    {sort.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Photo Grid */}
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {sortedPhotos.map((photo, index) => {
                    const isSelected = selectedPhotos.includes(photo.id);
                    const selectionIndex = selectedPhotos.indexOf(photo.id);

                    return (
                        <motion.div
                            key={photo.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.02 }}
                            onClick={() => togglePhoto(photo.id)}
                            className={`
                                relative aspect-square rounded-xl overflow-hidden cursor-pointer group
                                ${isSelected ? 'ring-4 ring-primary shadow-lg' : 'hover:ring-2 hover:ring-primary/50'}
                            `}
                        >
                            {/* Image */}
                            <Image
                                src={photo.url}
                                alt={`Photo ${photo.id}`}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 33vw, (max-width: 1200px) 25vw, 16vw"
                            />

                            {/* Overlay */}
                            <div className={`
                                absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent
                                ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
                                transition-opacity
                            `}>
                                {/* AI Score */}
                                <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-white text-xs font-semibold flex items-center gap-1">
                                    <Sparkles className="w-3 h-3 text-accent" />
                                    {photo.aiScore.toFixed(1)}
                                </div>

                                {/* Featured Badge */}
                                {photo.isFeatured && (
                                    <div className="absolute top-2 right-2">
                                        <Star className="w-4 h-4 text-warning fill-current" />
                                    </div>
                                )}

                                {/* Selection Indicator */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    {isSelected && (
                                        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-xl">
                                            <span className="text-white font-bold text-lg">{selectionIndex + 1}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="absolute bottom-2 left-2 right-2 text-white text-xs">
                                    Used {photo.usageCount}x
                                </div>
                            </div>

                            {/* Checkmark */}
                            {isSelected && (
                                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-lg">
                                    <Check className="w-4 h-4 text-primary-foreground" />
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}

