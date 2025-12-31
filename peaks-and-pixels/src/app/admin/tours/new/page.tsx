'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { WizardProvider, useWizard } from '@/components/admin/tour-wizard/wizard-context';
import { StepIndicator } from '@/components/admin/tour-wizard/step-indicator';
import { GradientButton } from '@/components/ui/gradient-button';
import { ArrowLeft, Loader2 } from 'lucide-react';

// Lazy load wizard steps (only load when needed!)
const Step1Basics = dynamic(() => import('@/components/admin/tour-wizard/steps/step1-basics').then(mod => ({ default: mod.Step1Basics })), {
    loading: () => <div className="flex items-center justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
});
const Step2Details = dynamic(() => import('@/components/admin/tour-wizard/steps/step2-details').then(mod => ({ default: mod.Step2Details })), {
    loading: () => <div className="flex items-center justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
});
const Step3Images = dynamic(() => import('@/components/admin/tour-wizard/steps/step3-images').then(mod => ({ default: mod.Step3Images })), {
    loading: () => <div className="flex items-center justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
});
const Step4Itinerary = dynamic(() => import('@/components/admin/tour-wizard/steps/step4-itinerary').then(mod => ({ default: mod.Step4Itinerary })), {
    loading: () => <div className="flex items-center justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
});
const Step5Route = dynamic(() => import('@/components/admin/tour-wizard/steps/step5-route').then(mod => ({ default: mod.Step5Route })), {
    loading: () => <div className="flex items-center justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
});
const Step6People = dynamic(() => import('@/components/admin/tour-wizard/steps/step6-people').then(mod => ({ default: mod.Step6People })), {
    loading: () => <div className="flex items-center justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
});

function WizardContent() {
    const { currentStep } = useWizard();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Create New Tour</h1>
                    <p className="text-muted-foreground">Step-by-step tour creation wizard</p>
                </div>
                <Link href="/admin/tours">
                    <GradientButton gradient="ocean">
                        <ArrowLeft className="w-4 h-4" />
                        Cancel
                    </GradientButton>
                </Link>
            </div>

            <StepIndicator />

            {currentStep === 1 && <Step1Basics />}
            {currentStep === 2 && <Step2Details />}
            {currentStep === 3 && <Step3Images />}
            {currentStep === 4 && <Step4Itinerary />}
            {currentStep === 5 && <Step5Route />}
            {currentStep === 6 && <Step6People />}
        </div>
    );
}

export default function CreateTourPage() {
    return (
        <WizardProvider>
            <WizardContent />
        </WizardProvider>
    );
}
