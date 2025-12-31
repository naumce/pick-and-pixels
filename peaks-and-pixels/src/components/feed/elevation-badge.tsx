'use client';

import { motion } from 'framer-motion';
import { Mountain, TrendingUp } from 'lucide-react';

interface ElevationBadgeProps {
    elevation: number; // in meters
    difficulty?: 'easy' | 'moderate' | 'challenging' | 'expert';
    animated?: boolean;
}

export function ElevationBadge({ elevation, difficulty, animated = true }: ElevationBadgeProps) {
    const difficultyColors = {
        easy: 'from-green-500 to-emerald-500',
        moderate: 'from-yellow-500 to-orange-500',
        challenging: 'from-orange-500 to-red-500',
        expert: 'from-red-500 to-purple-500',
    };

    const difficultyEmoji = {
        easy: '🥾',
        moderate: '⛰️',
        challenging: '🧗',
        expert: '🏔️',
    };

    const Badge = animated ? motion.div : 'div';

    return (
        <Badge
            {...(animated && {
                initial: { opacity: 0, y: -10 },
                animate: { opacity: 1, y: 0 },
                whileHover: { scale: 1.05 },
                transition: { duration: 0.3 },
            })}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card border border-border"
        >
            <div className="flex items-center gap-1">
                <Mountain className="w-4 h-4 text-primary" />
                <span className="font-bold text-foreground">{elevation.toLocaleString()}m</span>
            </div>
            
            {difficulty && (
                <>
                    <div className="w-px h-4 bg-border" />
                    <div className="flex items-center gap-1">
                        <span className="text-base">{difficultyEmoji[difficulty]}</span>
                        <span className="text-sm capitalize text-foreground-secondary">{difficulty}</span>
                    </div>
                </>
            )}
        </Badge>
    );
}

