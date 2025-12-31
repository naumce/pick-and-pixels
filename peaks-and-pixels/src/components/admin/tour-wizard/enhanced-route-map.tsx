'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import Map, { Source, Layer, Marker, NavigationControl, ScaleControl, MapRef } from 'react-map-gl';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MapPin, Flag, Camera, AlertTriangle, Info, Mountain } from 'lucide-react';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || 'pk.eyJ1Ijoia2Fib20xMSIsImEiOiJjbWE0NnU5NXUwMzF2MnFxdTQxMmFtbHA0In0.LMMt9w1PlrlQCL3WU5lp9Q';

interface RoutePoint {
    lat: number;
    lng: number;
    type?: string;
    title?: string;
    description?: string;
    elevation?: number;
    images?: string[];
}

interface EnhancedRouteMapProps {
    center?: [number, number];
    zoom?: number;
    onRouteChange: (data: { points: RoutePoint[], distance: number }) => void;
    onStartPointChange?: (point: { lat: number; lng: number }) => void;
    onMeetingPointChange?: (point: { lat: number; lng: number }) => void;
    selectedPointIndex?: number;
    onPointSelect?: (index: number) => void;
    existingRoute?: RoutePoint[];
    startPoint?: { lat: number; lng: number };
    meetingPoint?: { lat: number; lng: number };
    mode: 'start' | 'meeting' | 'route';
}

