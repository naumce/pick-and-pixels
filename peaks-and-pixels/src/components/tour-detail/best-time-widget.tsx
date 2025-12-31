'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Calendar, Sun, Cloud, Snowflake, Flower } from 'lucide-react';

export function BestTimeWidget() {
    const seasons = [
        {
            name: 'Spring',
            months: 'Mar - May',
            icon: Flower,
            pros: ['Wildflowers blooming', 'Mild temperatures', 'Less crowds'],
            rating: 4,
            color: 'text-green-500'
        },
        {
            name: 'Summer',
            months: 'Jun - Aug',
            icon: Sun,
            pros: ['Perfect weather', 'Long daylight hours', 'All facilities open'],
            rating: 5,
            color: 'text-yellow-500'
        },
        {
            name: 'Autumn',
            months: 'Sep - Nov',
            icon: Cloud,
            pros: ['Fall colors', 'Cooler hiking', 'Great photography'],
            rating: 5,
            color: 'text-orange-500'
        },
        {
            name: 'Winter',
            months: 'Dec - Feb',
            icon: Snowflake,
            pros: ['Snow landscapes', 'Unique shots', 'Peaceful atmosphere'],
            rating: 3,
            color: 'text-blue-500'
        }
    ];

    return (
        <GlassCard>
            <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6 text-primary-600" />
                <div>
                    <h3 className="text-xl font-bold">Best Time to Visit</h3>
                    <p className="text-sm text-foreground-secondary">Plan your perfect adventure</p>
                </div>
            </div>

            <div className="space-y-4">
                {seasons.map((season, index) => (
                    <div
                        key={index}
                        className="p-4 rounded-lg glass-card"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                                <season.icon className={`w-6 h-6 ${season.color}`} />
                                <div>
                                    <h4 className="font-bold">{season.name}</h4>
                                    <p className="text-xs text-foreground-tertiary">{season.months}</p>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-2 h-2 rounded-full ${
                                            i < season.rating
                                                ? 'bg-yellow-500'
                                                : 'bg-gray-300 dark:bg-gray-700'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>

                        <ul className="space-y-1">
                            {season.pros.map((pro, i) => (
                                <li key={i} className="text-xs text-foreground-secondary flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full bg-primary-600" />
                                    {pro}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="mt-4 p-3 rounded-lg bg-success/10 border border-success/20">
                <p className="text-sm text-center">
                    <span className="font-bold">Peak Season:</span> Summer & Autumn offer the best conditions
                </p>
            </div>
        </GlassCard>
    );
}


