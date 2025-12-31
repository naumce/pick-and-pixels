'use client';

import { Search, Filter, Calendar, Image as ImageIcon, Video, X } from 'lucide-react';
import { useState } from 'react';

interface LibraryFiltersProps {
    filters: any;
    onFiltersChange: (filters: any) => void;
}

export function LibraryFilters({ filters, onFiltersChange }: LibraryFiltersProps) {
    const [showAdvanced, setShowAdvanced] = useState(false);

    const fileTypes = [
        { id: 'all', label: 'All Files', icon: null },
        { id: 'image', label: 'Images', icon: ImageIcon },
        { id: 'video', label: 'Videos', icon: Video },
    ];

    const popularTags = [
        'sunrise', 'sunset', 'summit', 'landscape', 'portrait',
        'culture', 'winter', 'summer', 'epic', 'adventure'
    ];

    const toggleTag = (tag: string) => {
        const newTags = filters.tags.includes(tag)
            ? filters.tags.filter((t: string) => t !== tag)
            : [...filters.tags, tag];
        onFiltersChange({ ...filters, tags: newTags });
    };

    const clearFilters = () => {
        onFiltersChange({
            search: '',
            tags: [],
            dateRange: null,
            fileType: 'all',
            collection: null,
        });
    };

    const hasActiveFilters = filters.search || filters.tags.length > 0 || filters.fileType !== 'all' || filters.dateRange;

    return (
        <div className="space-y-4 mb-6">
            {/* Search & File Type */}
            <div className="flex flex-col sm:flex-row gap-3">
                {/* Search */}
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-tertiary" />
                    <input
                        type="text"
                        placeholder="Search media by name, tags, tour..."
                        value={filters.search}
                        onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
                        className="w-full pl-12 pr-4 py-3 bg-background-elevated border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
                    />
                    {filters.search && (
                        <button
                            onClick={() => onFiltersChange({ ...filters, search: '' })}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-background transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* File Type Filter */}
                <div className="flex items-center gap-2 glass-card rounded-lg p-1">
                    {fileTypes.map((type) => {
                        const Icon = type.icon;
                        const isActive = filters.fileType === type.id;

                        return (
                            <button
                                key={type.id}
                                onClick={() => onFiltersChange({ ...filters, fileType: type.id })}
                                className={`
                                    flex items-center gap-2 px-4 py-2 rounded-md font-medium text-sm transition-colors
                                    ${isActive
                                        ? 'bg-primary text-primary-foreground'
                                        : 'hover:bg-background-elevated'
                                    }
                                `}
                            >
                                {Icon && <Icon className="w-4 h-4" />}
                                <span>{type.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Advanced Filters Toggle */}
                <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className={`
                        px-4 py-3 rounded-lg font-medium transition-colors flex items-center gap-2
                        ${showAdvanced
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-background-elevated hover:bg-background-overlay'
                        }
                    `}
                >
                    <Filter className="w-5 h-5" />
                    <span className="hidden sm:inline">Filters</span>
                </button>
            </div>

            {/* Advanced Filters */}
            {showAdvanced && (
                <div className="glass-card rounded-lg p-6 space-y-4">
                    {/* Tags */}
                    <div>
                        <label className="block text-sm font-semibold text-foreground mb-3">
                            Filter by Tags
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {popularTags.map((tag) => {
                                const isSelected = filters.tags.includes(tag);

                                return (
                                    <button
                                        key={tag}
                                        onClick={() => toggleTag(tag)}
                                        className={`
                                            px-4 py-2 rounded-full text-sm font-medium transition-all
                                            ${isSelected
                                                ? 'bg-primary text-primary-foreground shadow-md scale-105'
                                                : 'bg-background-elevated hover:bg-background-overlay hover:scale-105'
                                            }
                                        `}
                                    >
                                        #{tag}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Date Range */}
                    <div>
                        <label className="block text-sm font-semibold text-foreground mb-3">
                            Date Range
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {['Last 7 days', 'Last 30 days', 'Last 3 months'].map((range) => (
                                <button
                                    key={range}
                                    onClick={() => onFiltersChange({ ...filters, dateRange: range })}
                                    className={`
                                        px-4 py-2 rounded-lg text-sm font-medium transition-colors
                                        ${filters.dateRange === range
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-background-elevated hover:bg-background-overlay'
                                        }
                                    `}
                                >
                                    {range}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* AI Score Filter */}
                    <div>
                        <label className="block text-sm font-semibold text-foreground mb-3">
                            Minimum AI Quality Score
                        </label>
                        <div className="flex items-center gap-4">
                            <input
                                type="range"
                                min="0"
                                max="10"
                                step="0.5"
                                className="flex-1"
                                defaultValue="7"
                            />
                            <span className="font-semibold text-foreground">7.0+</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Active Filters Summary */}
            {hasActiveFilters && (
                <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-sm font-medium text-foreground-secondary">Active filters:</span>
                    
                    {filters.search && (
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm flex items-center gap-2">
                            Search: "{filters.search}"
                            <button
                                onClick={() => onFiltersChange({ ...filters, search: '' })}
                                className="hover:bg-primary/20 rounded-full p-0.5"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </span>
                    )}

                    {filters.tags.map((tag: string) => (
                        <span key={tag} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm flex items-center gap-2">
                            #{tag}
                            <button
                                onClick={() => toggleTag(tag)}
                                className="hover:bg-primary/20 rounded-full p-0.5"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </span>
                    ))}

                    {filters.fileType !== 'all' && (
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm flex items-center gap-2">
                            Type: {filters.fileType}
                            <button
                                onClick={() => onFiltersChange({ ...filters, fileType: 'all' })}
                                className="hover:bg-primary/20 rounded-full p-0.5"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </span>
                    )}

                    <button
                        onClick={clearFilters}
                        className="text-sm text-foreground-secondary hover:text-error underline"
                    >
                        Clear all
                    </button>
                </div>
            )}
        </div>
    );
}

