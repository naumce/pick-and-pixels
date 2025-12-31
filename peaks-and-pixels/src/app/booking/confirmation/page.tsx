import { CheckCircle2, Download, Calendar, Users, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function BookingConfirmationPage({
    searchParams,
}: {
    searchParams: { tour?: string };
}) {
    // Mock booking data - will be fetched from database
    const booking = {
        reference: 'PP-2025-001234',
        tourName: 'Golden Hour Summit',
        date: 'December 15, 2025',
        time: '5:30 AM',
        participants: 2,
        totalAmount: 178,
        leadParticipant: {
            name: 'John Doe',
            email: 'john.doe@example.com',
        },
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Success Header */}
            <div className="bg-gradient-to-br from-green-600 to-emerald-600 text-white py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm mb-4">
                        <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold">Booking Confirmed!</h1>
                    <p className="text-xl text-green-100">
                        Your mountain photography adventure is booked
                    </p>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                        Booking Reference: {booking.reference}
                    </Badge>
                </div>
            </div>

            {/* Confirmation Details */}
            <div className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto space-y-8">
                    {/* What's Next */}
                    <Card>
                        <CardHeader>
                            <CardTitle>What Happens Next?</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <Mail className="w-4 h-4 text-primary" />
                                </div>
                                <div>
                                    <p className="font-semibold">Confirmation Email Sent</p>
                                    <p className="text-sm text-muted-foreground">
                                        We've sent a confirmation email to {booking.leadParticipant.email} with all the
                                        details and a calendar invite.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <Calendar className="w-4 h-4 text-primary" />
                                </div>
                                <div>
                                    <p className="font-semibold">Reminders</p>
                                    <p className="text-sm text-muted-foreground">
                                        You'll receive email reminders 7 days, 2 days, and 1 day before your tour with
                                        preparation tips.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <Users className="w-4 h-4 text-primary" />
                                </div>
                                <div>
                                    <p className="font-semibold">Meet Your Guide</p>
                                    <p className="text-sm text-muted-foreground">
                                        Your guide will contact you 24 hours before the tour with final details and
                                        weather updates.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Booking Details */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Booking Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Tour</p>
                                    <p className="font-semibold">{booking.tourName}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Reference</p>
                                    <p className="font-semibold">{booking.reference}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Date</p>
                                    <p className="font-semibold">{booking.date}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Time</p>
                                    <p className="font-semibold">{booking.time}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Participants</p>
                                    <p className="font-semibold">{booking.participants} person(s)</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Total Paid</p>
                                    <p className="font-semibold text-green-600">€{booking.totalAmount}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button variant="outline" className="flex-1">
                            <Download className="mr-2 w-4 h-4" />
                            Download Receipt
                        </Button>
                        <Button variant="outline" className="flex-1">
                            <Calendar className="mr-2 w-4 h-4" />
                            Add to Calendar
                        </Button>
                    </div>

                    {/* Navigation */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t">
                        <Link href="/" className="flex-1">
                            <Button variant="outline" className="w-full">
                                Back to Home
                            </Button>
                        </Link>
                        <Link href="/tours" className="flex-1">
                            <Button className="w-full">Browse More Tours</Button>
                        </Link>
                    </div>

                    {/* Support */}
                    <Card className="bg-muted/50">
                        <CardContent className="p-6 text-center">
                            <p className="text-sm text-muted-foreground mb-2">Need help or have questions?</p>
                            <Link href="/contact">
                                <Button variant="link">Contact Support</Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
