'use client';

import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import { format, isBefore, startOfDay } from 'date-fns';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, Users } from 'lucide-react';
import 'react-day-picker/dist/style.css';

interface TourInstance {
    id: string;
    date: Date;
    availableSlots: number;
    bookedSlots: number;
    maxParticipants: number;
    price: number;
}

interface AvailabilityCalendarProps {
    tourId: string;
    onDateSelect: (date: Date, instance: TourInstance) => void;
    selectedDate?: Date;
}

// Mock tour instances - will be replaced with database queries
const mockTourInstances: TourInstance[] = [
    {
        id: '1',
        date: new Date(2025, 11, 15), // Dec 15, 2025
        availableSlots: 8,
        bookedSlots: 0,
        maxParticipants: 8,
        price: 89,
    },
    {
        id: '2',
        date: new Date(2025, 11, 18), // Dec 18, 2025
        availableSlots: 3,
        bookedSlots: 5,
        maxParticipants: 8,
        price: 89,
    },
    {
        id: '3',
        date: new Date(2025, 11, 22), // Dec 22, 2025
        availableSlots: 0,
        bookedSlots: 8,
        maxParticipants: 8,
        price: 89,
    },
    {
        id: '4',
        date: new Date(2025, 11, 25), // Dec 25, 2025
        availableSlots: 8,
        bookedSlots: 0,
        maxParticipants: 8,
        price: 99, // Holiday pricing
    },
    {
        id: '5',
        date: new Date(2026, 0, 1), // Jan 1, 2026
        availableSlots: 6,
        bookedSlots: 2,
        maxParticipants: 8,
        price: 99,
    },
];

export function AvailabilityCalendar({
    tourId,
    onDateSelect,
    selectedDate,
}: AvailabilityCalendarProps) {
    const [month, setMonth] = React.useState<Date>(new Date());
    const [selected, setSelected] = React.useState<Date | undefined>(selectedDate);

    // Get available dates
    const availableDates = mockTourInstances.map((instance) => instance.date);

    // Get dates with limited availability
    const limitedDates = mockTourInstances
        .filter((instance) => instance.availableSlots > 0 && instance.availableSlots <= 3)
        .map((instance) => instance.date);

    // Get sold out dates
    const soldOutDates = mockTourInstances
        .filter((instance) => instance.availableSlots === 0)
        .map((instance) => instance.date);

    const handleDateSelect = (date: Date | undefined) => {
        if (!date) return;

        // Check if date is in the past
        if (isBefore(date, startOfDay(new Date()))) {
            return;
        }

        // Find the tour instance for this date
        const instance = mockTourInstances.find(
            (inst) => format(inst.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
        );

        if (instance && instance.availableSlots > 0) {
            setSelected(date);
            onDateSelect(date, instance);
        }
    };

    const modifiers = {
        available: availableDates,
        limited: limitedDates,
        soldOut: soldOutDates,
    };

    const modifiersStyles = {
        available: {
            backgroundColor: 'hsl(var(--primary) / 0.1)',
            color: 'hsl(var(--primary))',
            fontWeight: 'bold',
        },
        limited: {
            backgroundColor: 'hsl(var(--warning) / 0.1)',
            color: 'hsl(var(--warning))',
            fontWeight: 'bold',
        },
        soldOut: {
            backgroundColor: 'hsl(var(--muted))',
            color: 'hsl(var(--muted-foreground))',
            textDecoration: 'line-through',
            cursor: 'not-allowed',
        },
    };

    const selectedInstance = selected
        ? mockTourInstances.find(
            (inst) => format(inst.date, 'yyyy-MM-dd') === format(selected, 'yyyy-MM-dd')
        )
        : null;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5" />
                    Select Your Date
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Calendar */}
                <div className="flex justify-center">
                    <DayPicker
                        mode="single"
                        selected={selected}
                        onSelect={handleDateSelect}
                        month={month}
                        onMonthChange={setMonth}
                        modifiers={modifiers}
                        modifiersStyles={modifiersStyles}
                        disabled={(date) => isBefore(date, startOfDay(new Date()))}
                        className="border rounded-lg p-4"
                    />
                </div>

                {/* Legend */}
                <div className="space-y-2">
                    <p className="text-sm font-semibold">Legend:</p>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded bg-primary/10 border border-primary" />
                            <span>Available</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded bg-yellow-500/10 border border-yellow-500" />
                            <span>Limited</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded bg-muted border border-muted-foreground" />
                            <span>Sold Out</span>
                        </div>
                    </div>
                </div>

                {/* Selected Date Info */}
                {selected && selectedInstance && (
                    <div className="p-4 bg-muted rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-semibold">{format(selected, 'EEEE, MMMM d, yyyy')}</p>
                                <p className="text-sm text-muted-foreground">
                                    {format(selected, 'h:mm a')} start time
                                </p>
                            </div>
                            {selectedInstance.availableSlots <= 3 && selectedInstance.availableSlots > 0 && (
                                <Badge variant="warning">Only {selectedInstance.availableSlots} spots left!</Badge>
                            )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Users className="w-4 h-4" />
                            <span>
                                {selectedInstance.availableSlots} / {selectedInstance.maxParticipants} spots
                                available
                            </span>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t">
                            <span className="text-sm text-muted-foreground">Price per person:</span>
                            <span className="text-2xl font-bold">€{selectedInstance.price}</span>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
