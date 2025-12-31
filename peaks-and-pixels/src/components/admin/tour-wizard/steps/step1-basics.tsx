'use client';

import { useWizard } from '../wizard-context';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Input } from '@/components/ui/input';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { AITourWizard } from '../../ai-tour-wizard';

export function Step1Basics() {
    const { tourData, updateTourData, setCurrentStep } = useWizard();
    const [showAI, setShowAI] = useState(false);

    const handleNext = () => {
        if (!tourData.name || !tourData.location) {
            alert('Please fill in tour name and location');
            return;
        }
        setCurrentStep(2);
    };

    const handleAIContent = (content: any) => {
        updateTourData({
            description: content.description || tourData.description,
            shortDescription: content.shortDescription || tourData.shortDescription,
            highlights: content.highlights || tourData.highlights,
            inclusions: content.included || tourData.inclusions,
            whatToBring: content.whatToBring || tourData.whatToBring,
        });
        setShowAI(false);
    };

    return (
        <div className="space-y-6">
            <GlassCard>
                <h2 className="text-2xl font-bold mb-6">Tour Basics</h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Tour Name *</label>
                        <Input
                            value={tourData.name}
                            onChange={(e) => updateTourData({ name: e.target.value })}
                            placeholder="Golden Hour Summit"
                            className="glass-card"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Short Description *</label>
                        <Input
                            value={tourData.shortDescription}
                            onChange={(e) => updateTourData({ shortDescription: e.target.value })}
                            placeholder="Sunrise photography tour with expert guidance"
                            className="glass-card"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Full Description *</label>
                        <textarea
                            className="w-full min-h-32 px-3 py-2 rounded-lg glass-card"
                            value={tourData.description}
                            onChange={(e) => updateTourData({ description: e.target.value })}
                            placeholder="Detailed tour description..."
                        />
                    </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-foreground">Tour Type *</label>
                                <select
                                    className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
                                    value={tourData.type}
                                    onChange={(e) => updateTourData({ type: e.target.value })}
                                >
                                    <option value="SUNRISE">Sunrise</option>
                                    <option value="SUNSET">Sunset</option>
                                    <option value="FULL_DAY">Full Day</option>
                                    <option value="MULTI_DAY">Multi-Day</option>
                                    <option value="WORKSHOP">Workshop</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-foreground">Experience Type *</label>
                                <select
                                    className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
                                    value={tourData.experienceType}
                                    onChange={(e) => updateTourData({ experienceType: e.target.value })}
                                >
                                    <option value="PHOTOGRAPHY_TOUR">Photography Tour</option>
                                    <option value="HIKING_TOUR">Hiking Tour</option>
                                    <option value="VILLAGE_EXPERIENCE">Village Experience</option>
                                    <option value="CULTURAL_TOUR">Cultural Tour</option>
                                    <option value="MULTI_DAY_EXPEDITION">Multi-Day Expedition</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-foreground">Difficulty *</label>
                                <select
                                    className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
                                    value={tourData.difficulty}
                                    onChange={(e) => updateTourData({ difficulty: e.target.value })}
                                >
                                    <option value="EASY">Easy</option>
                                    <option value="MODERATE">Moderate</option>
                                    <option value="CHALLENGING">Challenging</option>
                                    <option value="EXPERT">Expert</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-foreground">Location *</label>
                                <Input
                                    value={tourData.location}
                                    onChange={(e) => updateTourData({ location: e.target.value })}
                                    placeholder="Galičica National Park"
                                    className="bg-background border-border text-foreground"
                                />
                            </div>
                        </div>
                </div>
            </GlassCard>

            {/* AI Wizard */}
            {tourData.name && tourData.location && !showAI && (
                <GlassCard>
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-bold mb-1 flex items-center gap-2 text-foreground">
                                <Sparkles className="w-5 h-5 text-primary" />
                                Need help writing content?
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Let AI generate descriptions and highlights
                            </p>
                        </div>
                        <GradientButton onClick={() => setShowAI(true)} gradient="purple">
                            Open AI Wizard
                        </GradientButton>
                    </div>
                </GlassCard>
            )}

            {showAI && (
                <AITourWizard
                    tourName={tourData.name}
                    tourType={tourData.type}
                    difficulty={tourData.difficulty}
                    location={tourData.location}
                    onApplyContent={handleAIContent}
                />
            )}

            {/* Navigation */}
            <div className="flex justify-end">
                <GradientButton onClick={handleNext} size="lg">
                    Next: Details
                    <ArrowRight className="w-5 h-5" />
                </GradientButton>
            </div>
        </div>
    );
}

