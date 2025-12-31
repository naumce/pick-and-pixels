'use client';

import { useState } from 'react';
import { Heart, MessageCircle, Share2, MapPin, Eye, Flame, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface FeedPostProps {
    post: any;
}

export function FeedPost({ post }: FeedPostProps) {
    const [isLiked, setIsLiked] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showAllImages, setShowAllImages] = useState(false);

    const handleLike = () => {
        setIsLiked(!isLiked);
        // TODO: API call to like post
    };

    const handleShare = () => {
        // TODO: Share functionality
        if (navigator.share) {
            navigator.share({
                title: post.title,
                text: post.caption,
                url: window.location.href,
            });
        }
    };

    return (
        <div className="glass-card rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
            {/* Live Badge */}
            {post.isLive && (
                <div className="absolute top-4 right-4 z-10">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-error/90 backdrop-blur-sm rounded-full text-white text-sm font-bold shadow-lg">
                        <Flame className="w-4 h-4 animate-pulse" />
                        LIVE
                        {post.liveViewers && (
                            <>
                                <span className="w-1 h-1 bg-white rounded-full" />
                                <Users className="w-3 h-3" />
                                <span>{post.liveViewers}</span>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* Image Gallery */}
            <div className="relative aspect-square bg-background-elevated">
                <Image
                    src={post.images[currentImageIndex]}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                />

                {/* Image Counter & Navigation */}
                {post.images.length > 1 && (
                    <>
                        <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                            {currentImageIndex + 1} / {post.images.length}
                        </div>

                        {/* Navigation Dots */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                            {post.images.map((_: any, index: number) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentImageIndex(index)}
                                    className={`w-2 h-2 rounded-full transition-all ${
                                        index === currentImageIndex
                                            ? 'bg-white w-6'
                                            : 'bg-white/50 hover:bg-white/75'
                                    }`}
                                />
                            ))}
                        </div>

                        {/* Previous/Next Buttons */}
                        {currentImageIndex > 0 && (
                            <button
                                onClick={() => setCurrentImageIndex(currentImageIndex - 1)}
                                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                            >
                                ←
                            </button>
                        )}
                        {currentImageIndex < post.images.length - 1 && (
                            <button
                                onClick={() => setCurrentImageIndex(currentImageIndex + 1)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                            >
                                →
                            </button>
                        )}
                    </>
                )}
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
                {/* Author & Time */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                            {post.author.name[0]}
                        </div>
                        <div>
                            <p className="font-semibold text-foreground">{post.author.name}</p>
                            <p className="text-sm text-foreground-tertiary">{post.createdAt}</p>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-1 text-foreground-secondary text-sm">
                        <MapPin className="w-4 h-4" />
                        <span>{post.location}</span>
                    </div>
                </div>

                {/* Title & Caption */}
                <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{post.title}</h3>
                    <p className="text-foreground-secondary">{post.caption}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag: string) => (
                        <span
                            key={tag}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                {/* Stats & Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-foreground-secondary">
                        <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            <span>{post.stats.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            <span>{post.stats.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            <span>{post.stats.comments}</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={handleLike}
                            className={`p-2 rounded-full transition-colors ${
                                isLiked
                                    ? 'bg-error/20 text-error'
                                    : 'bg-background-elevated hover:bg-background-overlay'
                            }`}
                        >
                            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                        </motion.button>

                        <button className="p-2 rounded-full bg-background-elevated hover:bg-background-overlay transition-colors">
                            <MessageCircle className="w-5 h-5" />
                        </button>

                        <button
                            onClick={handleShare}
                            className="p-2 rounded-full bg-background-elevated hover:bg-background-overlay transition-colors"
                        >
                            <Share2 className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Tour CTA */}
                <Link href={`/tours/${post.tour.slug}`}>
                    <button className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                        Book {post.tour.name} →
                    </button>
                </Link>
            </div>
        </div>
    );
}

