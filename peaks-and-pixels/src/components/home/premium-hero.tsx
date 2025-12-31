'use client';

import { motion } from 'framer-motion';
import { GradientButton } from '@/components/ui/gradient-button';
import { ArrowRight, Mountain, Camera, MapPin } from 'lucide-react';
import Link from 'next/link';

export function PremiumHero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 dark:from-primary/10 dark:via-accent/10 dark:to-primary/10" />
            
            {/* Floating Orbs */}
            <motion.div
                className="absolute top-20 left-20 w-72 h-72 bg-accent/20 dark:bg-accent/30 rounded-full blur-3xl"
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            <motion.div
                className="absolute bottom-20 right-20 w-96 h-96 bg-primary/20 dark:bg-primary/30 rounded-full blur-3xl"
                animate={{
                    x: [0, -100, 0],
                    y: [0, 50, 0],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            
            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
                    >
                        <Mountain className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-foreground">Premium Mountain Experiences</span>
                    </motion.div>
                    
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-6xl md:text-8xl font-bold tracking-tight mb-6"
                    >
                        <span className="gradient-text">
                            Peaks & Pixels
                        </span>
                    </motion.h1>
                    
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-foreground-secondary max-w-3xl mx-auto mb-10 dark:text-foreground-secondary"
                    >
                        Where mountains meet masterpieces. Guided photography tours in the breathtaking landscapes of North Macedonia.
                    </motion.p>
                    
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Link href="/tours">
                            <GradientButton size="xl" gradient="purple">
                                Explore Tours
                                <ArrowRight className="w-5 h-5" />
                            </GradientButton>
                        </Link>
                        <Link href="/about">
                            <GradientButton size="xl" gradient="ocean">
                                <Camera className="w-5 h-5" />
                                Watch Demo
                            </GradientButton>
                        </Link>
                    </motion.div>
                    
                    {/* Trust Indicators */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="mt-16 flex flex-wrap justify-center gap-8 text-sm"
                    >
                        <div className="flex items-center gap-2">
                            <Mountain className="w-4 h-4 text-primary" />
                            <span className="text-foreground-secondary">500+ Tours Completed</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Camera className="w-4 h-4 text-primary" />
                            <span className="text-foreground-secondary">Expert Guides</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-primary" />
                            <span className="text-foreground-secondary">Struga & Ohrid Region</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
            
            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 rounded-full border-2 border-border flex items-start justify-center p-2">
                    <motion.div
                        className="w-1.5 h-3 bg-foreground-tertiary rounded-full"
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </motion.div>
        </section>
    );
}

