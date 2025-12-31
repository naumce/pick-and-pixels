'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Users, DollarSign, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface Booking {
    id: string;
    tourName: string;
    customerName: string;
    participants: number;
    amount: number;
    time: string;
    status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
}

interface DayBookings {
    date: Date;
    bookings: Booking[];
    revenue: number;
}

export function BookingCalendarView() {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    const getDaysInMonth = (date: Date): DayBookings[] => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        
        const days: DayBookings[] = [];

        // Mock bookings data
        const mockBookings = (day: number): Booking[] => {
            if (day % 3 === 0) {
                return [
                    {
                        id: `${day}-1`,
                        tourName: 'Golden Hour Summit',
                        customerName: 'Sarah J.',
                        participants: Math.floor(Math.random() * 6) + 1,
                        amount: 370,
                        time: '06:00 AM',
                        status: 'confirmed'
                    },
                    {
                        id: `${day}-2`,
                        tourName: 'Sunset Lake Trek',
                        customerName: 'Marcus C.',
                        participants: Math.floor(Math.random() * 6) + 1,
                        amount: 320,
                        time: '05:00 PM',
                        status: 'confirmed'
                    }
                ];
            } else if (day % 2 === 0) {
                return [
                    {
                        id: `${day}-1`,
                        tourName: 'Sunrise Photography',
                        customerName: 'Emma R.',
                        participants: Math.floor(Math.random() * 6) + 1,
                        amount: 280,
                        time: '05:30 AM',
                        status: 'confirmed'
                    }
                ];
            }
            return [];
        };

        // Fill in the days
        const firstDayOfWeek = firstDay.getDay();
        for (let i = 0; i < firstDayOfWeek; i++) {
            days.push({
                date: new Date(),
                bookings: [],
                revenue: 0
            });
        }

        for (let day = 1; day <= lastDay.getDate(); day++) {
            const bookings = mockBookings(day);
            const revenue = bookings.reduce((sum, b) => sum + b.amount, 0);
            
            days.push({
                date: new Date(year, month, day),
                bookings,
                revenue
            });
        }

        return days;
    };

    const days = getDaysInMonth(currentMonth);
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    const prevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
        setSelectedDate(null);
    };

    const nextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
        setSelectedDate(null);
    };

    const selectedDayData = days.find(d => 
        selectedDate && d.date.getDate() === selectedDate.getDate() &&
        d.date.getMonth() === selectedDate.getMonth()
    );

    const totalBookings = days.reduce((sum, d) => sum + d.bookings.length, 0);
    const totalRevenue = days.reduce((sum, d) => sum + d.revenue, 0);

    return (
        <div className="space-y-6">
            <GlassCard>
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold mb-1">Booking Calendar</h2>
                        <p className="text-sm text-foreground-secondary">
                            Visual overview of all bookings
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm text-foreground-secondary">This Month</p>
                            <p className="text-2xl font-bold text-success">€{totalRevenue.toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-foreground-secondary">Bookings</p>
                            <p className="text-2xl font-bold">{totalBookings}</p>
                        </div>
                    </div>
                </div>

                {/* Month Navigator */}
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={prevMonth}
                        className="p-2 rounded-lg hover:bg-white/20 transition-colors"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <h3 className="text-xl font-bold">
                        {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                    </h3>
                    <button
                        onClick={nextMonth}
                        className="p-2 rounded-lg hover:bg-white/20 transition-colors"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2 mb-6">
                    {/* Day Headers */}
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="text-center text-sm font-semibold text-foreground-tertiary py-2">
                            {day}
                        </div>
                    ))}
                    
                    {/* Days */}
                    {days.map((day, index) => {
                        if (!day.date || day.date.getMonth() !== currentMonth.getMonth()) {
                            return <div key={index} />;
                        }

                        const isToday = new Date().toDateString() === day.date.toDateString();
                        const isSelected = selectedDate?.toDateString() === day.date.toDateString();
                        const hasBookings = day.bookings.length > 0;

                        return (
                            <motion.button
                                key={index}
                                onClick={() => setSelectedDate(day.date)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`
                                    aspect-square p-2 rounded-lg text-sm font-medium transition-all relative
                                    ${isSelected 
                                        ? 'bg-primary-600 text-white shadow-lg scale-105' 
                                        : hasBookings
                                        ? 'glass-card hover:bg-white/20'
                                        : 'hover:bg-white/10'}
                                    ${isToday ? 'ring-2 ring-warning' : ''}
                                `}
                            >
                                <div>{day.date.getDate()}</div>
                                {hasBookings && (
                                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                                        {day.bookings.slice(0, 3).map((_, i) => (
                                            <div
                                                key={i}
                                                className={`w-1.5 h-1.5 rounded-full ${
                                                    isSelected ? 'bg-white' : 'bg-success'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                )}
                            </motion.button>
                        );
                    })}
                </div>

                {/* Legend */}
                <div className="flex items-center justify-center gap-6 text-xs pt-4 border-t border-white/20 dark:border-gray-800/50">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded ring-2 ring-warning" />
                        <span>Today</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-primary-600" />
                        <span>Selected</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-success" />
                        <span>Has Bookings</span>
                    </div>
                </div>
            </GlassCard>

            {/* Selected Day Details */}
            {selectedDate && selectedDayData && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <GlassCard>
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-bold">
                                    {selectedDate.toLocaleDateString('en-US', { 
                                        weekday: 'long', 
                                        month: 'long', 
                                        day: 'numeric',
                                        year: 'numeric'
                                    })}
                                </h3>
                                <p className="text-sm text-foreground-secondary">
                                    {selectedDayData.bookings.length} bookings • €{selectedDayData.revenue.toLocaleString()}
                                </p>
                            </div>
                        </div>

                        {selectedDayData.bookings.length > 0 ? (
                            <div className="space-y-3">
                                {selectedDayData.bookings.map((booking) => (
                                    <div
                                        key={booking.id}
                                        className="p-4 rounded-lg glass-card hover:bg-white/10 transition-colors"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h4 className="font-bold">{booking.tourName}</h4>
                                                    <Badge className={
                                                        booking.status === 'confirmed' ? 'bg-success text-white' :
                                                        booking.status === 'pending' ? 'bg-warning text-white' :
                                                        booking.status === 'completed' ? 'bg-blue-600 text-white' :
                                                        'bg-error text-white'
                                                    }>
                                                        {booking.status}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-4 text-sm text-foreground-secondary">
                                                    <div className="flex items-center gap-1">
                                                        <Users className="w-4 h-4" />
                                                        <span>{booking.customerName} • {booking.participants} pax</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Clock className="w-4 h-4" />
                                                        <span>{booking.time}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xl font-bold text-success">
                                                    €{booking.amount}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <CalendarIcon className="w-12 h-12 mx-auto text-muted-foreground mb-3 opacity-50" />
                                <p className="text-foreground-secondary">No bookings for this day</p>
                            </div>
                        )}
                    </GlassCard>
                </motion.div>
            )}
        </div>
    );
}

