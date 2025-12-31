'use client';

import { useState } from 'react';
import { Check, Star, TrendingUp, Play, Image as ImageIcon, Eye, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface MediaCardProps {
    media: any;
    isSelected: boolean;
    onToggleSelect: () => void;
    viewMode: 'grid' | 'list';
}

export function MediaCard({ media, isSelected, onToggleSelect, viewMode }: MediaCardProps) {
    const [imageLoaded, setImageLoaded] = useState(false);

    if (viewMode === 'list') {
        return (
            <div
                className={`glass-card rounded-lg p-4 flex items-center gap-4 cursor-pointer transition-all hover:shadow-lg ${
                    isSelected ? 'ring-2 ring-primary' : ''
                }`}
                onClick={onToggleSelect}
            >
                {/* Checkbox */}
                <div className="flex-shrink-0">
                    <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                        isSelected
                            ? 'bg-primary border-primary'
                            : 'border-border hover:border-primary'
                    }`}>
                        {isSelected && <Check className="w-4 h-4 text-primary-foreground" />}
                    </div>
                </div>

                {/* Thumbnail */}
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-background-elevated">
                    <Image
                        src={media.thumbnail}
                        alt={media.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                    />
                    {media.type === 'video' && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <Play className="w-6 h-6 text-white" />
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground truncate">{media.title}</h4>
                    <p className="text-sm text-foreground-secondary truncate">{media.tour.name}</p>
                    <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-foreground-tertiary">
                            AI Score: {media.aiScore.toFixed(1)}
                        </span>
                        <span className="text-xs text-foreground-tertiary">
                            Used: {media.usageCount}x
                        </span>
                        {media.isFeatured && (
                            <Star className="w-3 h-3 text-warning fill-current" />
                        )}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg hover:bg-background-elevated transition-colors">
                        <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-background-elevated transition-colors">
                        <Download className="w-4 h-4" />
                    </button>
                </div>
            </div>
        );
    }

    // Grid View
    return (
        <motion.div
            whileHover={{ y: -4 }}
            className={`group relative glass-card rounded-xl overflow-hidden cursor-pointer transition-all ${
                isSelected ? 'ring-2 ring-primary' : ''
            }`}
            onClick={onToggleSelect}
        >
            {/* Image */}
            <div className="relative aspect-square bg-background-elevated">
                <Image
                    src={media.thumbnail}
                    alt={media.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                    onLoad={() => setImageLoaded(true)}
                />

                {/* Video Indicator */}
                {media.type === 'video' && (
                    <div className="absolute top-3 right-3">
                        <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
                            <Play className="w-4 h-4 text-white" />
                        </div>
                    </div>
                )}

                {/* Featured Badge */}
                {media.isFeatured && (
                    <div className="absolute top-3 left-3">
                        <div className="w-8 h-8 rounded-full bg-warning/90 backdrop-blur-sm flex items-center justify-center">
                            <Star className="w-4 h-4 text-white fill-current" />
                        </div>
                    </div>
                )}

                {/* Checkbox */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                        isSelected
                            ? 'bg-primary border-primary opacity-100'
                            : 'bg-white/90 backdrop-blur-sm border-white'
                    }`}>
                        {isSelected && <Check className="w-4 h-4 text-primary-foreground" />}
                    </div>
                </div>

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                        {/* Stats */}
                        <div className="flex items-center gap-3 text-white text-xs mb-2">
                            <div className="flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                <span>{media.aiScore.toFixed(1)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Eye className="w-3 h-3" />
                                <span>{media.usageCount}</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    // Open preview
                                }}
                                className="flex-1 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-lg text-white text-sm font-medium hover:bg-white/30 transition-colors"
                            >
                                View
                            </button>
                            <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    // Download
                                }}
                                className="p-1.5 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30 transition-colors"
                            >
                                <Download className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Info */}
            <div className="p-3">
                <h4 className="font-medium text-foreground text-sm truncate mb-1">{media.title}</h4>
                <p className="text-xs text-foreground-secondary truncate">{media.tour.name}</p>
            </div>
        </motion.div>
    );
}

