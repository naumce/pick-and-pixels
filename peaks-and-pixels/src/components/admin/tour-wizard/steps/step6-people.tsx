'use client';

import { useWizard } from '../wizard-context';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Plus, X, Users, MapPin, Save } from 'lucide-react';
import { useState } from 'react';

export function Step6People() {
    const { tourData, updateTourData, setCurrentStep } = useWizard();
    const [saving, setSaving] = useState(false);

    const addPerson = () => {
        const newPerson = {
            name: '',
            role: 'guide',
            bio: '',
        };
        updateTourData({
            personnel: [...(tourData.personnel || []), newPerson],
        });
    };

    const removePerson = (index: number) => {
        const newPersonnel = tourData.personnel?.filter((_, i) => i !== index) || [];
        updateTourData({ personnel: newPersonnel });
    };

    const updatePerson = (index: number, updates: any) => {
        const newPersonnel = [...(tourData.personnel || [])];
        newPersonnel[index] = { ...newPersonnel[index], ...updates };
        updateTourData({ personnel: newPersonnel });
    };

    const handleSave = async () => {
        if (!tourData.meetingPoint) {
            alert('Please specify a meeting point');
            return;
        }

        setSaving(true);

        try {
            // Prepare data for API
            const tourPayload = {
                name: tourData.name,
                slug: tourData.name.toLowerCase().replace(/\s+/g, '-'),
                description: tourData.description,
                short_description: tourData.shortDescription,
                type: tourData.type,
                difficulty: tourData.difficulty,
                duration: tourData.duration,
                max_participants: tourData.maxParticipants,
                min_participants: tourData.minParticipants,
                base_price: tourData.basePrice,
                location: tourData.location,
                meeting_point: tourData.meetingPoint,
                latitude: tourData.meetingLat || 41.1783,
                longitude: tourData.meetingLng || 20.6783,
                highlights: tourData.highlights,
                inclusions: tourData.inclusions,
                exclusions: tourData.exclusions,
                what_to_bring: tourData.whatToBring,
                cover_image_url: tourData.coverImage,
                gallery_images: tourData.galleryImages,
                featured: tourData.featured,
                experience_type: tourData.experienceType,
                // TODO: Save itinerary, route, and personnel to their respective tables
            };

            const response = await fetch('/api/admin/tours', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tourPayload),
            });

            if (!response.ok) throw new Error('Failed to create tour');

            const result = await response.json();
            // API returns tour object directly, not { tour: {...} }
            const createdTourId = result.id;

            console.log('🎯 Tour created:', { 
                tourId: createdTourId,
                tourResult: result,
                hasRoute: tourData.hasRoute, 
                routeExists: !!tourData.route,
                routeData: tourData.route 
            });

            // Save route data if exists
            if (createdTourId && tourData.hasRoute && tourData.route) {
                try {
                    console.log('🗺️ Saving route data:', tourData.route);
                    console.log('🗺️ Route waypoints:', tourData.route.waypoints);
                    console.log('🗺️ Route points:', tourData.route.points);
                    
                    // DEBUG: Log FULL point data to see if images exist
                    if (tourData.route.points && tourData.route.points.length > 0) {
                        console.log('🔍 FULL POINTS DATA:');
                        tourData.route.points.forEach((p: any, i: number) => {
                            console.log(`  Point ${i}:`, {
                                title: p.title,
                                hasImages: !!p.images,
                                images: p.images,
                                imageCount: p.images?.length || 0,
                                fullPoint: p
                            });
                        });
                    }
                    
                    // IMPORTANT: Images are stored in 'points' array, NOT 'waypoints' array!
                    // Always use 'points' as the source of truth
                    const sourceArray = tourData.route.points || tourData.route.waypoints || [];
                    console.log('🗺️ Using source array:', sourceArray.length, 'items');
                    
                    // Transform waypoints to match API expectations
                    const waypoints = sourceArray.map((wp: any, index: number) => {
                        // Get first image for photo_url (single image field in DB)
                        const firstImage = wp.images?.[0] || wp.photoUrl || null;
                        
                        console.log(`🗺️ Waypoint ${index + 1}:`, {
                            hasImages: !!wp.images,
                            imageCount: wp.images?.length || 0,
                            firstImage: firstImage ? 'YES' : 'NO',
                            imagePreview: firstImage?.substring(0, 50)
                        });
                        
                        return {
                            position: { 
                                lat: wp.lat || wp.position?.lat, 
                                lng: wp.lng || wp.position?.lng 
                            },
                            type: wp.type || 'waypoint',
                            title: wp.title || `Waypoint ${index + 1}`,
                            description: wp.description || '',
                            photoUrl: firstImage, // First image goes to photo_url
                            elevation: wp.elevation || wp.elevation_m || 0,
                            orderIndex: index,
                        };
                    });

                    console.log('🗺️ Transformed waypoints:', waypoints);

                    const routePayload = {
                        tourId: createdTourId,
                        routeName: `${tourData.name} Route`,
                        routeData: tourData.route.routeData || {
                            type: 'LineString',
                            coordinates: waypoints.map(w => [w.position.lng, w.position.lat])
                        },
                        distanceKm: tourData.route.distanceKm || tourData.route.distance || 0,
                        elevationGain: tourData.route.elevationGain || 0,
                        elevationLoss: tourData.route.elevationLoss || 0,
                        maxElevation: tourData.route.maxElevation || 0,
                        minElevation: tourData.route.minElevation || 0,
                        meetingPoint: tourData.meetingLat && tourData.meetingLng ? {
                            lat: tourData.meetingLat,
                            lng: tourData.meetingLng,
                            address: tourData.meetingPoint
                        } : null,
                        waypoints: waypoints,
                    };

                    console.log('🗺️ Sending route payload:', routePayload);

                    const routeResponse = await fetch('/api/admin/routes', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(routePayload),
                    });

                    if (!routeResponse.ok) {
                        const error = await routeResponse.json();
                        console.error('❌ Route save failed:', error);
                        alert(`⚠️ Tour created but route save failed: ${error.error || 'Unknown error'}`);
                    } else {
                        const routeResult = await routeResponse.json();
                        console.log('✅ Route saved successfully:', routeResult);
                    }
                } catch (error) {
                    console.error('❌ Failed to save route:', error);
                    alert(`⚠️ Tour created but route save failed: ${error}`);
                    // Don't fail the whole operation if route save fails
                }
            } else {
                console.log('⚠️ Route NOT saved because:', {
                    hasCreatedTourId: !!createdTourId,
                    hasRoute: tourData.hasRoute,
                    routeExists: !!tourData.route,
                    reason: !createdTourId ? 'No tour ID' : 
                            !tourData.hasRoute ? 'hasRoute is false' : 
                            !tourData.route ? 'No route data' : 'Unknown'
                });
            }

            // TODO: Save itinerary and personnel data

            const tourSlug = tourData.name.toLowerCase().replace(/\s+/g, '-');
            
            // Show success message
            alert(`✅ Tour "${tourData.name}" created successfully!`);
            
            // Go back to admin tours list
            window.location.href = '/admin/tours';
        } catch (error) {
            console.error('Error saving tour:', error);
            alert('Failed to save tour. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            <GlassCard>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <MapPin className="w-6 h-6" />
                    Meeting Point
                </h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Meeting Location *</label>
                        <Input
                            value={tourData.meetingPoint}
                            onChange={(e) => updateTourData({ meetingPoint: e.target.value })}
                            placeholder="Struga Town Square"
                            className="glass-card"
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Latitude (optional)</label>
                            <Input
                                type="number"
                                step="0.000001"
                                value={tourData.meetingLat || ''}
                                onChange={(e) => updateTourData({ meetingLat: parseFloat(e.target.value) })}
                                placeholder="41.1783"
                                className="glass-card"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Longitude (optional)</label>
                            <Input
                                type="number"
                                step="0.000001"
                                value={tourData.meetingLng || ''}
                                onChange={(e) => updateTourData({ meetingLng: parseFloat(e.target.value) })}
                                placeholder="20.6783"
                                className="glass-card"
                            />
                        </div>
                    </div>
                </div>
            </GlassCard>

            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Users className="w-6 h-6" />
                    Guides & Personnel
                </h2>
                <GradientButton onClick={addPerson} gradient="purple">
                    <Plus className="w-5 h-5" />
                    Add Person
                </GradientButton>
            </div>

            {tourData.personnel && tourData.personnel.length > 0 ? (
                <div className="space-y-4">
                    {tourData.personnel.map((person, index) => (
                        <GlassCard key={index}>
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="font-bold">Person {index + 1}</h3>
                                <button
                                    onClick={() => removePerson(index)}
                                    className="p-1 hover:bg-error/20 rounded transition-colors"
                                >
                                    <X className="w-5 h-5 text-error" />
                                </button>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Name</label>
                                    <Input
                                        value={person.name}
                                        onChange={(e) => updatePerson(index, { name: e.target.value })}
                                        placeholder="John Doe"
                                        className="glass-card"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Role</label>
                                    <select
                                        className="w-full px-3 py-2 rounded-lg glass-card"
                                        value={person.role}
                                        onChange={(e) => updatePerson(index, { role: e.target.value })}
                                    >
                                        <option value="guide">Guide</option>
                                        <option value="photographer">Photographer</option>
                                        <option value="local_host">Local Host</option>
                                        <option value="driver">Driver</option>
                                        <option value="chef">Chef</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mt-4">
                                <label className="block text-sm font-medium mb-2">Bio (optional)</label>
                                <textarea
                                    className="w-full min-h-20 px-3 py-2 rounded-lg glass-card"
                                    value={person.bio || ''}
                                    onChange={(e) => updatePerson(index, { bio: e.target.value })}
                                    placeholder="Brief bio..."
                                />
                            </div>
                        </GlassCard>
                    ))}
                </div>
            ) : (
                <GlassCard>
                    <div className="text-center py-8">
                        <Users className="w-12 h-12 mx-auto mb-3 text-foreground-secondary" />
                        <p className="text-foreground-secondary">
                            No personnel added yet. Add guides or other staff members.
                        </p>
                    </div>
                </GlassCard>
            )}

            {/* Featured Toggle */}
            <GlassCard>
                <label className="flex items-center gap-3 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={tourData.featured}
                        onChange={(e) => updateTourData({ featured: e.target.checked })}
                        className="w-5 h-5 rounded"
                    />
                    <div>
                        <p className="font-semibold">Featured Tour</p>
                        <p className="text-sm text-foreground-secondary">Show this tour prominently on the homepage</p>
                    </div>
                </label>
            </GlassCard>

            {/* Navigation */}
            <div className="flex justify-between">
                <GradientButton onClick={() => setCurrentStep(5)} gradient="ocean">
                    <ArrowLeft className="w-5 h-5" />
                    Back
                </GradientButton>
                <GradientButton onClick={handleSave} size="lg" disabled={saving}>
                    <Save className="w-5 h-5" />
                    {saving ? 'Saving...' : 'Create Tour'}
                </GradientButton>
            </div>
        </div>
    );
}

