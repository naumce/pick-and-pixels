'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselItem } from '@/components/ui/carousel';
import { Star } from 'lucide-react';

const testimonials = [
    {
        name: 'Sarah Johnson',
        role: 'Travel Photographer',
        image: '👩‍💼',
        rating: 5,
        text: 'The sunrise tour was absolutely magical! Our guide knew all the best spots and helped me capture shots I never thought possible. Highly recommend!',
    },
    {
        name: 'Michael Chen',
        role: 'Landscape Enthusiast',
        image: '👨‍💻',
        rating: 5,
        text: 'Best photography experience ever! The multi-day expedition pushed my skills to new heights. The guides were patient and incredibly knowledgeable.',
    },
    {
        name: 'Emma Rodriguez',
        role: 'Professional Photographer',
        image: '👩‍🎨',
        rating: 5,
        text: 'As a professional, I was impressed by the attention to detail and the unique locations we visited. This is not your average tour!',
    },
    {
        name: 'David Kim',
        role: 'Hobbyist Photographer',
        image: '👨‍🔬',
        rating: 5,
        text: 'I was a complete beginner, but the guides made me feel comfortable and taught me so much. My photos turned out amazing!',
    },
];

export function TestimonialsCarousel() {
    return (
        <Carousel
            opts={{ loop: true }}
            autoplay
            autoplayDelay={5000}
            className="w-full max-w-4xl mx-auto"
        >
            {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                    <Card className="border-none shadow-lg">
                        <CardContent className="p-8 md:p-12 text-center space-y-6">
                            <div className="flex justify-center gap-1">
                                {Array.from({ length: testimonial.rating }).map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-lg md:text-xl text-muted-foreground italic">
                                "{testimonial.text}"
                            </p>
                            <div className="flex items-center justify-center gap-4">
                                <div className="text-4xl">{testimonial.image}</div>
                                <div className="text-left">
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </CarouselItem>
            ))}
        </Carousel>
    );
}
