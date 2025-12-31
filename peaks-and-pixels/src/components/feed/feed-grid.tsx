'use client';

import { useState, useEffect } from 'react';
import { FeedPost } from './feed-post';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface FeedGridProps {
    filter: 'all' | 'live' | 'trending' | 'recent';
    tags: string[];
}

export function FeedGrid({ filter, tags }: FeedGridProps) {
    const [posts, setPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    useEffect(() => {
        fetchPosts();
    }, [filter, tags]);

    const fetchPosts = async () => {
        setLoading(true);
        
        // TODO: Replace with real API call
        // For now, mock data
        setTimeout(() => {
            const mockPosts = generateMockPosts(filter);
            setPosts(mockPosts);
            setLoading(false);
        }, 1000);
    };

    const generateMockPosts = (filter: string) => {
        // Mock data for demo
        const allPosts = [
            {
                id: '1',
                title: 'Jablanica Peak at Golden Hour',
                caption: 'Incredible sunrise this morning! The golden light hitting the peaks was absolutely magical ✨',
                images: [
                    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=75&auto=format',
                    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=75&auto=format',
                    'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=600&q=75&auto=format',
                ],
                tour: { name: 'Jablanica Sunrise Trek', slug: 'jablanica-sunrise' },
                author: { name: 'Stefan Dimitrov', avatar: null, type: 'guide' },
                stats: { views: 1247, likes: 234, comments: 18, shares: 12 },
                location: 'Jablanica Peak, Mavrovo',
                isLive: false,
                tags: ['sunrise', 'mavrovo', 'epic'],
                createdAt: '2 hours ago',
            },
            {
                id: '2',
                title: 'LIVE: Summit Push in Progress!',
                caption: 'We\'re 500m from the summit! The team is crushing it 💪 Weather is perfect, views are insane!',
                images: [
                    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=75&auto=format',
                ],
                tour: { name: 'Golem Korab Expedition', slug: 'golem-korab' },
                author: { name: 'Elena Kostova', avatar: null, type: 'guide' },
                stats: { views: 456, likes: 89, comments: 34, shares: 7 },
                location: 'Golem Korab',
                isLive: true,
                liveViewers: 23,
                tags: ['summit', 'live', 'expedition'],
                createdAt: '12 minutes ago',
            },
            {
                id: '3',
                title: 'Cultural Stop in Traditional Village',
                caption: 'Met incredible locals today who shared stories about the mountain. This is what adventure is all about! 🏘️',
                images: [
                    'https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?w=600&q=75&auto=format',
                    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&q=75&auto=format',
                ],
                tour: { name: 'Cultural Mountain Experience', slug: 'cultural-trek' },
                author: { name: 'Marko Petrovski', avatar: null, type: 'guide' },
                stats: { views: 892, likes: 156, comments: 28, shares: 15 },
                location: 'Galičnik Village',
                isLive: false,
                tags: ['culture', 'village', 'people'],
                createdAt: '5 hours ago',
            },
            {
                id: '4',
                title: 'Sunset Photography Masterclass',
                caption: 'Teaching the group how to capture that perfect golden hour shot. The light today was unreal! 📸',
                images: [
                    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=75&auto=format',
                    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=75&auto=format',
                    'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=600&q=75&auto=format',
                    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&q=75&auto=format',
                ],
                tour: { name: 'Photography Workshop', slug: 'photo-workshop' },
                author: { name: 'Stefan Dimitrov', avatar: null, type: 'guide' },
                stats: { views: 2341, likes: 445, comments: 67, shares: 34 },
                location: 'Lake Ohrid',
                isLive: false,
                tags: ['photography', 'sunset', 'workshop'],
                createdAt: '1 day ago',
            },
        ];

        // Filter based on active tab
        if (filter === 'live') {
            return allPosts.filter(p => p.isLive);
        } else if (filter === 'trending') {
            return allPosts.sort((a, b) => b.stats.likes - a.stats.likes);
        } else if (filter === 'recent') {
            return allPosts.sort((a, b) => {
                // Sort by createdAt (would be real timestamps in production)
                return 0; // Mock: already sorted
            });
        }

        return allPosts;
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                <p className="text-foreground-secondary">Loading adventures...</p>
            </div>
        );
    }

    if (posts.length === 0) {
        return (
            <div className="text-center py-20">
                <p className="text-2xl font-bold text-foreground mb-2">No posts yet</p>
                <p className="text-foreground-secondary">Check back soon for live adventures!</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {posts.map((post, index) => (
                <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                    <FeedPost post={post} />
                </motion.div>
            ))}
        </div>
    );
}

