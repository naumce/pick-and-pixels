import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;
        
        // First get tour by slug
        const { data: tour, error: tourError } = await supabase
            .from('tours')
            .select('id')
            .eq('slug', slug)
            .single();

        if (tourError || !tour) {
            return NextResponse.json(
                { error: 'Tour not found' },
                { status: 404 }
            );
        }

        // Get route for this tour
        const { data: routes, error: routeError } = await supabase
            .from('tour_routes')
            .select(`
                *,
                waypoints:route_waypoints(*)
            `)
            .eq('tour_id', tour.id)
            .order('created_at', { ascending: false })
            .limit(1);

        if (routeError) throw routeError;

        if (!routes || routes.length === 0) {
            return NextResponse.json({ route: null, waypoints: [] });
        }

        const route = routes[0];

        return NextResponse.json({
            route_data: route.route_data,
            distance_km: route.distance_km,
            elevation_gain_m: route.elevation_gain_m,
            elevation_loss_m: route.elevation_loss_m,
            max_elevation_m: route.max_elevation_m,
            min_elevation_m: route.min_elevation_m,
            meeting_point_lat: route.meeting_point_lat,
            meeting_point_lng: route.meeting_point_lng,
            meeting_point_address: route.meeting_point_address,
            waypoints: (route.waypoints || []).sort((a: any, b: any) => a.order_index - b.order_index)
        });
    } catch (error) {
        console.error('Error fetching route:', error);
        return NextResponse.json(
            { error: 'Failed to fetch route' },
            { status: 500 }
        );
    }
}

