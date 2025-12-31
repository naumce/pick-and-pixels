'use client';

import { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Badge } from '@/components/ui/badge';
import { Calendar, ChevronLeft, ChevronRight, Users, Loader2 } from 'lucide-react';

interface BookingCalendarProps {
    tourId: string;
    basePrice: number;
    maxParticipants: number;
}

interface DayAvailability {
    date: Date;
    available: boolean;
    spotsLeft: number;
    price: number;
    isPastDate: boolean;
}

export function BookingCalendar({ tourId, basePrice, maxParticipants }: BookingCalendarProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [participants, setParticipants] = useState(2);
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Only render after hydration to avoid mismatch
    useEffect(() => {
        setMounted(true);
    }, []);

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        
        const days: DayAvailability[] = [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Add empty cells for days before month starts
        const firstDayOfWeek = firstDay.getDay();
        for (let i = 0; i < firstDayOfWeek; i++) {
            days.push({
                date: new Date(),
                available: false,
                spotsLeft: 0,
                price: 0,
                isPastDate: true
            });
        }

        // Add all days in month - use deterministic "random" based on day number
        for (let day = 1; day <= lastDay.getDate(); day++) {
            const date = new Date(year, month, day);
            const isPast = date < today;
            // Deterministic pseudo-random based on day (same on server & client)
            const pseudoRandom = ((day * 7 + month * 13) % maxParticipants) + 1;
            const hasSurge = (day % 3 === 0); // Every 3rd day has surge pricing
            
            days.push({
                date,
                available: !isPast && pseudoRandom > 0,
                spotsLeft: isPast ? 0 : pseudoRandom,
                price: basePrice + (hasSurge ? 1000 : 0),
                isPastDate: isPast
            });
        }

        return days;
    };

    const days = mounted ? getDaysInMonth(currentMonth) : [];
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    const prevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    };

    const nextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    };

    const handleBooking = async () => {
        if (!selectedDate) return;
        setLoading(true);
        
        // Simulate booking
        setTimeout(() => {
            setLoading(false);
            alert(`🎉 Booking confirmed for ${selectedDate.toLocaleDateString()} with ${participants} participants!`);
        }, 2000);
    };

    const totalPrice = selectedDate 
        ? (days.find(d => d.date.getTime() === selectedDate.getTime())?.price || basePrice) * participants / 100
        : 0;

    // Show loading state during hydration
    if (!mounted) {
        return (
            <GlassCard>
                <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
                </div>
            </GlassCard>
        );
    }

    return (
        <GlassCard>
            <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6 text-primary-600" />
                <div>
                    <h3 className="text-xl font-bold">Select Your Date</h3>
                    <p className="text-sm text-foreground-secondary">Real-time availability</p>
                </div>
            </div>

            {/* Month Navigator */}
            <div className="flex items-center justify-between mb-4">
                <button
                    onClick={prevMonth}
                    className="p-2 rounded-lg hover:bg-white/20 transition-colors"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <h4 className="font-bold">
                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </h4>
                <button
                    onClick={nextMonth}
                    className="p-2 rounded-lg hover:bg-white/20 transition-colors"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-xs font-semibold text-foreground-tertiary py-2">
                        {day}
                    </div>
                ))}
                
                {days.map((day, index) => {
                    if (!day.date || day.isPastDate) {
                        return <div key={index} className="aspect-square" />;
                    }

                    const isSelected = selectedDate?.getTime() === day.date.getTime();
                    const isLowAvailability = day.spotsLeft <= 3;

                    return (
                        <button
                            key={index}
                            onClick={() => day.available && setSelectedDate(day.date)}
                            disabled={!day.available}
                            className={`aspect-square rounded-lg text-sm font-medium transition-all relative ${
                                isSelected
                                    ? 'bg-primary-600 text-white scale-105 shadow-lg'
                                    : day.available
                                    ? 'hover:bg-white/20 glass-card'
                                    : 'opacity-30 cursor-not-allowed'
                            }`}
                        >
                            <div>{day.date.getDate()}</div>
                            {day.available && isLowAvailability && (
                                <div className="absolute -top-1 -right-1 w-2 h-2 bg-warning rounded-full animate-pulse" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-4 text-xs mb-4 pb-4 border-b border-white/20 dark:border-gray-800/50">
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-primary-600" />
                    <span>Selected</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded glass-card" />
                    <span>Available</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-warning animate-pulse" />
                    <span>Low Spots</span>
                </div>
            </div>

            {/* Selected Date Info */}
            {selectedDate && (
                <div className="space-y-4 animate-fade-in">
                    <div className="p-4 rounded-lg glass-card">
                        <p className="text-sm text-foreground-secondary mb-1">Selected Date</p>
                        <p className="font-bold text-lg">
                            {selectedDate.toLocaleDateString('en-US', { 
                                weekday: 'long', 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                            })}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                            <Users className="w-4 h-4 text-warning" />
                            <span className="text-sm">
                                {days.find(d => d.date.getTime() === selectedDate.getTime())?.spotsLeft} spots remaining
                            </span>
                        </div>
                    </div>

                    {/* Participants Selector */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Number of Participants</label>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setParticipants(Math.max(1, participants - 1))}
                                className="w-10 h-10 rounded-lg glass-card hover:bg-white/20 transition-colors font-bold"
                            >
                                -
                            </button>
                            <div className="flex-1 text-center">
                                <span className="text-2xl font-bold">{participants}</span>
                            </div>
                            <button
                                onClick={() => setParticipants(Math.min(maxParticipants, participants + 1))}
                                className="w-10 h-10 rounded-lg glass-card hover:bg-white/20 transition-colors font-bold"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {/* Price */}
                    <div className="p-4 rounded-lg bg-primary-600/10 border border-primary-600/20">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm">Base Price × {participants}</span>
                            <span className="font-bold">€{totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="text-xs text-foreground-tertiary">
                            Includes guide, equipment, and insurance
                        </div>
                    </div>

                    {/* Book Button */}
                    <GradientButton
                        onClick={handleBooking}
                        disabled={loading}
                        className="w-full"
                        size="lg"
                        gradient="primary"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Processing...
                            </>
                        ) : (
                            <>Book Now - €{totalPrice.toFixed(2)}</>
                        )}
                    </GradientButton>
                </div>
            )}
        </GlassCard>
    );
}

