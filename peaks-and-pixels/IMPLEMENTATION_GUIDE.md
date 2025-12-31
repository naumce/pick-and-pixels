# Peaks & Pixels - Implementation Guide
## Step-by-Step: From Current State to Premium 2025 Design

**Purpose**: Practical, copy-paste ready implementations for transforming the application

---

## 🎨 Phase 1: Design System Setup

### Step 1.1: Install Dependencies

```bash
# Core motion and animation
npm install framer-motion

# Data fetching and caching
npm install @tanstack/react-query

# Form handling (already installed but verify)
npm install react-hook-form @hookform/resolvers zod

# Charts and visualization
npm install recharts

# Advanced UI components
npm install @radix-ui/react-toast
npm install @radix-ui/react-dropdown-menu
npm install @radix-ui/react-dialog

# Image upload
npm install uploadthing @uploadthing/react

# Date handling
npm install date-fns

# Utilities
npm install clsx tailwind-merge
```

### Step 1.2: Update Tailwind Config

Replace `src/tailwind.config.ts`:

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
    darkMode: ['class'],
    content: [
        './pages/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './app/**/*.{ts,tsx}',
        './src/**/*.{ts,tsx}',
    ],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {
            colors: {
                // Background System
                background: {
                    DEFAULT: 'hsl(var(--background))',
                    elevated: 'hsl(var(--background-elevated))',
                    overlay: 'hsl(var(--background-overlay))',
                },
                foreground: {
                    DEFAULT: 'hsl(var(--foreground))',
                    secondary: 'hsl(var(--foreground-secondary))',
                    tertiary: 'hsl(var(--foreground-tertiary))',
                },
                
                // Brand Colors
                primary: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))',
                },
                
                accent: {
                    50: '#faf5ff',
                    100: '#f3e8ff',
                    200: '#e9d5ff',
                    300: '#d8b4fe',
                    400: '#c084fc',
                    500: '#a855f7',
                    600: '#9333ea',
                    700: '#7e22ce',
                    800: '#6b21a8',
                    900: '#581c87',
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))',
                },
                
                // Semantic Colors
                success: {
                    DEFAULT: '#22c55e',
                    light: '#86efac',
                    dark: '#16a34a',
                },
                warning: {
                    DEFAULT: '#f59e0b',
                    light: '#fbbf24',
                    dark: '#d97706',
                },
                error: {
                    DEFAULT: '#ef4444',
                    light: '#fca5a5',
                    dark: '#dc2626',
                },
                
                // UI Elements
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))',
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))',
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))',
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))',
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))',
                },
            },
            
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
                xl: '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            
            fontFamily: {
                sans: ['var(--font-geist-sans)', 'Inter', 'system-ui', 'sans-serif'],
                mono: ['var(--font-geist-mono)', 'monospace'],
            },
            
            fontSize: {
                xs: ['0.75rem', { lineHeight: '1rem' }],
                sm: ['0.875rem', { lineHeight: '1.25rem' }],
                base: ['1rem', { lineHeight: '1.5rem' }],
                lg: ['1.125rem', { lineHeight: '1.75rem' }],
                xl: ['1.25rem', { lineHeight: '1.75rem' }],
                '2xl': ['1.5rem', { lineHeight: '2rem' }],
                '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
                '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
                '5xl': ['3rem', { lineHeight: '1' }],
                '6xl': ['3.75rem', { lineHeight: '1' }],
            },
            
            spacing: {
                18: '4.5rem',
                88: '22rem',
                112: '28rem',
            },
            
            keyframes: {
                // Entrance Animations
                'fade-in': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                'fade-in-up': {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'fade-in-down': {
                    '0%': { opacity: '0', transform: 'translateY(-20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'scale-in': {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                'slide-in-right': {
                    '0%': { transform: 'translateX(100%)' },
                    '100%': { transform: 'translateX(0)' },
                },
                
                // Loading Animations
                shimmer: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(100%)' },
                },
                pulse: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.5' },
                },
                
                // Interactive Animations
                bounce: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                wiggle: {
                    '0%, 100%': { transform: 'rotate(-3deg)' },
                    '50%': { transform: 'rotate(3deg)' },
                },
                
                // Background Animations
                'gradient-shift': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
            },
            
            animation: {
                'fade-in': 'fade-in 0.5s ease-out',
                'fade-in-up': 'fade-in-up 0.6s ease-out',
                'fade-in-down': 'fade-in-down 0.6s ease-out',
                'scale-in': 'scale-in 0.3s ease-out',
                'slide-in-right': 'slide-in-right 0.4s ease-out',
                shimmer: 'shimmer 2s infinite',
                pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                bounce: 'bounce 1s infinite',
                wiggle: 'wiggle 0.5s ease-in-out infinite',
                'gradient-shift': 'gradient-shift 3s ease infinite',
            },
            
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
            
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
                'glass-lg': '0 8px 32px 0 rgba(31, 38, 135, 0.25)',
                'glow-sm': '0 0 10px rgba(59, 130, 246, 0.5)',
                'glow-md': '0 0 20px rgba(59, 130, 246, 0.6)',
                'glow-lg': '0 0 30px rgba(59, 130, 246, 0.7)',
            },
            
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [
        require('tailwindcss-animate'),
        // Custom plugin for glassmorphism
        function({ addUtilities }: any) {
            const newUtilities = {
                '.glass': {
                    'backdrop-filter': 'blur(16px) saturate(180%)',
                    '-webkit-backdrop-filter': 'blur(16px) saturate(180%)',
                    'background-color': 'rgba(255, 255, 255, 0.7)',
                    'border': '1px solid rgba(255, 255, 255, 0.18)',
                },
                '.glass-dark': {
                    'backdrop-filter': 'blur(16px) saturate(180%)',
                    '-webkit-backdrop-filter': 'blur(16px) saturate(180%)',
                    'background-color': 'rgba(17, 25, 40, 0.7)',
                    'border': '1px solid rgba(255, 255, 255, 0.125)',
                },
            }
            addUtilities(newUtilities)
        },
    ],
};

