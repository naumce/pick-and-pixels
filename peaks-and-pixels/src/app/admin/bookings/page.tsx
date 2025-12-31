'use client';

import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Calendar, Search, Users, Mail, Phone, MapPin, DollarSign } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function BookingsPage() {
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        loadBookings();
    }, []);

    const loadBookings = async () => {
        try {
            const { data, error } = await supabase
                .from('bookings')
                .select(`
                    *,
                    customer:customers(*),
                    tour_instance:tour_instances(
                        *,
                        tour:tours(*)
                    )
                `)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setBookings(data || []);
        } catch (error) {
            console.error('Error loading bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredBookings = bookings.filter(booking => {
        const matchesSearch = booking.booking_reference?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.lead_participant_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.lead_participant_email?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = statusFilter === 'all' || booking.booking_status === statusFilter;
        
        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'confirmed': return 'bg-success/20 text-success';
            case 'pending': return 'bg-warning/20 text-warning';
            case 'cancelled': return 'bg-error/20 text-error';
            case 'completed': return 'bg-blue-500/20 text-blue-600 dark:text-blue-400';
            default: return 'bg-gray-500/20 text-gray-600 dark:text-gray-400';
        }
    };

    const stats = {
        total: bookings.length,
        confirmed: bookings.filter(b => b.booking_status === 'confirmed').length,
        pending: bookings.filter(b => b.booking_status === 'pending').length,
        revenue: bookings.reduce((sum, b) => sum + (b.total_amount || 0), 0)
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold gradient-text">Bookings</h1>
                    <p className="text-foreground-secondary">Manage all tour bookings</p>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <GlassCard padding="sm">
                    <p className="text-sm text-foreground-secondary mb-1">Total</p>
                    <p className="text-2xl font-bold">{stats.total}</p>
                </GlassCard>
                <GlassCard padding="sm">
                    <p className="text-sm text-foreground-secondary mb-1">Confirmed</p>
                    <p className="text-2xl font-bold text-success">{stats.confirmed}</p>
                </GlassCard>
                <GlassCard padding="sm">
                    <p className="text-sm text-foreground-secondary mb-1">Pending</p>
                    <p className="text-2xl font-bold text-warning">{stats.pending}</p>
                </GlassCard>
                <GlassCard padding="sm">
                    <p className="text-sm text-foreground-secondary mb-1">Revenue</p>
                    <p className="text-2xl font-bold">€{(stats.revenue / 100).toFixed(0)}</p>
                </GlassCard>
            </div>

            {/* Filters */}
            <GlassCard>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-secondary" />
                        <Input
                            type="text"
                            placeholder="Search by reference, name, or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 glass-card"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 rounded-lg glass-card"
                    >
                        <option value="all">All Status</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="pending">Pending</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
            </GlassCard>

            {/* Bookings List */}
            {loading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <GlassCard key={i} className="animate-pulse">
                            <div className="h-24 bg-muted rounded" />
                        </GlassCard>
                    ))}
                </div>
            ) : filteredBookings.length > 0 ? (
                <div className="space-y-4">
                    {filteredBookings.map((booking) => (
                        <GlassCard key={booking.id} variant="interactive">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="font-bold text-lg">{booking.lead_participant_name}</h3>
                                        <Badge className={getStatusColor(booking.booking_status)}>
                                            {booking.booking_status}
                                        </Badge>
                                    </div>
                                    
                                    <div className="grid md:grid-cols-2 gap-2 text-sm text-foreground-secondary">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4" />
                                            <span>{booking.tour_instance?.tour?.name || 'Tour'}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Mail className="w-4 h-4" />
                                            <span className="truncate">{booking.lead_participant_email}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Users className="w-4 h-4" />
                                            <span>{booking.participant_count} participant(s)</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4" />
                                            <span>{new Date(booking.created_at).toLocaleDateString()}</span>
                                        </div>
                                    </div>

                                    <div className="mt-2 text-xs text-foreground-tertiary">
                                        Ref: {booking.booking_reference}
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="text-2xl font-bold">
                                        €{(booking.total_amount / 100).toFixed(2)}
                                    </p>
                                    <p className="text-sm text-foreground-secondary">
                                        {booking.payment_status}
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            ) : (
                <GlassCard>
                    <div className="text-center py-12">
                        <Calendar className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                        <p className="text-foreground-secondary">No bookings found</p>
                    </div>
                </GlassCard>
            )}
        </div>
    );
}
