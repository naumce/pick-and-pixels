import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Create tour instances (schedule tours)
export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Can create single or multiple instances
        const instances = Array.isArray(body) ? body : [body];

        const { data, error } = await supabaseAdmin
            .from('tour_instances')
            .insert(instances.map(inst => ({
                tour_id: inst.tourId,
                scheduled_date: inst.scheduledDate,
                start_time: inst.startTime,
                end_time: inst.endTime,
                available_spots: inst.availableSpots,
                status: inst.status || 'SCHEDULED',
                price: inst.price,
            })))
            .select();

        if (error) throw error;

        return NextResponse.json({ success: true, instances: data });
    } catch (error) {
        console.error('Error creating tour instances:', error);
        return NextResponse.json(
            { error: 'Failed to create tour instances' },
            { status: 500 }
        );
    }
}

// List tour instances
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const tourId = searchParams.get('tourId');
        const status = searchParams.get('status');

        let query = supabaseAdmin
            .from('tour_instances')
            .select(`
                *,
                tours (
                    name,
                    slug,
                    type
                )
            `)
            .order('scheduled_date', { ascending: true });

        if (tourId) {
            query = query.eq('tour_id', tourId);
        }

        if (status) {
            query = query.eq('status', status);
        }

        const { data, error } = await query;

        if (error) throw error;

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch tour instances' },
            { status: 500 }
        );
    }
}
