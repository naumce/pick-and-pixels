'use client';

import dynamic from 'next/dynamic';

// Dynamically import map to avoid SSR issues
const InteractiveMap = dynamic(() => import('@/components/InteractiveMap'), {
    ssr: false,
    loading: () => <div className="h-full bg-blue-50 animate-pulse flex items-center justify-center text-blue-300">Loading Base Map...</div>
});

interface ItineraryMapBlockProps {
    content: {
        showRoute?: boolean;
        center?: [number, number];
        zoom?: number;
    };
}

export function ItineraryMapBlock({ content }: ItineraryMapBlockProps) {
    // Hardcoded for now, but ideally this would come from the tour's route data
    const demoPath: [number, number][] = [
        [41.1783, 20.6783],
        [41.1820, 20.6850],
        [41.1900, 20.6900],
        [41.2000, 20.7000]
    ];

    return (
        <div className="py-20 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">The Journey</h2>
                    <p className="text-lg text-gray-600">Follow the path of our upcoming adventure.</p>
                </div>

                <div className="h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.01] transition-transform duration-500">
                    <InteractiveMap
                        center={content.center || [41.1783, 20.6783]}
                        zoom={content.zoom || 11}
                        existingRoute={content.showRoute ? demoPath : undefined}
                        editable={false}
                    />
                </div>
            </div>
        </div>
    );
}
