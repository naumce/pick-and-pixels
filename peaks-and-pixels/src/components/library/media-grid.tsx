'use client';

import { useState, useEffect } from 'react';
import { MediaCard } from './media-card';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface MediaGridProps {
    viewMode: 'grid' | 'list' | 'map';
    filters: any;
    selectedMedia: string[];
    onSelectMedia: (ids: string[]) => void;
}

export function MediaGrid({ viewMode, filters, selectedMedia, onSelectMedia }: MediaGridProps) {
    const [media, setMedia] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMedia();
    }, [filters, viewMode]);

    const fetchMedia = async () => {
        setLoading(true);
        
        // TODO: Replace with real API call
        setTimeout(() => {
            const mockMedia = generateMockMedia();
            setMedia(mockMedia);
            setLoading(false);
        }, 800);
    };

    const generateMockMedia = () => {
        return Array.from({ length: 24 }, (_, i) => ({
            id: `media-${i + 1}`,
            type: i % 4 === 0 ? 'video' : 'image',
            url: `https://images.unsplash.com/photo-${[
                '1506905925346-21bda4d32df4',
                '1464822759023-fed622ff2c3b',
                '1486870591958-9b9d0d1dda99',
                '1501594907352-04cda38ebc29',
                '1454391304352-2bf4678b1a7a',
            ][i % 5]}?w=600&q=75&auto=format`,
            thumbnail: `https://images.unsplash.com/photo-${[
                '1506905925346-21bda4d32df4',
                '1464822759023-fed622ff2c3b',
                '1486870591958-9b9d0d1dda99',
                '1501594907352-04cda38ebc29',
                '1454391304352-2bf4678b1a7a',
            ][i % 5]}?w=400&q=75&auto=format`,
            title: `Tour Photo ${i + 1}`,
            tour: { name: 'Jablanica Sunrise Trek', id: 'tour-1' },
            aiTags: ['sunrise', 'mountain', 'landscape'][Math.floor(i % 3) === 0 ? 0 : Math.floor(i % 3) === 1 ? 1 : 2],
            aiScore: 7 + Math.random() * 3,
            usageCount: Math.floor(Math.random() * 20),
            conversionScore: Math.random() * 10,
            isFeatured: i % 7 === 0,
            uploadedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        }));
    };

    const toggleSelection = (id: string) => {
        if (selectedMedia.includes(id)) {
            onSelectMedia(selectedMedia.filter(m => m !== id));
        } else {
            onSelectMedia([...selectedMedia, id]);
        }
    };

    const selectAll = () => {
        if (selectedMedia.length === media.length) {
            onSelectMedia([]);
        } else {
            onSelectMedia(media.map(m => m.id));
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                <p className="text-foreground-secondary">Loading media...</p>
            </div>
        );
    }

    if (media.length === 0) {
        return (
            <div className="text-center py-20 glass-card rounded-2xl">
                <p className="text-2xl font-bold text-foreground mb-2">No media found</p>
                <p className="text-foreground-secondary">Try adjusting your filters or upload new content</p>
            </div>
        );
    }

    return (
        <div>
            {/* Select All */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <button
                        onClick={selectAll}
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        {selectedMedia.length === media.length ? 'Deselect All' : 'Select All'}
                    </button>
                    <span className="text-sm text-foreground-secondary">
                        {media.length} items
                    </span>
                </div>

                {/* Sort */}
                <select className="px-4 py-2 bg-background-elevated border border-border rounded-lg text-sm">
                    <option>Sort: Recent</option>
                    <option>Sort: AI Score</option>
                    <option>Sort: Usage</option>
                    <option>Sort: Conversion</option>
                </select>
            </div>

            {/* Grid */}
            {viewMode === 'grid' && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
                    {media.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.03 }}
                        >
                            <MediaCard
                                media={item}
                                isSelected={selectedMedia.includes(item.id)}
                                onToggleSelect={() => toggleSelection(item.id)}
                                viewMode="grid"
                            />
                        </motion.div>
                    ))}
                </div>
            )}

            {/* List View */}
            {viewMode === 'list' && (
                <div className="space-y-2">
                    {media.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.02 }}
                        >
                            <MediaCard
                                media={item}
                                isSelected={selectedMedia.includes(item.id)}
                                onToggleSelect={() => toggleSelection(item.id)}
                                viewMode="list"
                            />
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Map View */}
            {viewMode === 'map' && (
                <div className="glass-card rounded-2xl p-8 text-center">
                    <p className="text-foreground-secondary mb-4">Map view coming soon...</p>
                    <p className="text-sm text-foreground-tertiary">
                        Will display photos on an interactive map based on GPS coordinates
                    </p>
                </div>
            )}
        </div>
    );
}

