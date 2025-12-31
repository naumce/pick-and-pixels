'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Map, TrendingUp, Mountain, Camera, ArrowDown } from 'lucide-react';

interface RouteHeroSectionProps {
    distance: number;
    elevationGain?: number;
    waypointCount: number;
    hasPhotos: boolean;
    onExploreClick: () => void;
}

export function RouteHeroSection({ distance, elevationGain, waypointCount, hasPhotos, onExploreClick }: RouteHeroSectionProps) {
    return (
        <GlassCard className="relative overflow-hidden">
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 via-purple-600/10 to-pink-600/10 animate-gradient" />
            
            <div className="relative z-10 text-center py-12">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary-600 to-purple-600 mb-6 shadow-2xl animate-float">
                    <Map className="w-10 h-10 text-white" />
                </div>

                {/* Title */}
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    <span className="gradient-text">Interactive Route Map</span>
                </h2>
                
                <p className="text-xl text-foreground-secondary mb-8 max-w-2xl mx-auto">
                    Follow the complete trail with {waypointCount} marked points, GPS tracking, and 
                    {hasPhotos ? ' stunning location photos' : ' detailed waypoint information'}
                </p>

                {/* Quick Stats */}
                <div className="flex items-center justify-center gap-8 mb-8 flex-wrap">
                    <div className="flex items-center gap-2">
                        <Map className="w-5 h-5 text-primary-600" />
                        <div className="text-left">
                            <p className="text-2xl font-bold">{distance.toFixed(1)} km</p>
                            <p className="text-xs text-foreground-tertiary">Total Distance</p>
                        </div>
                    </div>

                    {elevationGain && elevationGain > 0 && (
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-success" />
                            <div className="text-left">
                                <p className="text-2xl font-bold">{elevationGain}m</p>
                                <p className="text-xs text-foreground-tertiary">Elevation Gain</p>
                            </div>
                        </div>
                    )}

                    <div className="flex items-center gap-2">
                        <Mountain className="w-5 h-5 text-primary-600" />
                        <div className="text-left">
                            <p className="text-2xl font-bold">{waypointCount}</p>
                            <p className="text-xs text-foreground-tertiary">Waypoints</p>
                        </div>
                    </div>

                    {hasPhotos && (
                        <div className="flex items-center gap-2">
                            <Camera className="w-5 h-5 text-purple-600" />
                            <div className="text-left">
                                <p className="text-2xl font-bold">Photos</p>
                                <p className="text-xs text-foreground-tertiary">Location Shots</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* CTA Button */}
                <GradientButton 
                    size="lg" 
                    gradient="purple"
                    onClick={onExploreClick}
                    className="text-lg px-8 py-6 shadow-2xl hover:shadow-purple-500/50 transition-all"
                >
                    Explore Interactive Map
                    <ArrowDown className="w-5 h-5 ml-2 animate-bounce" />
                </GradientButton>

                {/* Features Tags */}
                <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-success/20 text-success text-sm font-medium">
                        ✓ GPS Tracked
                    </span>
                    <span className="px-3 py-1 rounded-full bg-primary-600/20 text-primary-600 text-sm font-medium">
                        ✓ 3D Terrain
                    </span>
                    <span className="px-3 py-1 rounded-full bg-purple-600/20 text-purple-600 text-sm font-medium">
                        ✓ Interactive
                    </span>
                    {hasPhotos && (
                        <span className="px-3 py-1 rounded-full bg-pink-600/20 text-pink-600 text-sm font-medium">
                            ✓ Photo Locations
                        </span>
                    )}
                </div>
            </div>

            {/* Custom Animations */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes gradient {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 0.6; }
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
                .animate-gradient {
                    animation: gradient 5s ease-in-out infinite;
                }
            `}</style>
        </GlassCard>
    );
}

