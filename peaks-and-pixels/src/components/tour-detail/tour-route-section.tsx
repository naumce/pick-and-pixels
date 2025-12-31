'use client';

import { useEffect, useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { GlassCard } from '@/components/ui/glass-card';
import { EpicRoutePreview } from './epic-route-preview';
import { RouteStats } from './route-stats';
import { WaypointGallery } from './waypoint-gallery';
import { RouteHeroSection } from './route-hero-section';
import { Map as MapIcon, Mountain } from 'lucide-react';

const RoutePreviewMap = dynamic(
    () => import('./route-preview-map').then(mod => ({ default: mod.RoutePreviewMap })),
    { 
        ssr: false, 
        loading: () => <div className="w-full h-[500px] bg-muted rounded-xl animate-pulse flex items-center justify-center">
            <MapIcon className="w-12 h-12 text-gray-400 animate-spin" />
        </div> 
    }
);

interface TourRouteSectionProps {
    tourId: string;
    tourSlug?: string;
    duration?: number;
}

export function TourRouteSection({ tourId, tourSlug, duration }: TourRouteSectionProps) {
    const [route, setRoute] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedWaypoint, setSelectedWaypoint] = useState<number>(-1);
    const mapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        loadRoute();
    }, [tourId, tourSlug]);

    const loadRoute = async () => {
        try {
            // Use slug if available, otherwise fall back to tourId
            const identifier = tourSlug || tourId;
            console.log('🗺️ Loading route for:', identifier);
            
            const res = await fetch(`/api/tours/${identifier}/route`);
            console.log('🗺️ Route API response status:', res.status);
            
            if (res.ok) {
                const data = await res.json();
                console.log('🗺️ Route data:', data);
                console.log('🗺️ Has waypoints:', data?.waypoints?.length || 0);
                setRoute(data);
            } else {
                console.log('🗺️ Route not found or error');
            }
        } catch (error) {
            console.error('❌ Error loading route:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <GlassCard>
                <div className="h-64 flex items-center justify-center">
                    <MapIcon className="w-12 h-12 text-gray-400 animate-spin" />
                </div>
            </GlassCard>
        );
    }

    if (!route || !route.waypoints || route.waypoints.length === 0) {
        return null; // No route, don't show anything
    }

    const hasPhotos = route.waypoints.some((w: any) => w.photo_url || (w.images && w.images.length > 0));

    const scrollToMap = () => {
        mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const waypoints = route.waypoints.map((w: any) => {
        // DB has photo_url (single image), not images array
        // Convert to array format for UI
        const images = w.photo_url ? [w.photo_url] : [];
        
        return {
            lat: w.position?.lat || w.lat,
            lng: w.position?.lng || w.lng,
            type: w.waypoint_type || 'waypoint',
            title: w.title || `Waypoint ${w.order || ''}`,
            description: w.description,
            elevation: w.elevation_m || w.elevation,
            images: images, // Convert single photo_url to array
            order: w.order
        };
    });

    return (
        <div className="space-y-8" id="route-section">
            {/* Epic Hero Section */}
            <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                    <Mountain className="w-5 h-5" />
                    <span className="font-semibold">Interactive Map Experience</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold gradient-text">
                    Explore {waypoints.length} Epic Waypoints
                </h2>
                <p className="text-lg text-foreground-secondary max-w-2xl mx-auto">
                    🎯 Click any waypoint on the map to see photos • 🎬 Press "Auto-Play" for a guided tour • 🖼️ Navigate through stunning images
                </p>
            </div>

            {/* Route Stats - Compact Version */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                <div className="glass-card p-4 rounded-xl text-center">
                    <div className="text-3xl font-bold gradient-text">{route.distance_km || 0}km</div>
                    <div className="text-sm text-foreground-secondary mt-1">Distance</div>
                </div>
                <div className="glass-card p-4 rounded-xl text-center">
                    <div className="text-3xl font-bold gradient-text">{route.elevation_gain_m || 0}m</div>
                    <div className="text-sm text-foreground-secondary mt-1">Elevation Gain</div>
                </div>
                <div className="glass-card p-4 rounded-xl text-center">
                    <div className="text-3xl font-bold gradient-text">{waypoints.length}</div>
                    <div className="text-sm text-foreground-secondary mt-1">Waypoints</div>
                </div>
                <div className="glass-card p-4 rounded-xl text-center">
                    <div className="text-3xl font-bold gradient-text">{duration ? `${Math.floor(duration / 60)}h ${duration % 60}m` : '4h 0m'}</div>
                    <div className="text-sm text-foreground-secondary mt-1">Duration</div>
                </div>
            </div>

            {/* MAIN INTERACTIVE MAP - THE STAR! */}
            <div ref={mapRef} className="h-[80vh] min-h-[600px] max-h-[900px] scroll-mt-24">
                <RoutePreviewMap
                    route={route.route_data}
                    waypoints={waypoints}
                    startPoint={route.start_point}
                    meetingPoint={route.meeting_point_lat && route.meeting_point_lng ? {
                        lat: route.meeting_point_lat,
                        lng: route.meeting_point_lng
                    } : undefined}
                    onWaypointClick={(index) => setSelectedWaypoint(index)}
                />
            </div>

            {/* Optional: Waypoints Gallery for those who prefer grid view */}
            {hasPhotos && (
                <div className="mt-12">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-bold text-foreground">Photo Gallery</h3>
                        <p className="text-sm text-foreground-secondary">Or explore the map above for an interactive experience</p>
                    </div>
                    <WaypointGallery
                        waypoints={waypoints}
                        selectedIndex={selectedWaypoint}
                        onWaypointSelect={(index) => setSelectedWaypoint(index)}
                    />
                </div>
            )}
        </div>
    );
}

