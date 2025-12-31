'use client';

import { Check } from 'lucide-react';
import { useWizard } from './wizard-context';

const steps = [
    { number: 1, title: 'Basics', description: 'Name, type, location' },
    { number: 2, title: 'Details', description: 'Pricing, capacity, lists' },
    { number: 3, title: 'Images', description: 'Cover & gallery' },
    { number: 4, title: 'Itinerary', description: 'Days, meals, sleeps' },
    { number: 5, title: 'Route', description: 'Map & waypoints' },
    { number: 6, title: 'People', description: 'Guides & meeting' },
];

export function StepIndicator() {
    const { currentStep, setCurrentStep, tourData } = useWizard();

    const isStepComplete = (stepNum: number) => {
        if (stepNum < currentStep) return true;
        return false;
    };

    const isStepSkipped = (stepNum: number) => {
        // Don't show skipped until user has passed that step
        if (stepNum >= currentStep) return false;
        
        // Step 4 (Itinerary) - only skip if not multi-day AND we've moved past it
        if (stepNum === 4 && stepNum < currentStep) {
            return !['MULTI_DAY', 'FULL_DAY'].includes(tourData.type);
        }
        
        // Step 5 (Route) - only skip if no route AND we've moved past it
        if (stepNum === 5 && stepNum < currentStep) {
            return !tourData.hasRoute;
        }
        
        return false;
    };

    return (
        <div className="mb-8">
            <div className="flex items-center justify-between">
                {steps.map((step, index) => {
                    const isActive = currentStep === step.number;
                    const isComplete = isStepComplete(step.number);
                    const isSkipped = isStepSkipped(step.number);

                    return (
                        <div key={step.number} className="flex items-center flex-1">
                            <button
                                onClick={() => setCurrentStep(step.number)}
                                disabled={step.number > currentStep + 1 || isSkipped}
                                className={`
                                    flex flex-col items-center flex-1 group
                                    ${isSkipped ? 'opacity-30 cursor-not-allowed' : ''}
                                `}
                            >
                            <div className={`
                                w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-2
                                transition-all duration-300
                                ${isActive ? 'bg-primary text-primary-foreground scale-110 shadow-lg' : ''}
                                ${isComplete && !isActive ? 'bg-success text-success-foreground' : ''}
                                ${!isActive && !isComplete && !isSkipped ? 'bg-muted text-muted-foreground' : ''}
                                ${isSkipped ? 'bg-muted/50 text-muted-foreground/50' : ''}
                            `}>
                                    {isComplete && !isActive ? (
                                        <Check className="w-6 h-6" />
                                    ) : (
                                        step.number
                                    )}
                                </div>
                                <div className="text-center">
                                    <p className={`font-semibold text-sm ${isActive ? 'text-primary' : 'text-foreground'}`}>
                                        {step.title}
                                    </p>
                                    <p className="text-xs text-muted-foreground hidden md:block">
                                        {isSkipped ? 'Skipped' : step.description}
                                    </p>
                                </div>
                            </button>
                            {index < steps.length - 1 && (
                                <div className={`
                                    h-1 flex-1 mx-2 rounded-full
                                    ${isComplete ? 'bg-success' : 'bg-border'}
                                `} />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

