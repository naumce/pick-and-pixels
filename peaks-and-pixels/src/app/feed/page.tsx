'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { FeedGrid } from '@/components/feed/feed-grid';
import { LiveTourBanner } from '@/components/feed/live-tour-banner';
import { FeedFilters } from '@/components/feed/feed-filters';
import { Flame, TrendingUp, Clock, Heart, Mountain } from 'lucide-react';
import { MountainIconAnimated } from '@/components/ui/mountain-icon-animated';
import { motion } from 'framer-motion';

export default function FeedPage() {
    const [activeTab, setActiveTab] = useState<'all' | 'live' | 'trending' | 'recent'>('all');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    const tabs = [
        { id: 'all', label: 'All Posts', icon: null },
        { id: 'live', label: 'Live Now', icon: Flame, color: 'text-error' },
        { id: 'trending', label: 'Trending', icon: TrendingUp, color: 'text-warning' },
        { id: 'recent', label: 'Recent', icon: Clock, color: 'text-primary' },
    ];

    return (
        <>
            <Header />
            <main className="min-h-screen bg-background">
                {/* Hero Section */}
                <section className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 dark:from-primary/20 dark:via-accent/10 dark:to-primary/20 py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-center"
                        >
                            <div className="flex items-center justify-center gap-4 mb-4">
                                <MountainIconAnimated size="lg" className="text-accent" />
                                <h1 className="text-5xl md:text-6xl font-bold gradient-text">
                                    Live from the Peaks
                                </h1>
                                <MountainIconAnimated size="lg" className="text-primary" />
                            </div>
                            <p className="text-xl text-foreground-secondary max-w-2xl mx-auto mb-6">
                                Experience every summit, sunrise, and summit push in real-time. Fresh from the trail, shared from the peaks.
                            </p>
                            
                            {/* Live Stats */}
                            <div className="flex flex-wrap justify-center gap-6 text-sm text-foreground-secondary mb-8">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                                    <span className="font-medium">3 expeditions active now</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>⛰️</span>
                                    <span>247 summits reached this month</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>📸</span>
                                    <span>1,247 moments captured</span>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="flex flex-wrap justify-center gap-3">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    const isActive = activeTab === tab.id;

                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id as any)}
                                            className={`
                                                px-6 py-3 rounded-full font-medium transition-all
                                                ${isActive 
                                                    ? 'bg-primary text-primary-foreground shadow-lg scale-105' 
                                                    : 'glass-card hover:scale-105'
                                                }
                                            `}
                                        >
                                            <div className="flex items-center gap-2">
                                                {Icon && <Icon className={`w-4 h-4 ${tab.color || ''}`} />}
                                                <span>{tab.label}</span>
                                                {tab.id === 'live' && (
                                                    <span className="w-2 h-2 bg-error rounded-full animate-pulse" />
                                                )}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Live Tour Banner */}
                <LiveTourBanner />

                {/* Filters */}
                <section className="border-b border-border bg-background-elevated">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <FeedFilters 
                            selectedTags={selectedTags}
                            onTagsChange={setSelectedTags}
                        />
                    </div>
                </section>

                {/* Feed Grid */}
                <section className="py-8">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <FeedGrid 
                            filter={activeTab}
                            tags={selectedTags}
                        />
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

