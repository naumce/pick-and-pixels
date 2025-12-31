import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Update tour instance
export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();

        const { data, error } = await supabaseAdmin
            .from('tour_instances')
            .update(body)
            .eq('id', params.id)
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({ success: true, instance: data });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to update tour instance' },
            { status: 500 }
        );
    }
}

// Delete tour instance
export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { error } = await supabaseAdmin
            .from('tour_instances')
            .delete()
            .eq('id', params.id);

        if (error) throw error;

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to delete tour instance' },
            { status: 500 }
        );
    }
}
