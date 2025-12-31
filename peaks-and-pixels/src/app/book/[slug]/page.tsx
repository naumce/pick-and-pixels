'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { AvailabilityCalendar } from '@/components/booking/availability-calendar';
import { BookingFormWizard } from '@/components/booking/booking-form-wizard';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface TourInstance {
    id: string;
    date: Date;
    availableSlots: number;
    bookedSlots: number;
    maxParticipants: number;
    price: number;
}

export default function BookTourPage({ params }: { params: { slug: string } }) {
    const router = useRouter();
    const [selectedDate, setSelectedDate] = React.useState<Date | null>(null);
    const [selectedInstance, setSelectedInstance] = React.useState<TourInstance | null>(null);
    const [showForm, setShowForm] = React.useState(false);

    // Mock tour data - will be replaced with database query
    const tourData = {
        id: '1',
        slug: params.slug,
        name: 'Golden Hour Summit',
        maxParticipants: 8,
    };

    const handleDateSelect = (date: Date, instance: TourInstance) => {
        setSelectedDate(date);
        setSelectedInstance(instance);
        setShowForm(true);
    };

    const handleBookingSubmit = async (data: any) => {
        console.log('Booking data:', data);
        // Will implement Stripe payment here
        // For now, redirect to a confirmation page
        router.push(`/booking/confirmation?tour=${params.slug}`);
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="bg-gradient-to-br from-purple-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <Link href={`/tours/${params.slug}`}>
                        <Button variant="ghost" className="text-white hover:bg-white/10 mb-4">
                            <ArrowLeft className="mr-2 w-4 h-4" />
                            Back to Tour Details
                        </Button>
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold mb-2">Book Your Tour</h1>
                    <p className="text-xl text-purple-200">{tourData.name}</p>
                </div>
            </div>

            {/* Main Content */}
            <div className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {!showForm ? (
                        /* Show Calendar */
                        <div className="max-w-2xl mx-auto">
                            <AvailabilityCalendar
                                tourId={tourData.id}
                                onDateSelect={handleDateSelect}
                                selectedDate={selectedDate || undefined}
                            />
                        </div>
                    ) : (
                        /* Show Booking Form */
                        selectedDate && selectedInstance && (
                            <div>
                                <BookingFormWizard
                                    tourName={tourData.name}
                                    selectedDate={selectedDate}
                                    price={selectedInstance.price}
                                    maxParticipants={tourData.maxParticipants}
                                    onSubmit={handleBookingSubmit}
                                />
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}