export default config;
```

### Step 1.3: Update Global CSS

Replace `src/app/globals.css`:

```css
@import "tailwindcss";

@plugin "tailwindcss-animate";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

@layer base {
  :root {
    /* Backgrounds */
    --background: 0 0% 100%;
    --background-elevated: 240 10% 98%;
    --background-overlay: 240 5% 96%;
    
    /* Foregrounds */
    --foreground: 222.2 84% 4.9%;
    --foreground-secondary: 215 16% 47%;
    --foreground-tertiary: 215 14% 65%;
    
    /* Primary Brand */
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    
    /* Accent */
    --accent: 270 80% 60%;
    --accent-foreground: 210 40% 98%;
    
    /* Semantic */
    --success: 142 76% 36%;
    --warning: 38 92% 50%;
    --error: 0 84% 60%;
    
    /* UI Elements */
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.75rem;
  }

  .dark {
    /* Dark Mode Backgrounds */
    --background: 222.2 84% 4.9%;
    --background-elevated: 217.2 32.6% 17.5%;
    --background-overlay: 217.2 32.6% 21%;
    
    /* Dark Mode Foregrounds */
    --foreground: 210 40% 98%;
    --foreground-secondary: 215 20% 65%;
    --foreground-tertiary: 215 16% 47%;
    
    /* Dark Mode Primary */
    --primary: 217.2 91.2% 59.8%;
    --primary-foreground: 222.2 47.4% 11.2%;
    
    /* Dark Mode Accent */
    --accent: 270 70% 65%;
    --accent-foreground: 210 40% 98%;
    
    /* Dark Mode UI */
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 224.3 76.3% 48%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  
  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }
  
  h1, h2, h3, h4, h5, h6 {
    @apply font-sans font-semibold tracking-tight;
  }
}

@layer utilities {
  /* Text utilities */
  .text-balance {
    text-wrap: balance;
  }
  
  /* Glass effect utilities */
  .glass-card {
    @apply backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 border border-white/20 dark:border-gray-800/50 shadow-glass;
  }
  
  .glass-button {
    @apply backdrop-blur-md bg-gradient-to-r from-primary/90 to-accent/90 hover:from-primary hover:to-accent;
  }
  
  /* Gradient text */
  .gradient-text {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-accent-600;
  }
  
  /* Animated gradients */
  .animate-gradient {
    background-size: 200% 200%;
    @apply animate-gradient-shift;
  }
  
  /* Custom scrollbar */
  .scrollbar-thin {
    scrollbar-width: thin;
    scrollbar-color: theme('colors.primary.500') transparent;
  }
  
  .scrollbar-thin::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  .scrollbar-thin::-webkit-scrollbar-track {
    background: transparent;
  }
  
  .scrollbar-thin::-webkit-scrollbar-thumb {
    background-color: theme('colors.primary.500');
    border-radius: 20px;
  }
}

