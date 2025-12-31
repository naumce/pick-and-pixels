'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Mountain, TrendingUp, Users, Clock } from 'lucide-react';

interface DifficultyVisualizerProps {
    difficulty: string;
    duration: number; // minutes
    distance?: number; // km
    elevationGain?: number; // meters
}

export function DifficultyVisualizer({ difficulty, duration, distance, elevationGain }: DifficultyVisualizerProps) {
    const getDifficultyLevel = () => {
        switch (difficulty.toUpperCase()) {
            case 'EASY': return { level: 1, color: 'success', label: 'Easy', description: 'Perfect for beginners' };
            case 'MODERATE': return { level: 2, color: 'warning', label: 'Moderate', description: 'Some hiking experience recommended' };
            case 'CHALLENGING': return { level: 3, color: 'error', label: 'Challenging', description: 'Good fitness required' };
            case 'EXPERT': return { level: 4, color: 'error', label: 'Expert', description: 'Advanced skills needed' };
            default: return { level: 2, color: 'warning', label: difficulty, description: '' };
        }
    };

    const diff = getDifficultyLevel();
    const bars = [1, 2, 3, 4];

    return (
        <GlassCard>
            <h3 className="text-xl font-bold mb-4">Tour Difficulty</h3>
            
            {/* Difficulty Bars */}
            <div className="flex items-center gap-2 mb-4">
                {bars.map((bar) => (
                    <div
                        key={bar}
                        className={`flex-1 h-12 rounded-lg transition-all ${
                            bar <= diff.level
                                ? `bg-${diff.color} opacity-100`
                                : 'bg-gray-200 dark:bg-gray-700 opacity-30'
                        }`}
                        style={{
                            backgroundColor: bar <= diff.level 
                                ? diff.color === 'success' ? '#10b981' 
                                : diff.color === 'warning' ? '#f59e0b'
                                : '#ef4444'
                                : undefined
                        }}
                    />
                ))}
            </div>

            <div className="flex items-center justify-between mb-6">
                <div>
                    <p className="text-2xl font-bold">{diff.label}</p>
                    <p className="text-sm text-foreground-secondary">{diff.description}</p>
                </div>
                <Mountain className="w-12 h-12 text-foreground-tertiary" />
            </div>

            {/* Requirements */}
            <div className="space-y-3 pt-4 border-t border-white/20 dark:border-gray-800/50">
                <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary-600" />
                    <div className="flex-1">
                        <p className="text-sm font-medium">Duration</p>
                        <p className="text-xs text-foreground-secondary">
                            {Math.floor(duration / 60)}h {duration % 60}m
                        </p>
                    </div>
                </div>

                {distance && (
                    <div className="flex items-center gap-3">
                        <TrendingUp className="w-5 h-5 text-primary-600" />
                        <div className="flex-1">
                            <p className="text-sm font-medium">Distance</p>
                            <p className="text-xs text-foreground-secondary">{distance.toFixed(1)} km</p>
                        </div>
                    </div>
                )}

                {elevationGain && (
                    <div className="flex items-center gap-3">
                        <Mountain className="w-5 h-5 text-primary-600" />
                        <div className="flex-1">
                            <p className="text-sm font-medium">Elevation Gain</p>
                            <p className="text-xs text-foreground-secondary">{elevationGain}m</p>
                        </div>
                    </div>
                )}

                <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary-600" />
                    <div className="flex-1">
                        <p className="text-sm font-medium">Fitness Level</p>
                        <p className="text-xs text-foreground-secondary">
                            {diff.level === 1 && 'Basic fitness sufficient'}
                            {diff.level === 2 && 'Regular exercise recommended'}
                            {diff.level === 3 && 'Good cardiovascular fitness'}
                            {diff.level === 4 && 'Excellent physical condition'}
                        </p>
                    </div>
                </div>
            </div>
        </GlassCard>
    );
}


