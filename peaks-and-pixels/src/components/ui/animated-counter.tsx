'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

interface AnimatedCounterProps {
    value: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    separator?: string;
    decimals?: number;
}

export function AnimatedCounter({
    value,
    duration = 2000,
    prefix = '',
    suffix = '',
    separator = ',',
    decimals = 0,
}: AnimatedCounterProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, {
        damping: 60,
        stiffness: 100,
    });
    const isInView = useInView(ref, { once: true, margin: '0px' });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [motionValue, isInView, value]);

    useEffect(() => {
        const unsubscribe = springValue.on('change', (latest) => {
            if (ref.current) {
                const formatted = latest.toFixed(decimals);
                const parts = formatted.split('.');
                const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator);
                const decimalPart = parts[1] ? `.${parts[1]}` : '';
                ref.current.textContent = `${prefix}${integerPart}${decimalPart}${suffix}`;
            }
        });

        return () => unsubscribe();
    }, [springValue, prefix, suffix, separator, decimals]);

    return <span ref={ref} />;
}

