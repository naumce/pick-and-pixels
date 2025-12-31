'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, Users, Mountain } from 'lucide-react';

interface TourShowcaseBlockProps {
    content: {
        title?: string;
        tourIds?: string[];
    };
}

export function TourShowcaseBlock({ content }: TourShowcaseBlockProps) {
    const [tours, setTours] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTours = async () => {
            // In a real app we might fetch specific IDs, here we just fetch all for demo
            try {
                const res = await fetch('/api/admin/tours');
                const data = await res.json();
                // Filter if IDs provided, else show top 3
                if (content.tourIds && content.tourIds.length > 0) {
                    setTours(data.filter((t: any) => content.tourIds?.includes(t.id)));
                } else {
                    setTours(data.slice(0, 3));
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchTours();
    }, [content.tourIds]);

    return (
        <div className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        {content.title || 'Featured Adventures'}
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
                </div>

                {loading ? (
                    <div className="flex justify-center">Loading tours...</div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-8">
                        {tours.map((tour) => (
                            <Card key={tour.id} className="group overflow-hidden border-2 border-border/50 hover:border-primary/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className={`h-64 bg-gradient-to-br ${tour.type === 'SUNRISE' ? 'from-orange-400 to-pink-500' :
                                        tour.type === 'SUNSET' ? 'from-purple-400 to-pink-500' :
                                            'from-blue-500 to-indigo-600'
                                    } relative overflow-hidden border-b-2 border-border/20`}>
                                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                                </div>

                                <CardContent className="p-8 relative bg-card">
                                    <div className="absolute -top-6 right-8 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-lg font-bold text-primary border-2 border-border">
                                        €{(tour.base_price / 100).toFixed(0)}
                                    </div>

                                    <div className="flex gap-4 text-sm text-foreground-secondary mb-4">
                                        {tour.duration && (
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" /> {Math.floor(tour.duration / 60)}h
                                            </div>
                                        )}
                                        <div className="flex items-center gap-1">
                                            <Mountain className="w-4 h-4" /> {tour.difficulty}
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                                        {tour.name}
                                    </h3>
                                    <p className="text-foreground-secondary line-clamp-2 mb-6">
                                        {tour.short_description}
                                    </p>

                                    <Link href={`/tours/${tour.slug}`}>
                                        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all">
                                            View Details <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
