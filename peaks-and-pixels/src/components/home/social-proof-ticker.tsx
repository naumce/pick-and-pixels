'use client';

import { useEffect, useState } from 'react';
import { Users, Star, Camera, Mountain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProofItem {
    icon: any;
    text: string;
    color: string;
}

export function SocialProofTicker() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const proofItems: ProofItem[] = [
        {
            icon: Users,
            text: '2,847+ adventurers joined us this year',
            color: 'text-primary'
        },
        {
            icon: Star,
            text: '4.9/5 average rating from 1,200+ reviews',
            color: 'text-warning'
        },
        {
            icon: Camera,
            text: '15,000+ stunning photos captured on our tours',
            color: 'text-accent'
        },
        {
            icon: Mountain,
            text: '47 peaks conquered together since 2020',
            color: 'text-success'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % proofItems.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [proofItems.length]);

    const currentItem = proofItems[currentIndex];
    const Icon = currentItem.icon;

    return (
        <div className="py-4 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 via-background to-accent/5 dark:from-primary/10 dark:via-background dark:to-accent/10">
            <div className="max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center justify-center gap-3"
                    >
                        <Icon className={`w-5 h-5 ${currentItem.color}`} />
                        <p className="text-sm md:text-base font-medium text-foreground">
                            {currentItem.text}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}

