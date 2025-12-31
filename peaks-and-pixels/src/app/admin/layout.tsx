'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { Mountain, LayoutDashboard, MapPin, Calendar, Users, Settings, LogOut, Menu, X, Sparkles, BarChart3 } from 'lucide-react';
import { GradientButton } from '@/components/ui/gradient-button';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        checkAuth();
        
        // Listen for auth state changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === 'SIGNED_OUT' || !session) {
                router.push('/login');
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [router]);

    const checkAuth = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
            router.push('/login');
            return;
        }
        setLoading(false);
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Loading...</div>
            </div>
        );
    }

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
        { icon: MapPin, label: 'Tours', href: '/admin/tours' },
        { icon: Calendar, label: 'Bookings', href: '/admin/bookings' },
        { icon: Sparkles, label: '🏔️ Content Hub', href: '/admin/content', highlight: true },
        { icon: BarChart3, label: 'Analytics', href: '/admin/analytics' },
        { icon: Users, label: 'Customers', href: '/admin/customers' },
        { icon: Settings, label: 'Settings', href: '/admin/settings' },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border">
                <div className="px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href="/admin" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                            <Mountain className="w-6 h-6 text-primary" />
                            <div>
                                <h1 className="font-bold gradient-text">Peaks & Pixels</h1>
                                <p className="text-xs text-foreground-secondary">Operator Dashboard</p>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => {
                                const handleNavClick = (e: React.MouseEvent) => {
                                    e.preventDefault();
                                    if (window.location.pathname === item.href) return;
                                    router.push(item.href);
                                };
                                
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={handleNavClick}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                                            item.highlight 
                                                ? 'bg-gradient-to-r from-primary/20 to-accent/20 hover:from-primary/30 hover:to-accent/30 font-semibold text-foreground' 
                                                : 'hover:bg-background-elevated text-foreground-secondary hover:text-foreground'
                                        }`}
                                    >
                                        <item.icon className={`w-4 h-4 ${item.highlight ? 'text-accent' : ''}`} />
                                        <span className="text-sm font-medium">{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Logout Button */}
                        <div className="hidden md:block">
                            <GradientButton onClick={handleLogout} size="sm" gradient="sunset">
                                <LogOut className="w-4 h-4" />
                                Logout
                            </GradientButton>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="md:hidden py-4 space-y-2">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="flex items-center gap-2 px-4 py-3 rounded-lg hover:bg-background-elevated transition-colors text-foreground-secondary hover:text-foreground"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <item.icon className="w-4 h-4" />
                                    <span className="text-sm font-medium">{item.label}</span>
                                </Link>
                            ))}
                            <div className="pt-2">
                                <GradientButton onClick={handleLogout} size="sm" gradient="sunset" className="w-full">
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </GradientButton>
                            </div>
                        </div>
                    )}
                </div>
            </header>

            {/* Main Content */}
            <main className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
