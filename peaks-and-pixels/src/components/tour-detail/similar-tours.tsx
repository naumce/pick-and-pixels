'use client';

import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Clock, Users, ArrowRight, Sparkles } from 'lucide-react';

interface SimilarToursProps {
    currentTourId: string;
    tourType: string;
    difficulty: string;
}

export function SimilarTours({ currentTourId, tourType, difficulty }: SimilarToursProps) {
    const [tours, setTours] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSimilarTours();
    }, [currentTourId]);

    const loadSimilarTours = async () => {
        try {
            const res = await fetch(`/api/tours?type=${tourType}&exclude=${currentTourId}&limit=3`);
            const data = await res.json();
            setTours(data);
        } catch (error) {
            console.error('Error loading similar tours:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading || tours.length === 0) return null;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-primary-600" />
                <div>
                    <h2 className="text-3xl font-bold">You Might Also Like</h2>
                    <p className="text-foreground-secondary">Similar adventures to explore</p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {tours.map((tour) => (
                    <Link key={tour.id} href={`/tours/${tour.slug}`}>
                        <GlassCard variant="interactive" className="h-full">
                            {/* Image */}
                            <div className="aspect-video relative rounded-lg overflow-hidden mb-4">
                                {tour.cover_image_url ? (
                                    <img
                                        src={tour.cover_image_url}
                                        alt={tour.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500" />
                                )}
                                <Badge className="absolute top-2 left-2 bg-black/60 backdrop-blur text-white">
                                    {tour.type}
                                </Badge>
                            </div>

                            {/* Content */}
                            <h3 className="font-bold text-lg mb-2 line-clamp-2">{tour.name}</h3>
                            <p className="text-sm text-foreground-secondary mb-4 line-clamp-2">
                                {tour.short_description}
                            </p>

                            {/* Meta */}
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        <span>{Math.floor(tour.duration / 60)}h</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Users className="w-4 h-4" />
                                        <span>{tour.max_participants}</span>
                                    </div>
                                </div>
                                <div className="font-bold text-primary-600">
                                    €{(tour.base_price / 100).toFixed(0)}
                                </div>
                            </div>

                            {/* Hover Effect */}
                            <div className="mt-4 flex items-center gap-2 text-primary-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-sm">View Details</span>
                                <ArrowRight className="w-4 h-4" />
                            </div>
                        </GlassCard>
                    </Link>
                ))}
            </div>
        </div>
    );
}


