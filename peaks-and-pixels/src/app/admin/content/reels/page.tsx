'use client';

import { useState, useEffect } from 'react';
import { Video, Plus, Eye, Heart, Share2, Download, Trash2, Edit } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ReelsListPage() {
    const [reels, setReels] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'processing' | 'completed' | 'failed'>('all');

    useEffect(() => {
        // TODO: Fetch from API
        setTimeout(() => {
            setReels([
                {
                    id: '1',
                    title: 'Jablanica Summit Victory',
                    template: 'Summit Victory',
                    duration: 30,
                    status: 'completed',
                    thumbnailUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=75&auto=format',
                    videoUrl: 'https://example.com/reel1.mp4',
                    viewsCount: 8934,
                    likesCount: 674,
                    sharesCount: 123,
                    createdAt: '2 days ago',
                    photoCount: 15,
                },
                {
                    id: '2',
                    title: 'Golden Hour Magic',
                    template: 'Sunrise Magic',
                    duration: 25,
                    status: 'completed',
                    thumbnailUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=75&auto=format',
                    videoUrl: 'https://example.com/reel2.mp4',
                    viewsCount: 5234,
                    likesCount: 445,
                    sharesCount: 89,
                    createdAt: '5 days ago',
                    photoCount: 12,
                },
                {
                    id: '3',
                    title: 'Alpine Journey Complete',
                    template: 'Journey Unfolds',
                    duration: 45,
                    status: 'processing',
                    thumbnailUrl: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=400&q=75&auto=format',
                    progress: 65,
                    createdAt: '1 hour ago',
                    photoCount: 20,
                },
            ]);
            setLoading(false);
        }, 500);
    }, []);

    const filteredReels = reels.filter(reel => 
        filter === 'all' || reel.status === filter
    );

    return (
        <div className="min-h-screen bg-background">
                {/* Header */}
                <section className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 dark:from-primary/20 dark:via-accent/10 dark:to-primary/20 border-b border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <Video className="w-10 h-10 text-accent" />
                                    <h1 className="text-4xl font-bold gradient-text">
                                        Your Reels
                                    </h1>
                                </div>
                                <p className="text-foreground-secondary text-lg">
                                    Manage your AI-generated summit stories
                                </p>
                            </div>
                            <Link href="/admin/content/reels/new">
                                <button className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2">
                                    <Plus className="w-5 h-5" />
                                    Create New Reel
                                </button>
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
                            {[
                                { label: 'Total Reels', value: reels.length, icon: Video },
                                { label: 'Total Views', value: '14.2K', icon: Eye },
                                { label: 'Avg. Engagement', value: '9.2%', icon: Heart },
                                { label: 'Total Shares', value: '212', icon: Share2 },
                            ].map((stat) => {
                                const Icon = stat.icon;
                                return (
                                    <div key={stat.label} className="glass-card rounded-xl p-4">
                                        <div className="flex items-center gap-3">
                                            <Icon className="w-5 h-5 text-primary" />
                                            <div>
                                                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                                                <div className="text-sm text-foreground-secondary">{stat.label}</div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Filters */}
                <section className="border-b border-border bg-background-elevated">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex gap-2">
                            {[
                                { id: 'all', label: 'All Reels' },
                                { id: 'completed', label: 'Completed' },
                                { id: 'processing', label: 'Processing' },
                                { id: 'failed', label: 'Failed' },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setFilter(tab.id as any)}
                                    className={`
                                        px-4 py-2 rounded-lg font-medium transition-all
                                        ${filter === tab.id
                                            ? 'bg-primary text-primary-foreground'
                                            : 'hover:bg-background-overlay'
                                        }
                                    `}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Reels Grid */}
                <section className="py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="glass-card rounded-xl p-4 animate-pulse">
                                        <div className="aspect-[9/16] bg-background-elevated rounded-lg mb-4" />
                                        <div className="h-6 bg-background-elevated rounded mb-2" />
                                        <div className="h-4 bg-background-elevated rounded w-2/3" />
                                    </div>
                                ))}
                            </div>
                        ) : filteredReels.length === 0 ? (
                            <div className="text-center py-16">
                                <Video className="w-16 h-16 text-foreground-tertiary mx-auto mb-4" />
                                <p className="text-foreground-secondary mb-4">No reels found</p>
                                <Link href="/admin/content/reels/new">
                                    <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                                        Create Your First Reel
                                    </button>
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredReels.map((reel, index) => (
                                    <motion.div
                                        key={reel.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        className="glass-card rounded-xl overflow-hidden group hover:shadow-xl transition-all"
                                    >
                                        {/* Thumbnail */}
                                        <div className="relative aspect-[9/16] bg-background-elevated">
                                            <img
                                                src={reel.thumbnailUrl}
                                                alt={reel.title}
                                                className="w-full h-full object-cover"
                                            />
                                            
                                            {/* Status Badge */}
                                            <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${
                                                reel.status === 'completed' ? 'bg-success text-white' :
                                                reel.status === 'processing' ? 'bg-warning text-white' :
                                                'bg-error text-white'
                                            }`}>
                                                {reel.status === 'processing' ? `${reel.progress}%` : reel.status}
                                            </div>

                                            {/* Duration */}
                                            <div className="absolute top-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-white text-xs font-bold">
                                                {reel.duration}s
                                            </div>

                                            {/* Play Overlay */}
                                            {reel.status === 'completed' && (
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                                                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-primary border-b-8 border-b-transparent ml-1"></div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Info */}
                                        <div className="p-4">
                                            <h3 className="font-bold text-foreground mb-1 truncate">{reel.title}</h3>
                                            <p className="text-sm text-foreground-secondary mb-3">
                                                {reel.template} • {reel.photoCount} photos
                                            </p>

                                            {reel.status === 'completed' && (
                                                <div className="flex items-center gap-4 mb-4 text-sm text-foreground-secondary">
                                                    <div className="flex items-center gap-1">
                                                        <Eye className="w-4 h-4" />
                                                        {reel.viewsCount.toLocaleString()}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Heart className="w-4 h-4" />
                                                        {reel.likesCount}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Share2 className="w-4 h-4" />
                                                        {reel.sharesCount}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Actions */}
                                            <div className="flex gap-2">
                                                {reel.status === 'completed' && (
                                                    <>
                                                        <button className="flex-1 px-3 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors flex items-center justify-center gap-1">
                                                            <Download className="w-4 h-4" />
                                                            Download
                                                        </button>
                                                        <button className="px-3 py-2 bg-background-elevated hover:bg-background-overlay rounded-lg transition-colors">
                                                            <Edit className="w-4 h-4 text-foreground-secondary" />
                                                        </button>
                                                        <button className="px-3 py-2 bg-background-elevated hover:bg-error/10 rounded-lg transition-colors">
                                                            <Trash2 className="w-4 h-4 text-error" />
                                                        </button>
                                                    </>
                                                )}
                                                {reel.status === 'processing' && (
                                                    <div className="flex-1 px-3 py-2 bg-warning/10 text-warning rounded-lg text-sm font-medium text-center">
                                                        Generating...
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
        </div>
    );
}

