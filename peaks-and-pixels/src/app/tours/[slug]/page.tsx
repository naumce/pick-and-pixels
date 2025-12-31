import { Header } from '@/components/layout/header';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Badge } from '@/components/ui/badge';
import { TourRouteSection } from '@/components/tour-detail/tour-route-section';
import { ImageGalleryLightbox } from '@/components/tour-detail/image-gallery-lightbox';
import { DifficultyVisualizer } from '@/components/tour-detail/difficulty-visualizer';
import { LiveWeatherWidget } from '@/components/tour-detail/live-weather-widget';
import { ShareTourButton } from '@/components/tour-detail/share-tour-button';
import { PreparationChecklist } from '@/components/tour-detail/preparation-checklist';
import { CulturalInsights } from '@/components/tour-detail/cultural-insights';
import { SafetyInfo } from '@/components/tour-detail/safety-info';
import { SimilarTours } from '@/components/tour-detail/similar-tours';
import { BookingCalendar } from '@/components/tour-detail/booking-calendar';
import { TourReviews } from '@/components/tour-detail/tour-reviews';
import { TourFAQ } from '@/components/tour-detail/tour-faq';
import { PrintItinerary } from '@/components/tour-detail/print-itinerary';
import { CountdownTimer } from '@/components/tour-detail/countdown-timer';
import { BestTimeWidget } from '@/components/tour-detail/best-time-widget';
import { supabase } from '@/lib/supabase';
import { Clock, Users, MapPin, Calendar, Check, X, Mountain } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

async function getTour(slug: string) {
    const { data: tour, error } = await supabase
        .from('tours')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error || !tour) {
        return null;
    }

    return tour;
}

