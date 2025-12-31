'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mountain } from 'lucide-react';

export function LoadingSplash() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Show splash only until page is interactive (much faster!)
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 600); // Reduced from 1500ms to 600ms

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-primary-600 via-purple-600 to-pink-600"
                >
                    <div className="text-center">
                        {/* Logo Animation */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ 
                                scale: [0.8, 1.1, 1],
                                opacity: 1
                            }}
                            transition={{ 
                                duration: 0.8,
                                times: [0, 0.6, 1]
                            }}
                            className="mb-6"
                        >
                            <div className="relative">
                                {/* Glow Effect */}
                                <div className="absolute inset-0 blur-3xl bg-white/30 animate-pulse" />
                                
                                {/* Mountain Icon */}
                                <div className="relative">
                                    <Mountain className="w-24 h-24 mx-auto text-white drop-shadow-2xl" />
                                </div>
                            </div>
                        </motion.div>

                        {/* Brand Name */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                        >
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
                                Peaks & Pixels
                            </h1>
                            <p className="text-white/80 text-lg">
                                Adventure Awaits
                            </p>
                        </motion.div>

                        {/* Loading Bar */}
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 1.5, ease: 'easeInOut' }}
                            className="mt-8 h-1 bg-white/30 rounded-full overflow-hidden mx-auto max-w-xs"
                        >
                            <motion.div
                                initial={{ x: '-100%' }}
                                animate={{ x: '100%' }}
                                transition={{ 
                                    duration: 1,
                                    repeat: Infinity,
                                    ease: 'easeInOut'
                                }}
                                className="h-full w-1/3 bg-white rounded-full"
                            />
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

