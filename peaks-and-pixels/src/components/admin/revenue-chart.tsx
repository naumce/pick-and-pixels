'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { TrendingUp, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

export function RevenueChart() {
    const [period, setPeriod] = useState<'week' | 'month' | 'year'>('month');

    const weekData = [
        { label: 'Mon', value: 1200, bookings: 4 },
        { label: 'Tue', value: 1800, bookings: 6 },
        { label: 'Wed', value: 2400, bookings: 8 },
        { label: 'Thu', value: 1600, bookings: 5 },
        { label: 'Fri', value: 3200, bookings: 11 },
        { label: 'Sat', value: 4100, bookings: 14 },
        { label: 'Sun', value: 3500, bookings: 12 }
    ];

    const monthData = [
        { label: 'Week 1', value: 8900, bookings: 28 },
        { label: 'Week 2', value: 12400, bookings: 39 },
        { label: 'Week 3', value: 15200, bookings: 48 },
        { label: 'Week 4', value: 9390, bookings: 31 }
    ];

    const yearData = [
        { label: 'Jan', value: 32000, bookings: 98 },
        { label: 'Feb', value: 28000, bookings: 86 },
        { label: 'Mar', value: 38000, bookings: 112 },
        { label: 'Apr', value: 42000, bookings: 128 },
        { label: 'May', value: 48000, bookings: 145 },
        { label: 'Jun', value: 55000, bookings: 167 }
    ];

    const data = period === 'week' ? weekData : period === 'month' ? monthData : yearData;
    const maxValue = Math.max(...data.map(d => d.value));
    const totalRevenue = data.reduce((sum, d) => sum + d.value, 0);
    const totalBookings = data.reduce((sum, d) => sum + d.bookings, 0);

    return (
        <GlassCard>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-bold mb-1">Revenue Overview</h3>
                    <p className="text-sm text-foreground-secondary">Track your earnings</p>
                </div>
                <div className="flex gap-2">
                    {(['week', 'month', 'year'] as const).map((p) => (
                        <button
                            key={p}
                            onClick={() => setPeriod(p)}
                            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                                period === p
                                    ? 'bg-primary-600 text-white'
                                    : 'glass-card hover:bg-white/20'
                            }`}
                        >
                            {p.charAt(0).toUpperCase() + p.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-lg glass-card">
                    <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-success" />
                        <span className="text-sm text-foreground-secondary">Total Revenue</span>
                    </div>
                    <p className="text-2xl font-bold text-success">€{totalRevenue.toLocaleString()}</p>
                </div>
                <div className="p-4 rounded-lg glass-card">
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-primary-600" />
                        <span className="text-sm text-foreground-secondary">Total Bookings</span>
                    </div>
                    <p className="text-2xl font-bold">{totalBookings}</p>
                </div>
            </div>

            {/* Chart */}
            <div className="relative h-64">
                <div className="absolute inset-0 flex items-end justify-between gap-2">
                    {data.map((item, index) => {
                        const height = (item.value / maxValue) * 100;
                        
                        return (
                            <motion.div
                                key={item.label}
                                initial={{ height: 0 }}
                                animate={{ height: `${height}%` }}
                                transition={{ delay: index * 0.1, type: 'spring', damping: 20 }}
                                className="flex-1 relative group cursor-pointer"
                            >
                                <div className="h-full bg-gradient-to-t from-primary-600 to-purple-600 rounded-t-lg hover:from-primary-500 hover:to-purple-500 transition-colors" />
                                
                                {/* Tooltip */}
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                    <div className="glass-card rounded-lg p-3 shadow-2xl whitespace-nowrap">
                                        <p className="font-bold text-sm">€{item.value.toLocaleString()}</p>
                                        <p className="text-xs text-foreground-secondary">{item.bookings} bookings</p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Labels */}
            <div className="flex items-center justify-between mt-4 px-1">
                {data.map((item) => (
                    <div key={item.label} className="flex-1 text-center">
                        <span className="text-xs text-foreground-tertiary">{item.label}</span>
                    </div>
                ))}
            </div>

            {/* Growth Indicator */}
            <div className="mt-6 p-4 rounded-lg bg-success/10 border border-success/20">
                <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-success" />
                    <div>
                        <p className="font-bold text-success">+24% Growth</p>
                        <p className="text-xs text-foreground-secondary">Compared to previous {period}</p>
                    </div>
                </div>
            </div>
        </GlassCard>
    );
}

