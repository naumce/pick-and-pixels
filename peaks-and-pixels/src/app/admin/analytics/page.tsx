'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, Users, Eye, Heart, Video, Image as ImageIcon, Mountain, ArrowUp, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AnalyticsPage() {
    const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
    const [stats, setStats] = useState({
        totalViews: 127453,
        totalLikes: 8934,
        totalComments: 1247,
        totalShares: 456,
        totalMedia: 1247,
        totalReels: 43,
        totalStories: 28,
        avgEngagement: 8.4,
        topPost: 'Jablanica Summit Victory',
        topReel: 'Sunrise Magic - Golem Korab',
    });

    const metrics = [
        {
            label: 'Total Views',
            value: stats.totalViews.toLocaleString(),
            change: '+23.5%',
            trend: 'up',
            icon: Eye,
            color: 'text-blue-600',
            bg: 'bg-blue-50 dark:bg-blue-950/30',
        },
        {
            label: 'Engagement Rate',
            value: `${stats.avgEngagement}%`,
            change: '+2.1%',
            trend: 'up',
            icon: Heart,
            color: 'text-red-600',
            bg: 'bg-red-50 dark:bg-red-950/30',
        },
        {
            label: 'Total Media',
            value: stats.totalMedia.toLocaleString(),
            change: '+47',
            trend: 'up',
            icon: ImageIcon,
            color: 'text-purple-600',
            bg: 'bg-purple-50 dark:bg-purple-950/30',
        },
        {
            label: 'Reels Generated',
            value: stats.totalReels,
            change: '+5',
            trend: 'up',
            icon: Video,
            color: 'text-green-600',
            bg: 'bg-green-50 dark:bg-green-950/30',
        },
    ];

    const topContent = [
        { title: 'Jablanica Summit Victory', type: 'Post', views: 12453, likes: 892, engagement: 12.3 },
        { title: 'Golden Hour Magic', type: 'Reel', views: 8934, likes: 674, engagement: 10.8 },
        { title: 'Team Spirit on Golem Korab', type: 'Post', views: 7231, likes: 523, engagement: 9.4 },
        { title: 'First Light Expedition', type: 'Story', views: 5892, likes: 445, engagement: 8.9 },
        { title: 'Alpine Adventure Reel', type: 'Reel', views: 5234, likes: 398, engagement: 8.2 },
    ];

    return (
        <div className="min-h-screen bg-background">
                {/* Header */}
                <section className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 dark:from-primary/20 dark:via-accent/10 dark:to-primary/20 border-b border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <TrendingUp className="w-10 h-10 text-accent" />
                                    <h1 className="text-4xl font-bold gradient-text">
                                        Analytics Dashboard
                                    </h1>
                                </div>
                                <p className="text-foreground-secondary text-lg">
                                    Track your content performance from peaks to social
                                </p>
                            </div>
                        </div>

                        {/* Time Range Selector */}
                        <div className="flex gap-2">
                            {[
                                { id: '7d', label: 'Last 7 Days' },
                                { id: '30d', label: 'Last 30 Days' },
                                { id: '90d', label: 'Last 90 Days' },
                                { id: 'all', label: 'All Time' },
                            ].map((range) => (
                                <button
                                    key={range.id}
                                    onClick={() => setTimeRange(range.id as any)}
                                    className={`
                                        px-4 py-2 rounded-lg font-medium transition-all
                                        ${timeRange === range.id
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-background-elevated hover:bg-background-overlay'
                                        }
                                    `}
                                >
                                    {range.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {metrics.map((metric, index) => {
                            const Icon = metric.icon;
                            return (
                                <motion.div
                                    key={metric.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="glass-card rounded-xl p-6"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`w-12 h-12 rounded-lg ${metric.bg} flex items-center justify-center`}>
                                            <Icon className={`w-6 h-6 ${metric.color}`} />
                                        </div>
                                        <div className={`flex items-center gap-1 text-sm font-semibold ${
                                            metric.trend === 'up' ? 'text-success' : 'text-error'
                                        }`}>
                                            {metric.trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                                            {metric.change}
                                        </div>
                                    </div>
                                    <div className="text-3xl font-bold text-foreground mb-1">{metric.value}</div>
                                    <div className="text-sm text-foreground-secondary">{metric.label}</div>
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Top Performing Content */}
                        <div className="glass-card rounded-2xl p-6">
                            <h2 className="text-xl font-bold text-foreground mb-6">🏆 Top Performing Content</h2>
                            <div className="space-y-4">
                                {topContent.map((item, index) => (
                                    <div key={index} className="flex items-center gap-4 p-4 bg-background-elevated rounded-lg">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center font-bold text-primary">
                                            #{index + 1}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="font-semibold text-foreground truncate">{item.title}</div>
                                            <div className="text-sm text-foreground-tertiary">{item.type}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-bold text-foreground">{item.views.toLocaleString()}</div>
                                            <div className="text-xs text-foreground-secondary">views</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-bold text-success">{item.engagement}%</div>
                                            <div className="text-xs text-foreground-secondary">eng.</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Engagement Breakdown */}
                        <div className="glass-card rounded-2xl p-6">
                            <h2 className="text-xl font-bold text-foreground mb-6">📊 Engagement Breakdown</h2>
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-foreground">Likes</span>
                                        <span className="font-semibold text-foreground">{stats.totalLikes.toLocaleString()}</span>
                                    </div>
                                    <div className="h-3 bg-background-elevated rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-red-500 to-pink-500" style={{ width: '85%' }} />
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-foreground">Comments</span>
                                        <span className="font-semibold text-foreground">{stats.totalComments.toLocaleString()}</span>
                                    </div>
                                    <div className="h-3 bg-background-elevated rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500" style={{ width: '65%' }} />
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-foreground">Shares</span>
                                        <span className="font-semibold text-foreground">{stats.totalShares.toLocaleString()}</span>
                                    </div>
                                    <div className="h-3 bg-background-elevated rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500" style={{ width: '45%' }} />
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-foreground">Bookmarks</span>
                                        <span className="font-semibold text-foreground">234</span>
                                    </div>
                                    <div className="h-3 bg-background-elevated rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: '35%' }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Growth */}
                    <div className="glass-card rounded-2xl p-6 mt-8">
                        <h2 className="text-xl font-bold text-foreground mb-6">📈 Content Growth</h2>
                        <div className="h-64 flex items-end justify-between gap-2">
                            {[40, 55, 48, 62, 75, 68, 82, 78, 89, 95, 87, 92].map((height, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                    <div 
                                        className="w-full bg-gradient-to-t from-primary to-accent rounded-t-lg transition-all hover:opacity-80"
                                        style={{ height: `${height}%` }}
                                    />
                                    <div className="text-xs text-foreground-tertiary">
                                        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
        </div>
    );
}

