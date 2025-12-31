'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export interface TourWizardData {
    // Step 1: Basics
    name: string;
    shortDescription: string;
    description: string;
    type: string;
    experienceType: string;
    difficulty: string;
    location: string;
    
    // Step 2: Details
    duration: number;
    maxParticipants: number;
    minParticipants: number;
    basePrice: number;
    highlights: string[];
    inclusions: string[];
    exclusions: string[];
    whatToBring: string[];
    
    // Step 3: Images
    coverImage: string;
    galleryImages: string[];
    
    // Step 4: Itinerary (for multi-day)
    itinerary: Array<{
        dayNumber: number;
        dayTitle: string;
        description: string;
        activities: string[];
        accommodation?: {
            name: string;
            type: string;
            location: string;
            included: boolean;
        };
        meals: {
            breakfast: boolean;
            lunch: boolean;
            dinner: boolean;
            details?: string;
        };
        startTime?: string;
        endTime?: string;
        hikingDistance?: number;
        elevationGain?: number;
    }>;
    
    // Step 5: Route (if applicable)
    hasRoute: boolean;
    route?: {
        routeData: any; // GeoJSON LineString
        distanceKm: number;
        elevationGain: number;
        waypoints: Array<{
            lat: number;
            lng: number;
            type: string;
            title: string;
            description?: string;
        }>;
        points?: Array<{
            lat: number;
            lng: number;
            images?: string[];
        }>;
    };
    
    // Step 6: People & Places
    meetingPoint: string;
    meetingLat?: number;
    meetingLng?: number;
    personnel: Array<{
        name: string;
        role: string;
        bio?: string;
    }>;
    
    featured: boolean;
}

interface WizardContextType {
    currentStep: number;
    setCurrentStep: (step: number) => void;
    tourData: TourWizardData;
    updateTourData: (data: Partial<TourWizardData>) => void;
    resetWizard: () => void;
}

const initialData: TourWizardData = {
    name: '',
    shortDescription: '',
    description: '',
    type: 'SUNRISE',
    experienceType: 'PHOTOGRAPHY_TOUR',
    difficulty: 'MODERATE',
    location: '',
    duration: 240,
    maxParticipants: 8,
    minParticipants: 2,
    basePrice: 8900,
    highlights: [],
    inclusions: [],
    exclusions: [],
    whatToBring: [],
    coverImage: '',
    galleryImages: [],
    itinerary: [],
    hasRoute: false,
    meetingPoint: '',
    personnel: [],
    featured: false,
};

const WizardContext = createContext<WizardContextType | undefined>(undefined);

export function WizardProvider({ children }: { children: ReactNode }) {
    const [currentStep, setCurrentStep] = useState(1);
    const [tourData, setTourData] = useState<TourWizardData>(initialData);

    const updateTourData = (data: Partial<TourWizardData>) => {
        setTourData(prev => ({ ...prev, ...data }));
    };

    const resetWizard = () => {
        setCurrentStep(1);
        setTourData(initialData);
    };

    return (
        <WizardContext.Provider value={{ currentStep, setCurrentStep, tourData, updateTourData, resetWizard }}>
            {children}
        </WizardContext.Provider>
    );
}

export function useWizard() {
    const context = useContext(WizardContext);
    if (!context) throw new Error('useWizard must be used within WizardProvider');
    return context;
}