export function EnhancedRouteMap({
    center = [41.1783, 20.6783],
    zoom = 12,
    onRouteChange,
    onStartPointChange,
    onMeetingPointChange,
    selectedPointIndex,
    onPointSelect,
    existingRoute,
    startPoint,
    meetingPoint,
    mode
}: EnhancedRouteMapProps) {
    const mapRef = useRef<MapRef>(null);
    const [viewState, setViewState] = useState({
        latitude: center[0],
        longitude: center[1],
        zoom: zoom,
        bearing: 0,
        pitch: 0
    });

    const [routePoints, setRoutePoints] = useState<RoutePoint[]>([]);
    const [mapStyle, setMapStyle] = useState('mapbox://styles/mapbox/outdoors-v12');

    // Load existing route
    useEffect(() => {
        if (existingRoute && Array.isArray(existingRoute) && existingRoute.length > 0) {
            setRoutePoints(existingRoute);
        }
    }, [existingRoute]);

    const calculateDistance = (points: RoutePoint[]) => {
        let distance = 0;
        for (let i = 1; i < points.length; i++) {
            const from = mapboxgl.LngLat.convert([points[i - 1].lng, points[i - 1].lat]);
            const to = mapboxgl.LngLat.convert([points[i].lng, points[i].lat]);
            distance += from.distanceTo(to) / 1000;
        }
        return distance;
    };

    const handleMapClick = (event: mapboxgl.MapLayerMouseEvent) => {
        const { lng, lat } = event.lngLat;

        if (mode === 'start') {
            if (onStartPointChange) {
                onStartPointChange({ lat, lng });
            }
        } else if (mode === 'meeting') {
            if (onMeetingPointChange) {
                onMeetingPointChange({ lat, lng });
            }
        } else {
            // Check if clicked on the route line (only if line exists)
            if (routePoints.length > 1) {
                try {
                    const features = event.target.queryRenderedFeatures(event.point, {
                        layers: ['route-line', 'route-line-clickable']
                    });

                    if (features.length > 0) {
                        // Clicked on the line - insert point between two nearest points
                        const clickPoint = [lng, lat];
                        let nearestSegmentIndex = 0;
                        let minDistance = Infinity;

                        // Find nearest segment
                        for (let i = 0; i < routePoints.length - 1; i++) {
                            const start = [routePoints[i].lng, routePoints[i].lat];
                            const end = [routePoints[i + 1].lng, routePoints[i + 1].lat];
                            
                            // Calculate distance from click to segment
                            const dist = pointToSegmentDistance(clickPoint, start, end);
                            if (dist < minDistance) {
                                minDistance = dist;
                                nearestSegmentIndex = i;
                            }
                        }

                        // Insert new point after the nearest segment start
                        const newPoint: RoutePoint = { 
                            lat, 
                            lng, 
                            type: 'waypoint',
                            images: [] 
                        };
                        const newRoute = [...routePoints];
                        newRoute.splice(nearestSegmentIndex + 1, 0, newPoint);
                        setRoutePoints(newRoute);
                        
                        onRouteChange({
                            points: newRoute,
                            distance: calculateDistance(newRoute)
                        });

                        if (onPointSelect) onPointSelect(nearestSegmentIndex + 1);
                        return; // Important: Don't add point to end
                    }
                } catch (error) {
                    // Layer doesn't exist yet, that's fine
                    console.log('Route line not rendered yet, adding point to end');
                }
            }

            // Clicked on empty map - add point to end of route
            const newPoint: RoutePoint = { 
                lat, 
                lng, 
                type: 'waypoint',
                images: [] 
            };
            const newRoute = [...routePoints, newPoint];
            setRoutePoints(newRoute);
            
            onRouteChange({
                points: newRoute,
                distance: calculateDistance(newRoute)
            });

            if (onPointSelect) onPointSelect(newRoute.length - 1);
        }
    };

    // Helper function to calculate distance from point to line segment
    const pointToSegmentDistance = (point: number[], lineStart: number[], lineEnd: number[]) => {
        const x = point[0], y = point[1];
        const x1 = lineStart[0], y1 = lineStart[1];
        const x2 = lineEnd[0], y2 = lineEnd[1];
        
        const A = x - x1;
        const B = y - y1;
        const C = x2 - x1;
        const D = y2 - y1;
        
        const dot = A * C + B * D;
        const lenSq = C * C + D * D;
        let param = -1;
        
        if (lenSq !== 0) param = dot / lenSq;
        
        let xx, yy;
        
        if (param < 0) {
            xx = x1;
            yy = y1;
        } else if (param > 1) {
            xx = x2;
            yy = y2;
        } else {
            xx = x1 + param * C;
            yy = y1 + param * D;
        }
        
        const dx = x - xx;
        const dy = y - yy;
        return Math.sqrt(dx * dx + dy * dy);
    };

    const updatePoint = useCallback((index: number, updates: Partial<RoutePoint>) => {
        const newRoute = [...routePoints];
        newRoute[index] = { ...newRoute[index], ...updates };
        setRoutePoints(newRoute);
        
        onRouteChange({
            points: newRoute,
            distance: calculateDistance(newRoute)
        });
    }, [routePoints, onRouteChange]);

    const removePoint = useCallback((index: number) => {
        const newRoute = routePoints.filter((_, i) => i !== index);
        setRoutePoints(newRoute);
        
        onRouteChange({
            points: newRoute,
            distance: calculateDistance(newRoute)
        });
        
        if (onPointSelect) onPointSelect(-1);
    }, [routePoints, onRouteChange, onPointSelect]);

    const clearRoute = useCallback(() => {
        setRoutePoints([]);
        onRouteChange({ points: [], distance: 0 });
        if (onPointSelect) onPointSelect(-1);
    }, [onRouteChange, onPointSelect]);

    const undoLastPoint = useCallback(() => {
        const newRoute = routePoints.slice(0, -1);
        setRoutePoints(newRoute);
        onRouteChange({
            points: newRoute,
            distance: calculateDistance(newRoute)
        });
        if (onPointSelect) onPointSelect(newRoute.length > 0 ? newRoute.length - 1 : -1);
    }, [routePoints, onRouteChange, onPointSelect]);

    const getMarkerIcon = (type: string) => {
        switch (type) {
            case 'photo': return <Camera className="w-4 h-4" />;
            case 'viewpoint': return <Mountain className="w-4 h-4" />;
            case 'rest': return <Info className="w-4 h-4" />;
            case 'danger': return <AlertTriangle className="w-4 h-4" />;
            default: return null;
        }
    };

    const getMarkerColor = (type: string, isSelected: boolean) => {
        if (isSelected) return 'bg-yellow-400 border-black scale-125';
        switch (type) {
            case 'photo': return 'bg-purple-500 border-white';
            case 'viewpoint': return 'bg-green-500 border-white';
            case 'rest': return 'bg-blue-500 border-white';
            case 'danger': return 'bg-red-500 border-white';
            default: return 'bg-blue-500 border-white';
        }
    };

    // GeoJSON for the line
    const routeGeoJSON = {
        type: 'Feature' as const,
        properties: {},
        geometry: {
            type: 'LineString' as const,
            coordinates: routePoints.map(p => [p.lng, p.lat])
        }
    };

    return (
        <div className="relative w-full h-full rounded-lg overflow-hidden border-2 border-white/20 dark:border-gray-800/50">
            <Map
                {...viewState}
                onMove={evt => setViewState(evt.viewState)}
                ref={mapRef}
                style={{ width: '100%', height: '100%' }}
                mapStyle={mapStyle}
                mapboxAccessToken={MAPBOX_TOKEN}
                onClick={handleMapClick}
                terrain={{ source: 'mapbox-dem', exaggeration: 1.5 }}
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
                <div className="absolute top-4 right-14 bg-white dark:bg-gray-800 rounded-md shadow-md z-10 flex overflow-hidden border">
                    <button
                        onClick={() => setMapStyle('mapbox://styles/mapbox/outdoors-v12')}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                            mapStyle.includes('outdoors') 
                                ? 'bg-primary-600 text-white' 
                                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                    >
                        Topo
                    </button>
                    <button
                        onClick={() => setMapStyle('mapbox://styles/mapbox/satellite-streets-v12')}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                            mapStyle.includes('satellite') 
                                ? 'bg-primary-600 text-white' 
                                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                    >
                        Satellite
                    </button>
                </div>

                {/* Route Line */}
                {mode === 'route' && routePoints.length > 1 && (
                    <Source id="route-data" type="geojson" data={routeGeoJSON}>
                        {/* Main route line */}
                        <Layer
                            id="route-line"
                            type="line"
                            layout={{
                                'line-join': 'round',
                                'line-cap': 'round'
                            }}
                            paint={{
                                'line-color': mapStyle.includes('satellite') ? '#fbbf24' : '#3b82f6',
                                'line-width': 4,
                                'line-opacity': 0.8
                            }}
                        />
                        {/* Invisible thicker line for easier clicking */}
                        <Layer
                            id="route-line-clickable"
                            type="line"
                            layout={{
                                'line-join': 'round',
                                'line-cap': 'round'
                            }}
                            paint={{
                                'line-color': 'transparent',
                                'line-width': 20,
                                'line-opacity': 0
                            }}
                        />
                    </Source>
                )}

                {/* Start Point Marker */}
                {startPoint && (
                    <Marker
                        longitude={startPoint.lng}
                        latitude={startPoint.lat}
                        anchor="bottom"
                        draggable={mode === 'start'}
                        onDragEnd={(evt) => {
                            if (onStartPointChange) {
                                onStartPointChange({
                                    lat: evt.lngLat.lat,
                                    lng: evt.lngLat.lng
                                });
                            }
                        }}
                    >
                        <div className="flex flex-col items-center">
                            <div className="bg-success text-white p-2 rounded-full shadow-lg border-2 border-white">
                                <Flag className="w-5 h-5" />
                            </div>
                            <div className="mt-1 px-2 py-1 bg-success text-white text-xs font-bold rounded shadow">
                                START
                            </div>
                        </div>
                    </Marker>
                )}

                {/* Meeting Point Marker */}
                {meetingPoint && (
                    <Marker
                        longitude={meetingPoint.lng}
                        latitude={meetingPoint.lat}
                        anchor="bottom"
                        draggable={mode === 'meeting'}
                        onDragEnd={(evt) => {
                            if (onMeetingPointChange) {
                                onMeetingPointChange({
                                    lat: evt.lngLat.lat,
                                    lng: evt.lngLat.lng
                                });
                            }
                        }}
                    >
                        <div className="flex flex-col items-center">
                            <div className="bg-error text-white p-2 rounded-full shadow-lg border-2 border-white">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div className="mt-1 px-2 py-1 bg-error text-white text-xs font-bold rounded shadow">
                                MEET
                            </div>
                        </div>
                    </Marker>
                )}

                {/* Route Points Markers - ALWAYS VISIBLE */}
                {mode === 'route' && routePoints.map((p, i) => {
                    const isSelected = selectedPointIndex === i;
                    const hasPhotos = p.images && p.images.length > 0;
                    const isFirst = i === 0;
                    const isLast = i === routePoints.length - 1;

                    return (
                        <Marker
                            key={`pt-${i}`}
                            longitude={p.lng}
                            latitude={p.lat}
                            anchor="center"
                            draggable={true}
                            onDragEnd={(evt) => {
                                updatePoint(i, {
                                    lng: evt.lngLat.lng,
                                    lat: evt.lngLat.lat
                                });
                            }}
                            onClick={(e) => {
                                e.originalEvent.stopPropagation();
                                if (onPointSelect) onPointSelect(i);
                            }}
                        >
                            <div className="relative">
                                {/* Main marker circle */}
                                <div
                                    className={`
                                        rounded-full border-3 shadow-xl cursor-pointer transition-all transform
                                        flex items-center justify-center text-white font-bold
                                        ${getMarkerColor(p.type || 'waypoint', isSelected)}
                                        ${hasPhotos && !isSelected ? 'ring-4 ring-purple-400 ring-opacity-50' : ''}
                                        ${isSelected ? 'z-50' : 'z-10'}
                                        hover:scale-125 hover:z-40
                                    `}
                                    style={{ 
                                        width: isSelected ? 44 : hasPhotos ? 36 : 32, 
                                        height: isSelected ? 44 : hasPhotos ? 36 : 32,
                                        border: isSelected ? '3px solid #000' : '2px solid #fff'
                                    }}
                                    onContextMenu={(e) => {
                                        e.preventDefault();
                                        removePoint(i);
                                    }}
                                    title={p.title || `Point ${i + 1} - Click to edit, Right-click to delete`}
                                >
                                    {isSelected ? (
                                        <span className="text-sm">{i + 1}</span>
                                    ) : getMarkerIcon(p.type || 'waypoint') || (
                                        <span className="text-xs">{i + 1}</span>
                                    )}
                                </div>

                                {/* Point number badge */}
                                {!isSelected && (
                                    <div className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-md">
                                        {i + 1}
                                    </div>
                                )}

                                {/* Photo count indicator */}
                                {hasPhotos && !isSelected && (
                                    <div className="absolute -bottom-2 -right-2 bg-purple-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-md">
                                        {p.images.length}
                                    </div>
                                )}

                                {/* Title tooltip */}
                                {p.title && !isSelected && (
                                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/90 text-white text-xs rounded whitespace-nowrap pointer-events-none shadow-lg">
                                        {p.title}
                                    </div>
                                )}
                            </div>
                        </Marker>
                    );
                })}
            </Map>

            {/* Control Panel */}
            {mode === 'route' && (
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur rounded-lg shadow-lg p-2 space-y-2 z-10 w-32">
                    <button
                        onClick={undoLastPoint}
                        disabled={routePoints.length === 0}
                        className="w-full px-3 py-1.5 text-xs font-medium glass-card hover:bg-white/20 rounded disabled:opacity-50"
                    >
                        Undo Point
                    </button>
                    <button
                        onClick={clearRoute}
                        disabled={routePoints.length === 0}
                        className="w-full px-3 py-1.5 text-xs font-medium bg-error/20 hover:bg-error/30 text-error rounded disabled:opacity-50"
                    >
                        Clear Route
                    </button>
                    <div className="text-[10px] text-center pt-1 border-t border-white/20">
                        Right-click to delete
                    </div>
                </div>
            )}

            {/* Mode Indicator */}
            <div className="absolute bottom-4 left-4 bg-black/90 text-white px-4 py-3 rounded-lg text-sm font-medium z-10 shadow-xl">
                {mode === 'start' && (
                    <>
                        <div className="flex items-center gap-2 mb-1">
                            <Flag className="w-4 h-4 text-green-400" />
                            <span className="font-bold">START POINT MODE</span>
                        </div>
                        <p className="text-xs text-gray-300">Click map to place starting point</p>
                    </>
                )}
                {mode === 'meeting' && (
                    <>
                        <div className="flex items-center gap-2 mb-1">
                            <MapPin className="w-4 h-4 text-red-400" />
                            <span className="font-bold">MEETING POINT MODE</span>
                        </div>
                        <p className="text-xs text-gray-300">Click map to place meeting point</p>
                    </>
                )}
                {mode === 'route' && (
                    <>
                        <div className="flex items-center gap-2 mb-1">
                            <Camera className="w-4 h-4 text-blue-400" />
                            <span className="font-bold">ROUTE DRAWING MODE</span>
                        </div>
                        <p className="text-xs text-gray-300">• Click map to add waypoints</p>
                        <p className="text-xs text-gray-300">• Click LINE to insert between points</p>
                        <p className="text-xs text-gray-300">• Click MARKERS to edit details</p>
                        <p className="text-xs text-gray-300">• Drag markers to reposition</p>
                        <p className="text-xs text-gray-300">• Right-click marker to delete</p>
                    </>
                )}
            </div>
        </div>
    );
}

