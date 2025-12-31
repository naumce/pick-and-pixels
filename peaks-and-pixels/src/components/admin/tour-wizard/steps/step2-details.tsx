'use client';

import { useWizard } from '../wizard-context';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Input } from '@/components/ui/input';
import { ArrowRight, ArrowLeft, Plus, X } from 'lucide-react';

export function Step2Details() {
    const { tourData, updateTourData, setCurrentStep } = useWizard();

    const addListItem = (field: 'highlights' | 'inclusions' | 'exclusions' | 'whatToBring', value: string) => {
        if (!value.trim()) return;
        const currentList = tourData[field] || [];
        updateTourData({ [field]: [...currentList, value.trim()] });
    };

    const removeListItem = (field: 'highlights' | 'inclusions' | 'exclusions' | 'whatToBring', index: number) => {
        const currentList = tourData[field] || [];
        const newList = currentList.filter((_, i) => i !== index);
        updateTourData({ [field]: newList });
    };

    const handleNext = () => {
        if (tourData.duration < 1 || tourData.basePrice < 1) {
            alert('Please fill in duration and price');
            return;
        }
        setCurrentStep(3);
    };

    return (
        <div className="space-y-6">
            <GlassCard>
                <h2 className="text-2xl font-bold mb-6">Pricing & Capacity</h2>

                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Price (in cents) *</label>
                        <Input
                            type="number"
                            value={tourData.basePrice}
                            onChange={(e) => updateTourData({ basePrice: parseInt(e.target.value) || 0 })}
                            placeholder="8900"
                            className="glass-card"
                        />
                        <p className="text-xs text-foreground-secondary mt-1">
                            €{(tourData.basePrice / 100).toFixed(2)}
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Duration (minutes) *</label>
                        <Input
                            type="number"
                            value={tourData.duration}
                            onChange={(e) => updateTourData({ duration: parseInt(e.target.value) || 0 })}
                            placeholder="240"
                            className="glass-card"
                        />
                        <p className="text-xs text-foreground-secondary mt-1">
                            {(tourData.duration / 60).toFixed(1)} hours
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Max Participants *</label>
                        <Input
                            type="number"
                            value={tourData.maxParticipants}
                            onChange={(e) => updateTourData({ maxParticipants: parseInt(e.target.value) || 1 })}
                            className="glass-card"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Min Participants *</label>
                        <Input
                            type="number"
                            value={tourData.minParticipants}
                            onChange={(e) => updateTourData({ minParticipants: parseInt(e.target.value) || 1 })}
                            className="glass-card"
                        />
                    </div>
                </div>
            </GlassCard>

            {/* Lists Section */}
            {['highlights', 'inclusions', 'exclusions', 'whatToBring'].map((field) => {
                const labels = {
                    highlights: 'Highlights',
                    inclusions: "What's Included",
                    exclusions: "What's Not Included",
                    whatToBring: 'What to Bring',
                };
                const fieldKey = field as 'highlights' | 'inclusions' | 'exclusions' | 'whatToBring';
                const items = tourData[fieldKey] || [];

                return (
                    <GlassCard key={field}>
                        <h3 className="text-xl font-bold mb-4">{labels[fieldKey]}</h3>

                        <div className="space-y-2 mb-4">
                            {items.map((item, index) => (
                                <div key={index} className="flex items-center gap-2 p-2 rounded glass-card">
                                    <span className="flex-1">• {item}</span>
                                    <button
                                        onClick={() => removeListItem(fieldKey, index)}
                                        className="p-1 hover:bg-error/20 rounded transition-colors"
                                    >
                                        <X className="w-4 h-4 text-error" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-2">
                            <Input
                                placeholder={`Add ${labels[fieldKey].toLowerCase()} item...`}
                                className="glass-card flex-1"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        addListItem(fieldKey, e.currentTarget.value);
                                        e.currentTarget.value = '';
                                    }
                                }}
                            />
                            <button
                                onClick={(e) => {
                                    const input = e.currentTarget.previousSibling as HTMLInputElement;
                                    addListItem(fieldKey, input.value);
                                    input.value = '';
                                }}
                                className="px-4 py-2 rounded-lg glass-card hover:bg-white/20 transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>
                        <p className="text-xs text-foreground-tertiary mt-2">Press Enter to add</p>
                    </GlassCard>
                );
            })}

            {/* Navigation */}
            <div className="flex justify-between">
                <GradientButton onClick={() => setCurrentStep(1)} gradient="ocean">
                    <ArrowLeft className="w-5 h-5" />
                    Back
                </GradientButton>
                <GradientButton onClick={handleNext} size="lg">
                    Next: Images
                    <ArrowRight className="w-5 h-5" />
                </GradientButton>
            </div>
        </div>
    );
}

