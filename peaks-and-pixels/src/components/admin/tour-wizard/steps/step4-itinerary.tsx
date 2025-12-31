'use client';

import { useWizard } from '../wizard-context';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Input } from '@/components/ui/input';
import { ArrowRight, ArrowLeft, Plus, X, Hotel, UtensilsCrossed } from 'lucide-react';

export function Step4Itinerary() {
    const { tourData, updateTourData, setCurrentStep } = useWizard();

    const addDay = () => {
        const newDay = {
            dayNumber: (tourData.itinerary?.length || 0) + 1,
            dayTitle: `Day ${(tourData.itinerary?.length || 0) + 1}`,
            description: '',
            activities: [],
            meals: {
                breakfast: false,
                lunch: false,
                dinner: false,
            },
        };
        updateTourData({
            itinerary: [...(tourData.itinerary || []), newDay],
        });
    };

    const removeDay = (index: number) => {
        const newItinerary = tourData.itinerary?.filter((_, i) => i !== index) || [];
        // Renumber days
        newItinerary.forEach((day, i) => {
            day.dayNumber = i + 1;
            if (!day.dayTitle.includes('Day')) {
                day.dayTitle = `Day ${i + 1}: ${day.dayTitle}`;
            }
        });
        updateTourData({ itinerary: newItinerary });
    };

    const updateDay = (index: number, updates: any) => {
        const newItinerary = [...(tourData.itinerary || [])];
        newItinerary[index] = { ...newItinerary[index], ...updates };
        updateTourData({ itinerary: newItinerary });
    };

    const handleNext = () => {
        setCurrentStep(5);
    };

    const handleSkip = () => {
        updateTourData({ itinerary: [] });
        setCurrentStep(5);
    };

    // Auto-skip for non-multi-day tours
    if (!['MULTI_DAY', 'FULL_DAY'].includes(tourData.type)) {
        return (
            <div className="space-y-6">
                <GlassCard>
                    <div className="text-center py-12">
                        <p className="text-foreground-secondary mb-4">
                            Itinerary planning is only needed for Full Day or Multi-Day tours.
                        </p>
                        <GradientButton onClick={handleSkip}>
                            Skip to Route
                            <ArrowRight className="w-5 h-5" />
                        </GradientButton>
                    </div>
                </GlassCard>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold">Daily Itinerary</h2>
                    <p className="text-foreground-secondary">Plan each day: activities, meals, accommodation</p>
                </div>
                <GradientButton onClick={addDay} gradient="purple">
                    <Plus className="w-5 h-5" />
                    Add Day
                </GradientButton>
            </div>

            {tourData.itinerary && tourData.itinerary.length > 0 ? (
                <div className="space-y-4">
                    {tourData.itinerary.map((day, index) => (
                        <GlassCard key={index}>
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="text-xl font-bold">Day {day.dayNumber}</h3>
                                <button
                                    onClick={() => removeDay(index)}
                                    className="p-1 hover:bg-error/20 rounded transition-colors"
                                >
                                    <X className="w-5 h-5 text-error" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Day Title</label>
                                    <Input
                                        value={day.dayTitle}
                                        onChange={(e) => updateDay(index, { dayTitle: e.target.value })}
                                        placeholder="Summit Push & Photography"
                                        className="glass-card"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Description</label>
                                    <textarea
                                        className="w-full min-h-24 px-3 py-2 rounded-lg glass-card"
                                        value={day.description}
                                        onChange={(e) => updateDay(index, { description: e.target.value })}
                                        placeholder="Describe what happens this day..."
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Start Time</label>
                                        <Input
                                            type="time"
                                            value={day.startTime || ''}
                                            onChange={(e) => updateDay(index, { startTime: e.target.value })}
                                            className="glass-card"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">End Time</label>
                                        <Input
                                            type="time"
                                            value={day.endTime || ''}
                                            onChange={(e) => updateDay(index, { endTime: e.target.value })}
                                            className="glass-card"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Hiking Distance (km)</label>
                                        <Input
                                            type="number"
                                            step="0.1"
                                            value={day.hikingDistance || ''}
                                            onChange={(e) => updateDay(index, { hikingDistance: parseFloat(e.target.value) })}
                                            className="glass-card"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Elevation Gain (m)</label>
                                        <Input
                                            type="number"
                                            value={day.elevationGain || ''}
                                            onChange={(e) => updateDay(index, { elevationGain: parseInt(e.target.value) })}
                                            className="glass-card"
                                        />
                                    </div>
                                </div>

                                {/* Meals */}
                                <div>
                                    <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                                        <UtensilsCrossed className="w-4 h-4" />
                                        Meals Included
                                    </label>
                                    <div className="flex gap-4">
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={day.meals.breakfast}
                                                onChange={(e) => updateDay(index, {
                                                    meals: { ...day.meals, breakfast: e.target.checked }
                                                })}
                                                className="rounded"
                                            />
                                            <span className="text-sm">Breakfast</span>
                                        </label>
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={day.meals.lunch}
                                                onChange={(e) => updateDay(index, {
                                                    meals: { ...day.meals, lunch: e.target.checked }
                                                })}
                                                className="rounded"
                                            />
                                            <span className="text-sm">Lunch</span>
                                        </label>
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={day.meals.dinner}
                                                onChange={(e) => updateDay(index, {
                                                    meals: { ...day.meals, dinner: e.target.checked }
                                                })}
                                                className="rounded"
                                            />
                                            <span className="text-sm">Dinner</span>
                                        </label>
                                    </div>
                                </div>

                                {/* Accommodation */}
                                <div>
                                    <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                                        <Hotel className="w-4 h-4" />
                                        Accommodation
                                    </label>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <Input
                                            placeholder="Hotel/Guesthouse name"
                                            value={day.accommodation?.name || ''}
                                            onChange={(e) => updateDay(index, {
                                                accommodation: { ...day.accommodation, name: e.target.value }
                                            })}
                                            className="glass-card"
                                        />
                                        <select
                                            className="px-3 py-2 rounded-lg glass-card"
                                            value={day.accommodation?.type || ''}
                                            onChange={(e) => updateDay(index, {
                                                accommodation: { ...day.accommodation, type: e.target.value }
                                            })}
                                        >
                                            <option value="">Select type</option>
                                            <option value="hotel">Hotel</option>
                                            <option value="guesthouse">Guesthouse</option>
                                            <option value="camping">Camping</option>
                                            <option value="mountain_hut">Mountain Hut</option>
                                            <option value="homestay">Homestay</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            ) : (
                <GlassCard>
                    <div className="text-center py-12">
                        <p className="text-foreground-secondary mb-4">
                            No days added yet. Click "Add Day" to start building your itinerary.
                        </p>
                    </div>
                </GlassCard>
            )}

            {/* Navigation */}
            <div className="flex justify-between">
                <GradientButton onClick={() => setCurrentStep(3)} gradient="ocean">
                    <ArrowLeft className="w-5 h-5" />
                    Back
                </GradientButton>
                <div className="flex gap-3">
                    <GradientButton onClick={handleSkip} gradient="ocean">
                        Skip
                    </GradientButton>
                    <GradientButton onClick={handleNext} size="lg">
                        Next: Route
                        <ArrowRight className="w-5 h-5" />
                    </GradientButton>
                </div>
            </div>
        </div>
    );
}

