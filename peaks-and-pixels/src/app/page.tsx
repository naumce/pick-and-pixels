'use client';

import dynamic from 'next/dynamic';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { PremiumHero } from '@/components/home/premium-hero';
import { StatsSection } from '@/components/home/stats-section';
import { SocialProofTicker } from '@/components/home/social-proof-ticker';
import { LiveTourTicker } from '@/components/home/live-tour-ticker';
import { FloatingActions } from '@/components/ui/floating-actions';

// Lazy load heavy components with images
const InstagramGrid = dynamic(() => import('@/components/home/instagram-grid').then(mod => ({ default: mod.InstagramGrid })), {
    loading: () => <div className="py-16 px-4 text-center text-foreground-secondary">Loading gallery...</div>,
    ssr: false
});

const AdventureStories = dynamic(() => import('@/components/home/adventure-stories').then(mod => ({ default: mod.AdventureStories })), {
    loading: () => <div className="py-20 px-4 text-center text-foreground-secondary">Loading stories...</div>,
    ssr: false
});

const HeroMapPreview = dynamic(() => import('@/components/home/hero-map-preview').then(mod => ({ default: mod.HeroMapPreview })), {
    loading: () => <div className="py-20 px-4 text-center text-foreground-secondary">Loading map...</div>,
    ssr: false
});

const TourShowcaseBlock = dynamic(() => import('@/components/marketing/TourShowcaseBlock').then(mod => ({ default: mod.TourShowcaseBlock })), {
    loading: () => <div className="py-24 px-4 text-center text-foreground-secondary">Loading tours...</div>,
    ssr: false
});

const TestimonialBlock = dynamic(() => import('@/components/marketing/TestimonialBlock').then(mod => ({ default: mod.TestimonialBlock })), {
    loading: () => <div className="py-20 px-4 text-center text-foreground-secondary">Loading testimonials...</div>,
    ssr: false
});

const CTABlock = dynamic(() => import('@/components/marketing/CTABlock').then(mod => ({ default: mod.CTABlock })), {
    loading: () => <div className="py-16 px-4 text-center text-foreground-secondary">Loading...</div>,
    ssr: false
});

export default function HomePage() {
    return (
        <>
            <Header />
            <main className="min-h-screen">
                {/* Hero Section */}
                <PremiumHero />
                
                {/* Social Proof Ticker - builds trust */}
                <SocialProofTicker />
                
                {/* Stats Section */}
                <StatsSection />
                
                {/* Live Tour Ticker - creates urgency */}
                <LiveTourTicker />
                
                {/* Interactive Map - explore by location */}
                <HeroMapPreview />
                
                {/* Featured Tours */}
                <TourShowcaseBlock content={{ title: "Featured Adventures" }} />
                
                {/* Instagram Grid - social proof & culture */}
                <InstagramGrid />
                
                {/* Adventure Stories - culture & inspiration */}
                <AdventureStories />
                
                {/* Testimonials */}
                <TestimonialBlock content={{ 
                    title: "What Our Adventurers Say",
                    testimonials: []
                }} />
                
                {/* Final CTA */}
                <CTABlock content={{
                    title: "Ready for Your Adventure?",
                    description: "Book your mountain photography tour today",
                    buttonText: "View All Tours",
                    buttonLink: "/tours"
                }} />
            </main>
            <Footer />
            
            {/* Floating Quick Actions */}
            <FloatingActions />
        </>
    );
}
