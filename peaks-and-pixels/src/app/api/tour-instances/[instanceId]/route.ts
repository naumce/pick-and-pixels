import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(
    request: Request,
    { params }: { params: { instanceId: string } }
) {
    try {
        const { data: instance, error } = await supabase
            .from('tour_instances')
            .select(`
                *,
                tours (
                    id,
                    name,
                    slug,
                    description,
                    type,
                    difficulty,
                    duration,
                    max_participants,
                    location,
                    meeting_point,
                    inclusions,
                    exclusions,
                    what_to_bring,
                    cancellation_policy
                )
            `)
            .eq('id', params.instanceId)
            .eq('status', 'SCHEDULED')
            .gte('scheduled_date', new Date().toISOString().split('T')[0])
            .single();

        if (error) throw error;

        return NextResponse.json(instance);
    } catch (error) {
        console.error('Error fetching tour instance:', error);
        return NextResponse.json(
            { error: 'Tour instance not found' },
            { status: 404 }
        );
    }
}
