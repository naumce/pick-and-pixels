'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { BookOpen, ArrowRight, Calendar, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Story {
    id: string;
    title: string;
    excerpt: string;
    imageUrl: string;
    author: string;
    date: string;
    readTime: string;
    category: string;
}

export function AdventureStories() {
    // Mock stories - in production, fetch from CMS/blog
    const stories: Story[] = [
        {
            id: '1',
            title: 'Conquering Jablanica Peak at Dawn',
            excerpt: 'A journey through mist and mountains, capturing the perfect sunrise shot that changed everything...',
            imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=75&auto=format',
            author: 'Stefan Dimitrov',
            date: 'Dec 5, 2025',
            readTime: '5 min',
            category: 'Adventure'
        },
        {
            id: '2',
            title: 'The Secret Photography Spots of Mavrovo',
            excerpt: 'Hidden gems that only locals know about. Discover the untouched beauty of North Macedonia...',
            imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=75&auto=format',
            author: 'Elena Kostova',
            date: 'Dec 3, 2025',
            readTime: '7 min',
            category: 'Culture'
        },
        {
            id: '3',
            title: 'Winter Photography: A Different Beast',
            excerpt: 'What I learned shooting in -15°C conditions and why it was worth every frozen finger...',
            imageUrl: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=600&q=75&auto=format',
            author: 'Marko Petrovski',
            date: 'Nov 28, 2025',
            readTime: '6 min',
            category: 'Tips'
        }
    ];

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <BookOpen className="w-8 h-8 text-primary-600" />
                        <h2 className="text-4xl md:text-5xl font-bold gradient-text">
                            Adventure Stories
                        </h2>
                    </div>
                    <p className="text-xl text-foreground-secondary max-w-2xl mx-auto">
                        Real stories from real adventurers. Get inspired, learn tips, and discover hidden gems 🏔️
                    </p>
                </div>

                {/* Stories Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {stories.map((story, index) => (
                        <motion.div
                            key={story.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                        >
                            <Link href={`/stories/${story.id}`}>
                                <GlassCard variant="interactive" className="h-full group overflow-hidden">
                                    {/* Image */}
                                    <div className="relative h-48 -m-6 mb-4 overflow-hidden">
                                        <Image
                                            src={story.imageUrl}
                                            alt={story.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            loading="lazy"
                                            placeholder="blur"
                                            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                                        />
                                        {/* Category Badge */}
                                        <div className="absolute top-4 left-4">
                                            <div className="px-3 py-1 rounded-full glass-card text-xs font-bold backdrop-blur-xl">
                                                {story.category}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="space-y-3">
                                        <h3 className="text-xl font-bold group-hover:text-primary-600 transition-colors">
                                            {story.title}
                                        </h3>
                                        <p className="text-sm text-foreground-secondary line-clamp-2">
                                            {story.excerpt}
                                        </p>

                                        {/* Meta */}
                                        <div className="flex flex-wrap items-center gap-4 text-xs text-foreground-tertiary pt-3 border-t border-white/20">
                                            <span className="font-medium">{story.author}</span>
                                            <div className="flex items-center gap-1">
                                                <Calendar className="w-3 h-3" />
                                                {story.date}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {story.readTime} read
                                            </div>
                                        </div>

                                        {/* Read More */}
                                        <div className="flex items-center gap-2 text-primary-600 font-medium text-sm group-hover:gap-3 transition-all">
                                            Read Story
                                            <ArrowRight className="w-4 h-4" />
                                        </div>
                                    </div>
                                </GlassCard>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* View All CTA */}
                <div className="text-center">
                    <Link href="/stories">
                        <GradientButton gradient="purple" size="lg">
                            View All Stories
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </GradientButton>
                    </Link>
                </div>
            </div>
        </section>
    );
}

