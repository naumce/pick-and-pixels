'use client';

import { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Mail, Phone, MapPin, Calendar, Star, Eye, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    location: string;
    totalBookings: number;
    totalSpent: number;
    lastBooking: string;
    joinDate: string;
    status: 'active' | 'inactive' | 'vip';
    rating: number;
}

export function CustomerTable() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState<'name' | 'bookings' | 'spent'>('bookings');

    useEffect(() => {
        loadCustomers();
    }, []);

    const loadCustomers = async () => {
        // Mock data - replace with API call
        setTimeout(() => {
            setCustomers([
                {
                    id: '1',
                    name: 'Sarah Johnson',
                    email: 'sarah.j@example.com',
                    phone: '+389 70 123 456',
                    location: 'Skopje, MK',
                    totalBookings: 8,
                    totalSpent: 2960,
                    lastBooking: '2 days ago',
                    joinDate: '2024-01-15',
                    status: 'vip',
                    rating: 5
                },
                {
                    id: '2',
                    name: 'Marcus Chen',
                    email: 'marcus.chen@example.com',
                    phone: '+389 70 234 567',
                    location: 'Ohrid, MK',
                    totalBookings: 5,
                    totalSpent: 1850,
                    lastBooking: '1 week ago',
                    joinDate: '2024-03-20',
                    status: 'active',
                    rating: 4.8
                },
                {
                    id: '3',
                    name: 'Emma Rodriguez',
                    email: 'emma.r@example.com',
                    phone: '+389 70 345 678',
                    location: 'Bitola, MK',
                    totalBookings: 3,
                    totalSpent: 1110,
                    lastBooking: '2 weeks ago',
                    joinDate: '2024-05-10',
                    status: 'active',
                    rating: 4.9
                },
                {
                    id: '4',
                    name: 'David Kim',
                    email: 'david.kim@example.com',
                    phone: '+389 70 456 789',
                    location: 'Struga, MK',
                    totalBookings: 12,
                    totalSpent: 4440,
                    lastBooking: 'Yesterday',
                    joinDate: '2023-11-05',
                    status: 'vip',
                    rating: 5
                }
            ]);
            setLoading(false);
        }, 1000);
    };

    const filteredCustomers = customers
        .filter(c => 
            c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.location.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => {
            if (sortBy === 'name') return a.name.localeCompare(b.name);
            if (sortBy === 'bookings') return b.totalBookings - a.totalBookings;
            if (sortBy === 'spent') return b.totalSpent - a.totalSpent;
            return 0;
        });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold mb-1">Customer Management</h2>
                    <p className="text-sm text-foreground-secondary">
                        {filteredCustomers.length} customers • {customers.filter(c => c.status === 'vip').length} VIP
                    </p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary" />
                        <Input
                            type="text"
                            placeholder="Search customers..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 w-64 bg-white dark:bg-gray-800"
                        />
                    </div>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                    >
                        <option value="bookings">Sort by Bookings</option>
                        <option value="spent">Sort by Revenue</option>
                        <option value="name">Sort by Name</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <GlassCard padding="none">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/20 dark:border-gray-800/50">
                                <th className="text-left p-4 text-sm font-semibold">Customer</th>
                                <th className="text-left p-4 text-sm font-semibold">Contact</th>
                                <th className="text-left p-4 text-sm font-semibold">Activity</th>
                                <th className="text-left p-4 text-sm font-semibold">Revenue</th>
                                <th className="text-left p-4 text-sm font-semibold">Status</th>
                                <th className="text-right p-4 text-sm font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                [...Array(4)].map((_, i) => (
                                    <tr key={i} className="border-b border-white/10 dark:border-gray-800/30">
                                        <td colSpan={6} className="p-4">
                                            <div className="h-16 bg-muted rounded animate-pulse" />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                filteredCustomers.map((customer, index) => (
                                    <motion.tr
                                        key={customer.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="border-b border-white/10 dark:border-gray-800/30 hover:bg-white/5 transition-colors"
                                    >
                                        {/* Customer Info */}
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center text-white font-bold">
                                                    {customer.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-semibold">{customer.name}</p>
                                                    <div className="flex items-center gap-1 mt-1">
                                                        <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                                                        <span className="text-xs text-foreground-tertiary">
                                                            {customer.rating}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Contact */}
                                        <td className="p-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-sm">
                                                    <Mail className="w-3 h-3 text-foreground-tertiary" />
                                                    <span className="text-foreground-secondary">{customer.email}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm">
                                                    <MapPin className="w-3 h-3 text-foreground-tertiary" />
                                                    <span className="text-foreground-secondary">{customer.location}</span>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Activity */}
                                        <td className="p-4">
                                            <div className="space-y-1">
                                                <p className="text-sm font-semibold">{customer.totalBookings} bookings</p>
                                                <p className="text-xs text-foreground-tertiary">
                                                    Last: {customer.lastBooking}
                                                </p>
                                            </div>
                                        </td>

                                        {/* Revenue */}
                                        <td className="p-4">
                                            <p className="text-lg font-bold text-success">
                                                €{customer.totalSpent.toLocaleString()}
                                            </p>
                                        </td>

                                        {/* Status */}
                                        <td className="p-4">
                                            <Badge className={
                                                customer.status === 'vip' 
                                                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white'
                                                    : 'bg-success text-white'
                                            }>
                                                {customer.status === 'vip' ? '⭐ VIP' : 'Active'}
                                            </Badge>
                                        </td>

                                        {/* Actions */}
                                        <td className="p-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                                                    <Mail className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </GlassCard>

            {/* Summary Stats */}
            <div className="grid md:grid-cols-4 gap-4">
                <GlassCard>
                    <p className="text-sm text-foreground-secondary mb-1">Total Customers</p>
                    <p className="text-3xl font-bold">{customers.length}</p>
                </GlassCard>
                <GlassCard>
                    <p className="text-sm text-foreground-secondary mb-1">VIP Customers</p>
                    <p className="text-3xl font-bold text-warning">
                        {customers.filter(c => c.status === 'vip').length}
                    </p>
                </GlassCard>
                <GlassCard>
                    <p className="text-sm text-foreground-secondary mb-1">Total Revenue</p>
                    <p className="text-3xl font-bold text-success">
                        €{customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}
                    </p>
                </GlassCard>
                <GlassCard>
                    <p className="text-sm text-foreground-secondary mb-1">Avg Bookings/Customer</p>
                    <p className="text-3xl font-bold">
                        {(customers.reduce((sum, c) => sum + c.totalBookings, 0) / customers.length).toFixed(1)}
                    </p>
                </GlassCard>
            </div>
        </div>
    );
}

