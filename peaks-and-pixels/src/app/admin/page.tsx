'use client';

import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { WeatherWidget } from '@/components/weather-widget';
import { AnalyticsDashboard } from '@/components/admin/analytics-dashboard';
import { RevenueChart } from '@/components/admin/revenue-chart';
import { CustomerTable } from '@/components/admin/customer-table';
import Link from 'next/link';
import {
  Calendar,
  Users,
  DollarSign,
  Star,
  Mountain,
  Plus,
  TrendingUp,
  Zap,
  Activity,
  Sparkles
} from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const quickActions = [
    { icon: Plus, label: 'Create Tour', href: '/admin/tours/new', gradient: 'purple' as const, description: 'Launch new adventure' },
    { icon: Mountain, label: 'Manage Tours', href: '/admin/tours', gradient: 'ocean' as const, description: 'Edit existing tours' },
    { icon: Calendar, label: 'View Bookings', href: '/admin/bookings', gradient: 'primary' as const, description: 'Track reservations' },
    { icon: Activity, label: '🏔️ Content Hub', href: '/admin/content', gradient: 'sunset' as const, description: 'Marketing machine' },
  ];

  return (
    <div className="space-y-8">
      {/* Epic Welcome Header */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-8 h-8 text-warning animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">🏔️ Expedition Command</h2>
          </div>
          <p className="text-xl text-foreground-secondary">
            Real-time control of your mountain marketing machine 🚀
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => (
          <Link key={action.href} href={action.href}>
            <GlassCard 
              variant="interactive" 
              className="text-center h-full group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-6">
                <div className="mb-4 inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:scale-110 transition-transform">
                  <action.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-1 text-foreground">{action.label}</h3>
                <p className="text-sm text-foreground-tertiary">{action.description}</p>
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>

      {/* Analytics Dashboard */}
      <AnalyticsDashboard />

      {/* Revenue Chart & Weather */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <WeatherWidget />
        </div>
      </div>

      {/* Customer Management */}
      <CustomerTable />

      {/* Recent Bookings */}
      <GlassCard>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold">Recent Bookings</h3>
          <Link href="/admin/bookings">
            <GradientButton size="sm" gradient="primary">
              View All
            </GradientButton>
          </Link>
        </div>
        
        {stats?.recentBookings?.length > 0 ? (
          <div className="space-y-3">
            {stats.recentBookings.map((booking: any) => (
              <div
                key={booking.id}
                className="flex items-center justify-between p-4 rounded-xl glass-card hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
                    {booking.customers?.first_name?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {booking.customers?.first_name} {booking.customers?.last_name}
                    </p>
                    <p className="text-sm text-foreground-secondary">
                      {booking.tour_instances?.tours?.name}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-xl text-success">
                    €{(booking.total_amount / 100).toFixed(2)}
                  </p>
                  <p className="text-sm">
                    <span className="px-3 py-1 rounded-full bg-success/20 text-success text-xs font-medium">
                      {booking.status}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Calendar className="w-20 h-20 mx-auto text-muted-foreground mb-4 opacity-50" />
            <h4 className="text-xl font-bold mb-2 text-foreground">No bookings yet</h4>
            <p className="text-foreground-secondary mb-6">
              Create your first tour to start accepting bookings
            </p>
            <Link href="/admin/tours/new">
              <GradientButton size="lg" gradient="purple">
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Tour
              </GradientButton>
            </Link>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
