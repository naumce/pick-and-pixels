'use client';

import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye, Loader2 } from 'lucide-react';

interface WeatherData {
    temp: number;
    description: string;
    humidity: number;
    windSpeed: number;
    visibility: number;
    condition: 'clear' | 'clouds' | 'rain';
    feelsLike: number;
}

interface LiveWeatherWidgetProps {
    location: string;
    lat?: number;
    lng?: number;
}

export function LiveWeatherWidget({ location, lat = 41.1783, lng = 20.6783 }: LiveWeatherWidgetProps) {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadWeather();
    }, [lat, lng]);

    const loadWeather = async () => {
        try {
            // Mock weather data - in production, use OpenWeatherMap API
            setTimeout(() => {
                setWeather({
                    temp: Math.round(15 + Math.random() * 10),
                    description: ['Partly Cloudy', 'Clear Sky', 'Mostly Sunny'][Math.floor(Math.random() * 3)],
                    humidity: Math.round(50 + Math.random() * 30),
                    windSpeed: Math.round(5 + Math.random() * 15),
                    visibility: 10,
                    condition: Math.random() > 0.7 ? 'clouds' : 'clear',
                    feelsLike: Math.round(14 + Math.random() * 10)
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
            case 'clear': return <Sun className="w-16 h-16 text-yellow-500 drop-shadow-lg" />;
            case 'rain': return <CloudRain className="w-16 h-16 text-blue-500 drop-shadow-lg" />;
            default: return <Cloud className="w-16 h-16 text-gray-400 drop-shadow-lg" />;
        }
    };

    if (loading) {
        return (
            <GlassCard>
                <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
                </div>
            </GlassCard>
        );
    }

    if (!weather) return null;

    return (
        <GlassCard className="relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-pulse" />
            
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <p className="text-sm text-foreground-secondary mb-1">Current Weather</p>
                        <p className="font-semibold">{location}</p>
                    </div>
                    <div className="animate-bounce">
                        {getWeatherIcon(weather.condition)}
                    </div>
                </div>

                <div className="mb-4">
                    <p className="text-5xl font-bold mb-1">{weather.temp}°C</p>
                    <p className="text-sm text-foreground-secondary">
                        {weather.description} • Feels like {weather.feelsLike}°C
                    </p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20 dark:border-gray-800/50">
                    <div className="text-center">
                        <Droplets className="w-5 h-5 mx-auto mb-1 text-blue-500" />
                        <p className="text-xs text-foreground-tertiary">Humidity</p>
                        <p className="font-semibold text-sm">{weather.humidity}%</p>
                    </div>
                    <div className="text-center">
                        <Wind className="w-5 h-5 mx-auto mb-1 text-green-500" />
                        <p className="text-xs text-foreground-tertiary">Wind</p>
                        <p className="font-semibold text-sm">{weather.windSpeed} km/h</p>
                    </div>
                    <div className="text-center">
                        <Eye className="w-5 h-5 mx-auto mb-1 text-purple-500" />
                        <p className="text-xs text-foreground-tertiary">Visibility</p>
                        <p className="font-semibold text-sm">{weather.visibility} km</p>
                    </div>
                </div>

                <div className="mt-4 p-3 rounded-lg bg-primary-600/10 border border-primary-600/20">
                    <p className="text-xs text-center">
                        ☀️ Perfect conditions for photography!
                    </p>
                </div>
            </div>
        </GlassCard>
    );
}


