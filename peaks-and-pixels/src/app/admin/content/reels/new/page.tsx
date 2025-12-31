'use client';

import { useState } from 'react';
import { PhotoSelector } from '@/components/reels/photo-selector';
import { TemplateSelector } from '@/components/reels/template-selector';
import { ReelCustomizer } from '@/components/reels/reel-customizer';
import { ReelPreview } from '@/components/reels/reel-preview';
import { GenerationQueue } from '@/components/reels/generation-queue';
import { ArrowRight, ArrowLeft, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Step = 'photos' | 'template' | 'customize' | 'preview';

export default function NewReelPage() {
    const [currentStep, setCurrentStep] = useState<Step>('photos');
    const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);
    const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
    const [customization, setCustomization] = useState({
        music: '',
        duration: 30,
        captions: [],
        branding: true,
    });
    const [generating, setGenerating] = useState(false);

    const steps = [
        { id: 'photos', label: 'Select Photos', completed: selectedPhotos.length >= 10 },
        { id: 'template', label: 'Choose Template', completed: !!selectedTemplate },
        { id: 'customize', label: 'Customize', completed: customization.music !== '' },
        { id: 'preview', label: 'Preview & Generate', completed: generating },
    ];

    const goToNext = () => {
        const stepOrder: Step[] = ['photos', 'template', 'customize', 'preview'];
        const currentIndex = stepOrder.indexOf(currentStep);
        if (currentIndex < stepOrder.length - 1) {
            setCurrentStep(stepOrder[currentIndex + 1]);
        }
    };

    const goToPrev = () => {
        const stepOrder: Step[] = ['photos', 'template', 'customize', 'preview'];
        const currentIndex = stepOrder.indexOf(currentStep);
        if (currentIndex > 0) {
            setCurrentStep(stepOrder[currentIndex - 1]);
        }
    };

    const canGoNext = () => {
        switch (currentStep) {
            case 'photos':
                return selectedPhotos.length >= 10;
            case 'template':
                return !!selectedTemplate;
            case 'customize':
                return true;
            default:
                return false;
        }
    };

    const handleGenerate = async () => {
        setGenerating(true);
        // TODO: Call video generation API
        setTimeout(() => {
            setGenerating(false);
        }, 5000);
    };

    return (
        <div className="min-h-screen bg-background">
                {/* Header */}
                <section className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 dark:from-primary/20 dark:via-accent/10 dark:to-primary/20 border-b border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-4xl font-bold gradient-text mb-2">
                                    Create New Reel
                                </h1>
                                <p className="text-foreground-secondary">
                                    AI-powered video generation from your tour photos
                                </p>
                            </div>
                            <Sparkles className="w-12 h-12 text-accent" />
                        </div>

                        {/* Progress Steps */}
                        <div className="flex items-center justify-between">
                            {steps.map((step, index) => (
                                <div key={step.id} className="flex items-center flex-1">
                                    <div className="flex items-center gap-3 flex-1">
                                        <button
                                            onClick={() => setCurrentStep(step.id as Step)}
                                            className={`
                                                w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all
                                                ${currentStep === step.id
                                                    ? 'bg-primary text-primary-foreground shadow-lg scale-110'
                                                    : step.completed
                                                        ? 'bg-success text-white'
                                                        : 'bg-background-elevated text-foreground-secondary'
                                                }
                                            `}
                                        >
                                            {step.completed ? <Check className="w-5 h-5" /> : index + 1}
                                        </button>
                                        <div className="hidden md:block">
                                            <div className={`font-semibold text-sm ${currentStep === step.id ? 'text-foreground' : 'text-foreground-secondary'}`}>
                                                {step.label}
                                            </div>
                                        </div>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div className={`h-0.5 flex-1 mx-4 ${step.completed ? 'bg-success' : 'bg-border'}`} />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <AnimatePresence mode="wait">
                        {currentStep === 'photos' && (
                            <motion.div
                                key="photos"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <PhotoSelector
                                    selectedPhotos={selectedPhotos}
                                    onPhotosChange={setSelectedPhotos}
                                />
                            </motion.div>
                        )}

                        {currentStep === 'template' && (
                            <motion.div
                                key="template"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <TemplateSelector
                                    selectedTemplate={selectedTemplate}
                                    onTemplateChange={setSelectedTemplate}
                                    photoCount={selectedPhotos.length}
                                />
                            </motion.div>
                        )}

                        {currentStep === 'customize' && (
                            <motion.div
                                key="customize"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <ReelCustomizer
                                    customization={customization}
                                    onCustomizationChange={setCustomization}
                                />
                            </motion.div>
                        )}

                        {currentStep === 'preview' && (
                            <motion.div
                                key="preview"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <ReelPreview
                                    photos={selectedPhotos}
                                    template={selectedTemplate}
                                    customization={customization}
                                    onGenerate={handleGenerate}
                                    generating={generating}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-8 pt-8 border-t border-border">
                        <button
                            onClick={goToPrev}
                            disabled={currentStep === 'photos'}
                            className="px-6 py-3 rounded-lg font-semibold hover:bg-background-elevated transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Previous
                        </button>

                        {currentStep !== 'preview' ? (
                            <button
                                onClick={goToNext}
                                disabled={!canGoNext()}
                                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                Next Step
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        ) : (
                            <button
                                onClick={handleGenerate}
                                disabled={generating}
                                className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-bold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {generating ? (
                                    <>
                                        <Sparkles className="w-6 h-6 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-6 h-6" />
                                        Generate Reel
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </div>

                {/* Generation Queue (if generating) */}
                {generating && <GenerationQueue />}
        </div>
    );
}

