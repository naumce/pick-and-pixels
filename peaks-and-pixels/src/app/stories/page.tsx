'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Mountain, Clock, User, Heart, MessageCircle, Bookmark, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface Story {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    author: {
        name: string;
        avatar: string;
    };
    coverImage: string;
    elevation: number;
    location: string;
    readTime: number;
    publishedAt: string;
    likes: number;
    comments: number;
    tags: string[];
}

export default function StoriesPage() {
    const [stories, setStories] = useState<Story[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'summit' | 'adventure' | 'culture'>('all');

    useEffect(() => {
        // TODO: Fetch from API
        const mockStories: Story[] = [
            {
                id: '1',
                title: 'Conquering Jablanica Peak: A Dawn Summit Push',
                excerpt: 'Starting at 3 AM, our team of 8 climbers embarked on the ultimate test of endurance and spirit. The stars guided us up the frozen trail...',
                content: 'Full story content here...',
                author: {
                    name: 'Elena Kostova',
                    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
                },
                coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&auto=format',
                elevation: 2465,
                location: 'Jablanica Peak, North Macedonia',
                readTime: 8,
                publishedAt: '2 days ago',
                likes: 247,
                comments: 34,
                tags: ['Summit', 'Alpine', 'Team Adventure'],
            },
            {
                id: '2',
                title: 'Golden Hour on Golem Korab: A Photographers Dream',
                excerpt: 'At 2,764 meters, Golem Korab offers the most spectacular sunrise in the Balkans. This is the story of chasing that perfect light...',
                content: 'Full story content here...',
                author: {
                    name: 'Stefan Dimitrov',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
                },
                coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80&auto=format',
                elevation: 2764,
                location: 'Golem Korab, Albania-Macedonia Border',
                readTime: 12,
                publishedAt: '5 days ago',
                likes: 389,
                comments: 52,
                tags: ['Photography', 'Sunrise', 'Alpine'],
            },
            {
                id: '3',
                title: 'My First Summit: From Fear to Triumph',
                excerpt: 'I never thought I could climb a mountain. At 45, overweight and out of shape, I decided to change my life. This is that journey...',
                content: 'Full story content here...',
                author: {
                    name: 'Maria Popovic',
                    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
                },
                coverImage: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200&q=80&auto=format',
                elevation: 1893,
                location: 'Pelister National Park',
                readTime: 15,
                publishedAt: '1 week ago',
                likes: 892,
                comments: 127,
                tags: ['Inspiration', 'Personal Journey', 'Beginner'],
            },
        ];

        setTimeout(() => {
            setStories(mockStories);
            setLoading(false);
        }, 500);
    }, []);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-background">
                {/* Hero */}
                <section className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 dark:from-primary/20 dark:via-accent/10 dark:to-primary/20 py-16 border-b border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center"
                        >
                            <div className="flex items-center justify-center gap-3 mb-4">
                                <Mountain className="w-12 h-12 text-accent" />
                                <h1 className="text-5xl md:text-6xl font-bold gradient-text">
                                    Summit Stories
                                </h1>
                            </div>
                            <p className="text-xl text-foreground-secondary max-w-3xl mx-auto mb-8">
                                Real adventures from real climbers. Every summit has a story, every trail has a tale. Read the journeys that inspire us all.
                            </p>

                            {/* Filter Tabs */}
                            <div className="flex flex-wrap justify-center gap-3">
                                {[
                                    { id: 'all', label: '🏔️ All Stories' },
                                    { id: 'summit', label: '⛰️ Summit Victories' },
                                    { id: 'adventure', label: '🥾 Adventure Tales' },
                                    { id: 'culture', label: '🏕️ Mountain Culture' },
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setFilter(tab.id as any)}
                                        className={`
                                            px-6 py-3 rounded-full font-semibold transition-all
                                            ${filter === tab.id
                                                ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                                                : 'glass-card hover:scale-105'
                                            }
                                        `}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Stories Grid */}
                <section className="py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {loading ? (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="glass-card rounded-2xl p-6 animate-pulse">
                                        <div className="aspect-video bg-background-elevated rounded-xl mb-4" />
                                        <div className="h-8 bg-background-elevated rounded mb-3" />
                                        <div className="h-4 bg-background-elevated rounded w-3/4" />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {stories.map((story, index) => (
                                    <motion.article
                                        key={story.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        className="glass-card rounded-2xl overflow-hidden hover:shadow-2xl transition-all group"
                                    >
                                        <Link href={`/stories/${story.id}`}>
                                            {/* Cover Image */}
                                            <div className="relative aspect-video overflow-hidden">
                                                <Image
                                                    src={story.coverImage}
                                                    alt={story.title}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                                
                                                {/* Elevation Badge */}
                                                <div className="absolute top-4 right-4 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-lg text-white text-sm font-bold flex items-center gap-1">
                                                    <Mountain className="w-4 h-4" />
                                                    {story.elevation.toLocaleString()}m
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="p-6">
                                                {/* Author & Meta */}
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full overflow-hidden relative">
                                                            <Image
                                                                src={story.author.avatar}
                                                                alt={story.author.name}
                                                                fill
                                                                className="object-cover"
                                                                sizes="40px"
                                                            />
                                                        </div>
                                                        <div>
                                                            <div className="font-semibold text-foreground text-sm">
                                                                {story.author.name}
                                                            </div>
                                                            <div className="text-xs text-foreground-tertiary">
                                                                {story.publishedAt}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-1 text-xs text-foreground-secondary">
                                                        <Clock className="w-3.5 h-3.5" />
                                                        {story.readTime} min read
                                                    </div>
                                                </div>

                                                {/* Title */}
                                                <h2 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                                                    {story.title}
                                                </h2>

                                                {/* Location */}
                                                <p className="text-sm text-foreground-secondary mb-3">
                                                    📍 {story.location}
                                                </p>

                                                {/* Excerpt */}
                                                <p className="text-foreground-secondary mb-4 line-clamp-3">
                                                    {story.excerpt}
                                                </p>

                                                {/* Tags */}
                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    {story.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="px-3 py-1 bg-background-elevated rounded-full text-xs font-medium text-foreground-secondary"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                {/* Stats */}
                                                <div className="flex items-center gap-4 pt-4 border-t border-border">
                                                    <button className="flex items-center gap-1.5 text-foreground-secondary hover:text-error transition-colors">
                                                        <Heart className="w-5 h-5" />
                                                        <span className="text-sm font-medium">{story.likes}</span>
                                                    </button>
                                                    <button className="flex items-center gap-1.5 text-foreground-secondary hover:text-primary transition-colors">
                                                        <MessageCircle className="w-5 h-5" />
                                                        <span className="text-sm font-medium">{story.comments}</span>
                                                    </button>
                                                    <button className="flex items-center gap-1.5 text-foreground-secondary hover:text-accent transition-colors ml-auto">
                                                        <Bookmark className="w-5 h-5" />
                                                    </button>
                                                    <button className="flex items-center gap-1.5 text-foreground-secondary hover:text-success transition-colors">
                                                        <Share2 className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.article>
                                ))}
                            </div>
                        )}

                        {/* Load More */}
                        {!loading && (
                            <div className="text-center mt-12">
                                <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                                    Load More Stories
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 dark:from-primary/20 dark:via-accent/10 dark:to-primary/20 border-t border-border">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold gradient-text mb-4">
                            Share Your Summit Story
                        </h2>
                        <p className="text-lg text-foreground-secondary mb-8">
                            Every climb has a tale. Share your journey, inspire fellow adventurers, and become part of the mountain community.
                        </p>
                        <Link href="/admin/content">
                            <button className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-bold text-lg hover:shadow-xl transition-all">
                                Start Writing Your Story
                            </button>
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

