'use client';

import { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Clock, Users, MapPin, Flame } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

interface LiveTour {
    id: string;
    name: string;
    location: string;
    startTime: Date;
    spotsLeft: number;
    maxSpots: number;
    isHot: boolean;
}

export function LiveTourTicker() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [mounted, setMounted] = useState(false);

    // Only render after hydration to avoid mismatch
    useEffect(() => {
        setMounted(true);
    }, []);
    
    // Mock live tours - in production, fetch from API
    const liveTours: LiveTour[] = [
        {
            id: '1',
            name: 'Golden Hour Mountain Trek',
            location: 'Jablanica Peak',
            startTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
            spotsLeft: 2,
            maxSpots: 8,
            isHot: true
        },
        {
            id: '2',
            name: 'Sunrise Photography Session',
            location: 'Lake Ohrid',
            startTime: new Date(Date.now() + 18 * 60 * 60 * 1000), // Tomorrow morning
            spotsLeft: 5,
            maxSpots: 10,
            isHot: false
        },
        {
            id: '3',
            name: 'Multi-Day Alpine Experience',
            location: 'Mavrovo National Park',
            startTime: new Date(Date.now() + 72 * 60 * 60 * 1000), // 3 days
            spotsLeft: 1,
            maxSpots: 6,
            isHot: true
        }
    ];

    // Rotate tours every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % liveTours.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [liveTours.length]);

    const currentTour = liveTours[currentIndex];

    const getTimeUntil = (date: Date) => {
        if (!mounted) return '...'; // Don't calculate on server
        
        const now = new Date();
        const diff = date.getTime() - now.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        if (hours < 24) {
            return `${hours}h ${minutes}m`;
        }
        const days = Math.floor(hours / 24);
        return `${days}d ${hours % 24}h`;
    };

    // Show loading state during hydration
    if (!mounted) {
        return (
            <section className="py-6 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 dark:from-primary/15 dark:via-accent/15 dark:to-primary/15">
                <div className="max-w-7xl mx-auto">
                    <GlassCard className="animate-pulse">
                        <div className="h-32" />
                    </GlassCard>
                </div>
            </section>
        );
    }

    return (
        <section className="py-6 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 dark:from-primary/15 dark:via-accent/15 dark:to-primary/15">
            <div className="max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                    >
                        <GlassCard className="relative overflow-hidden">
                            {/* Hot Badge */}
                            {currentTour.isHot && (
                                <div className="absolute top-4 right-4">
                                    <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-warning to-error rounded-full text-white dark:text-white text-xs font-bold animate-pulse">
                                        <Flame className="w-3 h-3" />
                                        FILLING FAST
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                {/* Tour Info */}
                                <div className="flex-1 space-y-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                                        <span className="text-xs font-bold text-success uppercase tracking-wider">
                                            Starting Soon
                                        </span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-bold gradient-text">
                                        {currentTour.name}
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-foreground-secondary">
                                        <div className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4" />
                                            <span>{currentTour.location}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            <span>Starts in {getTimeUntil(currentTour.startTime)}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Users className="w-4 h-4" />
                                            <span className={currentTour.spotsLeft <= 3 ? 'text-warning font-bold' : ''}>
                                                {currentTour.spotsLeft} / {currentTour.maxSpots} spots left
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* CTA */}
                                <div className="flex-shrink-0">
                                    <Link href={`/tours/${currentTour.id}`}>
                                        <GradientButton gradient="fire" size="lg">
                                            Book Now →
                                        </GradientButton>
                                    </Link>
                                </div>
                            </div>

                            {/* Progress Indicator */}
                            <div className="flex items-center justify-center gap-2 mt-6">
                                {liveTours.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentIndex(index)}
                                        className={`h-1 rounded-full transition-all ${
                                            index === currentIndex 
                                                ? 'w-8 bg-primary-600' 
                                                : 'w-2 bg-foreground-tertiary hover:bg-foreground-secondary'
                                        }`}
                                    />
                                ))}
                            </div>
                        </GlassCard>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}

