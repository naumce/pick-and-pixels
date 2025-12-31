'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { Mountain, Camera, Star, Users } from 'lucide-react';

export function StatsSection() {
    const stats = [
        {
            icon: Mountain,
            value: 500,
            suffix: '+',
            label: 'Tours Completed',
            color: 'text-primary',
        },
        {
            icon: Users,
            value: 1200,
            suffix: '+',
            label: 'Happy Customers',
            color: 'text-accent',
        },
        {
            icon: Camera,
            value: 15000,
            suffix: '+',
            label: 'Photos Captured',
            color: 'text-primary',
        },
        {
            icon: Star,
            value: 4.9,
            decimals: 1,
            label: 'Average Rating',
            color: 'text-warning',
        },
    ];

    return (
        <section className="py-20 px-4 bg-background-elevated">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-bold mb-4 gradient-text">
                        Trusted by Adventurers
                    </h2>
                    <p className="text-xl text-foreground-secondary">
                        Join hundreds of photographers who've experienced the mountains with us
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <GlassCard variant="elevated" className="text-center">
                                <stat.icon className={`w-12 h-12 mx-auto mb-4 ${stat.color}`} />
                                <div className="text-4xl font-bold mb-2 text-foreground">
                                    <AnimatedCounter
                                        value={stat.value}
                                        suffix={stat.suffix}
                                        decimals={stat.decimals}
                                    />
                                </div>
                                <p className="text-foreground-secondary">{stat.label}</p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

