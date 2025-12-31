'use client';

import * as React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const glassCardVariants = cva(
    'rounded-2xl transition-all duration-300',
    {
        variants: {
            variant: {
                default: 'glass-card',
                elevated: 'glass-card shadow-glass-lg',
                interactive: 'glass-card hover:shadow-glass-lg hover:-translate-y-1 cursor-pointer',
            },
            blur: {
                sm: 'backdrop-blur-sm',
                md: 'backdrop-blur-md',
                lg: 'backdrop-blur-lg',
                xl: 'backdrop-blur-xl',
            },
            padding: {
                none: 'p-0',
                sm: 'p-4',
                md: 'p-6',
                lg: 'p-8',
            },
        },
        defaultVariants: {
            variant: 'default',
            blur: 'xl',
            padding: 'md',
        },
    }
);

export interface GlassCardProps
    extends Omit<HTMLMotionProps<'div'>, 'children'>,
        VariantProps<typeof glassCardVariants> {
    children: React.ReactNode;
    animated?: boolean;
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
    ({ className, variant, blur, padding, animated = false, children, ...props }, ref) => {
        if (animated) {
            return (
                <motion.div
                    ref={ref}
                    className={cn(glassCardVariants({ variant, blur, padding, className }))}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    {...props}
                >
                    {children}
                </motion.div>
            );
        }

        return (
            <div
                ref={ref}
                className={cn(glassCardVariants({ variant, blur, padding, className }))}
                {...(props as any)}
            >
                {children}
            </div>
        );
    }
);

GlassCard.displayName = 'GlassCard';

export { GlassCard, glassCardVariants };

