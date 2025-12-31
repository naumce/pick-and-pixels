'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, ShieldCheck, MapPin } from 'lucide-react';

interface GuideProfileBlockProps {
    content: {
        title?: string;
        guides?: Array<{
            name: string;
            role: string;
            bio: string;
            image: string;
            badges: string[];
        }>;
    };
}

export function GuideProfileBlock({ content }: GuideProfileBlockProps) {
    const guides = content.guides || [
        {
            name: "Dragan Ilievski",
            role: "Senior Mountain Guide",
            bio: "Born and raised in Vevchani, Dragan knows every hidden trail of Jablanica. With 15 years of experience, he specializes in high-altitude flora and folklore.",
            image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop",
            badges: ["Uguiding Certified", "First Aid Pro", "Local Legend"]
        },
        {
            name: "Elena Markovska",
            role: "Adventure Photographer",
            bio: "Elena captures the soul of the mountain. She leads our photo-safaris and helps you get the perfect shot of the sunrise over Lake Ohrid.",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",
            badges: ["Pro Lens", "Storyteller"]
        }
    ];

    return (
        <div className="py-24 bg-stone-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-stone-900">
                        {content.title || "Meet Your Guides"}
                    </h2>
                    <p className="text-lg text-stone-600 max-w-2xl mx-auto">
                        Expert locals who call Jablanica home. Safe, certified, and full of stories.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {guides.map((guide, idx) => (
                        <Card key={idx} className="overflow-hidden border-0 shadow-xl bg-white flex flex-col md:flex-row h-full">
                            <div className="md:w-2/5 relative">
                                <img
                                    src={guide.image}
                                    alt={guide.name}
                                    className="w-full h-full object-cover min-h-[300px]"
                                />
                                <div className="absolute top-0 left-0 p-4">
                                    <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-stone-800 flex items-center gap-1">
                                        <MapPin className="w-3 h-3 text-red-500" /> Local Expert
                                    </div>
                                </div>
                            </div>
                            <div className="md:w-3/5 p-8 flex flex-col justify-center">
                                <div className="mb-2">
                                    <h3 className="text-2xl font-bold text-stone-900">{guide.name}</h3>
                                    <p className="text-purple-600 font-medium">{guide.role}</p>
                                </div>
                                <p className="text-stone-600 mb-6 leading-relaxed">
                                    {guide.bio}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {guide.badges.map((badge, bIdx) => (
                                        <Badge key={bIdx} variant="secondary" className="bg-stone-100 text-stone-700 hover:bg-stone-200">
                                            {bIdx === 0 && <ShieldCheck className="w-3 h-3 mr-1 text-green-600" />}
                                            {badge}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
