import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Create or update route
export async function POST(request: Request) {
    try {
        const body = await request.json();
        console.log('📍 Creating route for tour:', body.tourId);

        // 1. Delete existing route for this tour (simplest way to handle updates for now)
        // In a production app, we might want to update or archive old ones
        const { error: deleteError } = await supabaseAdmin
            .from('tour_routes')
            .delete()
            .eq('tour_id', body.tourId);

        if (deleteError) {
            console.error('Error deleting old route:', deleteError);
            // We continue even if delete fails, just in case
        }

        // 2. Create new route
        const { data: route, error: routeError } = await supabaseAdmin
            .from('tour_routes')
            .insert({
                tour_id: body.tourId,
                route_name: body.routeName || 'Main Route',
                route_data: body.routeData,
                distance_km: body.distanceKm || 0,
                elevation_gain_m: body.elevationGain || 0,
                elevation_loss_m: body.elevationLoss || 0,
                max_elevation_m: body.maxElevation || 0,
                min_elevation_m: body.minElevation || 0,
                meeting_point_lat: body.meetingPoint?.lat || null,
                meeting_point_lng: body.meetingPoint?.lng || null,
                meeting_point_address: body.meetingPoint?.address || null,
            })
            .select()
            .single();

        if (routeError) throw routeError;

        // 3. Create waypoints if provided
        if (body.waypoints && body.waypoints.length > 0) {
            console.log(`📍 Creating ${body.waypoints.length} waypoints`);
            
            const waypointsData = body.waypoints.map((w: any, index: number) => {
                const position = w.position || { lat: w.lat, lng: w.lng };
                console.log(`  Waypoint ${index + 1}:`, { position, title: w.title });
                
                return {
                    route_id: route.id,
                    position: position, // JSONB field {lat, lng}
                    waypoint_type: w.type || 'waypoint',
                    title: w.title || `Waypoint ${index + 1}`,
                    description: w.description || '',
                    photo_url: w.photoUrl || null,
                    // images column doesn't exist in DB yet - using photo_url for now
                    elevation_m: w.elevation || 0,
                    order_index: w.orderIndex !== undefined ? w.orderIndex : index,
                };
            });

            console.log('📍 Inserting waypoints:', waypointsData);

            const { error: waypointsError, data: waypointsResult } = await supabaseAdmin
                .from('route_waypoints')
                .insert(waypointsData)
                .select();

            if (waypointsError) {
                console.error('❌ Waypoints error:', waypointsError);
                throw waypointsError;
            }
            
            console.log('✅ Waypoints created successfully:', waypointsResult?.length);
        }

        console.log('✅ Route created successfully:', route.id);
        return NextResponse.json({ success: true, route });
    } catch (error) {
        console.error('❌ Error creating route:', error);
        return NextResponse.json(
            { error: 'Failed to create route', details: error },
            { status: 500 }
        );
    }
}

// Get routes for a tour
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const tourId = searchParams.get('tourId');

        if (!tourId) {
            return NextResponse.json(
                { error: 'Tour ID required' },
                { status: 400 }
            );
        }

        const { data: routes, error } = await supabaseAdmin
            .from('tour_routes')
            .select(`
                *,
                route_waypoints (*)
            `)
            .eq('tour_id', tourId)
            .order('created_at', { ascending: false });

        if (error) throw error;

        return NextResponse.json(routes);
    } catch (error) {
        console.error('Error fetching routes:', error);
        return NextResponse.json(
            { error: 'Failed to fetch routes' },
            { status: 500 }
        );
    }
}
