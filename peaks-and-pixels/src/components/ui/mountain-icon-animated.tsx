'use client';

import { motion } from 'framer-motion';
import { Mountain } from 'lucide-react';

interface MountainIconAnimatedProps {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
}

export function MountainIconAnimated({ size = 'md', className = '' }: MountainIconAnimatedProps) {
    const sizes = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16',
    };

    return (
        <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
            }}
            className={`inline-block ${className}`}
        >
            <motion.div
                animate={{
                    y: [0, -4, 0],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            >
                <Mountain className={sizes[size]} />
            </motion.div>
        </motion.div>
    );
}

