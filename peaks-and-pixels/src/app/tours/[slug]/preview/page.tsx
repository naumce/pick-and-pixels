'use client';

import { useEffect, useState } from 'react';
import { HeroBlock } from '@/components/marketing/HeroBlock';
import { ImageGridBlock } from '@/components/marketing/ImageGridBlock';
import { TextBlock } from '@/components/marketing/TextBlock';
import { ItineraryMapBlock } from '@/components/marketing/ItineraryMapBlock';
import { Loader2 } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function TourPreviewPage() {
    const params = useParams();
    // When accessed via /tours/[id]/preview, the 'slug' param contains the ID
    const tourId = params.slug as string;

    const [config, setConfig] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPage = async () => {
            try {
                const res = await fetch(`/api/admin/tours/${tourId}/marketing`);
                const data = await res.json();
                setConfig(data);
            } catch (error) {
                console.error('Failed to load preview', error);
            } finally {
                setLoading(false);
            }
        };
        loadPage();
    }, [tourId]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
            </div>
        );
    }

    if (!config || !config.layout_config?.blocks) {
        return <div className="min-h-screen flex items-center justify-center">No content found.</div>;
    }

    return (
        <main className="min-h-screen bg-white">
            {/* Render Blocks */}
            {config.layout_config.blocks.map((block: any) => {
                switch (block.type) {
                    case 'hero':
                        return <HeroBlock key={block.id} content={block.content} />;
                    case 'image_grid':
                        return <ImageGridBlock key={block.id} content={block.content} />;
                    case 'text':
                        return <TextBlock key={block.id} content={block.content} />;
                    case 'itinerary_map':
                        return <ItineraryMapBlock key={block.id} content={block.content} />;
                    default:
                        return (
                            <div key={block.id} className="py-10 text-center text-gray-400 bg-gray-50 border-y">
                                Unsupported block type: {block.type}
                            </div>
                        );
                }
            })}

            {/* Footer Placeholder */}
            <footer className="bg-black text-white py-12 text-center">
                <p className="text-gray-500">Book your adventure today.</p>
            </footer>
        </main>
    );
}
