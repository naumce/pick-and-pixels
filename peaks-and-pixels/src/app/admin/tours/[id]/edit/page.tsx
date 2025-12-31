'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function EditTourPage() {
    const router = useRouter();
    const params = useParams();
    const tourId = params.id as string;

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        shortDescription: '',
        type: 'SUNRISE',
        difficulty: 'MODERATE',
        duration: 240,
        maxParticipants: 8,
        minParticipants: 2,
        basePrice: 8900,
        location: '',
        meetingPoint: '',
        latitude: 41.1783,
        longitude: 20.6783,
        inclusions: '',
        exclusions: '',
        whatToBring: '',
        cancellationPolicy: '',
        featured: false,
    });

    useEffect(() => {
        loadTour();
    }, []);

    const loadTour = async () => {
        try {
            const res = await fetch(`/api/admin/tours/${tourId}`);
            if (!res.ok) throw new Error('Failed to fetch tour');

            const data = await res.json();

            setFormData({
                name: data.name,
                description: data.description,
                shortDescription: data.short_description,
                type: data.type,
                difficulty: data.difficulty,
                duration: data.duration,
                maxParticipants: data.max_participants,
                minParticipants: data.min_participants,
                basePrice: data.base_price,
                location: data.location,
                meetingPoint: data.meeting_point,
                latitude: data.latitude || 41.1783,
                longitude: data.longitude || 20.6783,
                inclusions: Array.isArray(data.inclusions) ? data.inclusions.join('\n') : data.inclusions,
                exclusions: Array.isArray(data.exclusions) ? data.exclusions.join('\n') : data.exclusions,
                whatToBring: Array.isArray(data.what_to_bring) ? data.what_to_bring.join('\n') : data.what_to_bring,
                cancellationPolicy: data.cancellation_policy,
                featured: data.featured || false,
            });
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            // Map camelCase to snake_case for Supabase
            const tourData = {
                name: formData.name,
                description: formData.description,
                short_description: formData.shortDescription,
                type: formData.type,
                difficulty: formData.difficulty,
                base_price: parseInt(formData.basePrice.toString()),
                duration: parseInt(formData.duration.toString()),
                max_participants: parseInt(formData.maxParticipants.toString()),
                min_participants: parseInt(formData.minParticipants.toString()),
                location: formData.location,
                meeting_point: formData.meetingPoint, // Logic handled in API if necessary, or just text
                featured: formData.featured,
                inclusions: formData.inclusions.split('\n').filter(i => i.trim()),
                exclusions: formData.exclusions.split('\n').filter(i => i.trim()),
                what_to_bring: formData.whatToBring.split('\n').filter(i => i.trim()),
                cancellation_policy: formData.cancellationPolicy,
            };

            const res = await fetch(`/api/admin/tours/${tourId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tourData),
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Failed to update tour');

            router.push('/admin/tours');
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="flex items-center gap-2">
                    <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                    <span className="text-muted-foreground">Loading tour details...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <header className="bg-background-elevated border-b border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center gap-4">
                        <Link href="/admin/tours">
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back
                            </Button>
                        </Link>
                        <h1 className="text-2xl font-bold">Edit Tour</h1>
                    </div>
                </div>
            </header>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {error && (
                    <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded mb-6">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Basic Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Tour Name *</label>
                                <Input
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Golden Hour Summit"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Short Description *</label>
                                <Input
                                    value={formData.shortDescription}
                                    onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                                    placeholder="Sunrise photography tour with expert guidance"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Full Description *</label>
                                <textarea
                                    className="w-full min-h-32 px-3 py-2 border rounded-md"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Detailed tour description..."
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Type *</label>
                                    <select
                                        className="w-full px-3 py-2 border rounded-md"
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                    >
                                        <option value="SUNRISE">Sunrise</option>
                                        <option value="SUNSET">Sunset</option>
                                        <option value="FULL_DAY">Full Day</option>
                                        <option value="MULTI_DAY">Multi-Day</option>
                                        <option value="WORKSHOP">Workshop</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Difficulty *</label>
                                    <select
                                        className="w-full px-3 py-2 border rounded-md"
                                        value={formData.difficulty}
                                        onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                                    >
                                        <option value="EASY">Easy</option>
                                        <option value="MODERATE">Moderate</option>
                                        <option value="CHALLENGING">Challenging</option>
                                        <option value="EXPERT">Expert</option>
                                    </select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Pricing & Capacity */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Pricing & Capacity</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Price (in cents) *</label>
                                    <Input
                                        type="number"
                                        value={formData.basePrice}
                                        onChange={(e) => setFormData({ ...formData, basePrice: parseInt(e.target.value) })}
                                        placeholder="8900"
                                        required
                                    />
                                    <p className="text-xs text-muted-foreground mt-1">€{(formData.basePrice / 100).toFixed(2)}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Duration (minutes) *</label>
                                    <Input
                                        type="number"
                                        value={formData.duration}
                                        onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                                        placeholder="240"
                                        required
                                    />
                                    <p className="text-xs text-muted-foreground mt-1">{(formData.duration / 60).toFixed(1)} hours</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Max Participants *</label>
                                    <Input
                                        type="number"
                                        value={formData.maxParticipants}
                                        onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Min Participants *</label>
                                    <Input
                                        type="number"
                                        value={formData.minParticipants}
                                        onChange={(e) => setFormData({ ...formData, minParticipants: parseInt(e.target.value) })}
                                        required
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Location */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Location</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Location *</label>
                                <Input
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    placeholder="Galičica National Park, North Macedonia"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Meeting Point *</label>
                                <Input
                                    value={formData.meetingPoint}
                                    onChange={(e) => setFormData({ ...formData, meetingPoint: e.target.value })}
                                    placeholder="Struga Town Square"
                                    required
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Details */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Tour Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Inclusions (one per line)</label>
                                <textarea
                                    className="w-full min-h-24 px-3 py-2 border rounded-md"
                                    value={formData.inclusions}
                                    onChange={(e) => setFormData({ ...formData, inclusions: e.target.value })}
                                    placeholder="Professional guide&#10;Transportation&#10;Hot beverages"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Exclusions (one per line)</label>
                                <textarea
                                    className="w-full min-h-24 px-3 py-2 border rounded-md"
                                    value={formData.exclusions}
                                    onChange={(e) => setFormData({ ...formData, exclusions: e.target.value })}
                                    placeholder="Camera equipment&#10;Personal expenses"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">What to Bring (one per line)</label>
                                <textarea
                                    className="w-full min-h-24 px-3 py-2 border rounded-md"
                                    value={formData.whatToBring}
                                    onChange={(e) => setFormData({ ...formData, whatToBring: e.target.value })}
                                    placeholder="Camera&#10;Tripod&#10;Warm clothing"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Cancellation Policy</label>
                                <textarea
                                    className="w-full min-h-24 px-3 py-2 border rounded-md"
                                    value={formData.cancellationPolicy}
                                    onChange={(e) => setFormData({ ...formData, cancellationPolicy: e.target.value })}
                                    placeholder="Free cancellation up to 48 hours before..."
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="featured"
                                    checked={formData.featured}
                                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                />
                                <label htmlFor="featured" className="text-sm font-medium">Featured Tour</label>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex gap-4">
                        <Button type="submit" disabled={saving} className="flex-1">
                            {saving ? 'Saving...' : 'Save Changes'}
                        </Button>
                        <Link href="/admin/tours">
                            <Button type="button" variant="outline">
                                Cancel
                            </Button>
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
