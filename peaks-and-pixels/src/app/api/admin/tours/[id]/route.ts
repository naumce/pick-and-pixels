import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Get single tour
// Get single tour
export async function GET(
    request: Request,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    try {
        const { data: tour, error } = await supabaseAdmin
            .from('tours')
            .select('*')
            .eq('id', params.id)
            .single();

        if (error) throw error;

        return NextResponse.json(tour);
    } catch (error) {
        return NextResponse.json(
            { error: 'Tour not found' },
            { status: 404 }
        );
    }
}

// Update tour
export async function PATCH(
    request: Request,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    try {
        const body = await request.json();

        const { data: tour, error } = await supabaseAdmin
            .from('tours')
            .update(body)
            .eq('id', params.id)
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({ success: true, tour });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to update tour' },
            { status: 500 }
        );
    }
}

// Delete tour
export async function DELETE(
    request: Request,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    try {
        const { error } = await supabaseAdmin
            .from('tours')
            .delete()
            .eq('id', params.id);

        if (error) throw error;

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to delete tour' },
            { status: 500 }
        );
    }
}
