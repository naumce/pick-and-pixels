'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Mountain, Clock, Heart, MessageCircle, Share2, Bookmark, ArrowLeft, User } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function StoryDetailPage() {
    const params = useParams();
    const [story, setStory] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // TODO: Fetch from API
        setTimeout(() => {
            setStory({
                id: params.id,
                title: 'Conquering Jablanica Peak: A Dawn Summit Push',
                content: `
                    <p>The alarm pierced the darkness at 2:45 AM. Outside, the world was still asleep, but we had a mountain to climb.</p>
                    
                    <h2>The Alpine Start</h2>
                    <p>Our team of 8 gathered at the trailhead, headlamps cutting through the pre-dawn darkness. At 2,465 meters, Jablanica Peak isn't the tallest in the Balkans, but it demands respect. The forecast promised clear skies—a precious weather window we couldn't waste.</p>
                    
                    <p>Elena, our guide, briefed us one final time: "Stay together, watch your footing, and remember—the summit is optional, but coming down is mandatory."</p>
                    
                    <h2>The Ascent</h2>
                    <p>The first hour passed in meditative silence, our breathing synchronized with our steps. As dawn broke, the landscape transformed. What was hidden in darkness revealed itself in shades of gold and pink.</p>
                    
                    <p>At 1,800 meters, we took our first break. The valley below was still cloaked in morning mist, while we stood in full sunlight. This is alpenglow—nature's reward for those who start before dawn.</p>
                    
                    <h2>The Challenge</h2>
                    <p>The final push tested us all. The trail steepened, the air thinned. Every breath became deliberate, every step measured. But we had each other. When Maria struggled, Stefan offered encouragement. When I faltered, Elena was there.</p>
                    
                    <p>This is what mountains teach us: vulnerability isn't weakness. It's the bridge that connects us.</p>
                    
                    <h2>The Summit</h2>
                    <p>At 9:15 AM, we stood on top. 2,465 meters above sea level. 360-degree views of the Balkans stretching to every horizon. The Adriatic sparkled to the west, Albania's peaks rose to the south, and Macedonia's valleys rolled east.</p>
                    
                    <p>We were 8 strangers who started in darkness. We were a family standing in the light.</p>
                    
                    <h2>The Lesson</h2>
                    <p>Mountains don't care about your job title, your bank account, or your Instagram followers. They only ask: are you willing to try?</p>
                    
                    <p>Jablanica taught me that summit victories aren't about reaching the top—they're about discovering what you're capable of when you take that first step into the darkness.</p>
                `,
                author: {
                    name: 'Elena Kostova',
                    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
                    bio: 'Mountain guide, photographer, and storyteller. 15 years exploring the Balkans.',
                },
                coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&auto=format',
                elevation: 2465,
                location: 'Jablanica Peak, North Macedonia',
                readTime: 8,
                publishedAt: '2 days ago',
                likes: 247,
                comments: 34,
                isLiked: false,
                isBookmarked: false,
            });
            setLoading(false);
        }, 500);
    }, [params.id]);

    if (loading || !story) {
        return (
            <>
                <Header />
                <main className="min-h-screen bg-background flex items-center justify-center">
                    <div className="text-center">
                        <Mountain className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
                        <p className="text-foreground-secondary">Loading story...</p>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="min-h-screen bg-background">
                {/* Hero Image */}
                <div className="relative h-[60vh] w-full">
                    <Image
                        src={story.coverImage}
                        alt={story.title}
                        fill
                        className="object-cover"
                        priority
                        sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                    
                    {/* Back Button */}
                    <div className="absolute top-24 left-4 sm:left-8">
                        <Link href="/stories">
                            <button className="px-4 py-2 glass-card rounded-lg flex items-center gap-2 hover:bg-background-elevated transition-colors">
                                <ArrowLeft className="w-5 h-5" />
                                <span>Back to Stories</span>
                            </button>
                        </Link>
                    </div>

                    {/* Elevation Badge */}
                    <div className="absolute top-24 right-4 sm:right-8 px-4 py-2 glass-card rounded-lg flex items-center gap-2">
                        <Mountain className="w-5 h-5 text-primary" />
                        <span className="font-bold">{story.elevation.toLocaleString()}m</span>
                    </div>
                </div>

                {/* Article Content */}
                <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
                    <div className="glass-card rounded-2xl p-8 md:p-12">
                        {/* Title */}
                        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
                            {story.title}
                        </h1>

                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-4 mb-8 pb-8 border-b border-border">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full overflow-hidden relative">
                                    <Image
                                        src={story.author.avatar}
                                        alt={story.author.name}
                                        fill
                                        className="object-cover"
                                        sizes="48px"
                                    />
                                </div>
                                <div>
                                    <div className="font-semibold text-foreground">
                                        {story.author.name}
                                    </div>
                                    <div className="text-sm text-foreground-tertiary">
                                        {story.publishedAt} • {story.readTime} min read
                                    </div>
                                </div>
                            </div>

                            <div className="ml-auto flex items-center gap-3">
                                <button className="p-2 rounded-lg hover:bg-background-elevated transition-colors">
                                    <Heart className={`w-6 h-6 ${story.isLiked ? 'fill-error text-error' : 'text-foreground-secondary'}`} />
                                </button>
                                <button className="p-2 rounded-lg hover:bg-background-elevated transition-colors">
                                    <Bookmark className={`w-6 h-6 ${story.isBookmarked ? 'fill-accent text-accent' : 'text-foreground-secondary'}`} />
                                </button>
                                <button className="p-2 rounded-lg hover:bg-background-elevated transition-colors">
                                    <Share2 className="w-6 h-6 text-foreground-secondary" />
                                </button>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="mb-8 p-4 bg-primary/5 rounded-lg">
                            <p className="text-sm font-medium text-foreground">
                                📍 {story.location}
                            </p>
                        </div>

                        {/* Content */}
                        <div 
                            className="prose prose-lg dark:prose-invert max-w-none"
                            dangerouslySetInnerHTML={{ __html: story.content }}
                        />

                        {/* Engagement Stats */}
                        <div className="mt-12 pt-8 border-t border-border flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <Heart className="w-5 h-5 text-error" />
                                <span className="font-semibold">{story.likes} likes</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MessageCircle className="w-5 h-5 text-primary" />
                                <span className="font-semibold">{story.comments} comments</span>
                            </div>
                        </div>
                    </div>

                    {/* Author Bio */}
                    <div className="glass-card rounded-2xl p-8 mt-8">
                        <h3 className="text-xl font-bold text-foreground mb-4">About the Author</h3>
                        <div className="flex items-start gap-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden relative flex-shrink-0">
                                <Image
                                    src={story.author.avatar}
                                    alt={story.author.name}
                                    fill
                                    className="object-cover"
                                    sizes="64px"
                                />
                            </div>
                            <div>
                                <div className="font-bold text-lg text-foreground mb-1">
                                    {story.author.name}
                                </div>
                                <p className="text-foreground-secondary">
                                    {story.author.bio}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Comments Section */}
                    <div className="glass-card rounded-2xl p-8 mt-8 mb-12">
                        <h3 className="text-xl font-bold text-foreground mb-6">
                            Comments ({story.comments})
                        </h3>
                        <div className="text-center py-12 text-foreground-secondary">
                            <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                            <p>Comments coming soon...</p>
                        </div>
                    </div>
                </article>
            </main>
            <Footer />
        </>
    );
}