/* Custom Animations */
@keyframes slow-zoom {
  0% { transform: scale(1); }
  100% { transform: scale(1.1); }
}

.animate-slow-zoom {
  animation: slow-zoom 20s infinite alternate;
}
```

### Step 1.4: Update Root Layout with Fonts

Update `src/app/layout.tsx`:

```typescript
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
    title: {
        default: 'Peaks & Pixels | Premium Mountain Photography Tours',
        template: '%s | Peaks & Pixels'
    },
    description: 'Experience the mountains like never before. Premium guided photography tours in the Struga/Ohrid region of North Macedonia.',
    keywords: ['mountain photography', 'photography tours', 'North Macedonia', 'Struga', 'Ohrid', 'adventure tours'],
    authors: [{ name: 'Peaks & Pixels' }],
    creator: 'Peaks & Pixels',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://peaksandpixels.com',
        title: 'Peaks & Pixels | Premium Mountain Photography Tours',
        description: 'Experience the mountains like never before.',
        siteName: 'Peaks & Pixels',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Peaks & Pixels',
        description: 'Premium Mountain Photography Tours',
        creator: '@peaksandpixels',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html 
            lang="en" 
            suppressHydrationWarning
            className={`${GeistSans.variable} ${GeistMono.variable}`}
        >
            <body 
                className="font-sans antialiased" 
                suppressHydrationWarning
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
```

---

## 🎨 Phase 2: Premium Components

### Component 1: GlassCard

Create `src/components/ui/glass-card.tsx`:

```typescript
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
    ({ className, variant, blur, padding, animated = true, children, ...props }, ref) => {
        const MotionDiv = animated ? motion.div : 'div';

        return (
            <MotionDiv
                ref={ref}
                className={cn(glassCardVariants({ variant, blur, padding, className }))}
                {...(animated && {
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.4, ease: 'easeOut' },
                })}
                {...props}
            >
                {children}
            </MotionDiv>
        );
    }
);

GlassCard.displayName = 'GlassCard';

export { GlassCard, glassCardVariants };
```

### Component 2: GradientButton

Create `src/components/ui/gradient-button.tsx`:

```typescript
'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const gradientButtonVariants = cva(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
    {
        variants: {
            gradient: {
                primary: 'bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40',
                accent: 'bg-gradient-to-r from-accent-600 to-accent-500 hover:from-accent-700 hover:to-accent-600 text-white shadow-lg shadow-accent-500/25 hover:shadow-xl hover:shadow-accent-500/40',
                purple: 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40',
                ocean: 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40',
                sunset: 'bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/40',
            },
            size: {
                default: 'h-11 px-6 py-2',
                sm: 'h-9 rounded-lg px-4 text-sm',
                lg: 'h-14 rounded-xl px-8 text-lg',
                xl: 'h-16 rounded-2xl px-10 text-xl',
                icon: 'h-11 w-11',
            },
        },
        defaultVariants: {
            gradient: 'primary',
            size: 'default',
        },
    }
);

export interface GradientButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof gradientButtonVariants> {
    asChild?: boolean;
}

const GradientButton = React.forwardRef<HTMLButtonElement, GradientButtonProps>(
    ({ className, gradient, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button';
        
        return (
            <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
                <Comp
                    className={cn(gradientButtonVariants({ gradient, size, className }))}
                    ref={ref}
                    {...props}
                />
            </motion.div>
        );
    }
);

GradientButton.displayName = 'GradientButton';

export { GradientButton, gradientButtonVariants };
```

### Component 3: LoadingSkeleton

Create `src/components/ui/skeleton.tsx`:

```typescript
import { cn } from '@/lib/utils';

function Skeleton({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                'animate-pulse rounded-md bg-muted relative overflow-hidden',
                'before:absolute before:inset-0',
                'before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent',
                'before:animate-shimmer',
                className
            )}
            {...props}
        />
    );
}

function SkeletonCard() {
    return (
        <div className="space-y-4 p-6">
            <Skeleton className="h-48 w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <div className="flex gap-2">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-20" />
            </div>
        </div>
    );
}

