'use client';

import Link from 'next/link';
import { Mountain, Menu, X } from 'lucide-react';
import { GradientButton } from '@/components/ui/gradient-button';
import { ThemeToggle } from '@/components/theme-toggle';
import { useState } from 'react';

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <Mountain className="w-6 h-6 text-primary" />
                        <span className="font-bold text-xl gradient-text">Peaks & Pixels</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link href="/tours" className="text-sm font-medium text-foreground-secondary hover:text-primary transition-colors">
                            Tours
                        </Link>
                        <Link href="/feed" className="text-sm font-medium text-foreground-secondary hover:text-primary transition-colors">
                            🏔️ Live Feed
                        </Link>
                        <Link href="/stories" className="text-sm font-medium text-foreground-secondary hover:text-primary transition-colors">
                            📖 Stories
                        </Link>
                        <Link href="/about" className="text-sm font-medium text-foreground-secondary hover:text-primary transition-colors">
                            About
                        </Link>
                        
                        <ThemeToggle />
                        
                        <Link href="/login">
                            <GradientButton size="sm" gradient="purple">
                                Operator Login
                            </GradientButton>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 space-y-4">
                        <Link 
                            href="/tours" 
                            className="block text-sm font-medium hover:text-primary-600 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Tours
                        </Link>
                        <Link 
                            href="/feed" 
                            className="block text-sm font-medium hover:text-primary-600 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            🏔️ Live Feed
                        </Link>
                        <Link 
                            href="/stories" 
                            className="block text-sm font-medium hover:text-primary-600 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            📖 Stories
                        </Link>
                        <Link 
                            href="/about" 
                            className="block text-sm font-medium hover:text-primary-600 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            About
                        </Link>
                        
                        <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                            <GradientButton size="sm" gradient="purple" className="w-full">
                                Operator Login
                            </GradientButton>
                        </Link>
                    </div>
                )}
            </nav>
        </header>
    );
}

