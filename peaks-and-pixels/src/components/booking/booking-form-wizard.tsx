'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ArrowLeft, User, Mail, Phone, Users, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';

// Validation schemas
const participantSchema = z.object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Phone number must be at least 10 digits'),
    emergencyContact: z.string().min(10, 'Emergency contact is required'),
    emergencyPhone: z.string().min(10, 'Emergency phone is required'),
});

const bookingFormSchema = z.object({
    participantCount: z.number().min(1).max(8),
    leadParticipant: participantSchema,
    additionalParticipants: z.array(participantSchema).optional(),
    specialRequests: z.string().optional(),
    dietaryRestrictions: z.string().optional(),
    acceptTerms: z.boolean().refine((val) => val === true, {
        message: 'You must accept the terms and conditions',
    }),
    photoPermission: z.boolean(),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

interface BookingFormWizardProps {
    tourName: string;
    selectedDate: Date;
    price: number;
    maxParticipants: number;
    onSubmit: (data: BookingFormData) => void;
}

export function BookingFormWizard({
    tourName,
    selectedDate,
    price,
    maxParticipants,
    onSubmit,
}: BookingFormWizardProps) {
    const [step, setStep] = React.useState(1);
    const [participantCount, setParticipantCount] = React.useState(1);

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<BookingFormData>({
        resolver: zodResolver(bookingFormSchema),
        defaultValues: {
            participantCount: 1,
            photoPermission: false,
            acceptTerms: false,
        },
    });

    const totalPrice = participantCount * price;

    const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
    const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

    const handleFormSubmit = (data: BookingFormData) => {
        onSubmit(data);
    };

    return (
        <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
            {/* Progress Indicator */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center flex-1">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${s <= step
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-muted text-muted-foreground'
                                    }`}
                            >
                                {s < step ? <CheckCircle2 className="w-5 h-5" /> : s}
                            </div>
                            {s < 3 && (
                                <div
                                    className={`flex-1 h-1 mx-2 ${s < step ? 'bg-primary' : 'bg-muted'
                                        }`}
                                />
                            )}
                        </div>
                    ))}
                </div>
                <div className="flex justify-between text-sm">
                    <span className={step === 1 ? 'font-semibold' : 'text-muted-foreground'}>
                        Date & Participants
                    </span>
                    <span className={step === 2 ? 'font-semibold' : 'text-muted-foreground'}>
                        Your Information
                    </span>
                    <span className={step === 3 ? 'font-semibold' : 'text-muted-foreground'}>
                        Review & Pay
                    </span>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Form */}
                <div className="lg:col-span-2">
                    <form onSubmit={handleSubmit(handleFormSubmit)}>
                        {/* Step 1: Date & Participants */}
                        {step === 1 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Date & Participants</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    {/* Selected Date */}
                                    <div className="p-4 bg-muted rounded-lg">
                                        <p className="text-sm text-muted-foreground mb-1">Selected Date</p>
                                        <p className="font-semibold text-lg">
                                            {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                                        </p>
                                        <Button variant="ghost" size="sm" className="mt-2">
                                            Change Date
                                        </Button>
                                    </div>

                                    {/* Participant Count */}
                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Number of Participants
                                        </label>
                                        <div className="flex items-center gap-4">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="icon"
                                                onClick={() => setParticipantCount(Math.max(1, participantCount - 1))}
                                                disabled={participantCount <= 1}
                                            >
                                                -
                                            </Button>
                                            <div className="flex items-center gap-2 min-w-[100px] justify-center">
                                                <Users className="w-5 h-5" />
                                                <span className="text-2xl font-bold">{participantCount}</span>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="icon"
                                                onClick={() =>
                                                    setParticipantCount(Math.min(maxParticipants, participantCount + 1))
                                                }
                                                disabled={participantCount >= maxParticipants}
                                            >
                                                +
                                            </Button>
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-2">
                                            Maximum {maxParticipants} participants per tour
                                        </p>
                                    </div>

                                    <Button type="button" onClick={nextStep} className="w-full" size="lg">
                                        Continue
                                        <ArrowRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </CardContent>
                            </Card>
                        )}

                        {/* Step 2: Participant Information */}
                        {step === 2 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Participant Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    {/* Lead Participant */}
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2 mb-4">
                                            <User className="w-5 h-5" />
                                            <h3 className="font-semibold">Lead Participant (You)</h3>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium mb-2">First Name *</label>
                                                <Input
                                                    {...register('leadParticipant.firstName')}
                                                    placeholder="John"
                                                    error={!!errors.leadParticipant?.firstName}
                                                />
                                                {errors.leadParticipant?.firstName && (
                                                    <p className="text-sm text-destructive mt-1">
                                                        {errors.leadParticipant.firstName.message}
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-2">Last Name *</label>
                                                <Input
                                                    {...register('leadParticipant.lastName')}
                                                    placeholder="Doe"
                                                    error={!!errors.leadParticipant?.lastName}
                                                />
                                                {errors.leadParticipant?.lastName && (
                                                    <p className="text-sm text-destructive mt-1">
                                                        {errors.leadParticipant.lastName.message}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2">Email *</label>
                                            <Input
                                                {...register('leadParticipant.email')}
                                                type="email"
                                                placeholder="john.doe@example.com"
                                                error={!!errors.leadParticipant?.email}
                                            />
                                            {errors.leadParticipant?.email && (
                                                <p className="text-sm text-destructive mt-1">
                                                    {errors.leadParticipant.email.message}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2">Phone Number *</label>
                                            <Input
                                                {...register('leadParticipant.phone')}
                                                type="tel"
                                                placeholder="+1 (555) 123-4567"
                                                error={!!errors.leadParticipant?.phone}
                                            />
                                            {errors.leadParticipant?.phone && (
                                                <p className="text-sm text-destructive mt-1">
                                                    {errors.leadParticipant.phone.message}
                                                </p>
                                            )}
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium mb-2">
                                                    Emergency Contact Name *
                                                </label>
                                                <Input
                                                    {...register('leadParticipant.emergencyContact')}
                                                    placeholder="Jane Doe"
                                                    error={!!errors.leadParticipant?.emergencyContact}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-2">
                                                    Emergency Contact Phone *
                                                </label>
                                                <Input
                                                    {...register('leadParticipant.emergencyPhone')}
                                                    type="tel"
                                                    placeholder="+1 (555) 987-6543"
                                                    error={!!errors.leadParticipant?.emergencyPhone}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Special Requests */}
                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Special Requests (Optional)
                                        </label>
                                        <textarea
                                            {...register('specialRequests')}
                                            className="w-full min-h-[100px] px-3 py-2 border rounded-md"
                                            placeholder="Any special requirements or requests..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Dietary Restrictions (Optional)
                                        </label>
                                        <Input
                                            {...register('dietaryRestrictions')}
                                            placeholder="Vegetarian, vegan, allergies, etc."
                                        />
                                    </div>

                                    <div className="flex gap-4">
                                        <Button type="button" variant="outline" onClick={prevStep}>
                                            <ArrowLeft className="mr-2 w-4 h-4" />
                                            Back
                                        </Button>
                                        <Button type="button" onClick={nextStep} className="flex-1">
                                            Continue
                                            <ArrowRight className="ml-2 w-4 h-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Step 3: Review & Payment */}
                        {step === 3 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Review & Payment</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    {/* Terms & Conditions */}
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-3">
                                            <input
                                                type="checkbox"
                                                {...register('acceptTerms')}
                                                className="mt-1"
                                                id="terms"
                                            />
                                            <label htmlFor="terms" className="text-sm">
                                                I accept the{' '}
                                                <a href="/terms" className="text-primary underline">
                                                    terms and conditions
                                                </a>{' '}
                                                and{' '}
                                                <a href="/waiver" className="text-primary underline">
                                                    liability waiver
                                                </a>
                                                *
                                            </label>
                                        </div>
                                        {errors.acceptTerms && (
                                            <p className="text-sm text-destructive">{errors.acceptTerms.message}</p>
                                        )}

                                        <div className="flex items-start gap-3">
                                            <input
                                                type="checkbox"
                                                {...register('photoPermission')}
                                                id="photos"
                                            />
                                            <label htmlFor="photos" className="text-sm">
                                                I give permission for photos taken during the tour to be used for
                                                marketing purposes
                                            </label>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-muted rounded-lg">
                                        <p className="text-sm text-muted-foreground mb-2">
                                            Payment will be processed securely via Stripe
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Your card information is encrypted and never stored on our servers
                                        </p>
                                    </div>

                                    <div className="flex gap-4">
                                        <Button type="button" variant="outline" onClick={prevStep}>
                                            <ArrowLeft className="mr-2 w-4 h-4" />
                                            Back
                                        </Button>
                                        <Button type="submit" className="flex-1" size="lg">
                                            Proceed to Payment
                                            <ArrowRight className="ml-2 w-4 h-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </form>
                </div>

                {/* Booking Summary Sidebar */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-4">
                        <CardHeader>
                            <CardTitle className="text-base">Booking Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Tour</p>
                                <p className="font-semibold">{tourName}</p>
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Date</p>
                                <p className="font-semibold">{format(selectedDate, 'MMM d, yyyy')}</p>
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Participants</p>
                                <p className="font-semibold">{participantCount} person(s)</p>
                            </div>

                            <div className="pt-4 border-t space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Price per person</span>
                                    <span>€{price}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span>× {participantCount} participant(s)</span>
                                    <span>€{price * participantCount}</span>
                                </div>
                                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                                    <span>Total</span>
                                    <span>€{totalPrice}</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t space-y-2 text-xs text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                    <span>Free cancellation up to 24h before</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                    <span>Instant confirmation</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                    <span>Secure payment</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
