'use client';

import { Sun, Mountain, Map, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface TemplateSelectorProps {
    selectedTemplate: string | null;
    onTemplateChange: (template: string) => void;
    photoCount: number;
}

export function TemplateSelector({ selectedTemplate, onTemplateChange, photoCount }: TemplateSelectorProps) {
    const templates = [
        {
            id: 'sunrise-magic',
            name: 'Sunrise Magic',
            description: 'Epic & calm vibes with golden hour aesthetic',
            icon: Sun,
            color: 'from-orange-500 to-yellow-500',
            duration: '15-30s',
            style: 'Slow zooms, peaceful transitions',
            bestFor: 'Sunrise expeditions, golden hour captures, peaceful moments',
            mood: '🌅 Peaceful, Inspiring, Soul-stirring',
            vibe: 'The mountain awakens. Watch peaks emerge from darkness into golden light. Perfect for meditative, breathtaking sunrise content.',
        },
        {
            id: 'summit-victory',
            name: 'Summit Victory',
            description: 'Motivational energy with dynamic pacing',
            icon: Mountain,
            color: 'from-blue-500 to-purple-500',
            duration: '20-40s',
            style: 'Fast cuts, dynamic movement',
            bestFor: 'Challenging climbs, summit pushes, victory moments',
            mood: '🏔️ Triumphant, Energetic, Powerful',
            vibe: 'The summit conquered. Heart-pumping energy from base to peak. Perfect for showcasing determination and achievement.',
        },
        {
            id: 'journey-unfolds',
            name: 'Journey Unfolds',
            description: 'Narrative storytelling from start to finish',
            icon: Map,
            color: 'from-green-500 to-teal-500',
            duration: '30-60s',
            style: 'Sequential flow, story-driven',
            bestFor: 'Multi-day expeditions, full journey stories, transformation',
            mood: '🗺️ Narrative, Adventurous, Transformative',
            vibe: 'The complete odyssey. From first step to final summit. Perfect for telling the full story of adventure.',
        },
    ];

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    Choose Your Template
                </h2>
                <p className="text-foreground-secondary">
                    Select a style that matches your {photoCount} photos. Each template is optimized for different tour types.
                </p>
            </div>

            {/* Templates Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {templates.map((template, index) => {
                    const Icon = template.icon;
                    const isSelected = selectedTemplate === template.id;

                    return (
                        <motion.div
                            key={template.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                            <button
                                onClick={() => onTemplateChange(template.id)}
                                className={`
                                    w-full text-left glass-card rounded-2xl overflow-hidden transition-all
                                    ${isSelected
                                        ? 'ring-4 ring-primary shadow-2xl scale-105'
                                        : 'hover:shadow-xl hover:scale-102'
                                    }
                                `}
                            >
                                {/* Preview Image / Gradient */}
                                <div className={`h-48 bg-gradient-to-br ${template.color} relative`}>
                                    <div className="absolute inset-0 bg-black/20" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Icon className="w-20 h-20 text-white opacity-80" />
                                    </div>

                                    {/* Selected Badge */}
                                    {isSelected && (
                                        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg">
                                            <Check className="w-6 h-6 text-primary" />
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-6 space-y-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-foreground mb-1">
                                            {template.name}
                                        </h3>
                                        <p className="text-sm text-foreground-secondary">
                                            {template.description}
                                        </p>
                                    </div>

                                    {/* Details */}
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-start gap-2">
                                            <span className="text-foreground-tertiary min-w-20">Duration:</span>
                                            <span className="text-foreground font-medium">{template.duration}</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-foreground-tertiary min-w-20">Style:</span>
                                            <span className="text-foreground font-medium">{template.style}</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-foreground-tertiary min-w-20">Best for:</span>
                                            <span className="text-foreground font-medium">{template.bestFor}</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-foreground-tertiary min-w-20">Mood:</span>
                                            <span className="text-foreground font-medium">{template.mood}</span>
                                        </div>
                                    </div>

                                    {/* Vibe Description */}
                                    <div className="pt-4 border-t border-border">
                                        <p className="text-sm text-foreground-secondary italic">
                                            {template.vibe}
                                        </p>
                                    </div>

                                    {/* Preview Button */}
                                    <div className="pt-4 border-t border-border">
                                        <div className={`
                                            text-center py-2 rounded-lg font-semibold transition-colors
                                            ${isSelected
                                                ? 'bg-primary text-primary-foreground'
                                                : 'bg-background-elevated text-foreground'
                                            }
                                        `}>
                                            {isSelected ? 'Selected ✓' : 'Select Template'}
                                        </div>
                                    </div>
                                </div>
                            </button>
                        </motion.div>
                    );
                })}
            </div>

            {/* Info Banner */}
            <div className="mt-8 glass-card rounded-xl p-6 bg-accent/5">
                <h4 className="font-semibold text-foreground mb-2">💡 Template Tips</h4>
                <ul className="space-y-2 text-sm text-foreground-secondary">
                    <li>• Each template uses AI to analyze your photos and create the perfect flow</li>
                    <li>• Music and pacing are automatically matched to the template style</li>
                    <li>• You can customize captions, branding, and music in the next step</li>
                    <li>• All templates work best with 10-20 high-quality photos</li>
                </ul>
            </div>
        </div>
    );
}

