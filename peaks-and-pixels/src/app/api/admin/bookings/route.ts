import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Cache for 10 seconds (bookings change frequently)
export const revalidate = 10;
export const maxDuration = 30;

export async function GET() {
    try {
        console.log('[Admin Bookings API] Fetching bookings...');
        const startTime = Date.now();

        const { data: bookings, error } = await supabaseAdmin
            .from('bookings')
            .select(`
                id,
                booking_reference,
                participant_count,
                total_amount,
                status,
                payment_status,
                created_at,
                customer_id,
                tour_instance_id
            `)
            .order('created_at', { ascending: false })
            .limit(50); // Only recent bookings for speed

        const duration = Date.now() - startTime;
        console.log(`[Admin Bookings API] Query completed in ${duration}ms`);

        if (error) {
            console.error('[Admin Bookings API] Error:', error);
            throw error;
        }

        const result = Array.isArray(bookings) ? bookings : [];
        console.log(`[Admin Bookings API] Returning ${result.length} bookings`);

        return NextResponse.json(result, {
            headers: {
                'Cache-Control': 'public, s-maxage=10, stale-while-revalidate=30',
            },
        });
    } catch (error) {
        console.error('[Admin Bookings API] Fatal error:', error);
        
        return NextResponse.json([], {
            status: 500,
            headers: {
                'X-Error': 'Failed to fetch bookings',
            },
        });
    }
}
