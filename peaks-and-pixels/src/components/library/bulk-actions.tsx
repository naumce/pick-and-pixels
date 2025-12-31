'use client';

import { Download, Trash2, Tag, Star, Share2, FolderPlus } from 'lucide-react';
import { motion } from 'framer-motion';

interface BulkActionsProps {
    selectedCount: number;
    selectedMedia: string[];
    onClearSelection: () => void;
}

export function BulkActions({ selectedCount, selectedMedia, onClearSelection }: BulkActionsProps) {
    const actions = [
        {
            id: 'download',
            label: 'Download',
            icon: Download,
            color: 'hover:bg-primary hover:text-primary-foreground',
            action: () => {
                // TODO: Implement bulk download
                console.log('Downloading:', selectedMedia);
            },
        },
        {
            id: 'add-to-collection',
            label: 'Add to Collection',
            icon: FolderPlus,
            color: 'hover:bg-primary hover:text-primary-foreground',
            action: () => {
                // TODO: Show collection selector
                console.log('Add to collection:', selectedMedia);
            },
        },
        {
            id: 'add-tags',
            label: 'Add Tags',
            icon: Tag,
            color: 'hover:bg-primary hover:text-primary-foreground',
            action: () => {
                // TODO: Show tag input
                console.log('Add tags:', selectedMedia);
            },
        },
        {
            id: 'feature',
            label: 'Mark as Featured',
            icon: Star,
            color: 'hover:bg-warning hover:text-white',
            action: () => {
                // TODO: Mark as featured
                console.log('Mark featured:', selectedMedia);
            },
        },
        {
            id: 'share',
            label: 'Share',
            icon: Share2,
            color: 'hover:bg-success hover:text-white',
            action: () => {
                // TODO: Show share options
                console.log('Share:', selectedMedia);
            },
        },
        {
            id: 'delete',
            label: 'Delete',
            icon: Trash2,
            color: 'hover:bg-error hover:text-white',
            action: () => {
                // TODO: Confirm and delete
                if (confirm(`Delete ${selectedCount} items?`)) {
                    console.log('Deleting:', selectedMedia);
                }
            },
        },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-card rounded-xl p-4"
        >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                {/* Selection Info */}
                <div className="flex items-center gap-4">
                    <div className="text-foreground">
                        <span className="font-bold text-lg">{selectedCount}</span>
                        <span className="text-foreground-secondary ml-2">
                            {selectedCount === 1 ? 'item' : 'items'} selected
                        </span>
                    </div>
                    <button
                        onClick={onClearSelection}
                        className="text-sm text-foreground-secondary hover:text-foreground underline"
                    >
                        Clear selection
                    </button>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-wrap">
                    {actions.map((action) => {
                        const Icon = action.icon;

                        return (
                            <motion.button
                                key={action.id}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={action.action}
                                className={`
                                    flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                                    bg-background-elevated transition-all
                                    ${action.color}
                                `}
                            >
                                <Icon className="w-4 h-4" />
                                <span className="hidden sm:inline">{action.label}</span>
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </motion.div>
    );
}

