'use client';

import { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export function FloatingActions() {
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [showActions, setShowActions] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 500);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const actions = [
        {
            icon: Calendar,
            label: 'Quick Book',
            href: '/tours',
            color: 'from-primary-600 to-blue-600'
        },
        {
            icon: Phone,
            label: 'Call Us',
            href: 'tel:+38970123456',
            color: 'from-green-600 to-emerald-600'
        },
        {
            icon: MessageCircle,
            label: 'Chat',
            href: '#chat',
            color: 'from-purple-600 to-pink-600'
        }
    ];

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
            {/* Action Menu */}
            <AnimatePresence>
                {showActions && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="flex flex-col gap-2"
                    >
                        {actions.map((action, index) => (
                            <motion.div
                                key={action.label}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Link href={action.href}>
                                    <button className={`flex items-center gap-3 px-4 py-3 rounded-full bg-gradient-to-r ${action.color} text-white shadow-2xl hover:scale-105 transition-transform group`}>
                                        <action.icon className="w-5 h-5" />
                                        <span className="font-medium pr-2">{action.label}</span>
                                    </button>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Action Button */}
            <motion.button
                onClick={() => setShowActions(!showActions)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`w-14 h-14 rounded-full bg-gradient-to-r from-primary-600 to-purple-600 text-white shadow-2xl flex items-center justify-center hover:shadow-3xl transition-all ${
                    showActions ? 'rotate-45' : 'rotate-0'
                }`}
            >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
            </motion.button>

            {/* Scroll to Top */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button
                        onClick={scrollToTop}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-14 h-14 rounded-full glass-card text-primary-600 shadow-xl flex items-center justify-center hover:shadow-2xl transition-all backdrop-blur-xl"
                    >
                        <ArrowUp className="w-6 h-6" />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}