function SkeletonTourCard() {
    return (
        <div className="glass-card overflow-hidden">
            <Skeleton className="h-56 w-full" />
            <div className="p-6 space-y-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <div className="flex items-center justify-between pt-4">
                    <Skeleton className="h-8 w-24" />
                    <Skeleton className="h-10 w-28" />
                </div>
            </div>
        </div>
    );
}

export { Skeleton, SkeletonCard, SkeletonTourCard };
```

### Component 4: AnimatedCounter

Create `src/components/ui/animated-counter.tsx`:

```typescript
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
```

### Component 5: Toast System

Create `src/components/ui/toast.tsx`:

```typescript
'use client';

import * as React from 'react';
import * as ToastPrimitives from '@radix-ui/react-toast';
import { cva, type VariantProps } from 'class-variance-authority';
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = React.forwardRef<
    React.ElementRef<typeof ToastPrimitives.Viewport>,
    React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
    <ToastPrimitives.Viewport
        ref={ref}
        className={cn(
            'fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]',
            className
        )}
        {...props}
    />
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;

const toastVariants = cva(
    'group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-xl border p-6 pr-8 shadow-lg transition-all backdrop-blur-xl',
    {
        variants: {
            variant: {
                default: 'bg-white/90 dark:bg-gray-900/90 border-gray-200 dark:border-gray-800',
                success: 'bg-green-50/90 dark:bg-green-900/20 border-green-200 dark:border-green-800',
                error: 'bg-red-50/90 dark:bg-red-900/20 border-red-200 dark:border-red-800',
                warning: 'bg-yellow-50/90 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
                info: 'bg-blue-50/90 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

const Toast = React.forwardRef<
    React.ElementRef<typeof ToastPrimitives.Root>,
    React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> &
        VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
    return (
        <ToastPrimitives.Root
            ref={ref}
            className={cn(toastVariants({ variant }), className)}
            {...props}
        />
    );
});
Toast.displayName = ToastPrimitives.Root.displayName;

const ToastAction = React.forwardRef<
    React.ElementRef<typeof ToastPrimitives.Action>,
    React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
    <ToastPrimitives.Action
        ref={ref}
        className={cn(
            'inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
            className
        )}
        {...props}
    />
));
ToastAction.displayName = ToastPrimitives.Action.displayName;

const ToastClose = React.forwardRef<
    React.ElementRef<typeof ToastPrimitives.Close>,
    React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
    <ToastPrimitives.Close
        ref={ref}
        className={cn(
            'absolute right-2 top-2 rounded-md p-1 opacity-0 transition-opacity hover:opacity-100 focus:opacity-100 group-hover:opacity-100',
            className
        )}
        toast-close=""
        {...props}
    >
        <X className="h-4 w-4" />
    </ToastPrimitives.Close>
));
ToastClose.displayName = ToastPrimitives.Close.displayName;

const ToastTitle = React.forwardRef<
    React.ElementRef<typeof ToastPrimitives.Title>,
    React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
    <ToastPrimitives.Title
        ref={ref}
        className={cn('text-sm font-semibold', className)}
        {...props}
    />
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;

const ToastDescription = React.forwardRef<
    React.ElementRef<typeof ToastPrimitives.Description>,
    React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
    <ToastPrimitives.Description
        ref={ref}
        className={cn('text-sm opacity-90', className)}
        {...props}
    />
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>;

type ToastActionElement = React.ReactElement<typeof ToastAction>;

export {
    type ToastProps,
    type ToastActionElement,
    ToastProvider,
    ToastViewport,
    Toast,
    ToastTitle,
    ToastDescription,
    ToastClose,
    ToastAction,
};
```

---

## 🚀 Phase 3: Real Data Implementation

### Fix Tours Page (Connect to Database)

Update `src/app/tours/page.tsx`:

```typescript
import { Mountain, Camera, Clock, Users, Star, Filter, Search, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { SkeletonTourCard } from '@/components/ui/skeleton';
import Link from 'next/link';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import { Suspense } from 'react';

// Server Component - fetches data
async function getTours() {
    const { data: tours, error } = await supabase
        .from('tours')
        .select(`
            *,
            tour_instances (
                id,
                start_datetime,
                available_slots,
                booked_slots
            )
        `)
        .eq('status', 'active')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching tours:', error);
        return [];
    }

    return tours;
}

