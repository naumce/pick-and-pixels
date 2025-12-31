'use client';

import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Users, Search, Mail, Phone, Calendar, TrendingUp } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function CustomersPage() {
    const [customers, setCustomers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadCustomers();
    }, []);

    const loadCustomers = async () => {
        try {
            const { data, error } = await supabase
                .from('customers')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setCustomers(data || []);
        } catch (error) {
            console.error('Error loading customers:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredCustomers = customers.filter(customer =>
        `${customer.first_name} ${customer.last_name} ${customer.email}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    const getSegmentColor = (segment: string) => {
        switch (segment) {
            case 'VIP': return 'bg-purple-500/20 text-purple-600 dark:text-purple-400';
            case 'regular': return 'bg-blue-500/20 text-blue-600 dark:text-blue-400';
            default: return 'bg-gray-500/20 text-gray-600 dark:text-gray-400';
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold gradient-text">Customers</h1>
                    <p className="text-foreground-secondary">Manage your customer relationships</p>
                </div>
                <GlassCard padding="sm">
                    <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-primary-600" />
                        <span className="text-2xl font-bold">{customers.length}</span>
                        <span className="text-sm text-foreground-secondary">Total</span>
                    </div>
                </GlassCard>
            </div>

            {/* Search */}
            <GlassCard>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-secondary" />
                    <Input
                        type="text"
                        placeholder="Search customers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 glass-card"
                    />
                </div>
            </GlassCard>

            {/* Customers Grid */}
            {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <GlassCard key={i} className="animate-pulse">
                            <div className="h-24 bg-muted rounded" />
                        </GlassCard>
                    ))}
                </div>
            ) : filteredCustomers.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCustomers.map((customer) => (
                        <GlassCard key={customer.id} variant="interactive">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="font-bold text-lg">
                                        {customer.first_name} {customer.last_name}
                                    </h3>
                                    {customer.customer_segment && (
                                        <Badge className={getSegmentColor(customer.customer_segment)}>
                                            {customer.customer_segment}
                                        </Badge>
                                    )}
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-foreground-secondary">Lifetime</p>
                                    <p className="font-bold text-lg">
                                        €{(customer.lifetime_value / 100).toFixed(0)}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-2 text-foreground-secondary">
                                    <Mail className="w-4 h-4" />
                                    <span className="truncate">{customer.email}</span>
                                </div>
                                {customer.phone && (
                                    <div className="flex items-center gap-2 text-foreground-secondary">
                                        <Phone className="w-4 h-4" />
                                        <span>{customer.phone}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-2 text-foreground-secondary">
                                    <Calendar className="w-4 h-4" />
                                    <span>{customer.lifetime_bookings || 0} bookings</span>
                                </div>
                            </div>

                            {customer.last_booking_at && (
                                <div className="mt-4 pt-4 border-t border-white/20 dark:border-gray-800/50 text-xs text-foreground-secondary">
                                    Last booking: {new Date(customer.last_booking_at).toLocaleDateString()}
                                </div>
                            )}
                        </GlassCard>
                    ))}
                </div>
            ) : (
                <GlassCard>
                    <div className="text-center py-12">
                        <Users className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                        <p className="text-foreground-secondary">No customers found</p>
                    </div>
                </GlassCard>
            )}
        </div>
    );
}

