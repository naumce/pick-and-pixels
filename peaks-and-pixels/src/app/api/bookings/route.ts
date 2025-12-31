import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

interface BookingRequest {
    tourInstanceId: string;
    customerEmail: string;
    firstName: string;
    lastName: string;
    phone: string;
    participantCount: number;
    specialRequests?: string;
    dietaryRestrictions?: string;
    emergencyContact?: string;
}

export async function POST(request: Request) {
    try {
        const body: BookingRequest = await request.json();

        // 1. Validate tour instance availability
        const { data: instance, error: instanceError } = await supabaseAdmin
            .from('tour_instances')
            .select('*, tours(*)')
            .eq('id', body.tourInstanceId)
            .single();

        if (instanceError || !instance) {
            return NextResponse.json(
                { error: 'Tour instance not found' },
                { status: 404 }
            );
        }

        if (instance.available_spots < body.participantCount) {
            return NextResponse.json(
                { error: 'Not enough spots available' },
                { status: 400 }
            );
        }

        // 2. Create or get customer
        let customerId: string;
        const { data: existingCustomer } = await supabaseAdmin
            .from('customers')
            .select('id')
            .eq('email', body.customerEmail)
            .single();

        if (existingCustomer) {
            customerId = existingCustomer.id;
            await supabaseAdmin
                .from('customers')
                .update({
                    first_name: body.firstName,
                    last_name: body.lastName,
                    phone: body.phone,
                    emergency_contact: body.emergencyContact,
                })
                .eq('id', customerId);
        } else {
            const { data: newCustomer, error: customerError } = await supabaseAdmin
                .from('customers')
                .insert({
                    email: body.customerEmail,
                    first_name: body.firstName,
                    last_name: body.lastName,
                    phone: body.phone,
                    emergency_contact: body.emergencyContact,
                })
                .select('id')
                .single();

            if (customerError || !newCustomer) {
                throw new Error('Failed to create customer');
            }
            customerId = newCustomer.id;
        }

        // 3. Calculate total amount
        const totalAmount = instance.price * body.participantCount;

        // 4. Generate booking reference
        const bookingReference = `PNP-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

        // 5. Create booking (CONFIRMED immediately - no payment for now)
        const { data: booking, error: bookingError } = await supabaseAdmin
            .from('bookings')
            .insert({
                booking_reference: bookingReference,
                tour_instance_id: body.tourInstanceId,
                customer_id: customerId,
                participant_count: body.participantCount,
                total_amount: totalAmount,
                status: 'CONFIRMED',
                payment_status: 'PENDING',
                special_requests: body.specialRequests,
                dietary_restrictions: body.dietaryRestrictions,
            })
            .select()
            .single();

        if (bookingError || !booking) {
            throw new Error('Failed to create booking');
        }

        // 6. Reduce available spots
        await supabaseAdmin
            .from('tour_instances')
            .update({
                available_spots: instance.available_spots - body.participantCount,
            })
            .eq('id', body.tourInstanceId);

        // 7. Return booking details
        return NextResponse.json({
            success: true,
            booking: {
                id: booking.id,
                reference: bookingReference,
                tourName: instance.tours.name,
                date: instance.scheduled_date,
                startTime: instance.start_time,
                participants: body.participantCount,
                totalAmount: totalAmount,
                status: booking.status,
                customerEmail: body.customerEmail,
                customerName: `${body.firstName} ${body.lastName}`,
            },
        });
    } catch (error) {
        console.error('Error creating booking:', error);
        return NextResponse.json(
            { error: 'Failed to create booking' },
            { status: 500 }
        );
    }
}

// GET endpoint to fetch booking by reference
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const reference = searchParams.get('reference');

        if (!reference) {
            return NextResponse.json(
                { error: 'Booking reference required' },
                { status: 400 }
            );
        }

        const { data: booking, error } = await supabaseAdmin
            .from('bookings')
            .select(`
                *,
                tour_instances (
                    *,
                    tours (*)
                ),
                customers (
                    email,
                    first_name,
                    last_name,
                    phone
                )
            `)
            .eq('booking_reference', reference)
            .single();

        if (error || !booking) {
            return NextResponse.json(
                { error: 'Booking not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(booking);
    } catch (error) {
        console.error('Error fetching booking:', error);
        return NextResponse.json(
            { error: 'Failed to fetch booking' },
            { status: 500 }
        );
    }
}
