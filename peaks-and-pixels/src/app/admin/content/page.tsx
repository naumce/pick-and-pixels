'use client';

import Link from 'next/link';
import { 
    Image as ImageIcon, 
    Video, 
    Upload, 
    Sparkles, 
    TrendingUp,
    Users,
    Eye,
    Heart,
    Share2,
    Calendar
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContentDashboard() {
    const stats = [
        { label: 'Total Media', value: '1,247', icon: ImageIcon, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/30' },
        { label: 'Reels Generated', value: '43', icon: Video, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-950/30' },
        { label: 'Total Views', value: '127K', icon: Eye, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-950/30' },
        { label: 'Engagement Rate', value: '8.4%', icon: Heart, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-950/30' },
    ];

    const quickActions = [
        {
            title: '📸 Expedition Archive',
            desc: 'Browse 1,247 moments from the mountains',
            icon: ImageIcon,
            href: '/admin/content/library',
            gradient: 'from-blue-600 to-blue-400',
            iconBg: 'bg-blue-50 dark:bg-blue-950/30',
            iconColor: 'text-blue-600',
        },
        {
            title: '🎬 Reel Creator',
            desc: 'AI-powered video from summit to sunrise',
            icon: Sparkles,
            href: '/admin/content/reels/new',
            gradient: 'from-purple-600 to-pink-400',
            iconBg: 'bg-purple-50 dark:bg-purple-950/30',
            iconColor: 'text-purple-600',
        },
        {
            title: '⛰️ Upload Adventure',
            desc: 'Add photos fresh from the trail with AI tags',
            icon: Upload,
            href: '/admin/content/upload',
            gradient: 'from-green-600 to-emerald-400',
            iconBg: 'bg-green-50 dark:bg-green-950/30',
            iconColor: 'text-green-600',
        },
        {
            title: '📊 Impact Metrics',
            desc: 'Track engagement from peaks to social',
            icon: TrendingUp,
            href: '/admin/analytics',
            gradient: 'from-orange-600 to-yellow-400',
            iconBg: 'bg-orange-50 dark:bg-orange-950/30',
            iconColor: 'text-orange-600',
        },
    ];

    const recentActivity = [
        { type: 'upload', text: '🏔️ 24 summit photos from Jablanica Peak (2,465m)', time: '2 hours ago', icon: Upload },
        { type: 'reel', text: '🎬 "Summit Victory" reel generated - 2:15 of pure triumph', time: '4 hours ago', icon: Video },
        { type: 'engagement', text: '📈 Sunrise post reached 1,200 views (87% engagement)', time: '6 hours ago', icon: Eye },
        { type: 'share', text: '⚡ Reel shared 47 times - going viral on Instagram', time: '1 day ago', icon: Share2 },
    ];

    return (
        <div className="min-h-screen bg-background">
                {/* Hero Header */}
                <section className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 dark:from-primary/20 dark:via-accent/10 dark:to-primary/20 border-b border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h1 className="text-4xl font-bold gradient-text mb-2">
                                    🏔️ Expedition Command Center
                                </h1>
                                <p className="text-foreground-secondary text-lg">
                                    Your AI-powered content creation hub. Every summit documented, every moment shared, every story told.
                                </p>
                            </div>
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', stiffness: 200 }}
                            >
                                <Sparkles className="w-16 h-16 text-accent" />
                            </motion.div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        className="glass-card rounded-xl p-6"
                                    >
                                        <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                                            <Icon className={`w-5 h-5 ${stat.color}`} />
                                        </div>
                                        <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                                        <div className="text-sm text-foreground-secondary">{stat.label}</div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Quick Actions - Main Column */}
                        <div className="lg:col-span-2 space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold text-foreground mb-6">Quick Actions</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {quickActions.map((action, index) => {
                                        const Icon = action.icon;
                                        return (
                                            <motion.div
                                                key={action.title}
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                            >
                                                <Link
                                                    href={action.href}
                                                    className="block glass-card rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all group"
                                                >
                                                    <div className={`w-14 h-14 rounded-xl ${action.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                                        <Icon className={`w-7 h-7 ${action.iconColor}`} />
                                                    </div>
                                                    <h3 className="text-xl font-bold text-foreground mb-2">
                                                        {action.title}
                                                    </h3>
                                                    <p className="text-foreground-secondary">
                                                        {action.desc}
                                                    </p>
                                                    <div className={`mt-4 text-sm font-semibold bg-gradient-to-r ${action.gradient} bg-clip-text text-transparent`}>
                                                        Get started →
                                                    </div>
                                                </Link>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Recent Reels */}
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-2xl font-bold text-foreground">Recent Reels</h2>
                                    <Link href="/admin/content/reels" className="text-sm font-medium text-primary hover:underline">
                                        View all
                                    </Link>
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="glass-card rounded-xl overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
                                            <div className="aspect-[9/16] bg-background-elevated relative">
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <Video className="w-12 h-12 text-foreground-tertiary group-hover:text-primary transition-colors" />
                                                </div>
                                                {/* Play button overlay */}
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                                                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="p-3">
                                                <div className="text-sm font-medium text-foreground mb-1">Reel #{i}</div>
                                                <div className="text-xs text-foreground-secondary">2.3K views</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Recent Activity */}
                            <div className="glass-card rounded-2xl p-6">
                                <h3 className="text-lg font-bold text-foreground mb-4">Recent Activity</h3>
                                <div className="space-y-4">
                                    {recentActivity.map((activity, index) => {
                                        const Icon = activity.icon;
                                        return (
                                            <div key={index} className="flex gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-background-elevated flex items-center justify-center flex-shrink-0">
                                                    <Icon className="w-4 h-4 text-primary" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm text-foreground">{activity.text}</p>
                                                    <p className="text-xs text-foreground-tertiary mt-1">{activity.time}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Tips & Tricks */}
                            <div className="glass-card rounded-2xl p-6 bg-accent/5">
                                <h3 className="text-lg font-bold text-foreground mb-4">💡 Pro Tips</h3>
                                <ul className="space-y-3 text-sm text-foreground-secondary">
                                    <li>• Upload photos right after tours for max engagement</li>
                                    <li>• Use AI auto-tagging to organize your library</li>
                                    <li>• Create reels weekly to maintain visibility</li>
                                    <li>• Best times to post: 7-9 AM and 6-8 PM</li>
                                </ul>
                            </div>

                            {/* Quick Upload */}
                            <Link href="/admin/content/upload" className="block glass-card rounded-2xl p-6 bg-gradient-to-br from-primary/10 to-accent/10 hover:shadow-lg transition-shadow group">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Upload className="w-6 h-6 text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-bold text-foreground">Quick Upload</div>
                                        <div className="text-xs text-foreground-secondary">Drag & drop anywhere</div>
                                    </div>
                                </div>
                                <div className="text-xs text-primary font-semibold">
                                    Drop files or click to browse →
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
        </div>
    );
}

