'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Save, MapPin, Upload, Trash2, Navigation } from 'lucide-react';
import { cn } from '@/lib/utils';

// Import map dynamically to avoid SSR issues
const InteractiveMap = dynamic(() => import('@/components/InteractiveMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full flex items-center justify-center bg-gray-100">Loading map...</div>,
});

export default function RouteEditorPage() {
    const router = useRouter();
    const params = useParams();
    const tourId = params.id as string;

    const [tour, setTour] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [routeData, setRouteData] = useState<any>(null);
    const [selectedPointIndex, setSelectedPointIndex] = useState<number>(-1);

    // New State for Meeting Point
    const [mode, setMode] = useState<'route' | 'meetingPoint'>('route');
    const [meetingPoint, setMeetingPoint] = useState<{ lat: number; lng: number; address: string } | null>(null);

    useEffect(() => {
        checkAuth();
        loadTour();
    }, []);

    const checkAuth = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
            router.push('/login');
        }
    };

    const loadTour = async () => {
        try {
            const res = await fetch(`/api/admin/tours/${tourId}`);
            const data = await res.json();
            setTour(data);
        } catch (error) {
            console.error('Failed to load tour:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRouteChange = (route: any) => {
        setRouteData(route);
        // If we have a selected point that got deleted (index out of bounds), deselect
        if (selectedPointIndex >= route.points.length) {
            setSelectedPointIndex(-1);
        }
    };

    const handlePointUpdate = (field: string, value: any) => {
        if (selectedPointIndex === -1 || !routeData) return;

        const newPoints = [...routeData.points];
        newPoints[selectedPointIndex] = {
            ...newPoints[selectedPointIndex],
            [field]: value
        };

        setRouteData({ ...routeData, points: newPoints });
    };

    const handleMeetingPointChange = (point: { lat: number; lng: number }) => {
        setMeetingPoint(prev => ({
            ...prev,
            lat: point.lat,
            lng: point.lng,
            address: prev?.address || ''
        }));
    };

    const saveRoute = async () => {
        if (!routeData || !routeData.points || routeData.points.length < 2) {
            alert('Please draw a route with at least 2 points');
            return;
        }

        setSaving(true);

        try {
            // Extract interesting points as "waypoints"
            const waypoints = routeData.points
                .map((p: any, index: number) => ({ ...p, orderIndex: index }))
                // Filter points that have content
                .filter((p: any) => (p.images && p.images.length > 0) || p.title || p.description)
                .map((p: any) => ({
                    position: { lat: p.lat, lng: p.lng },
                    type: 'photo',
                    title: p.title || `Point #${p.orderIndex + 1}`,
                    description: p.description,
                    images: p.images,
                    elevation: parseInt(p.elevation) || 0,
                    orderIndex: p.orderIndex,
                }));

            const routePayload = {
                tourId,
                routeData: {
                    type: 'LineString',
                    coordinates: routeData.points.map((p: any) => [p.lng, p.lat]),
                },
                distanceKm: routeData.distance,
                meetingPoint: meetingPoint,
                waypoints: waypoints,
            };

            const res = await fetch('/api/admin/routes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(routePayload),
            });

            if (res.ok) {
                alert('✅ Route & Photos saved successfully!');
                router.push('/admin/tours');
            } else {
                throw new Error('Failed to save route');
            }
        } catch (error) {
            console.error('Failed to save route:', error);
            alert('❌ Failed to save route');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Loading...</div>
            </div>
        );
    }

    const selectedPoint = (routeData?.points && selectedPointIndex !== -1) ? routeData.points[selectedPointIndex] : null;

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white border-b sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link href="/admin/tours">
                                <Button variant="outline" size="sm">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back
                                </Button>
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold">Route Editor</h1>
                                <p className="text-sm text-gray-600">{tour?.name}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            {/* Mode Switcher */}
                            <div className="bg-gray-100 p-1 rounded-lg flex gap-1">
                                <button
                                    onClick={() => setMode('route')}
                                    className={cn(
                                        "px-4 py-2 text-sm font-medium rounded-md transition-all",
                                        mode === 'route' ? "bg-white shadow text-blue-600" : "text-gray-600 hover:text-gray-900"
                                    )}
                                >
                                    Draw Route
                                </button>
                                <button
                                    onClick={() => setMode('meetingPoint')}
                                    className={cn(
                                        "px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2",
                                        mode === 'meetingPoint' ? "bg-white shadow text-red-600" : "text-gray-600 hover:text-gray-900"
                                    )}
                                >
                                    <MapPin className="w-4 h-4" />
                                    Meeting Point
                                </button>
                            </div>

                            <Button onClick={saveRoute} disabled={saving} size="lg">
                                <Save className="w-4 h-4 mr-2" />
                                {saving ? 'Saving...' : 'Save All'}
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Map */}
                    <div className="lg:col-span-2 space-y-4">
                        <Card className="border-2 border-transparent transition-all shadow-sm overflow-hidden">
                            <CardContent className="p-0">
                                <div className="h-[600px] relative">
                                    <InteractiveMap
                                        onRouteChange={handleRouteChange}
                                        onMeetingPointChange={handleMeetingPointChange}
                                        meetingPoint={meetingPoint || undefined}
                                        mode={mode}
                                        editable={true}
                                        selectedPointIndex={selectedPointIndex}
                                        onPointSelect={setSelectedPointIndex}
                                        existingRoute={routeData?.points}
                                    />

                                    {/* Map Overlay Stats */}
                                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-md text-sm font-medium z-[400] border">
                                        {mode === 'route' ? (
                                            <span className="text-blue-600">
                                                Route: {routeData?.distance?.toFixed(2) || 0} km • {routeData?.points?.length || 0} points
                                            </span>
                                        ) : (
                                            <span className={meetingPoint ? "text-green-600" : "text-red-500"}>
                                                {meetingPoint ? "Meeting Point Set ✅" : "Click map to set Meeting Point 📍"}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>ℹ️ Instructions</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {mode === 'route' ? (
                                    <ol className="space-y-2 text-sm text-gray-600">
                                        <li>1. Click map to add points (blue line).</li>
                                        <li>2. <b>Click on a DOT</b> to add photos/details to it.</li>
                                        <li>3. Drag points to adjust the path.</li>
                                        <li>4. Right-click points to remove them.</li>
                                    </ol>
                                ) : (
                                    <ol className="space-y-2 text-sm text-gray-600">
                                        <li>1. **Click anywhere** on the map to set the meeting point.</li>
                                        <li>2. Drag the **Red MP Marker** to adjust the exact spot.</li>
                                        <li>3. Fill in the meeting instructions in the sidebar.</li>
                                    </ol>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Meeting Point Details (Visible if set or in MP mode) */}
                        {(mode === 'meetingPoint' || meetingPoint) && (
                            <Card className={cn("transition-all border-l-4", mode === 'meetingPoint' ? "border-l-red-500 ring-2 ring-red-100" : "border-l-gray-300")}>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-red-600">
                                        <MapPin className="w-5 h-5" />
                                        Meeting Point
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {!meetingPoint ? (
                                        <div className="text-center py-6 text-gray-500 bg-gray-50 rounded-lg border border-dashed">
                                            <Navigation className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                            <p className="text-sm">No meeting point set.</p>
                                            <Button variant="link" onClick={() => setMode('meetingPoint')} className="text-red-600">
                                                Click map to set one
                                            </Button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="grid grid-cols-2 gap-2 text-xs bg-gray-50 p-2 rounded border">
                                                <div>
                                                    <span className="text-gray-500">Lat:</span>
                                                    <span className="ml-1 font-mono">{meetingPoint.lat.toFixed(6)}</span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-500">Lng:</span>
                                                    <span className="ml-1 font-mono">{meetingPoint.lng.toFixed(6)}</span>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-medium mb-1">Address / Instructions</label>
                                                <textarea
                                                    className="w-full px-3 py-2 text-sm border rounded-md min-h-[80px]"
                                                    placeholder="e.g. Meet at the Shell station, next to the coffee shop..."
                                                    value={meetingPoint.address || ''}
                                                    onChange={(e) => setMeetingPoint({ ...meetingPoint, address: e.target.value })}
                                                />
                                            </div>
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        )}

                        {/* Selected Point Details */}
                        <Card className={cn("transition-all border-l-4", selectedPoint ? "border-l-blue-500 ring-2 ring-blue-100" : "border-l-gray-200")}>
                            <CardHeader>
                                <CardTitle className="flex items-center justify-between">
                                    <span>📍 Point Details</span>
                                    {selectedPoint && <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">#{selectedPointIndex + 1}</span>}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {!selectedPoint ? (
                                    <div className="text-center py-12 text-gray-400 text-sm">
                                        <MapPin className="w-8 h-8 mx-auto mb-3 opacity-30" />
                                        Select a point on the map<br />to add photos & details.
                                    </div>
                                ) : (
                                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                                        <div>
                                            <label className="text-xs font-semibold text-gray-500">Title (Optional)</label>
                                            <Input
                                                value={selectedPoint.title || ''}
                                                onChange={(e) => handlePointUpdate('title', e.target.value)}
                                                placeholder="e.g. Scenic Viewpoint"
                                                className="mt-1"
                                            />
                                        </div>

                                        <div>
                                            <label className="text-xs font-semibold text-gray-500">Description</label>
                                            <textarea
                                                className="w-full px-3 py-2 text-sm border rounded-md min-h-[60px] mt-1"
                                                placeholder="Describe this spot..."
                                                value={selectedPoint.description || ''}
                                                onChange={(e) => handlePointUpdate('description', e.target.value)}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-semibold text-gray-500">Photos</label>
                                            <div className="grid grid-cols-2 gap-2">
                                                {/* Existing Images */}
                                                {selectedPoint.images?.map((img: string, imgIdx: number) => (
                                                    <div key={imgIdx} className="relative aspect-square rounded-md overflow-hidden border group">
                                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                                        <button
                                                            onClick={() => {
                                                                const newImages = selectedPoint.images.filter((_: any, i: number) => i !== imgIdx);
                                                                handlePointUpdate('images', newImages);
                                                            }}
                                                            className="absolute top-1 right-1 bg-red-500/80 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            <Trash2 className="w-3 h-3" />
                                                        </button>
                                                    </div>
                                                ))}

                                                {/* Add New Image */}
                                                <div className="aspect-square">
                                                    <ImageUpload
                                                        value=""
                                                        onChange={(url) => {
                                                            if (url) {
                                                                const newImages = [...(selectedPoint.images || []), url];
                                                                handlePointUpdate('images', newImages);
                                                            }
                                                        }}
                                                        className="h-full w-full"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="text-xs text-gray-400 pt-2 border-t">
                                            Lat: {selectedPoint.lat.toFixed(6)}, Lng: {selectedPoint.lng.toFixed(6)}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
