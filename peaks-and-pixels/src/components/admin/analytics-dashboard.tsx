'use client';

import { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { TrendingUp, TrendingDown, Users, DollarSign, Calendar, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function AnalyticsDashboard() {
    const [timeRange, setTimeRange] = useState('7d');

    // Mock data - in production, fetch from API
    const stats = {
        revenue: {
            current: 45280,
            previous: 38950,
            change: 16.2
        },
        bookings: {
            current: 127,
            previous: 98,
            change: 29.6
        },
        customers: {
            current: 89,
            previous: 73,
            change: 21.9
        },
        avgBooking: {
            current: 356,
            previous: 397,
            change: -10.3
        }
    };

    const revenueData = [
        { date: 'Mon', revenue: 4200, bookings: 12 },
        { date: 'Tue', revenue: 5800, bookings: 18 },
        { date: 'Wed', revenue: 6500, bookings: 21 },
        { date: 'Thu', revenue: 7200, bookings: 24 },
        { date: 'Fri', revenue: 8900, bookings: 28 },
        { date: 'Sat', revenue: 9800, bookings: 32 },
        { date: 'Sun', revenue: 8100, bookings: 26 }
    ];

    const tourPerformance = [
        { name: 'Sunrise Peak', bookings: 45, revenue: 18900, rating: 4.9 },
        { name: 'Golden Valley', bookings: 38, revenue: 15200, rating: 4.8 },
        { name: 'Mountain Quest', bookings: 32, revenue: 19200, rating: 5.0 },
        { name: 'Lake Photography', bookings: 28, revenue: 11200, rating: 4.7 }
    ];

    const customerSegments = [
        { name: 'New', value: 45, color: '#3b82f6' },
        { name: 'Returning', value: 30, color: '#10b981' },
        { name: 'VIP', value: 14, color: '#f59e0b' }
    ];

    return (
        <div className="space-y-6">
            {/* Time Range Selector */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold gradient-text">Analytics Overview</h2>
                    <p className="text-foreground-secondary">Real-time business insights</p>
                </div>
                <div className="flex gap-2">
                    {['24h', '7d', '30d', '90d'].map(range => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                timeRange === range
                                    ? 'bg-primary-600 text-white shadow-lg'
                                    : 'glass-card hover:bg-white/20'
                            }`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Revenue */}
                <GlassCard className="relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-transparent rounded-full blur-3xl" />
                    <div className="relative">
                        <div className="flex items-center justify-between mb-2">
                            <DollarSign className="w-8 h-8 text-success" />
                            <div className={`flex items-center gap-1 text-sm font-medium ${stats.revenue.change > 0 ? 'text-success' : 'text-error'}`}>
                                {stats.revenue.change > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                {Math.abs(stats.revenue.change)}%
                            </div>
                        </div>
                        <h3 className="text-foreground-secondary text-sm mb-1">Total Revenue</h3>
                        <p className="text-3xl font-bold mb-1">
                            €<AnimatedCounter value={stats.revenue.current} />
                        </p>
                        <p className="text-xs text-foreground-tertiary">vs €{stats.revenue.previous.toLocaleString()} last period</p>
                    </div>
                </GlassCard>

                {/* Bookings */}
                <GlassCard className="relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-3xl" />
                    <div className="relative">
                        <div className="flex items-center justify-between mb-2">
                            <Calendar className="w-8 h-8 text-primary-600" />
                            <div className={`flex items-center gap-1 text-sm font-medium ${stats.bookings.change > 0 ? 'text-success' : 'text-error'}`}>
                                {stats.bookings.change > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                {Math.abs(stats.bookings.change)}%
                            </div>
                        </div>
                        <h3 className="text-foreground-secondary text-sm mb-1">Total Bookings</h3>
                        <p className="text-3xl font-bold mb-1">
                            <AnimatedCounter value={stats.bookings.current} />
                        </p>
                        <p className="text-xs text-foreground-tertiary">vs {stats.bookings.previous} last period</p>
                    </div>
                </GlassCard>

                {/* Customers */}
                <GlassCard className="relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-3xl" />
                    <div className="relative">
                        <div className="flex items-center justify-between mb-2">
                            <Users className="w-8 h-8 text-purple-600" />
                            <div className={`flex items-center gap-1 text-sm font-medium ${stats.customers.change > 0 ? 'text-success' : 'text-error'}`}>
                                {stats.customers.change > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                {Math.abs(stats.customers.change)}%
                            </div>
                        </div>
                        <h3 className="text-foreground-secondary text-sm mb-1">New Customers</h3>
                        <p className="text-3xl font-bold mb-1">
                            <AnimatedCounter value={stats.customers.current} />
                        </p>
                        <p className="text-xs text-foreground-tertiary">vs {stats.customers.previous} last period</p>
                    </div>
                </GlassCard>

                {/* Avg Booking Value */}
                <GlassCard className="relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-transparent rounded-full blur-3xl" />
                    <div className="relative">
                        <div className="flex items-center justify-between mb-2">
                            <Target className="w-8 h-8 text-orange-600" />
                            <div className={`flex items-center gap-1 text-sm font-medium ${stats.avgBooking.change > 0 ? 'text-success' : 'text-error'}`}>
                                {stats.avgBooking.change > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                {Math.abs(stats.avgBooking.change)}%
                            </div>
                        </div>
                        <h3 className="text-foreground-secondary text-sm mb-1">Avg Booking Value</h3>
                        <p className="text-3xl font-bold mb-1">
                            €<AnimatedCounter value={stats.avgBooking.current} />
                        </p>
                        <p className="text-xs text-foreground-tertiary">vs €{stats.avgBooking.previous} last period</p>
                    </div>
                </GlassCard>
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Revenue Trend */}
                <GlassCard className="lg:col-span-2">
                    <h3 className="text-xl font-bold mb-4">Revenue & Bookings Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={revenueData}>
                            <defs>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                            <XAxis dataKey="date" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip 
                                contentStyle={{ 
                                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    borderRadius: '8px',
                                    backdropFilter: 'blur(10px)'
                                }}
                            />
                            <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
                            <Line type="monotone" dataKey="bookings" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </GlassCard>

                {/* Customer Segments */}
                <GlassCard>
                    <h3 className="text-xl font-bold mb-4">Customer Segments</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={customerSegments}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {customerSegments.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip 
                                contentStyle={{ 
                                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    borderRadius: '8px'
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-4">
                        {customerSegments.map((segment, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: segment.color }} />
                                    <span className="text-sm">{segment.name}</span>
                                </div>
                                <span className="font-bold">{segment.value}%</span>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </div>

            {/* Tour Performance */}
            <GlassCard>
                <h3 className="text-xl font-bold mb-4">Top Performing Tours</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={tourPerformance}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                        <XAxis dataKey="name" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip 
                            contentStyle={{ 
                                backgroundColor: 'rgba(17, 24, 39, 0.95)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '8px',
                                backdropFilter: 'blur(10px)'
                            }}
                        />
                        <Bar dataKey="bookings" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                        <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </GlassCard>
        </div>
    );
}
