'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Users, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export function LiveTourBanner() {
    const [liveTours, setLiveTours] = useState<any[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        // TODO: Fetch real live tours from API
        const mockLiveTours = [
            {
                id: '1',
                name: 'Golem Korab Summit Push',
                location: 'Golem Korab, 2764m',
                viewers: 23,
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=75&auto=format',
                guide: 'Elena Kostova',
                progress: 75, // % complete
                status: 'Summit attempt in progress',
            },
            {
                id: '2',
                name: 'Jablanica Sunrise Trek',
                location: 'Jablanica Peak',
                viewers: 18,
                image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=75&auto=format',
                guide: 'Stefan Dimitrov',
                progress: 45,
                status: 'Ascending to viewpoint',
            },
        ];

        setLiveTours(mockLiveTours);

        // Auto-rotate through live tours
        if (mockLiveTours.length > 1) {
            const interval = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % mockLiveTours.length);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, []);

    if (liveTours.length === 0) return null;

    const currentTour = liveTours[currentIndex];

    return (
        <section className="py-6 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-error/10 via-warning/10 to-error/10 dark:from-error/20 dark:via-warning/20 dark:to-error/20 border-y border-border">
            <div className="max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentTour.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                    >
                        <div className="glass-card p-6 rounded-2xl">
                            <div className="flex flex-col md:flex-row gap-6 items-center">
                                {/* Thumbnail */}
                                <div className="relative w-full md:w-48 h-48 rounded-xl overflow-hidden flex-shrink-0">
                                    <Image
                                        src={currentTour.image}
                                        alt={currentTour.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 192px"
                                    />
                                    {/* LIVE Badge */}
                                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 bg-error/90 backdrop-blur-sm rounded-full text-white text-sm font-bold shadow-lg">
                                        <Flame className="w-4 h-4 animate-pulse" />
                                        LIVE
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 text-center md:text-left">
                                    <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                                        <div className="w-2 h-2 bg-error rounded-full animate-pulse" />
                                        <span className="text-sm font-bold text-error uppercase tracking-wider">
                                            Happening Now
                                        </span>
                                        <div className="flex items-center gap-1 text-foreground-secondary text-sm">
                                            <Users className="w-4 h-4" />
                                            <span>{currentTour.viewers} watching</span>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold text-foreground mb-1">
                                        {currentTour.name}
                                    </h3>

                                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-sm text-foreground-secondary mb-3">
                                        <div className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4" />
                                            <span>{currentTour.location}</span>
                                        </div>
                                        <span>•</span>
                                        <div className="flex items-center gap-1">
                                            <span>🌡️</span>
                                            <span>12°C Clear</span>
                                        </div>
                                        <span>•</span>
                                        <div className="flex items-center gap-1">
                                            <span>🧗</span>
                                            <span>Guide: {currentTour.guide}</span>
                                        </div>
                                    </div>

                                    <p className="text-foreground-secondary mb-4">
                                        {currentTour.status}
                                    </p>

                                    {/* Progress Bar */}
                                    <div className="mb-4">
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-foreground-secondary">Tour Progress</span>
                                            <span className="font-semibold text-foreground">{currentTour.progress}%</span>
                                        </div>
                                        <div className="h-2 bg-background-elevated rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-warning to-error"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${currentTour.progress}%` }}
                                                transition={{ duration: 1, ease: 'easeOut' }}
                                            />
                                        </div>
                                    </div>

                                    <Link href={`/feed?live=${currentTour.id}`}>
                                        <button className="px-6 py-3 bg-error text-white rounded-lg font-semibold hover:bg-error/90 transition-colors inline-flex items-center gap-2">
                                            Watch Live
                                            <ArrowRight className="w-5 h-5" />
                                        </button>
                                    </Link>
                                </div>
                            </div>

                            {/* Multiple Live Tours Indicator */}
                            {liveTours.length > 1 && (
                                <div className="mt-4 pt-4 border-t border-border flex items-center justify-center gap-2">
                                    {liveTours.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentIndex(index)}
                                            className={`w-2 h-2 rounded-full transition-all ${
                                                index === currentIndex
                                                    ? 'bg-error w-6'
                                                    : 'bg-foreground-tertiary hover:bg-foreground-secondary'
                                            }`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}

