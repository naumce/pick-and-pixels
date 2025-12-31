'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Badge } from '@/components/ui/badge';
import { Star, ThumbsUp, MessageCircle, User, Camera, Mountain, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface Review {
    id: string;
    name: string;
    avatar?: string;
    rating: number;
    date: string;
    title: string;
    content: string;
    images?: string[];
    helpful: number;
    verified: boolean;
}

export function TourReviews() {
    const [reviews, setReviews] = useState<Review[]>([
        {
            id: '1',
            name: 'Sarah Johnson',
            rating: 5,
            date: '2 weeks ago',
            title: 'Absolutely Breathtaking!',
            content: 'This was hands down the best photography tour I\'ve ever been on. Our guide knew exactly where to go for the golden hour shots. The route was challenging but totally worth it!',
            images: [],
            helpful: 12,
            verified: true
        },
        {
            id: '2',
            name: 'Marcus Chen',
            rating: 5,
            date: '1 month ago',
            title: 'Professional & Unforgettable',
            content: 'Amazing experience from start to finish. The guides were professional, the locations were stunning, and I got some portfolio-worthy shots. Highly recommend!',
            images: [],
            helpful: 8,
            verified: true
        },
        {
            id: '3',
            name: 'Emma Rodriguez',
            rating: 4,
            date: '1 month ago',
            title: 'Great Tour, Tough Climb',
            content: 'Beautiful views and excellent photography opportunities. The hike was more challenging than expected, so make sure you\'re prepared physically. Our guide was fantastic though!',
            images: [],
            helpful: 5,
            verified: true
        }
    ]);

    const [showAll, setShowAll] = useState(false);
    const displayedReviews = showAll ? reviews : reviews.slice(0, 3);

    const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    const ratingCounts = [5, 4, 3, 2, 1].map(rating => ({
        rating,
        count: reviews.filter(r => r.rating === rating).length,
        percentage: (reviews.filter(r => r.rating === rating).length / reviews.length) * 100
    }));

    return (
        <div className="space-y-6">
            {/* Overall Rating */}
            <GlassCard>
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Rating Summary */}
                    <div className="text-center md:border-r md:border-white/20 dark:border-gray-800/50 md:pr-8">
                        <div className="text-6xl font-bold mb-2">{averageRating.toFixed(1)}</div>
                        <div className="flex items-center justify-center gap-1 mb-2">
                            {[1, 2, 3, 4, 5].map(star => (
                                <Star
                                    key={star}
                                    className={`w-5 h-5 ${
                                        star <= averageRating
                                            ? 'fill-yellow-500 text-yellow-500'
                                            : 'text-gray-300'
                                    }`}
                                />
                            ))}
                        </div>
                        <p className="text-sm text-foreground-secondary">
                            Based on {reviews.length} reviews
                        </p>
                    </div>

                    {/* Rating Breakdown */}
                    <div className="flex-1 space-y-2">
                        {ratingCounts.map(({ rating, count, percentage }) => (
                            <div key={rating} className="flex items-center gap-3">
                                <div className="flex items-center gap-1 w-16">
                                    <span className="text-sm font-medium">{rating}</span>
                                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                                </div>
                                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 transition-all"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                                <span className="text-sm text-foreground-secondary w-8">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </GlassCard>

            {/* Reviews List */}
            <div className="space-y-4">
                {displayedReviews.map((review, index) => (
                    <motion.div
                        key={review.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <GlassCard>
                            <div className="flex items-start gap-4">
                                {/* Avatar */}
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                                    <User className="w-6 h-6 text-white" />
                                </div>

                                <div className="flex-1">
                                    {/* Header */}
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="font-bold">{review.name}</h4>
                                                {review.verified && (
                                                    <Badge className="bg-success text-white text-xs">
                                                        ✓ Verified
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="flex items-center gap-1">
                                                    {[1, 2, 3, 4, 5].map(star => (
                                                        <Star
                                                            key={star}
                                                            className={`w-4 h-4 ${
                                                                star <= review.rating
                                                                    ? 'fill-yellow-500 text-yellow-500'
                                                                    : 'text-gray-300'
                                                            }`}
                                                        />
                                                    ))}
                                                </div>
                                                <span className="text-sm text-foreground-tertiary">
                                                    {review.date}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <h5 className="font-bold mb-2">{review.title}</h5>
                                    <p className="text-foreground-secondary mb-3">{review.content}</p>

                                    {/* Actions */}
                                    <div className="flex items-center gap-4">
                                        <button className="flex items-center gap-2 text-sm text-foreground-secondary hover:text-primary-600 transition-colors">
                                            <ThumbsUp className="w-4 h-4" />
                                            <span>Helpful ({review.helpful})</span>
                                        </button>
                                        <button className="flex items-center gap-2 text-sm text-foreground-secondary hover:text-primary-600 transition-colors">
                                            <MessageCircle className="w-4 h-4" />
                                            <span>Reply</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>

            {/* Show More Button */}
            {reviews.length > 3 && (
                <div className="text-center">
                    <GradientButton
                        onClick={() => setShowAll(!showAll)}
                        variant="outline"
                        size="lg"
                    >
                        {showAll ? 'Show Less' : `Show All ${reviews.length} Reviews`}
                    </GradientButton>
                </div>
            )}

            {/* Write Review */}
            <GlassCard>
                <div className="text-center py-8">
                    <Camera className="w-12 h-12 mx-auto mb-4 text-primary-600" />
                    <h3 className="text-xl font-bold mb-2">Taken This Tour?</h3>
                    <p className="text-foreground-secondary mb-4">
                        Share your experience and help others discover this adventure!
                    </p>
                    <GradientButton size="lg" gradient="primary">
                        Write a Review
                    </GradientButton>
                </div>
            </GlassCard>
        </div>
    );
}


