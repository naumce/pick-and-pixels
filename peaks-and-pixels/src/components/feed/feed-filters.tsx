'use client';

import { Mountain, Camera, Users, MapPin, Sun, Moon, Flame } from 'lucide-react';

interface FeedFiltersProps {
    selectedTags: string[];
    onTagsChange: (tags: string[]) => void;
}

export function FeedFilters({ selectedTags, onTagsChange }: FeedFiltersProps) {
    const popularTags = [
        { id: 'summit', label: '🏔️ Summit Victories', icon: Mountain, color: 'text-primary' },
        { id: 'sunrise', label: '🌅 Golden Hours', icon: Sun, color: 'text-warning' },
        { id: 'trail', label: '🥾 Trail Life', icon: MapPin, color: 'text-success' },
        { id: 'team', label: '🧗 Team Spirit', icon: Users, color: 'text-accent' },
        { id: 'epic', label: '⚡ Epic Moments', icon: Flame, color: 'text-error' },
        { id: 'photography', label: '📸 Best Shots', icon: Camera, color: 'text-accent' },
    ];

    const toggleTag = (tagId: string) => {
        if (selectedTags.includes(tagId)) {
            onTagsChange(selectedTags.filter(t => t !== tagId));
        } else {
            onTagsChange([...selectedTags, tagId]);
        }
    };

    return (
        <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-foreground-secondary">Filter by:</span>
            
            {popularTags.map((tag) => {
                const Icon = tag.icon;
                const isSelected = selectedTags.includes(tag.id);

                return (
                    <button
                        key={tag.id}
                        onClick={() => toggleTag(tag.id)}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all
                            ${isSelected
                                ? 'bg-primary text-primary-foreground shadow-md scale-105'
                                : 'bg-background-overlay hover:bg-background-elevated hover:scale-105'
                            }
                        `}
                    >
                        <Icon className={`w-4 h-4 ${isSelected ? '' : tag.color}`} />
                        <span>{tag.label}</span>
                    </button>
                );
            })}

            {selectedTags.length > 0 && (
                <button
                    onClick={() => onTagsChange([])}
                    className="text-sm text-foreground-secondary hover:text-foreground underline"
                >
                    Clear all
                </button>
            )}
        </div>
    );
}

