import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Cache stats for 2 minutes
export const revalidate = 120;
export const maxDuration = 30;

export async function GET() {
    try {
        console.log('[Admin Stats API] Fetching stats...');
        const startTime = Date.now();

        // Run queries in parallel for speed
        const [toursResult, bookingsResult] = await Promise.all([
            supabaseAdmin.from('tours').select('id', { count: 'exact', head: true }),
            supabaseAdmin.from('bookings').select('id, total_amount', { count: 'exact' }),
        ]);

        const duration = Date.now() - startTime;
        console.log(`[Admin Stats API] Queries completed in ${duration}ms`);

        const toursCount = toursResult.count || 0;
        const bookingsCount = bookingsResult.count || 0;
        
        // Calculate total revenue (in cents, convert to euros)
        const totalRevenue = (bookingsResult.data || [])
            .reduce((sum, b) => sum + (b.total_amount || 0), 0) / 100;

        const stats = {
            tours: toursCount,
            bookings: bookingsCount,
            revenue: totalRevenue,
            avgRating: 4.7, // Placeholder - calculate from reviews table
        };

        console.log('[Admin Stats API] Stats:', stats);

        return NextResponse.json(stats, {
            headers: {
                'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=240',
            },
        });
    } catch (error) {
        console.error('[Admin Stats API] Fatal error:', error);
        
        // Return default stats on error
        return NextResponse.json({
            tours: 0,
            bookings: 0,
            revenue: 0,
            avgRating: 0,
        }, {
            status: 500,
        });
    }
}