export default async function TourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const tour = await getTour(slug);

    if (!tour) {
        notFound();
    }

    const priceInEuros = (tour.base_price / 100).toFixed(0);
    const durationInMinutes = tour.duration || tour.duration_minutes || 240;
    const durationDisplay = tour.duration_display || `${Math.floor(durationInMinutes / 60)} hours`;

    return (
        <>
            <Header />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
                {/* Hero Image */}
                <div className="relative h-[60vh] overflow-hidden">
                    {tour.cover_image_url ? (
                        <Image
                            src={tour.cover_image_url}
                            alt={tour.name}
                            fill
                            sizes="100vw"
                            className="object-cover"
                            priority
                        />
                    ) : tour.featured_image_url && tour.featured_image_url[0] ? (
                        <Image
                            src={tour.featured_image_url[0]}
                            alt={tour.name}
                            fill
                            sizes="100vw"
                            className="object-cover"
                            priority
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    
                    {/* Hero Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                        <div className="max-w-7xl mx-auto">
                            <Badge className="mb-4 bg-white/20 backdrop-blur-sm text-white">{tour.type}</Badge>
                            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">{tour.name}</h1>
                            {tour.tagline && (
                                <p className="text-xl text-white/90 max-w-3xl">{tour.tagline}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Route Section - Show FIRST if exists */}
                            <TourRouteSection tourId={tour.id} tourSlug={slug} duration={durationInMinutes} />

                            {/* Gallery */}
                            {tour.gallery_images && tour.gallery_images.length > 0 && (
                                <div>
                                    <h2 className="text-2xl font-bold mb-4">Photo Gallery</h2>
                                    <ImageGalleryLightbox 
                                        images={tour.gallery_images}
                                        coverImage={tour.cover_image_url}
                                    />
                                </div>
                            )}

                            {/* Actions Bar */}
                            <div className="flex items-center justify-between flex-wrap gap-4">
                                <div>
                                    <h2 className="text-2xl font-bold">Tour Information</h2>
                                </div>
                                <PrintItinerary tourName={tour.name} tourId={tour.id} />
                            </div>

                            {/* Quick Info */}
                            <GlassCard>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="text-center">
                                        <Clock className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                                        <p className="text-sm text-foreground-secondary">Duration</p>
                                        <p className="font-semibold">{durationDisplay}</p>
                                    </div>
                                    <div className="text-center">
                                        <Users className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                                        <p className="text-sm text-foreground-secondary">Group Size</p>
                                        <p className="font-semibold">{tour.min_participants}-{tour.max_participants}</p>
                                    </div>
                                    <div className="text-center">
                                        <Mountain className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                                        <p className="text-sm text-foreground-secondary">Difficulty</p>
                                        <p className="font-semibold">{tour.difficulty}</p>
                                    </div>
                                    <div className="text-center">
                                        <MapPin className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                                        <p className="text-sm text-foreground-secondary">Location</p>
                                        <p className="font-semibold">{tour.location || tour.location_area || 'Struga'}</p>
                                    </div>
                                </div>
                            </GlassCard>

                            {/* Description */}
                            <GlassCard>
                                <h2 className="text-2xl font-bold mb-4">About This Tour</h2>
                                <p className="text-foreground-secondary leading-relaxed whitespace-pre-line">
                                    {tour.description}
                                </p>
                            </GlassCard>

                            {/* Highlights */}
                            {tour.highlights && tour.highlights.length > 0 && (
                                <GlassCard>
                                    <h2 className="text-2xl font-bold mb-4">Highlights</h2>
                                    <div className="grid md:grid-cols-2 gap-3">
                                        {tour.highlights.map((highlight: string, index: number) => (
                                            <div key={index} className="flex items-start gap-2">
                                                <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                                                <span className="text-foreground-secondary">{highlight}</span>
                                            </div>
                                        ))}
                                    </div>
                                </GlassCard>
                            )}

                            {/* What's Included */}
                            <div className="grid md:grid-cols-2 gap-6">
                                {tour.whats_included && tour.whats_included.length > 0 && (
                                    <GlassCard>
                                        <h3 className="text-xl font-bold mb-4">What's Included</h3>
                                        <div className="space-y-2">
                                            {tour.whats_included.map((item: string, index: number) => (
                                                <div key={index} className="flex items-start gap-2">
                                                    <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                                                    <span className="text-sm text-foreground-secondary">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </GlassCard>
                                )}

                                {tour.whats_not_included && tour.whats_not_included.length > 0 && (
                                    <GlassCard>
                                        <h3 className="text-xl font-bold mb-4">What's Not Included</h3>
                                        <div className="space-y-2">
                                            {tour.whats_not_included.map((item: string, index: number) => (
                                                <div key={index} className="flex items-start gap-2">
                                                    <X className="w-5 h-5 text-error flex-shrink-0 mt-0.5" />
                                                    <span className="text-sm text-foreground-secondary">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </GlassCard>
                                )}
                            </div>

                            {/* What to Bring */}
                            {tour.what_to_bring && tour.what_to_bring.length > 0 && (
                                <GlassCard>
                                    <h2 className="text-2xl font-bold mb-4">What to Bring</h2>
                                    <div className="grid md:grid-cols-2 gap-3">
                                        {tour.what_to_bring.map((item: string, index: number) => (
                                            <div key={index} className="flex items-start gap-2">
                                                <Check className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                                                <span className="text-foreground-secondary">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </GlassCard>
                            )}

                            {/* Cultural Insights */}
                            <CulturalInsights location={tour.location || 'North Macedonia'} />

                            {/* Safety Information */}
                            <SafetyInfo difficulty={tour.difficulty} hasRoute={false} />

                            {/* Preparation Checklist */}
                            <PreparationChecklist />

                            {/* Tour Reviews */}
                            <div>
                                <h2 className="text-3xl font-bold mb-6">Guest Reviews</h2>
                                <TourReviews />
                            </div>

                            {/* FAQ Section */}
                            <TourFAQ />
                        </div>

                        {/* Sidebar - Booking */}
                        <div className="lg:col-span-1 space-y-6">
                            {/* Interactive Booking Calendar */}
                            <div className="sticky top-24 space-y-6">
                                <BookingCalendar 
                                    tourId={tour.id}
                                    basePrice={tour.base_price}
                                    maxParticipants={tour.max_participants}
                                />

                            {/* Live Weather */}
                            <LiveWeatherWidget 
                                location={tour.location || 'Struga'}
                                lat={tour.latitude}
                                lng={tour.longitude}
                            />

                            {/* Difficulty Visualizer */}
                            <DifficultyVisualizer
                                difficulty={tour.difficulty}
                                duration={durationInMinutes}
                                distance={0}
                                elevationGain={0}
                            />

                            {/* Countdown Timer for Next Available */}
                            <CountdownTimer 
                                targetDate={new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)} 
                                tourName={tour.name}
                            />

                            {/* Best Time to Visit */}
                            <BestTimeWidget />
                            </div>
                        </div>
                    </div>

                    {/* Similar Tours */}
                    <div className="mt-16">
                        <SimilarTours 
                            currentTourId={tour.id}
                            tourType={tour.type}
                            difficulty={tour.difficulty}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

export const revalidate = 300;