async function ToursGrid() {
    const tours = await getTours();

    if (!tours || tours.length === 0) {
        return (
            <div className="text-center py-20">
                <Mountain className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-2xl font-semibold mb-2">No Tours Available</h3>
                <p className="text-muted-foreground">Check back soon for new adventures!</p>
            </div>
        );
    }

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.map((tour) => {
                const hasAvailability = tour.tour_instances?.some(
                    (instance: any) => instance.available_slots > instance.booked_slots
                );

                return (
                    <Link key={tour.id} href={`/tours/${tour.slug}`}>
                        <GlassCard variant="interactive" padding="none" className="h-full">
                            {/* Tour Image */}
                            <div className="relative h-56 overflow-hidden rounded-t-2xl">
                                {tour.featured_image_url && tour.featured_image_url[0] ? (
                                    <Image
                                        src={tour.featured_image_url[0]}
                                        alt={tour.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500" />
                                )}
                                
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                
                                <div className="absolute top-4 right-4">
                                    <Badge variant={hasAvailability ? 'success' : 'destructive'}>
                                        {hasAvailability ? 'Available' : 'Limited'}
                                    </Badge>
                                </div>
                                
                                <div className="absolute bottom-4 left-4 text-white space-y-1">
                                    <Badge className="mb-2">{tour.type}</Badge>
                                    <h3 className="text-2xl font-bold">{tour.name}</h3>
                                </div>
                            </div>

                            {/* Tour Details */}
                            <div className="p-6 space-y-4">
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        <span>{tour.duration_display || `${Math.floor(tour.duration_minutes / 60)}h`}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Users className="w-4 h-4" />
                                        <span>Max {tour.max_participants}</span>
                                    </div>
                                    <Badge variant="outline" className="ml-auto">
                                        {tour.difficulty}
                                    </Badge>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t">
                                    <div>
                                        <span className="text-2xl font-bold">
                                            €{(tour.base_price / 100).toFixed(0)}
                                        </span>
                                        <span className="text-muted-foreground text-sm"> / person</span>
                                    </div>
                                    <Button variant="ghost" size="sm">
                                        View Tour
                                        <ChevronDown className="ml-2 w-4 h-4 -rotate-90" />
                                    </Button>
                                </div>
                            </div>
                        </GlassCard>
                    </Link>
                );
            })}
        </div>
    );
}

export default function ToursPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-slate-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900">
            {/* Hero Section */}
            <section className="relative py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center space-y-6">
                    <Badge variant="secondary" className="backdrop-blur-sm">
                        <Mountain className="w-4 h-4 mr-2" />
                        All Tours
                    </Badge>
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight gradient-text">
                        Discover Your Next Adventure
                    </h1>
                    <p className="text-xl text-foreground-secondary max-w-2xl mx-auto">
                        Choose from our curated collection of mountain photography experiences
                    </p>
                </div>
            </section>

            {/* Tours Grid */}
            <section className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <Suspense
                        fallback={
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {[1, 2, 3, 4, 5, 6].map((i) => (
                                    <SkeletonTourCard key={i} />
                                ))}
                            </div>
                        }
                    >
                        <ToursGrid />
                    </Suspense>
                </div>
            </section>
        </div>
    );
}

// Enable ISR - revalidate every 5 minutes
export const revalidate = 300;
```

---

## ✅ Quick Implementation Checklist

### Day 1: Foundation
- [ ] Install all dependencies
- [ ] Update `tailwind.config.ts`
- [ ] Update `globals.css`
- [ ] Update `layout.tsx` with fonts
- [ ] Create `theme-provider.tsx`
- [ ] Test dark mode toggle

### Day 2: Components
- [ ] Create `GlassCard` component
- [ ] Create `GradientButton` component
- [ ] Create `Skeleton` components
- [ ] Create `AnimatedCounter` component
- [ ] Create `Toast` system
- [ ] Test all components

### Day 3: Data Connection
- [ ] Fix Tours page (connect to Supabase)
- [ ] Add loading states
- [ ] Add error boundaries
- [ ] Test with real data
- [ ] Optimize images

### Day 4-5: Booking Flow
- [ ] Enhance availability calendar
- [ ] Connect to tour_instances
- [ ] Implement Stripe payment
- [ ] Create confirmation page
- [ ] Add email triggers

---

**Ready to transform Peaks & Pixels into a premium 2025 SaaS product!** 🚀

