'use client';

import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye } from 'lucide-react';

interface WeatherData {
    temp: number;
    description: string;
    humidity: number;
    windSpeed: number;
    visibility: number;
    condition: 'clear' | 'clouds' | 'rain';
}

export function WeatherWidget({ lat = 41.3147, lng = 20.6789 }: { lat?: number; lng?: number }) {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadWeather();
    }, [lat, lng]);

    const loadWeather = async () => {
        try {
            // For demo purposes, using mock data
            // In production, integrate with OpenWeatherMap API
            setTimeout(() => {
                setWeather({
                    temp: 18,
                    description: 'Partly Cloudy',
                    humidity: 65,
                    windSpeed: 12,
                    visibility: 10,
                    condition: 'clouds'
                });
                setLoading(false);
            }, 1000);
        } catch (error) {
            console.error('Error loading weather:', error);
            setLoading(false);
        }
    };

    const getWeatherIcon = (condition: string) => {
        switch (condition) {
            case 'clear': return <Sun className="w-12 h-12 text-yellow-500" />;
            case 'rain': return <CloudRain className="w-12 h-12 text-blue-500" />;
            default: return <Cloud className="w-12 h-12 text-gray-500" />;
        }
    };

    if (loading) {
        return (
            <GlassCard className="animate-pulse">
                <div className="h-32 bg-muted rounded" />
            </GlassCard>
        );
    }

    if (!weather) {
        return null;
    }

    return (
        <GlassCard>
            <div className="flex items-center justify-between mb-4">
                <div>
                    <p className="text-sm text-foreground-secondary mb-1">Current Weather</p>
                    <p className="text-4xl font-bold">{weather.temp}°C</p>
                    <p className="text-sm text-foreground-secondary">{weather.description}</p>
                </div>
                {getWeatherIcon(weather.condition)}
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20 dark:border-gray-800/50">
                <div className="text-center">
                    <Droplets className="w-5 h-5 mx-auto mb-1 text-blue-500" />
                    <p className="text-xs text-foreground-secondary">Humidity</p>
                    <p className="font-semibold">{weather.humidity}%</p>
                </div>
                <div className="text-center">
                    <Wind className="w-5 h-5 mx-auto mb-1 text-green-500" />
                    <p className="text-xs text-foreground-secondary">Wind</p>
                    <p className="font-semibold">{weather.windSpeed} km/h</p>
                </div>
                <div className="text-center">
                    <Eye className="w-5 h-5 mx-auto mb-1 text-purple-500" />
                    <p className="text-xs text-foreground-secondary">Visibility</p>
                    <p className="font-semibold">{weather.visibility} km</p>
                </div>
            </div>
        </GlassCard>
    );
}

