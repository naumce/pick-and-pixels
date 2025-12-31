'use client';

import { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Clock, Calendar, Zap } from 'lucide-react';

interface CountdownTimerProps {
    targetDate: Date;
    tourName: string;
}

export function CountdownTimer({ targetDate, tourName }: CountdownTimerProps) {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const difference = targetDate.getTime() - new Date().getTime();
            
            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    if (timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0) {
        return null;
    }

    return (
        <GlassCard className="relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-red-500/10 animate-pulse" />
            
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                    <Zap className="w-5 h-5 text-warning animate-pulse" />
                    <h3 className="font-bold text-warning">Next Tour Starting Soon!</h3>
                </div>

                <div className="grid grid-cols-4 gap-2 mb-4">
                    {[
                        { value: timeLeft.days, label: 'Days' },
                        { value: timeLeft.hours, label: 'Hours' },
                        { value: timeLeft.minutes, label: 'Min' },
                        { value: timeLeft.seconds, label: 'Sec' }
                    ].map((unit, index) => (
                        <div key={index} className="text-center">
                            <div className="glass-card rounded-lg p-3 mb-1">
                                <span className="text-3xl font-bold gradient-text">
                                    {String(unit.value).padStart(2, '0')}
                                </span>
                            </div>
                            <span className="text-xs text-foreground-tertiary">{unit.label}</span>
                        </div>
                    ))}
                </div>

                <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-foreground-secondary" />
                    <span className="text-foreground-secondary">
                        {targetDate.toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            month: 'long', 
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </span>
                </div>
            </div>
        </GlassCard>
    );
}


