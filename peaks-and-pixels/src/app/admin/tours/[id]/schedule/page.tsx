'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';

export default function TourSchedulePage() {
    const router = useRouter();
    const params = useParams();
    const tourId = params.id as string;

    const [tour, setTour] = useState<any>(null);
    const [instances, setInstances] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);

    const [newInstance, setNewInstance] = useState({
        scheduledDate: '',
        startTime: '07:00',
        endTime: '15:00',
    });

    useEffect(() => {
        checkAuth();
        loadTour();
        loadInstances();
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

    const loadInstances = async () => {
        try {
            const res = await fetch(`/api/admin/tour-instances?tourId=${tourId}`);
            const data = await res.json();
            setInstances(data);
        } catch (error) {
            console.error('Failed to load instances:', error);
        }
    };

    const createInstance = async (e: React.FormEvent) => {
        e.preventDefault();
        setCreating(true);

        try {
            const res = await fetch('/api/admin/tour-instances', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tourId,
                    scheduledDate: newInstance.scheduledDate,
                    startTime: newInstance.startTime,
                    endTime: newInstance.endTime,
                    availableSpots: tour.max_participants,
                    price: tour.base_price,
                }),
            });

            if (res.ok) {
                setNewInstance({
                    scheduledDate: '',
                    startTime: '07:00',
                    endTime: '15:00',
                });
                loadInstances();
            }
        } catch (error) {
            console.error('Failed to create instance:', error);
        } finally {
            setCreating(false);
        }
    };

    const deleteInstance = async (id: string) => {
        if (!confirm('Delete this scheduled tour?')) return;

        try {
            const res = await fetch(`/api/admin/tour-instances/${id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                setInstances(instances.filter(i => i.id !== id));
            }
        } catch (error) {
            console.error('Failed to delete instance:', error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Loading...</div>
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
                                Back to Tours
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-foreground">{tour?.name}</h1>
                            <p className="text-sm text-muted-foreground">Schedule Tour Dates</p>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Create New Instance */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Schedule New Date</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={createInstance} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Date</label>
                                    <Input
                                        type="date"
                                        value={newInstance.scheduledDate}
                                        onChange={(e) => setNewInstance({ ...newInstance, scheduledDate: e.target.value })}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Start Time</label>
                                    <Input
                                        type="time"
                                        value={newInstance.startTime}
                                        onChange={(e) => setNewInstance({ ...newInstance, startTime: e.target.value })}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">End Time</label>
                                    <Input
                                        type="time"
                                        value={newInstance.endTime}
                                        onChange={(e) => setNewInstance({ ...newInstance, endTime: e.target.value })}
                                        required
                                    />
                                </div>

                                <Button type="submit" className="w-full" disabled={creating}>
                                    <Plus className="w-4 h-4 mr-2" />
                                    {creating ? 'Creating...' : 'Schedule Tour'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    {/* Scheduled Instances */}
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Scheduled Tours ({instances.length})</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {instances.length === 0 ? (
                                    <p className="text-muted-foreground text-center py-8">
                                        No scheduled tours yet. Create one using the form.
                                    </p>
                                ) : (
                                    <div className="space-y-3">
                                        {instances.map((instance) => (
                                            <div
                                                key={instance.id}
                                                className="flex items-center justify-between p-4 border rounded-lg"
                                            >
                                                <div>
                                                    <p className="font-semibold">
                                                        {new Date(instance.scheduled_date).toLocaleDateString('en-US', {
                                                            weekday: 'long',
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric',
                                                        })}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {instance.start_time} - {instance.end_time}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {instance.available_spots} spots available
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${instance.status === 'SCHEDULED' ? 'bg-success/10 text-success' :
                                                            instance.status === 'CONFIRMED' ? 'bg-primary/10 text-primary' :
                                                                instance.status === 'CANCELLED' ? 'bg-destructive/10 text-destructive' :
                                                                    'bg-muted text-muted-foreground'
                                                        }`}>
                                                        {instance.status}
                                                    </span>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => deleteInstance(instance.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4 text-destructive" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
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
