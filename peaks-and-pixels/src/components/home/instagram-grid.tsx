'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface InstagramPost {
    id: string;
    imageUrl: string;
    likes: number;
    comments: number;
    caption: string;
}

export function InstagramGrid() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    // Mock Instagram posts - in production, fetch from Instagram API
    const posts: InstagramPost[] = [
        {
            id: '1',
            imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=75&auto=format',
            likes: 1247,
            comments: 43,
            caption: 'Sunrise at 2,500m elevation 🏔️'
        },
        {
            id: '2',
            imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=75&auto=format',
            likes: 2156,
            comments: 67,
            caption: 'Golden hour magic ✨'
        },
        {
            id: '3',
            imageUrl: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=400&q=75&auto=format',
            likes: 892,
            comments: 28,
            caption: 'Morning mist over the peaks 🌄'
        },
        {
            id: '4',
            imageUrl: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&q=75&auto=format',
            likes: 1834,
            comments: 52,
            caption: 'Adventure awaits! 📸'
        },
        {
            id: '5',
            imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=75&auto=format',
            likes: 3421,
            comments: 91,
            caption: 'Epic mountain panorama 🗻'
        },
        {
            id: '6',
            imageUrl: 'https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?w=400&q=75&auto=format',
            likes: 1567,
            comments: 38,
            caption: 'Capturing nature\'s beauty 🌲'
        }
    ];

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <Instagram className="w-8 h-8 text-pink-600" />
                        <h2 className="text-4xl md:text-5xl font-bold gradient-text">
                            Live From The Mountains
                        </h2>
                    </div>
                    <p className="text-xl text-foreground-secondary max-w-2xl mx-auto">
                        Join our community of adventurers 📸 Follow us @peaksandpixels
                    </p>
                    <a
                        href="https://instagram.com/peaksandpixels"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 text-primary-600 hover:text-primary-700 font-medium transition-colors"
                    >
                        View on Instagram
                        <ExternalLink className="w-4 h-4" />
                    </a>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {posts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className="relative aspect-square group cursor-pointer overflow-hidden rounded-2xl"
                        >
                            {/* Image */}
                            <Image
                                src={post.imageUrl}
                                alt={post.caption}
                                fill
                                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                loading="lazy"
                                placeholder="blur"
                                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                            />

                            {/* Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
                                hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                            }`}>
                                <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
                                    {/* Stats */}
                                    <div className="flex items-center gap-4 text-white">
                                        <div className="flex items-center gap-1">
                                            <Heart className="w-5 h-5 fill-white" />
                                            <span className="font-bold">{post.likes.toLocaleString()}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <MessageCircle className="w-5 h-5" />
                                            <span className="font-bold">{post.comments}</span>
                                        </div>
                                    </div>
                                    {/* Caption */}
                                    <p className="text-white text-sm line-clamp-2">{post.caption}</p>
                                </div>
                            </div>

                            {/* Hover Border */}
                            <div className={`absolute inset-0 border-4 border-primary-600 rounded-2xl transition-opacity duration-300 pointer-events-none ${
                                hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                            }`} />
                        </motion.div>
                    ))}
                </div>

                {/* Follow CTA */}
                <div className="mt-12 text-center">
                    <GlassCard className="inline-block">
                        <div className="flex items-center gap-4 px-6 py-4">
                            <Instagram className="w-8 h-8 text-pink-600" />
                            <div className="text-left">
                                <p className="font-bold">35.2K Followers</p>
                                <p className="text-sm text-foreground-secondary">Join our adventure community</p>
                            </div>
                            <a
                                href="https://instagram.com/peaksandpixels"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full font-bold hover:scale-105 transition-transform"
                            >
                                Follow
                            </a>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </section>
    );
}

