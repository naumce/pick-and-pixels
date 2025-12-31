'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface CTABlockProps {
    content: {
        title: string;
        text: string;
        buttonText: string;
        buttonLink: string;
        backgroundImage?: string;
    };
}

export function CTABlock({ content }: CTABlockProps) {
    return (
        <div className="relative py-32 flex items-center justify-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src={content.backgroundImage || "https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=2070&auto=format&fit=crop"}
                    alt="CTA Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-purple-900/80 mix-blend-multiply" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center px-4 space-y-8">
                <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight animate-fade-in-up">
                    {content.title || "Ready for your next adventure?"}
                </h2>
                <p className="text-xl md:text-2xl text-purple-100 max-w-2xl mx-auto leading-relaxed">
                    {content.text || "Join us on a journey you will never forget. Slots are filling up fast for this season."}
                </p>
                <div>
                    <Link href={content.buttonLink || '/tours'}>
                        <Button size="lg" className="bg-white text-purple-900 hover:bg-purple-50 hover:scale-105 transition-all text-xl px-12 py-8 rounded-full font-bold shadow-xl">
                            {content.buttonText || "Book Your Spot Now"}
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
