'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
    id: string;
    name: string;
    role: string;
    text: string;
    avatar?: string;
    rating: number;
}

interface TestimonialBlockProps {
    content: {
        title?: string;
        testimonials?: Testimonial[];
    };
}

export function TestimonialBlock({ content }: TestimonialBlockProps) {
    const testimonials = content.testimonials || [
        {
            id: '1',
            name: 'Sarah Jenkins',
            role: 'Hiker from UK',
            text: 'Absolutely the best experience of my life. The guides were incredible and the views were unmatched.',
            rating: 5,
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
        },
        {
            id: '2',
            name: 'Markus Weber',
            role: 'Alpinist',
            text: 'Professional, safe, and deeply knowledgeable about the local culture. Highly recommended.',
            rating: 5,
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop'
        },
        {
            id: '3',
            name: 'Elena Ristova',
            role: 'Nature Lover',
            text: 'Jablanica is a hidden gem, and Peaks & Pixels unlocked it for us. Thank you!',
            rating: 5,
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop'
        }
    ];

    return (
        <div className="py-24 bg-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-purple-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-50" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-100 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 opacity-50" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-stone-900">
                        {content.title || "Stories from the Trail"}
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-orange-500 mx-auto rounded-full" />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <Card key={idx} className="border-none shadow-xl bg-stone-50/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                            <CardContent className="p-8 flex flex-col items-center text-center">
                                <div className="w-16 h-16 rounded-full overflow-hidden mb-6 border-2 border-white shadow-md">
                                    <img src={t.avatar || `https://ui-avatars.com/api/?name=${t.name}&background=random`} alt={t.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex gap-1 mb-4 text-orange-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'fill-current' : 'text-gray-300'}`} />
                                    ))}
                                </div>
                                <Quote className="w-8 h-8 text-purple-200 mb-4" />
                                <p className="text-stone-600 mb-6 italic leading-relaxed">"{t.text}"</p>
                                <div>
                                    <h4 className="font-bold text-stone-900">{t.name}</h4>
                                    <span className="text-xs text-purple-600 font-medium uppercase tracking-wider">{t.role}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
