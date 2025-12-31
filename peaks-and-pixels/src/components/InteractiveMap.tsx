'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Map, { Source, Layer, Marker, NavigationControl, ScaleControl, MapRef } from 'react-map-gl';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MapPin, X } from 'lucide-react';

// Use the token from env or fallback to the one provided (hardcoded for safety if env fails to load quickly in dev)
const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || 'pk.eyJ1Ijoia2Fib20xMSIsImEiOiJjbWE0NnU5NXUwMzF2MnFxdTQxMmFtbHA0In0.LMMt9w1PlrlQCL3WU5lp9Q';

interface RoutePoint {
    lat: number;
    lng: number;
    images?: string[];
    [key: string]: any;
}

interface MapProps {
    center?: [number, number];
    zoom?: number;
    onRouteChange?: (route: { points: RoutePoint[], distance: number }) => void;
    onMeetingPointChange?: (point: any) => void;
    meetingPoint?: { lat: number; lng: number; address?: string };
    mode?: 'route' | 'meetingPoint';
    existingRoute?: RoutePoint[];
    selectedPointIndex?: number;
    onPointSelect?: (index: number) => void;
    editable?: boolean;
}

export default function InteractiveMap({
    center = [41.1783, 20.6783],
    zoom = 11,
    onRouteChange,
    onMeetingPointChange,
    meetingPoint,
    mode = 'route',
    existingRoute,
    selectedPointIndex,
    onPointSelect,
    editable = true
}: MapProps) {
    const mapRef = useRef<MapRef>(null);
    const [viewState, setViewState] = useState({
        latitude: center[0],
        longitude: center[1],
        zoom: zoom,
        bearing: 0,
        pitch: 0
    });

    const [routePoints, setRoutePoints] = useState<RoutePoint[]>([]);

    // Load existing route
    useEffect(() => {
        if (existingRoute && Array.isArray(existingRoute) && existingRoute.length > 0) {
            const points = existingRoute.map(p => {
                // Handle legacy array format [lng, lat] or [lat, lng] (though usually we store objects now)
                if (Array.isArray(p)) return { lat: p[1], lng: p[0], images: [] };
                // Handle object format
                return { ...p, images: p.images || [] };
            });
            setRoutePoints(points);
        }
    }, [existingRoute]);

    const handleMapClick = (event: mapboxgl.MapLayerMouseEvent) => {
        if (!editable) return;

        const { lng, lat } = event.lngLat;

        if (mode === 'meetingPoint') {
            if (onMeetingPointChange) {
                onMeetingPointChange({ lat, lng });
            }
        } else {
            // Add point to route
            const newPoint: RoutePoint = { lat, lng, images: [] };
            const newRoute = [...routePoints, newPoint];
            setRoutePoints(newRoute);
            updateParentRoute(newRoute);

            // Select the new point immediately
            if (onPointSelect) onPointSelect(newRoute.length - 1);
        }
    };

    const updateParentRoute = (points: RoutePoint[]) => {
        if (!onRouteChange) return;

        // Calculate rough distance
        let distance = 0;
        for (let i = 1; i < points.length; i++) {
            const from = mapboxgl.LngLat.convert([points[i - 1].lng, points[i - 1].lat]);
            const to = mapboxgl.LngLat.convert([points[i].lng, points[i].lat]);
            distance += from.distanceTo(to) / 1000; // km
        }

        onRouteChange({
            points,
            distance
        });
    };

    const removePoint = (index: number) => {
        const newRoute = routePoints.filter((_, i) => i !== index);
        setRoutePoints(newRoute);
        updateParentRoute(newRoute);
        if (onPointSelect) onPointSelect(-1); // Deselect
    };

    const clearRoute = useCallback(() => {
        setRoutePoints([]);
        updateParentRoute([]);
        if (onPointSelect) onPointSelect(-1);
    }, []);

    const undoLastPoint = useCallback(() => {
        const newRoute = routePoints.slice(0, -1);
        setRoutePoints(newRoute);
        updateParentRoute(newRoute);
        // Select the new last point if exists
        if (onPointSelect) onPointSelect(newRoute.length > 0 ? newRoute.length - 1 : -1);
    }, [routePoints]);

    const [mapStyle, setMapStyle] = useState('mapbox://styles/mapbox/outdoors-v12');

    const toggleStyle = () => {
        setMapStyle(prev => prev.includes('outdoors')
            ? 'mapbox://styles/mapbox/satellite-streets-v12'
            : 'mapbox://styles/mapbox/outdoors-v12'
        );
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
        <div className="relative w-full h-full rounded-lg overflow-hidden border">
            <Map
                {...viewState}
                onMove={evt => setViewState(evt.viewState)}
                ref={mapRef}
                style={{ width: '100%', height: '100%' }}
                mapStyle={mapStyle}
                mapboxAccessToken={MAPBOX_TOKEN}
                onClick={handleMapClick}
                terrain={{ source: 'mapbox-dem', exaggeration: 1.5 }}
                // Fog only looks good on satellite or specific styles, keeping it subtle
                fog={{
                    "range": [0.5, 10],
                    "color": "white",
                    "horizon-blend": 0.1
                }}
            >
                {/* 3D Terrain Source */}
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
                <div className="absolute top-4 right-14 bg-white rounded-md shadow-md z-10 flex overflow-hidden border">
                    <button
                        onClick={() => setMapStyle('mapbox://styles/mapbox/outdoors-v12')}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors ${mapStyle.includes('outdoors') ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 text-gray-700'}`}
                    >
                        Topo
                    </button>
                    <button
                        onClick={() => setMapStyle('mapbox://styles/mapbox/satellite-streets-v12')}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors ${mapStyle.includes('satellite') ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 text-gray-700'}`}
                    >
                        Satellite
                    </button>
                </div>

                {/* Route Line Layer */}
                <Source id="route-data" type="geojson" data={routeGeoJSON}>
                    <Layer
                        id="route-line"
                        type="line"
                        layout={{
                            'line-join': 'round',
                            'line-cap': 'round'
                        }}
                        paint={{
                            'line-color': mapStyle.includes('satellite') ? '#fbbf24' : '#3b82f6', // Amber for Satellite, Blue for Topo
                            'line-width': 4,
                            'line-opacity': 0.8
                        }}
                    />
                </Source>

                {/* Route Points Markers */}
                {routePoints.map((p, i) => {
                    const isSelected = selectedPointIndex === i;
                    const hasPhotos = p.images && p.images.length > 0;

                    return (
                        <Marker
                            key={`pt-${i}`}
                            longitude={p.lng}
                            latitude={p.lat}
                            anchor="center"
                            draggable={editable && mode === 'route'}
                            onDragEnd={(evt) => {
                                const newRoute = [...routePoints];
                                newRoute[i] = { ...newRoute[i], lng: evt.lngLat.lng, lat: evt.lngLat.lat };
                                setRoutePoints(newRoute);
                                updateParentRoute(newRoute);
                            }}
                            onClick={(e) => {
                                e.originalEvent.stopPropagation();
                                if (onPointSelect) onPointSelect(i);
                            }}
                        >
                            <div
                                className={`
                                    rounded-full border-2 shadow-md cursor-pointer transition-all transform
                                    ${isSelected ? 'bg-yellow-400 scale-125 border-black z-50' : 'bg-blue-500 border-white hover:scale-110'}
                                    ${hasPhotos && !isSelected ? 'ring-2 ring-purple-400' : ''}
                                `}
                                style={{ width: isSelected ? 16 : 12, height: isSelected ? 16 : 12 }}
                                onContextMenu={(e) => {
                                    e.preventDefault();
                                    if (editable && mode === 'route') removePoint(i);
                                }}
                                title="Click to edit, Right-click to remove"
                            />
                        </Marker>
                    );
                })}

                {/* Meeting Point Marker */}
                {meetingPoint && (
                    <Marker
                        longitude={meetingPoint.lng}
                        latitude={meetingPoint.lat}
                        anchor="bottom"
                        draggable={editable}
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
                            <div className="bg-red-500 text-white p-1 rounded-full shadow-lg border-2 border-white">
                                <MapPin className="w-5 h-5" />
                            </div>
                        </div>
                    </Marker>
                )}
            </Map>

            {/* Control Panel Overlay */}
            {editable && (
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-lg shadow-lg p-2 space-y-2 z-10 w-32">
                    <button
                        onClick={undoLastPoint}
                        disabled={routePoints.length === 0}
                        className="w-full px-3 py-1.5 text-xs font-medium bg-gray-100 hover:bg-gray-200 rounded text-gray-700 disabled:opacity-50"
                    >
                        Undo Point
                    </button>
                    <button
                        onClick={clearRoute}
                        disabled={routePoints.length === 0}
                        className="w-full px-3 py-1.5 text-xs font-medium bg-red-50 hover:bg-red-100 text-red-600 rounded disabled:opacity-50"
                    >
                        Clear Route
                    </button>
                    <div className="text-[10px] text-gray-500 text-center pt-1 border-t">
                        Right-click point to delete
                    </div>
                </div>
            )}
        </div>
    );
}
