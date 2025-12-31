'use client';

import { Cloud, Sun, CloudRain, Wind, Snowflake } from 'lucide-react';

interface WeatherBadgeProps {
    temp: number; // in Celsius
    condition: 'sunny' | 'cloudy' | 'rainy' | 'windy' | 'snowy';
    windSpeed?: number; // km/h
}

export function WeatherBadge({ temp, condition, windSpeed }: WeatherBadgeProps) {
    const weatherIcons = {
        sunny: { icon: Sun, color: 'text-warning', emoji: '☀️' },
        cloudy: { icon: Cloud, color: 'text-foreground-secondary', emoji: '☁️' },
        rainy: { icon: CloudRain, color: 'text-primary', emoji: '🌧️' },
        windy: { icon: Wind, color: 'text-accent', emoji: '💨' },
        snowy: { icon: Snowflake, color: 'text-primary', emoji: '❄️' },
    };

    const weather = weatherIcons[condition];
    const Icon = weather.icon;

    return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card border border-border">
            <span className="text-base">{weather.emoji}</span>
            <span className="font-bold text-foreground">{temp}°C</span>
            {windSpeed && (
                <>
                    <div className="w-px h-4 bg-border" />
                    <div className="flex items-center gap-1">
                        <Wind className="w-3.5 h-3.5 text-foreground-secondary" />
                        <span className="text-sm text-foreground-secondary">{windSpeed} km/h</span>
                    </div>
                </>
            )}
        </div>
    );
}

