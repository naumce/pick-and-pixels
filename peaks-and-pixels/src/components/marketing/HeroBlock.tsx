import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

interface HeroBlockProps {
    content: {
        title: string;
        subtitle: string;
        background?: string;
    };
}

export function HeroBlock({ content }: HeroBlockProps) {
    return (
        <div className="relative h-screen min-h-[700px] flex items-center justify-center text-white overflow-hidden group">
            {/* Background Layer with Parallax/Zoom Effect */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                {content.background ? (
                    <img
                        src={content.background}
                        alt="Hero Background"
                        className="w-full h-full object-cover animate-slow-zoom"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
                )}

                {/* Modern Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/80" />
            </div>

            {/* Content Layer */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8">
                <h1 className="text-6xl md:text-8xl font-black tracking-tight animate-fade-in-up drop-shadow-lg">
                    {content.title}
                </h1>
                <p className="text-xl md:text-3xl text-gray-100 max-w-3xl mx-auto leading-relaxed animate-fade-in-up font-light [animation-delay:200ms] drop-shadow-md">
                    {content.subtitle}
                </p>
                <div className="pt-8 animate-fade-in-up [animation-delay:400ms]">
                    <Button size="lg" className="bg-white text-black hover:bg-gray-100 text-lg px-10 py-6 rounded-full font-semibold transition-transform hover:scale-105 shadow-xl">
                        Start Your Journey
                    </Button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-1 h-12 bg-gradient-to-b from-transparent to-white/50 rounded-full relative overflow-hidden">
                    <div className="absolute top-0 w-full h-1/2 bg-white animate-pulse" />
                </div>
            </div>
        </div>
    );
}
