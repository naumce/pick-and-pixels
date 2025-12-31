import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;
        
        const { data: tour, error } = await supabase
            .from('tours')
            .select(`
                *,
                tour_instances!inner (
                    id,
                    scheduled_date,
                    start_time,
                    end_time,
                    available_spots,
                    status,
                    price
                ),
                reviews (
                    id,
                    rating,
                    comment,
                    created_at
                )
            `)
            .eq('slug', slug)
            .eq('is_active', true)
            .gte('tour_instances.scheduled_date', new Date().toISOString().split('T')[0])
            .eq('tour_instances.status', 'SCHEDULED')
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                return NextResponse.json(
                    { error: 'Tour not found' },
                    { status: 404 }
                );
            }
            throw error;
        }

        return NextResponse.json(tour);
    } catch (error) {
        console.error('Error fetching tour:', error);
        return NextResponse.json(
            { error: 'Failed to fetch tour' },
            { status: 500 }
        );
    }
}
