'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { TrendingUp, TrendingDown, Mountain } from 'lucide-react';

interface ElevationProfileProps {
    waypoints: Array<{
        elevation?: number;
        distance?: number;
        title: string;
    }>;
    totalDistance: number;
}

export function ElevationProfile({ waypoints, totalDistance }: ElevationProfileProps) {
    const elevationData = waypoints.filter(w => w.elevation).map((w, i) => ({
        distance: (i / waypoints.length) * totalDistance,
        elevation: w.elevation || 0,
        title: w.title
    }));

    if (elevationData.length < 2) return null;

    const maxElevation = Math.max(...elevationData.map(d => d.elevation));
    const minElevation = Math.min(...elevationData.map(d => d.elevation));
    const elevationGain = maxElevation - minElevation;

    // Create SVG path
    const height = 200;
    const width = 600;
    const padding = 20;

    const points = elevationData.map((d, i) => {
        const x = padding + (i / (elevationData.length - 1)) * (width - padding * 2);
        const y = height - padding - ((d.elevation - minElevation) / (maxElevation - minElevation)) * (height - padding * 2);
        return `${x},${y}`;
    }).join(' ');

    const pathData = `M ${padding},${height - padding} L ${points} L ${width - padding},${height - padding} Z`;

    return (
        <GlassCard>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-bold">Elevation Profile</h3>
                    <p className="text-sm text-foreground-secondary">Visual route elevation</p>
                </div>
                <div className="flex gap-4">
                    <div className="text-right">
                        <p className="text-2xl font-bold text-success">{elevationGain}m</p>
                        <p className="text-xs text-foreground-tertiary">Total Gain</p>
                    </div>
                </div>
            </div>

            <div className="relative">
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height: '200px' }}>
                    {/* Gradient Fill */}
                    <defs>
                        <linearGradient id="elevation-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0.1" />
                        </linearGradient>
                    </defs>

                    {/* Elevation Area */}
                    <path d={pathData} fill="url(#elevation-gradient)" />

                    {/* Elevation Line */}
                    <polyline
                        points={points}
                        fill="none"
                        stroke="rgb(59, 130, 246)"
                        strokeWidth="3"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                    />

                    {/* Waypoint Dots */}
                    {elevationData.map((d, i) => {
                        const x = padding + (i / (elevationData.length - 1)) * (width - padding * 2);
                        const y = height - padding - ((d.elevation - minElevation) / (maxElevation - minElevation)) * (height - padding * 2);
                        
                        return (
                            <g key={i}>
                                <circle cx={x} cy={y} r="6" fill="white" stroke="rgb(59, 130, 246)" strokeWidth="2" />
                                <title>{d.title}: {d.elevation}m</title>
                            </g>
                        );
                    })}

                    {/* Axis Labels */}
                    <text x={padding} y={height - 5} fontSize="10" fill="currentColor" opacity="0.5">
                        0 km
                    </text>
                    <text x={width - padding} y={height - 5} fontSize="10" fill="currentColor" opacity="0.5" textAnchor="end">
                        {totalDistance.toFixed(1)} km
                    </text>
                    <text x={5} y={padding + 5} fontSize="10" fill="currentColor" opacity="0.5">
                        {maxElevation}m
                    </text>
                    <text x={5} y={height - padding} fontSize="10" fill="currentColor" opacity="0.5">
                        {minElevation}m
                    </text>
                </svg>
            </div>

            {/* Key Points */}
            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/20 dark:border-gray-800/50">
                <div className="text-center">
                    <Mountain className="w-5 h-5 mx-auto mb-1 text-primary-600" />
                    <p className="text-xs text-foreground-tertiary">Highest</p>
                    <p className="font-semibold">{maxElevation}m</p>
                </div>
                <div className="text-center">
                    <TrendingDown className="w-5 h-5 mx-auto mb-1 text-blue-600" />
                    <p className="text-xs text-foreground-tertiary">Lowest</p>
                    <p className="font-semibold">{minElevation}m</p>
                </div>
                <div className="text-center">
                    <TrendingUp className="w-5 h-5 mx-auto mb-1 text-success" />
                    <p className="text-xs text-foreground-tertiary">Gain</p>
                    <p className="font-semibold">{elevationGain}m</p>
                </div>
            </div>
        </GlassCard>
    );
}


