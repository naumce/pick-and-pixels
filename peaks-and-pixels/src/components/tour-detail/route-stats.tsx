'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Map, TrendingUp, Mountain, Clock } from 'lucide-react';

interface RouteStatsProps {
    distance: number; // km
    elevationGain?: number; // meters
    elevationLoss?: number; // meters
    waypointCount: number;
    duration?: number; // minutes
}

export function RouteStats({ distance, elevationGain, elevationLoss, waypointCount, duration }: RouteStatsProps) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <GlassCard padding="sm">
                <div className="flex items-center gap-2 mb-2">
                    <Map className="w-5 h-5 text-primary-600" />
                    <p className="text-sm text-foreground-secondary">Distance</p>
                </div>
                <p className="text-2xl font-bold">{distance.toFixed(1)} km</p>
            </GlassCard>

            {elevationGain && elevationGain > 0 && (
                <GlassCard padding="sm">
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-success" />
                        <p className="text-sm text-foreground-secondary">Elevation Gain</p>
                    </div>
                    <p className="text-2xl font-bold">{elevationGain}m</p>
                </GlassCard>
            )}

            <GlassCard padding="sm">
                <div className="flex items-center gap-2 mb-2">
                    <Mountain className="w-5 h-5 text-primary-600" />
                    <p className="text-sm text-foreground-secondary">Waypoints</p>
                </div>
                <p className="text-2xl font-bold">{waypointCount}</p>
            </GlassCard>

            {duration && (
                <GlassCard padding="sm">
                    <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5 text-primary-600" />
                        <p className="text-sm text-foreground-secondary">Duration</p>
                    </div>
                    <p className="text-2xl font-bold">{Math.floor(duration / 60)}h {duration % 60}m</p>
                </GlassCard>
            )}
        </div>
    );
}

