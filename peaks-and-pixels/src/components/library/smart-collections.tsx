'use client';

import { Star, TrendingUp, Clock, Heart, Sparkles, Folder } from 'lucide-react';
import { motion } from 'framer-motion';

interface SmartCollectionsProps {
    selectedCollection: string | null;
    onSelectCollection: (id: string | null) => void;
}

export function SmartCollections({ selectedCollection, onSelectCollection }: SmartCollectionsProps) {
    const smartCollections = [
        {
            id: 'all',
            name: 'All Media',
            icon: Folder,
            count: 1247,
            color: 'text-foreground',
        },
        {
            id: 'featured',
            name: 'Featured',
            icon: Star,
            count: 89,
            color: 'text-warning',
            description: 'Starred as featured content',
        },
        {
            id: 'best-performing',
            name: 'Best Performing',
            icon: TrendingUp,
            count: 234,
            color: 'text-success',
            description: 'High engagement & conversions',
        },
        {
            id: 'golden-hour',
            name: 'Golden Hour Magic',
            icon: Sparkles,
            count: 156,
            color: 'text-warning',
            description: 'Sunrise & sunset shots',
        },
        {
            id: 'happy-customers',
            name: 'Happy Customers',
            icon: Heart,
            count: 312,
            color: 'text-error',
            description: 'Photos with smiling people',
        },
        {
            id: 'recent',
            name: 'Recent Uploads',
            icon: Clock,
            count: 78,
            color: 'text-primary',
            description: 'Last 7 days',
        },
    ];

    const customCollections = [
        { id: 'mavrovo-2024', name: 'Mavrovo 2024', count: 45 },
        { id: 'winter-tours', name: 'Winter Tours', count: 67 },
        { id: 'culture-shots', name: 'Culture & People', count: 23 },
    ];

    return (
        <div className="space-y-6">
            {/* Smart Collections */}
            <div>
                <h3 className="text-sm font-semibold text-foreground-secondary uppercase tracking-wider mb-3">
                    Smart Collections
                </h3>
                <div className="space-y-1">
                    {smartCollections.map((collection) => {
                        const Icon = collection.icon;
                        const isSelected = selectedCollection === collection.id || (collection.id === 'all' && !selectedCollection);

                        return (
                            <motion.button
                                key={collection.id}
                                onClick={() => onSelectCollection(collection.id === 'all' ? null : collection.id)}
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.98 }}
                                className={`
                                    w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all group
                                    ${isSelected
                                        ? 'bg-primary text-primary-foreground shadow-md'
                                        : 'hover:bg-background-elevated'
                                    }
                                `}
                            >
                                <Icon className={`w-5 h-5 flex-shrink-0 ${isSelected ? '' : collection.color}`} />
                                <div className="flex-1 text-left min-w-0">
                                    <div className={`font-medium truncate ${isSelected ? '' : 'text-foreground'}`}>
                                        {collection.name}
                                    </div>
                                    {collection.description && !isSelected && (
                                        <div className="text-xs text-foreground-tertiary truncate">
                                            {collection.description}
                                        </div>
                                    )}
                                </div>
                                <div className={`text-sm font-semibold ${isSelected ? '' : 'text-foreground-secondary'}`}>
                                    {collection.count}
                                </div>
                            </motion.button>
                        );
                    })}
                </div>
            </div>

            {/* Custom Collections */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-foreground-secondary uppercase tracking-wider">
                        Collections
                    </h3>
                    <button className="text-xs text-primary hover:underline font-medium">
                        + New
                    </button>
                </div>
                <div className="space-y-1">
                    {customCollections.map((collection) => {
                        const isSelected = selectedCollection === collection.id;

                        return (
                            <motion.button
                                key={collection.id}
                                onClick={() => onSelectCollection(collection.id)}
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.98 }}
                                className={`
                                    w-full flex items-center justify-between px-4 py-2.5 rounded-lg transition-all
                                    ${isSelected
                                        ? 'bg-primary text-primary-foreground'
                                        : 'hover:bg-background-elevated text-foreground'
                                    }
                                `}
                            >
                                <span className="font-medium truncate">{collection.name}</span>
                                <span className={`text-sm ${isSelected ? '' : 'text-foreground-secondary'}`}>
                                    {collection.count}
                                </span>
                            </motion.button>
                        );
                    })}
                </div>
            </div>

            {/* Storage Info */}
            <div className="glass-card p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Storage Used</span>
                    <span className="text-sm font-semibold text-foreground">12 GB / 50 GB</span>
                </div>
                <div className="h-2 bg-background-elevated rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '24%' }} />
                </div>
                <p className="text-xs text-foreground-tertiary mt-2">
                    38 GB available
                </p>
            </div>
        </div>
    );
}

