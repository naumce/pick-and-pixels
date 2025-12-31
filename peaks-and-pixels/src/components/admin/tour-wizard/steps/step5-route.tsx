'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useWizard } from '../wizard-context';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { RouteWaypointEditor } from '../route-waypoint-editor';
import { ArrowRight, ArrowLeft, Map as MapIcon, Flag, MapPin, Route, List } from 'lucide-react';

// Import map dynamically
const EnhancedRouteMap = dynamic(() => import('../enhanced-route-map').then(mod => ({ default: mod.EnhancedRouteMap })), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center bg-muted rounded-lg">
            <p className="text-foreground-secondary">Loading map...</p>
        </div>
    ),
});

export function Step5Route() {
    const { tourData, updateTourData, setCurrentStep } = useWizard();
    const [selectedPointIndex, setSelectedPointIndex] = useState<number>(-1);
    const [routeData, setRouteData] = useState<any>(tourData.route || { points: [], distance: 0 });
    const [startPoint, setStartPoint] = useState<{ lat: number; lng: number } | undefined>(
        tourData.route?.startPoint
    );
    const [meetingPoint, setMeetingPoint] = useState<{ lat: number; lng: number } | undefined>(
        tourData.meetingLat && tourData.meetingLng 
            ? { lat: tourData.meetingLat, lng: tourData.meetingLng }
            : undefined
    );
    const [mapMode, setMapMode] = useState<'start' | 'meeting' | 'route'>('start');
    const [showWaypointsList, setShowWaypointsList] = useState(false);

    const handleRouteChange = (route: any) => {
        setRouteData(route);
        updateTourData({
            route: {
                ...tourData.route,
                routeData: {
                    type: 'LineString',
                    coordinates: route.points.map((p: any) => [p.lng, p.lat]),
                },
                distanceKm: route.distance,
                points: route.points,
                waypoints: route.points.map((p: any, index: number) => ({
                    lat: p.lat,
                    lng: p.lng,
                    type: p.type || 'waypoint',
                    title: p.title || `Point ${index + 1}`,
                    description: p.description || '',
                    elevation: p.elevation || 0,
                })),
            }
        });
    };

    const handleStartPointChange = (point: { lat: number; lng: number }) => {
        setStartPoint(point);
        updateTourData({
            route: {
                ...tourData.route,
                startPoint: point
            }
        });
    };

    const handleMeetingPointChange = (point: { lat: number; lng: number }) => {
        setMeetingPoint(point);
        updateTourData({
            meetingLat: point.lat,
            meetingLng: point.lng,
        });
    };

    const updateWaypoint = (index: number, updates: any) => {
        const newPoints = [...routeData.points];
        newPoints[index] = { ...newPoints[index], ...updates };
        handleRouteChange({ ...routeData, points: newPoints });
    };

    const deleteWaypoint = (index: number) => {
        const newPoints = routeData.points.filter((_: any, i: number) => i !== index);
        handleRouteChange({ ...routeData, points: newPoints });
        setSelectedPointIndex(-1);
    };

    const handleNext = () => {
        setCurrentStep(6);
    };

    const handleSkip = () => {
        updateTourData({ hasRoute: false, route: undefined });
        setCurrentStep(6);
    };

    const selectedWaypoint = selectedPointIndex >= 0 && selectedPointIndex < routeData.points.length
        ? routeData.points[selectedPointIndex]
        : null;

    return (
        <div className="space-y-6">
            {/* Route Toggle */}
            <GlassCard>
                <h2 className="text-2xl font-bold mb-4">Route & Map</h2>
                <p className="text-foreground-secondary mb-6">
                    Does this tour have a specific hiking route or path?
                </p>

                <div className="flex gap-4 mb-6">
                    <button
                        onClick={() => updateTourData({ hasRoute: true })}
                        className={`
                            flex-1 p-6 rounded-xl transition-all
                            ${tourData.hasRoute
                                ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg'
                                : 'glass-card hover:bg-white/20 dark:hover:bg-gray-800/50'
                            }
                        `}
                    >
                        <MapIcon className="w-8 h-8 mx-auto mb-2" />
                        <p className="font-semibold">Yes, has route</p>
                        <p className="text-sm opacity-80">Hiking, trekking, or specific path</p>
                    </button>

                    <button
                        onClick={() => updateTourData({ hasRoute: false })}
                        className={`
                            flex-1 p-6 rounded-xl transition-all
                            ${!tourData.hasRoute
                                ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg'
                                : 'glass-card hover:bg-white/20 dark:hover:bg-gray-800/50'
                            }
                        `}
                    >
                        <MapIcon className="w-8 h-8 mx-auto mb-2" />
                        <p className="font-semibold">No specific route</p>
                        <p className="text-sm opacity-80">Fixed location or flexible area</p>
                    </button>
                </div>
            </GlassCard>

            {tourData.hasRoute ? (
                <>
                    {/* Mode Selector */}
                    <GlassCard>
                        <h3 className="font-bold mb-4">Map Mode</h3>
                        <div className="grid grid-cols-3 gap-3">
                            <button
                                onClick={() => setMapMode('start')}
                                className={`
                                    p-4 rounded-lg transition-all flex flex-col items-center gap-2
                                    ${mapMode === 'start'
                                        ? 'bg-success/20 border-2 border-success'
                                        : 'glass-card hover:bg-white/20'
                                    }
                                `}
                            >
                                <Flag className={`w-6 h-6 ${mapMode === 'start' ? 'text-success' : ''}`} />
                                <span className="text-sm font-medium">Start Point</span>
                                {startPoint && <span className="text-xs text-success">✓ Set</span>}
                            </button>
                            
                            <button
                                onClick={() => setMapMode('meeting')}
                                className={`
                                    p-4 rounded-lg transition-all flex flex-col items-center gap-2
                                    ${mapMode === 'meeting'
                                        ? 'bg-error/20 border-2 border-error'
                                        : 'glass-card hover:bg-white/20'
                                    }
                                `}
                            >
                                <MapPin className={`w-6 h-6 ${mapMode === 'meeting' ? 'text-error' : ''}`} />
                                <span className="text-sm font-medium">Meeting Point</span>
                                {meetingPoint && <span className="text-xs text-error">✓ Set</span>}
                            </button>
                            
                            <button
                                onClick={() => setMapMode('route')}
                                className={`
                                    p-4 rounded-lg transition-all flex flex-col items-center gap-2
                                    ${mapMode === 'route'
                                        ? 'bg-primary-600/20 border-2 border-primary-600'
                                        : 'glass-card hover:bg-white/20'
                                    }
                                `}
                            >
                                <Route className={`w-6 h-6 ${mapMode === 'route' ? 'text-primary-600' : ''}`} />
                                <span className="text-sm font-medium">Draw Route</span>
                                {routeData.points.length > 0 && (
                                    <span className="text-xs text-primary-600">
                                        {routeData.points.length} points
                                    </span>
                                )}
                            </button>
                        </div>
                    </GlassCard>

                    {/* Map Container with Sidebar */}
                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Map */}
                        <div className="lg:col-span-2">
                            <div className="h-[600px] rounded-xl overflow-hidden">
                                <EnhancedRouteMap
                                    center={[
                                        tourData.meetingLat || 41.1783,
                                        tourData.meetingLng || 20.6783
                                    ]}
                                    zoom={12}
                                    onRouteChange={handleRouteChange}
                                    onStartPointChange={handleStartPointChange}
                                    onMeetingPointChange={handleMeetingPointChange}
                                    selectedPointIndex={selectedPointIndex}
                                    onPointSelect={setSelectedPointIndex}
                                    existingRoute={routeData.points}
                                    startPoint={startPoint}
                                    meetingPoint={meetingPoint}
                                    mode={mapMode}
                                />
                            </div>

                            {/* Route Stats */}
                            {routeData.points.length > 0 && (
                                <div className="grid grid-cols-3 gap-4 mt-4">
                                    <GlassCard padding="sm">
                                        <p className="text-sm text-foreground-secondary mb-1">Distance</p>
                                        <p className="text-2xl font-bold">{routeData.distance.toFixed(2)} km</p>
                                    </GlassCard>
                                    <GlassCard padding="sm">
                                        <p className="text-sm text-foreground-secondary mb-1">Waypoints</p>
                                        <p className="text-2xl font-bold">{routeData.points.length}</p>
                                    </GlassCard>
                                    <GlassCard padding="sm">
                                        <p className="text-sm text-foreground-secondary mb-1">Photos</p>
                                        <p className="text-2xl font-bold">
                                            {routeData.points.reduce((sum: number, p: any) => 
                                                sum + (p.images?.length || 0), 0
                                            )}
                                        </p>
                                    </GlassCard>
                                </div>
                            )}
                        </div>

                        {/* Sidebar - Waypoint Editor or List */}
                        <div className="lg:col-span-1">
                            {selectedWaypoint ? (
                                <div className="h-[600px] overflow-hidden">
                                    <RouteWaypointEditor
                                        waypoint={selectedWaypoint}
                                        index={selectedPointIndex}
                                        onUpdate={(updates) => updateWaypoint(selectedPointIndex, updates)}
                                        onClose={() => setSelectedPointIndex(-1)}
                                        onDelete={() => deleteWaypoint(selectedPointIndex)}
                                        isStart={false}
                                        isMeeting={false}
                                    />
                                </div>
                            ) : (
                                <GlassCard className="h-[600px] overflow-y-auto">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-bold">Waypoints</h3>
                                        <List className="w-5 h-5" />
                                    </div>

                                    {routeData.points.length > 0 ? (
                                        <div className="space-y-2">
                                            {routeData.points.map((point: any, index: number) => (
                                                <button
                                                    key={index}
                                                    onClick={() => setSelectedPointIndex(index)}
                                                    className="w-full p-3 rounded-lg glass-card hover:bg-white/20 text-left transition-colors"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-sm">
                                                            {index + 1}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="font-medium truncate">
                                                                {point.title || `Waypoint ${index + 1}`}
                                                            </p>
                                                            <p className="text-xs text-foreground-tertiary">
                                                                {point.type || 'waypoint'}
                                                                {point.images?.length > 0 && ` • ${point.images.length} photos`}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12 text-foreground-secondary">
                                            <p className="mb-2">No waypoints yet</p>
                                            <p className="text-sm">
                                                Switch to "Draw Route" mode and click on the map
                                            </p>
                                        </div>
                                    )}
                                </GlassCard>
                            )}
                        </div>
                    </div>
                </>
            ) : (
                <GlassCard>
                    <div className="text-center py-12">
                        <p className="text-foreground-secondary">
                            No route needed for this tour type. Continue to the next step.
                        </p>
                    </div>
                </GlassCard>
            )}

            {/* Navigation */}
            <div className="flex justify-between">
                <GradientButton onClick={() => setCurrentStep(4)} gradient="ocean">
                    <ArrowLeft className="w-5 h-5" />
                    Back
                </GradientButton>
                <div className="flex gap-3">
                    {tourData.hasRoute && (
                        <GradientButton onClick={handleSkip} gradient="ocean">
                            Skip for Now
                        </GradientButton>
                    )}
                    <GradientButton onClick={handleNext} size="lg">
                        Next: People & Meeting
                        <ArrowRight className="w-5 h-5" />
                    </GradientButton>
                </div>
            </div>
        </div>
    );
}
