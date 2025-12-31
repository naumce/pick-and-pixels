'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { GradientButton } from '@/components/ui/gradient-button';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Users, MapPin, Star, Heart, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface EnhancedTourCardProps {
    tour: any;
    index: number;
}

export function EnhancedTourCard({ tour, index }: EnhancedTourCardProps) {
    const [isFavorite, setIsFavorite] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    const priceInEuros = (tour.base_price / 100).toFixed(0);
    const durationHours = tour.duration ? Math.floor(tour.duration / 60) : 0;

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty.toUpperCase()) {
            case 'EASY': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
            case 'MODERATE': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
            case 'CHALLENGING': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300';
            case 'EXPERT': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
        >
            <Link href={`/tours/${tour.slug}`}>
                <GlassCard variant="interactive" className="overflow-hidden group">
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg mb-4">
                        {tour.cover_image_url ? (
                            <>
                                <Image
                                    src={tour.cover_image_url}
                                    alt={tour.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className={`object-cover transition-all duration-700 group-hover:scale-110 ${
                                        imageLoaded ? 'opacity-100' : 'opacity-0'
                                    }`}
                                    onLoad={() => setImageLoaded(true)}
                                    priority={index < 3}
                                />
                                {!imageLoaded && (
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/10 animate-pulse" />
                                )}
                            </>
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/10" />
                        )}

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                        {/* Top Left - Type & Difficulty Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                            <Badge className="bg-black/60 backdrop-blur text-white border-0 shadow-lg">
                                {tour.type}
                            </Badge>
                            <Badge className={`${getDifficultyColor(tour.difficulty)} border-0 shadow-lg`}>
                                {tour.difficulty}
                            </Badge>
                        </div>

                        {/* Top Right - Favorite Button */}
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                setIsFavorite(!isFavorite);
                            }}
                            className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur hover:bg-black/80 transition-colors z-10"
                        >
                            <Heart 
                                className={`w-5 h-5 transition-colors ${
                                    isFavorite ? 'fill-red-500 text-red-500' : 'text-white'
                                }`} 
                            />
                        </button>

                        {/* Top Center - Featured Badge (only if featured) */}
                        {tour.featured && (
                            <div className="absolute top-14 left-3">
                                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 shadow-lg">
                                    ⭐ FEATURED
                                </Badge>
                            </div>
                        )}

                        {/* Price Tag */}
                        <div className="absolute bottom-3 right-3 px-3 py-2 rounded-lg glass-card shadow-lg">
                            <p className="text-2xl font-bold text-primary">€{priceInEuros}</p>
                            <p className="text-xs text-foreground-tertiary">per person</p>
                        </div>
                    </div>

                    {/* Content */}
                    <div>
                        <h3 className="font-bold text-xl mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                            {tour.name}
                        </h3>
                        
                        <p className="text-sm text-foreground-secondary mb-4 line-clamp-2">
                            {tour.short_description}
                        </p>

                        {/* Meta Info */}
                        <div className="flex items-center gap-4 text-sm text-foreground-secondary mb-4">
                            {durationHours > 0 && (
                                <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    <span>{durationHours}h</span>
                                </div>
                            )}
                            <div className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                <span>Max {tour.max_participants}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{tour.location}</span>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                            <div className="flex items-center gap-1 text-sm">
                                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                                <span className="font-medium text-foreground">4.9</span>
                                <span className="text-foreground-tertiary">(28)</span>
                            </div>
                            <GradientButton size="sm" gradient="primary">
                                View Details
                            </GradientButton>
                        </div>
                    </div>
                </GlassCard>
            </Link>
        </motion.div>
    );
}


