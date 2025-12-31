'use client';

import { useState } from 'react';
import { MediaGrid } from '@/components/library/media-grid';
import { MediaUpload } from '@/components/library/media-upload';
import { LibraryFilters } from '@/components/library/library-filters';
import { SmartCollections } from '@/components/library/smart-collections';
import { BulkActions } from '@/components/library/bulk-actions';
import { Grid, List, Map as MapIcon, Upload, Star, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

type ViewMode = 'grid' | 'list' | 'map';

export default function ContentLibraryPage() {
    const [viewMode, setViewMode] = useState<ViewMode>('grid');
    const [selectedMedia, setSelectedMedia] = useState<string[]>([]);
    const [showUpload, setShowUpload] = useState(false);
    const [filters, setFilters] = useState({
        search: '',
        tags: [] as string[],
        dateRange: null as any,
        fileType: 'all',
        collection: null as string | null,
    });

    const viewModes: { id: ViewMode; icon: any; label: string }[] = [
        { id: 'grid', icon: Grid, label: 'Grid' },
        { id: 'list', icon: List, label: 'List' },
        { id: 'map', icon: MapIcon, label: 'Map' },
    ];

    return (
        <div className="min-h-screen bg-background">
                {/* Header */}
                <section className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 dark:from-primary/20 dark:via-accent/10 dark:to-primary/20 border-b border-border">
                    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            {/* Title */}
                            <div>
                                <h1 className="text-4xl font-bold gradient-text mb-2">
                                    Content Library
                                </h1>
                                <p className="text-foreground-secondary">
                                    Manage your tour photos, videos, and marketing content
                                </p>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-3">
                                {/* View Mode Toggle */}
                                <div className="flex items-center gap-1 glass-card rounded-lg p-1">
                                    {viewModes.map((mode) => {
                                        const Icon = mode.icon;
                                        return (
                                            <button
                                                key={mode.id}
                                                onClick={() => setViewMode(mode.id)}
                                                className={`p-2 rounded-md transition-colors ${
                                                    viewMode === mode.id
                                                        ? 'bg-primary text-primary-foreground'
                                                        : 'hover:bg-background-elevated'
                                                }`}
                                                title={mode.label}
                                            >
                                                <Icon className="w-5 h-5" />
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Upload Button */}
                                <button
                                    onClick={() => setShowUpload(true)}
                                    className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
                                >
                                    <Upload className="w-5 h-5" />
                                    Upload Media
                                </button>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="glass-card p-4 rounded-lg">
                                <div className="text-2xl font-bold text-foreground mb-1">1,247</div>
                                <div className="text-sm text-foreground-secondary">Total Media</div>
                            </div>
                            <div className="glass-card p-4 rounded-lg">
                                <div className="flex items-center gap-2 text-2xl font-bold text-foreground mb-1">
                                    <Star className="w-5 h-5 text-warning fill-current" />
                                    89
                                </div>
                                <div className="text-sm text-foreground-secondary">Featured</div>
                            </div>
                            <div className="glass-card p-4 rounded-lg">
                                <div className="flex items-center gap-2 text-2xl font-bold text-foreground mb-1">
                                    <TrendingUp className="w-5 h-5 text-success" />
                                    234
                                </div>
                                <div className="text-sm text-foreground-secondary">High Performers</div>
                            </div>
                            <div className="glass-card p-4 rounded-lg">
                                <div className="text-2xl font-bold text-foreground mb-1">12 GB</div>
                                <div className="text-sm text-foreground-secondary">Total Size</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar - Collections */}
                        <aside className="w-full lg:w-64 flex-shrink-0">
                            <SmartCollections
                                selectedCollection={filters.collection}
                                onSelectCollection={(id) => setFilters({ ...filters, collection: id })}
                            />
                        </aside>

                        {/* Main Content */}
                        <div className="flex-1 min-w-0">
                            {/* Filters & Search */}
                            <LibraryFilters
                                filters={filters}
                                onFiltersChange={setFilters}
                            />

                            {/* Bulk Actions */}
                            {selectedMedia.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-6"
                                >
                                    <BulkActions
                                        selectedCount={selectedMedia.length}
                                        selectedMedia={selectedMedia}
                                        onClearSelection={() => setSelectedMedia([])}
                                    />
                                </motion.div>
                            )}

                            {/* Media Grid/List/Map */}
                            <MediaGrid
                                viewMode={viewMode}
                                filters={filters}
                                selectedMedia={selectedMedia}
                                onSelectMedia={setSelectedMedia}
                            />
                        </div>
                    </div>
                </div>
            </main>

            {/* Upload Modal */}
            {showUpload && (
                <MediaUpload
                    onClose={() => setShowUpload(false)}
                    onUploadComplete={() => {
                        setShowUpload(false);
                        // Refresh media grid
                    }}
                />
            )}
        </div>
    );
}

