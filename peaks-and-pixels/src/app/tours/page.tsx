'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/header';
import { EnhancedTourCard } from '@/components/tours/enhanced-tour-card';
import { GlassCard } from '@/components/ui/glass-card';
import { Input } from '@/components/ui/input';
import { Search, Mountain, Loader2 } from 'lucide-react';

export default function ToursPage() {
    const [tours, setTours] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [difficultyFilter, setDifficultyFilter] = useState('all');

    useEffect(() => {
        loadTours();
    }, []);

    const loadTours = async () => {
        try {
            const res = await fetch('/api/tours', {
                next: { revalidate: 60 }, // Cache for 60 seconds
            });
            if (res.ok) {
                const data = await res.json();
                setTours(data);
            }
        } catch (error) {
            console.error('Error loading tours:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredTours = tours.filter(tour => {
        const matchesSearch = tour.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tour.short_description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tour.location?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = typeFilter === 'all' || tour.type === typeFilter;
        const matchesDifficulty = difficultyFilter === 'all' || tour.difficulty === difficultyFilter;
        
        return matchesSearch && matchesType && matchesDifficulty;
    });

    return (
        <>
            <Header />
            <div className="min-h-screen bg-background">
                {/* Hero Header */}
                <section className="relative pt-32 pb-12 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto text-center space-y-6">
                        <div className="flex items-center justify-center gap-4 mb-4">
                            <Mountain className="w-12 h-12 text-accent animate-fade-in" />
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                            <span className="gradient-text animate-fade-in">🏔️ Explore</span>
                            <br />
                            <span className="gradient-text animate-fade-in" style={{ animationDelay: '0.2s' }}>
                                Mountain Expeditions
                            </span>
                        </h1>
                        <p className="text-xl text-foreground-secondary max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
                            Summit victories from sunrise to sunset. Every peak, every adventure, documented and shared from the trail.
                        </p>
                        <div className="flex flex-wrap justify-center gap-6 text-sm text-foreground-secondary pt-4">
                            <div className="flex items-center gap-2">
                                <span>⛰️</span>
                                <span>17 Peak Expeditions</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span>🌅</span>
                                <span>Golden Hour Tours</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span>📸</span>
                                <span>Photo-First Adventures</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Filters */}
                <section className="py-8 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <GlassCard className="mb-8">
                            <div className="flex flex-col md:flex-row gap-4">
                                {/* Search */}
                                <div className="flex-1 relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-secondary" />
                                    <Input
                                        type="text"
                                        placeholder="Search tours by name, location..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10 bg-background-elevated text-foreground border-border"
                                    />
                                </div>

                                {/* Type Filter */}
                                <select
                                    value={typeFilter}
                                    onChange={(e) => setTypeFilter(e.target.value)}
                                    className="px-4 py-2 rounded-lg bg-background-elevated border border-border text-foreground"
                                >
                                    <option value="all">All Expeditions</option>
                                    <option value="SUNRISE">🌅 Sunrise Summit</option>
                                    <option value="SUNSET">🌄 Sunset Peak</option>
                                    <option value="FULL_DAY">⛰️ Full Day Trek</option>
                                    <option value="MULTI_DAY">🏕️ Multi-Day</option>
                                    <option value="WORKSHOP">📸 Photo Workshop</option>
                                </select>

                                {/* Difficulty Filter */}
                                <select
                                    value={difficultyFilter}
                                    onChange={(e) => setDifficultyFilter(e.target.value)}
                                    className="px-4 py-2 rounded-lg bg-background-elevated border border-border text-foreground"
                                >
                                    <option value="all">All Difficulty Levels</option>
                                    <option value="EASY">🥾 Easy Trail</option>
                                    <option value="MODERATE">⛰️ Moderate Climb</option>
                                    <option value="CHALLENGING">🧗 Challenging Ascent</option>
                                    <option value="EXPERT">🏔️ Expert Summit</option>
                                </select>
                            </div>

                            {/* Results Count */}
                            <div className="mt-4 pt-4 border-t border-border">
                                <p className="text-sm text-foreground-secondary">
                                    {loading ? (
                                        <span className="flex items-center gap-2">
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            Loading tours...
                                        </span>
                                    ) : (
                                        <>Showing <span className="font-bold">{filteredTours.length}</span> of <span className="font-bold">{tours.length}</span> tours</>
                                    )}
                                </p>
                            </div>
                        </GlassCard>

                        {/* Tours Grid */}
                        {loading ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[1, 2, 3, 4, 5, 6].map((i) => (
                                    <GlassCard key={i} className="animate-pulse">
                                        <div className="aspect-[16/10] bg-muted rounded-lg mb-4" />
                                        <div className="h-6 bg-muted rounded mb-2" />
                                        <div className="h-4 bg-muted rounded mb-4" />
                                        <div className="h-10 bg-muted rounded" />
                                    </GlassCard>
                                ))}
                            </div>
                        ) : filteredTours.length > 0 ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredTours.map((tour, index) => (
                                    <EnhancedTourCard key={tour.id} tour={tour} index={index} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <Mountain className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                                <h3 className="text-2xl font-semibold mb-2">🏔️ No Expeditions Found</h3>
                                <p className="text-foreground-secondary mb-6">
                                    {searchTerm || typeFilter !== 'all' || difficultyFilter !== 'all'
                                        ? 'Try adjusting your filters to find your perfect summit adventure'
                                        : 'New mountain expeditions coming soon. The peaks await!'}
                                </p>
                                {(searchTerm || typeFilter !== 'all' || difficultyFilter !== 'all') && (
                                    <button
                                        onClick={() => {
                                            setSearchTerm('');
                                            setTypeFilter('all');
                                            setDifficultyFilter('all');
                                        }}
                                        className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                                    >
                                        Clear Filters
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </>
    );
}
