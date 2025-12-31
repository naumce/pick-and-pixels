'use client';

import { useWizard } from '../wizard-context';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { ImageUpload } from '../image-upload';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export function Step3Images() {
    const { tourData, updateTourData, setCurrentStep } = useWizard();

    const handleNext = () => {
        if (!tourData.coverImage) {
            alert('Please upload a cover image');
            return;
        }
        setCurrentStep(4);
    };

    return (
        <div className="space-y-6">
            <GlassCard>
                <h2 className="text-2xl font-bold mb-6">Tour Images</h2>

                <div className="space-y-6">
                    <ImageUpload
                        label="Cover Image *"
                        value={tourData.coverImage}
                        onChange={(value) => updateTourData({ coverImage: value as string })}
                    />

                    <ImageUpload
                        label="Gallery Images"
                        value={tourData.galleryImages}
                        onChange={(value) => updateTourData({ galleryImages: value as string[] })}
                        multiple
                    />

                    <div className="p-4 rounded-lg bg-primary-600/10 border border-primary-600/20">
                        <p className="text-sm font-medium mb-2">Image Tips:</p>
                        <ul className="text-sm text-foreground-secondary space-y-1">
                            <li>• Cover image: This will be the main image on tour cards (1920x1080px recommended)</li>
                            <li>• Gallery: Additional photos showing different aspects of the tour</li>
                            <li>• Use high-quality, well-lit photos that showcase the experience</li>
                            <li>• Include people enjoying the tour to make it more relatable</li>
                        </ul>
                    </div>
                </div>
            </GlassCard>

            {/* Navigation */}
            <div className="flex justify-between">
                <GradientButton onClick={() => setCurrentStep(2)} gradient="ocean">
                    <ArrowLeft className="w-5 h-5" />
                    Back
                </GradientButton>
                <GradientButton onClick={handleNext} size="lg">
                    Next: Itinerary
                    <ArrowRight className="w-5 h-5" />
                </GradientButton>
            </div>
        </div>
    );
}

