'use client';

import { useRef, useState, useEffect } from 'react';
import Map, { Source, Layer, Marker, NavigationControl, ScaleControl, MapRef, Popup } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import Image from 'next/image';
import { MapPin, Flag, Camera, Mountain, Info, AlertTriangle, Play, Pause, X, ChevronLeft, ChevronRight, Maximize2, Share2, TrendingUp, Navigation } from 'lucide-react';
import { GradientButton } from '@/components/ui/gradient-button';
import { motion, AnimatePresence } from 'framer-motion';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || 'pk.eyJ1Ijoia2Fib20xMSIsImEiOiJjbWE0NnU5NXUwMzF2MnFxdTQxMmFtbHA0In0.LMMt9w1PlrlQCL3WU5lp9Q';

interface RoutePreviewMapProps {
    route: any; // GeoJSON LineString
    waypoints: Array<{
        lat: number;
        lng: number;
        type: string;
        title: string;
        description?: string;
        elevation?: number;
        images?: string[];
    }>;
    startPoint?: { lat: number; lng: number };
    meetingPoint?: { lat: number; lng: number };
    onWaypointClick?: (index: number) => void;
}

export function RoutePreviewMap({ 
    route, 
    waypoints, 
    startPoint, 
    meetingPoint,
    onWaypointClick 
}: RoutePreviewMapProps) {
    const mapRef = useRef<MapRef>(null);
    const [viewState, setViewState] = useState(() => {
        // Calculate center from waypoints or route
        if (waypoints.length > 0) {
            const avgLat = waypoints.reduce((sum, w) => sum + w.lat, 0) / waypoints.length;
            const avgLng = waypoints.reduce((sum, w) => sum + w.lng, 0) / waypoints.length;
            return { latitude: avgLat, longitude: avgLng, zoom: 12, bearing: 0, pitch: 0 };
        }
        return { latitude: 41.1783, longitude: 20.6783, zoom: 11, bearing: 0, pitch: 0 };
    });

    const [mapStyle, setMapStyle] = useState('mapbox://styles/mapbox/outdoors-v12');
    const [selectedWaypoint, setSelectedWaypoint] = useState<number | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [traveledProgress, setTraveledProgress] = useState(0); // 0 to 1, represents how much of route is "traveled"
    const [showInfo, setShowInfo] = useState(false); // Toggle info panel
    const containerRef = useRef<HTMLDivElement>(null);

    // Auto-play through waypoints with epic animations
    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(async () => {
            const current = selectedWaypoint;
            if (current === null || current >= waypoints.length - 1) {
                setIsAutoPlaying(false);
                return;
            }

            // Use the epic animated transition
            setIsTransitioning(true);
            setShowInfo(false);
            setSelectedWaypoint(null);
            
            await new Promise(resolve => setTimeout(resolve, 200));
            
            const next = current + 1;
            setTraveledProgress(next / Math.max(waypoints.length - 1, 1));
            flyToWaypoint(next);
            
            await new Promise(resolve => setTimeout(resolve, 1600));
            
            setSelectedWaypoint(next);
            setCurrentImageIndex(0);
            setIsTransitioning(false);
        }, 6000); // 6 seconds per waypoint in auto-play

        return () => clearInterval(interval);
    }, [isAutoPlaying, selectedWaypoint, waypoints.length]);

    const flyToWaypoint = (index: number) => {
        if (mapRef.current && waypoints[index]) {
            const wp = waypoints[index];
            
            // DYNAMIC POSITIONING - Works on any screen size!
            // Use padding to ensure marker + popup are fully visible
            const hasImages = wp.images && wp.images.length > 0;
            const estimatedPopupHeight = hasImages ? 400 : 350; // Estimate popup size
            
            mapRef.current.flyTo({
                center: [wp.lng, wp.lat],
                zoom: 15,
                duration: 1500,
                essential: true,
                // Shift viewport DOWN to give popup room above
                padding: {
                    top: estimatedPopupHeight + 50, // Popup height + buffer
                    bottom: 50,
                    left: 50,
                    right: 50
                }
            });
        }
    };

    const handleWaypointClick = async (index: number) => {
        setIsAutoPlaying(false);
        setShowInfo(false);
        
        // 1. Hide current popup immediately
        setSelectedWaypoint(null);
        
        // 2. Fly to new position
        flyToWaypoint(index);
        
        // 3. Wait for camera to finish (duration + small buffer)
        await new Promise(resolve => setTimeout(resolve, 1600));
        
        // 4. NOW show the popup (no flickering!)
        setSelectedWaypoint(index);
        setCurrentImageIndex(0);
        setTraveledProgress(index / Math.max(waypoints.length - 1, 1));
        onWaypointClick?.(index);
    };

    const closePopup = () => {
        setSelectedWaypoint(null);
        setCurrentImageIndex(0);
        setIsAutoPlaying(false);
        setShowInfo(false);
    };

    // Epic navigation with smooth animations
    const nextWaypoint = async () => {
        if (selectedWaypoint === null || selectedWaypoint >= waypoints.length - 1) return;
        
        setIsTransitioning(true);
        setShowInfo(false);
        
        // 1. Close popup
        setSelectedWaypoint(null);
        await new Promise(resolve => setTimeout(resolve, 200));
        
        // 2. Update route progress
        const next = selectedWaypoint + 1;
        setTraveledProgress(next / Math.max(waypoints.length - 1, 1));
        
        // 3. Fly to next waypoint
        flyToWaypoint(next);
        await new Promise(resolve => setTimeout(resolve, 1600)); // Wait for camera
        
        // 4. Show popup at new location
        setSelectedWaypoint(next);
        setCurrentImageIndex(0);
        setIsTransitioning(false);
        onWaypointClick?.(next);
    };

    const prevWaypoint = async () => {
        if (selectedWaypoint === null || selectedWaypoint <= 0) return;
        
        setIsTransitioning(true);
        setShowInfo(false);
        
        // 1. Close popup
        setSelectedWaypoint(null);
        await new Promise(resolve => setTimeout(resolve, 200));
        
        // 2. Update route progress
        const prev = selectedWaypoint - 1;
        setTraveledProgress(prev / Math.max(waypoints.length - 1, 1));
        
        // 3. Fly to previous waypoint
        flyToWaypoint(prev);
        await new Promise(resolve => setTimeout(resolve, 1600)); // Wait for camera
        
        // 4. Show popup
        setSelectedWaypoint(prev);
        setCurrentImageIndex(0);
        setIsTransitioning(false);
        onWaypointClick?.(prev);
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement && containerRef.current) {
            containerRef.current.requestFullscreen();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    const selectedWP = selectedWaypoint !== null ? waypoints[selectedWaypoint] : null;

    const getMarkerIcon = (type: string) => {
        switch (type) {
            case 'photo': return <Camera className="w-4 h-4" />;
            case 'viewpoint': return <Mountain className="w-4 h-4" />;
            case 'rest': return <Info className="w-4 h-4" />;
            case 'danger': return <AlertTriangle className="w-4 h-4" />;
            default: return null;
        }
    };

    const getMarkerColor = (type: string) => {
        switch (type) {
            case 'photo': return 'bg-purple-500 border-white';
            case 'viewpoint': return 'bg-green-500 border-white';
            case 'rest': return 'bg-blue-500 border-white';
            case 'danger': return 'bg-red-500 border-white';
            default: return 'bg-blue-500 border-white';
        }
    };

    return (
        <div ref={containerRef} className="relative w-full h-full rounded-xl overflow-hidden border-2 border-white/20 dark:border-gray-800/50 shadow-2xl">
            {/* Traveling Indicator */}
            <AnimatePresence>
                {isTransitioning && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-20 left-1/2 -translate-x-1/2 z-30 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold shadow-2xl flex items-center gap-3"
                    >
                        <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                        <span>Traveling along the trail...</span>
                        <Navigation className="w-5 h-5 animate-spin" />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Auto-Play & Fullscreen Controls */}
            <div className="absolute top-4 left-4 z-20 flex gap-2">
                <GradientButton
                    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                    gradient={isAutoPlaying ? "sunset" : "ocean"}
                    size="sm"
                    className="shadow-xl"
                >
                    {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span className="ml-2">{isAutoPlaying ? 'Stop Tour' : 'Auto-Play Tour'}</span>
                </GradientButton>

                <GradientButton
                    onClick={toggleFullscreen}
                    gradient="purple"
                    size="sm"
                    className="shadow-xl"
                >
                    <Maximize2 className="w-4 h-4" />
                </GradientButton>
            </div>

            <Map
                {...viewState}
                onMove={evt => setViewState(evt.viewState)}
                ref={mapRef}
                style={{ width: '100%', height: '100%' }}
                mapStyle={mapStyle}
                mapboxAccessToken={MAPBOX_TOKEN}
                terrain={{ source: 'mapbox-dem', exaggeration: 1.5 }}
                interactive={true}
            >
                <Source
                    id="mapbox-dem"
                    type="raster-dem"
                    url="mapbox://mapbox.mapbox-terrain-dem-v1"
                    tileSize={512}
                    maxzoom={14}
                />

                <NavigationControl position="top-right" />
                <ScaleControl />

                {/* Style Switcher */}
                <div className="absolute top-4 right-14 bg-white dark:bg-gray-800 rounded-md shadow-lg z-10 flex overflow-hidden">
                    <button
                        onClick={() => setMapStyle('mapbox://styles/mapbox/outdoors-v12')}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                            mapStyle.includes('outdoors') 
                                ? 'bg-primary-600 text-white' 
                                : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}
                    >
                        Topo
                    </button>
                    <button
                        onClick={() => setMapStyle('mapbox://styles/mapbox/satellite-streets-v12')}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                            mapStyle.includes('satellite') 
                                ? 'bg-primary-600 text-white' 
                                : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}
                    >
                        Satellite
                    </button>
                </div>

                {/* Route Line - Full route (grayed out / not yet traveled) */}
                {route && (
                    <Source id="route-full" type="geojson" data={route}>
                        <Layer
                            id="route-line-inactive"
                            type="line"
                            layout={{
                                'line-join': 'round',
                                'line-cap': 'round'
                            }}
                            paint={{
                                'line-color': '#94a3b8', // gray for untraveled
                                'line-width': 4,
                                'line-opacity': 0.4
                            }}
                        />
                    </Source>
                )}

                {/* Route Line - Traveled portion (animated, colorful) */}
                {route && traveledProgress > 0 && (() => {
                    // Calculate traveled route based on progress
                    const coords = route.coordinates || [];
                    const traveledIndex = Math.floor(coords.length * traveledProgress);
                    const traveledCoords = coords.slice(0, Math.max(traveledIndex, 2));
                    
                    const traveledRoute = {
                        type: 'Feature' as const,
                        geometry: {
                            type: 'LineString' as const,
                            coordinates: traveledCoords
                        },
                        properties: {}
                    };

                    return (
                        <Source id="route-traveled" type="geojson" data={traveledRoute}>
                            {/* Animated glowing outline */}
                            <Layer
                                id="route-traveled-glow"
                                type="line"
                                layout={{
                                    'line-join': 'round',
                                    'line-cap': 'round'
                                }}
                                paint={{
                                    'line-color': mapStyle.includes('satellite') ? '#fbbf24' : '#3b82f6',
                                    'line-width': 8,
                                    'line-opacity': 0.3,
                                    'line-blur': 4
                                }}
                            />
                            {/* Main traveled route */}
                            <Layer
                                id="route-traveled-main"
                                type="line"
                                layout={{
                                    'line-join': 'round',
                                    'line-cap': 'round'
                                }}
                                paint={{
                                    'line-color': mapStyle.includes('satellite') ? '#fbbf24' : '#3b82f6',
                                    'line-width': 5,
                                    'line-opacity': 1
                                }}
                            />
                        </Source>
                    );
                })()}

                {/* Start Point */}
                {startPoint && (
                    <Marker
                        longitude={startPoint.lng}
                        latitude={startPoint.lat}
                        anchor="bottom"
                    >
                        <div className="flex flex-col items-center animate-bounce">
                            <div className="bg-success text-white p-2 rounded-full shadow-xl border-2 border-white">
                                <Flag className="w-6 h-6" />
                            </div>
                            <div className="mt-1 px-3 py-1 bg-success text-white text-xs font-bold rounded-full shadow-lg">
                                START
                            </div>
                        </div>
                    </Marker>
                )}

                {/* Meeting Point */}
                {meetingPoint && (
                    <Marker
                        longitude={meetingPoint.lng}
                        latitude={meetingPoint.lat}
                        anchor="bottom"
                    >
                        <div className="flex flex-col items-center">
                            <div className="bg-error text-white p-2 rounded-full shadow-xl border-2 border-white animate-pulse">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div className="mt-1 px-3 py-1 bg-error text-white text-xs font-bold rounded-full shadow-lg">
                                MEET HERE
                            </div>
                        </div>
                    </Marker>
                )}

                {/* Waypoints */}
                {waypoints.map((waypoint, i) => {
                    const hasPhotos = waypoint.images && waypoint.images.length > 0;
                    const isSelected = selectedWaypoint === i;
                    
                    return (
                        <Marker
                            key={`waypoint-${i}`}
                            longitude={waypoint.lng}
                            latitude={waypoint.lat}
                            anchor="center"
                        >
                            <button
                                onClick={() => handleWaypointClick(i)}
                                className="relative group cursor-pointer"
                            >
                                {/* Main marker */}
                                <div
                                    className={`
                                        rounded-full border-2 shadow-xl transition-all transform
                                        flex items-center justify-center text-white font-bold
                                        ${getMarkerColor(waypoint.type)}
                                        ${hasPhotos ? 'ring-4 ring-purple-400 ring-opacity-50' : ''}
                                        ${isSelected ? 'scale-150 ring-8' : 'group-hover:scale-125 group-hover:shadow-2xl'}
                                    `}
                                    style={{ 
                                        width: hasPhotos ? 40 : 36, 
                                        height: hasPhotos ? 40 : 36 
                                    }}
                                >
                                    {getMarkerIcon(waypoint.type) || (
                                        <span className="text-sm">{i + 1}</span>
                                    )}
                                </div>

                                {/* Number badge */}
                                <div className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-white shadow-md">
                                    {i + 1}
                                </div>

                                {/* Photo count */}
                                {hasPhotos && (
                                    <div className="absolute -bottom-2 -right-2 bg-purple-600 text-white text-[10px] font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-white shadow-md">
                                        📷 {waypoint.images?.length || 0}
                                    </div>
                                )}

                                {/* Tooltip */}
                                {!isSelected && (
                                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-2 bg-black/90 text-white text-sm rounded-lg whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity shadow-xl z-10">
                                        <div className="font-bold">{waypoint.title}</div>
                                        {waypoint.elevation && (
                                            <div className="text-xs text-gray-300">{waypoint.elevation}m elevation</div>
                                        )}
                                    </div>
                                )}
                            </button>
                        </Marker>
                    );
                })}

                {/* Beautiful Image Popup Above Marker - NO WHITE BACKGROUND */}
                {selectedWP && !isTransitioning && (
                    <Popup
                        longitude={selectedWP.lng}
                        latitude={selectedWP.lat}
                        anchor="bottom"
                        onClose={closePopup}
                        closeOnClick={false}
                        closeButton={false}
                        offset={25}
                        className="waypoint-image-popup"
                        style={{ 
                            background: 'transparent',
                            boxShadow: 'none',
                            padding: 0
                        }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedWaypoint}
                                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                transition={{ duration: 0.3 }}
                                className="relative"
                            >
                                {/* Main Container */}
                                <div className="relative w-[380px] rounded-2xl overflow-hidden shadow-2xl bg-black">
                                    {/* Image Section */}
                                    {selectedWP.images && selectedWP.images.length > 0 ? (
                                        <div className="relative w-full h-[280px] bg-black">
                                            <AnimatePresence mode="wait">
                                                <motion.div
                                                    key={currentImageIndex}
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="relative w-full h-full"
                                                >
                                                    <Image
                                                        src={selectedWP.images[currentImageIndex]}
                                                        alt={selectedWP.title}
                                                        fill
                                                        sizes="380px"
                                                        className="object-cover"
                                                    />
                                                </motion.div>
                                            </AnimatePresence>

                                            {/* Image Navigation Arrows */}
                                            {selectedWP.images.length > 1 && (
                                                <>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setCurrentImageIndex((prev) => (prev - 1 + selectedWP.images!.length) % selectedWP.images!.length);
                                                        }}
                                                        className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:scale-110 z-10"
                                                    >
                                                        <ChevronLeft className="w-5 h-5" />
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setCurrentImageIndex((prev) => (prev + 1) % selectedWP.images!.length);
                                                        }}
                                                        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:scale-110 z-10"
                                                    >
                                                        <ChevronRight className="w-5 h-5" />
                                                    </button>

                                                    {/* Image dots */}
                                                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                                                        {selectedWP.images.map((_, idx) => (
                                                            <button
                                                                key={idx}
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setCurrentImageIndex(idx);
                                                                }}
                                                                className={`w-2 h-2 rounded-full transition-all ${
                                                                    idx === currentImageIndex 
                                                                        ? 'bg-white w-6' 
                                                                        : 'bg-white/50 hover:bg-white/75'
                                                                }`}
                                                            />
                                                        ))}
                                                    </div>
                                                </>
                                            )}

                                            {/* Gradient overlay for text */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                                            {/* Title overlay */}
                                            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex-1">
                                                        <div className="text-xs font-semibold text-white/70 mb-1">
                                                            Point {selectedWaypoint! + 1} of {waypoints.length}
                                                        </div>
                                                        <h3 className="text-lg font-bold">{selectedWP.title}</h3>
                                                        {selectedWP.elevation && (
                                                            <div className="text-sm text-white/90 mt-1">
                                                                🏔️ {selectedWP.elevation}m
                                                            </div>
                                                        )}
                                                    </div>
                                                    
                                                    {/* Info toggle button */}
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setShowInfo(!showInfo);
                                                        }}
                                                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                                                            showInfo 
                                                                ? 'bg-blue-500 text-white' 
                                                                : 'bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white'
                                                        }`}
                                                    >
                                                        <Info className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        /* No images - Show info card */
                                        <div className="w-full h-[280px] bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600 flex items-center justify-center p-6">
                                            <div className="text-center text-white">
                                                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                                                    <Info className="w-8 h-8" />
                                                </div>
                                                <div className="text-xs font-semibold text-white/70 mb-2">
                                                    Point {selectedWaypoint! + 1} of {waypoints.length}
                                                </div>
                                                <h3 className="text-xl font-bold mb-2">{selectedWP.title}</h3>
                                                {selectedWP.elevation && (
                                                    <div className="text-sm text-white/90 mb-3">
                                                        🏔️ {selectedWP.elevation}m altitude
                                                    </div>
                                                )}
                                                {selectedWP.description && (
                                                    <p className="text-sm text-white/80 leading-relaxed max-w-xs">
                                                        {selectedWP.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Info Panel - Slides up */}
                                    <AnimatePresence>
                                        {showInfo && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="bg-white dark:bg-gray-900 overflow-hidden"
                                            >
                                                <div className="p-4 space-y-3">
                                                    {/* Stats */}
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {selectedWP.elevation && (
                                                            <div className="p-2.5 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700">
                                                                <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-xs mb-1">
                                                                    <TrendingUp className="w-3 h-3" />
                                                                    <span>Altitude</span>
                                                                </div>
                                                                <div className="text-lg font-bold text-gray-900 dark:text-white">
                                                                    {selectedWP.elevation}m
                                                                </div>
                                                            </div>
                                                        )}
                                                        {selectedWaypoint! > 0 && waypoints[0].elevation && selectedWP.elevation && (
                                                            <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700">
                                                                <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-xs mb-1">
                                                                    <Mountain className="w-3 h-3" />
                                                                    <span>Gained</span>
                                                                </div>
                                                                <div className="text-lg font-bold text-gray-900 dark:text-white">
                                                                    +{(selectedWP.elevation - waypoints[0].elevation)}m
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Description */}
                                                    {selectedWP.description && selectedWP.images && selectedWP.images.length > 0 && (
                                                        <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                                                            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                                                {selectedWP.description}
                                                            </p>
                                                        </div>
                                                    )}

                                                    {/* Progress */}
                                                    <div className="flex items-center gap-2 text-xs">
                                                        <div className="px-2 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 font-medium">
                                                            {Math.round(traveledProgress * 100)}% Complete
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Navigation Buttons */}
                                    <div className="p-3 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
                                        <div className="grid grid-cols-2 gap-2">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    prevWaypoint();
                                                }}
                                                disabled={selectedWaypoint === 0 || isTransitioning}
                                                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1"
                                            >
                                                <ChevronLeft className="w-4 h-4" /> Back
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    nextWaypoint();
                                                }}
                                                disabled={selectedWaypoint === waypoints.length - 1 || isTransitioning}
                                                className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1"
                                            >
                                                {selectedWaypoint === waypoints.length - 1 ? (
                                                    <>Summit 🏔️</>
                                                ) : (
                                                    <>Next <ChevronRight className="w-4 h-4" /></>
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Close button */}
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            closePopup();
                                        }}
                                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:scale-110 z-20"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </Popup>
                )}
            </Map>
        </div>
    );
}

