# 🗺️ Route Step Testing Guide

## What the Route Step Does

The Route Step (Step 5) in the tour creation wizard allows operators to create interactive hiking/trekking routes with waypoints, distance tracking, and photo attachments.

---

## Three Map Modes

### 1. 🚩 Start Point (Green Flag)
- **Purpose**: Where the actual hike/trek begins
- **How to set**: Click "Start Point" button → Click on map
- **Example**: Trailhead, mountain base, parking area

### 2. 📍 Meeting Point (Red Pin)
- **Purpose**: Where customers meet before the tour
- **How to set**: Click "Meeting Point" button → Click on map
- **Example**: Tourist office, hotel lobby, parking lot
- **Note**: Can be same or different from Start Point

### 3. 🛤️ Draw Route (Blue Path)
- **Purpose**: The actual hiking/trekking path
- **How to draw**: 
  1. Click "Draw Route" button
  2. Click on map to add waypoints
  3. Each click adds a point
  4. Points are connected automatically
  5. Distance is calculated in real-time

---

## How to Test

### Step-by-Step Testing:

1. **Navigate to Create Tour**
   ```
   http://localhost:3000/admin/tours/new
   ```

2. **Fill Steps 1-4** (quickly)
   - Step 1: Enter name "Test Mountain Trek" + location "Jablanica"
   - Step 2: Set duration 240min, price 8900, max 8 people
   - Step 3: Add any cover image URL
   - Step 4: Skip itinerary (or add 1 day)

3. **On Step 5 (Route)**:
   
   **A. Test "No Route" Option**
   ```
   - Click "No specific route"
   - This is for tours at fixed locations (workshops, viewpoints)
   - Click "Next"
   ```
   
   **B. Test "Has Route" Option** (THE INTERESTING PART!)
   ```
   - Click "Yes, has route"
   - You'll see 3 mode buttons
   ```

4. **Set Start Point**:
   ```
   - Click "Start Point" button (green)
   - Click anywhere on the map
   - You'll see a green flag marker appear
   - Coordinates are saved automatically
   ```

5. **Set Meeting Point**:
   ```
   - Click "Meeting Point" button (red)
   - Click anywhere on the map
   - You'll see a red pin marker appear
   - This is where customers meet before going to start point
   ```

6. **Draw the Route**:
   ```
   - Click "Draw Route" button (blue)
   - Click multiple points on the map to create a path
   - Suggested: Click 5-10 points along a logical route
   - Watch the blue line connect your points
   - See stats update: Distance, Waypoints count
   ```

7. **Edit a Waypoint**:
   ```
   - On the right sidebar, click any waypoint from the list
   - Or click a point directly on the map
   - Edit panel opens with fields:
     * Title: "Summit Viewpoint"
     * Type: "viewpoint" (dropdown)
     * Description: "Amazing 360° views"
     * Elevation: 2465m
     * Images: Add photo URLs
   - Click Save
   ```

8. **Check Stats**:
   ```
   Below the map, you'll see:
   - Distance: X.XX km (calculated automatically)
   - Waypoints: Number of points you added
   - Photos: Total photos attached to all waypoints
   ```

9. **Continue to Step 6**:
   ```
   - Click "Next: People & Meeting"
   - Or click "Skip for Now" to move on without route
   ```

10. **Save the Tour**:
    ```
    - In Step 6, enter meeting point name
    - Click "Save & Publish Tour"
    - Tour is created with route data!
    ```

---

## What Gets Saved

### 1. Tour Record (tours table)
```sql
- meeting_lat: Meeting point latitude
- meeting_lng: Meeting point longitude
- Other tour details
```

### 2. Route Record (tour_routes table)
```sql
{
  "tour_id": "uuid",
  "route_data": {
    "type": "LineString",
    "coordinates": [[lng1, lat1], [lng2, lat2], ...]
  },
  "distance_km": 12.5,
  "elevation_gain": 1200,
  "estimated_duration": 240
}
```

### 3. Waypoint Records (route_waypoints table)
```sql
Each waypoint saved separately:
{
  "route_id": "uuid",
  "waypoint_order": 1,
  "latitude": 41.1234,
  "longitude": 20.5678,
  "waypoint_type": "viewpoint",
  "title": "Summit Viewpoint",
  "description": "Amazing views",
  "elevation": 2465,
  "photos": ["url1", "url2"]
}
```

---

## How to Preview the Route

### Option 1: After Saving Tour
```
1. Complete wizard and save tour
2. System shows: "Tour created! Preview now?"
3. Click "Yes"
4. Opens tour detail page in new tab
5. Scroll to "Route Map" section
6. See your route displayed with:
   - Start/meeting markers
   - Blue route line
   - All waypoints
   - Interactive map
```

### Option 2: Direct URL (after saving)
```
http://localhost:3000/tours/{tour-slug}
```
Example: `http://localhost:3000/tours/test-mountain-trek`

### Option 3: Via API (test route data)
```
GET http://localhost:3000/api/tours/{tour-slug}/route

Returns:
{
  "route": {
    "type": "LineString",
    "coordinates": [[20.1234, 41.5678], ...]
  },
  "waypoints": [
    {
      "lat": 41.5678,
      "lng": 20.1234,
      "title": "Summit",
      "type": "viewpoint",
      ...
    }
  ],
  "distance_km": 12.5
}
```

---

## Expected Behavior

### ✅ What Should Work:

1. **Map loads** - You see OpenStreetMap or Mapbox
2. **Mode switching** - Buttons change color when selected
3. **Marker placement** - Click adds marker, old one disappears
4. **Route drawing** - Multiple clicks create connected path
5. **Distance calculation** - Auto-updates as you add points
6. **Waypoint editing** - Click point opens editor panel
7. **Data persistence** - Route saved when you click "Next"
8. **Stats display** - Shows distance, waypoints, photos

### ❌ Common Issues:

1. **Map not loading**
   - Check: Is Mapbox token configured?
   - Check: Console errors?
   
2. **Points not connecting**
   - Make sure you're in "Draw Route" mode (blue button selected)
   
3. **Can't edit waypoint**
   - Click directly on the numbered marker on map
   - Or click from the waypoints list on the right

4. **Distance showing 0**
   - Need at least 2 points to calculate distance
   
5. **Route not saving**
   - Check: `tour_routes` table exists in database
   - Check: Console errors in Step 6

---

## Testing Checklist

- [ ] Can set start point
- [ ] Can set meeting point  
- [ ] Can draw route with multiple waypoints
- [ ] Distance calculates correctly
- [ ] Can click waypoint to edit
- [ ] Can add title/description to waypoint
- [ ] Can add photos to waypoint
- [ ] Waypoints list shows all points
- [ ] Can delete a waypoint
- [ ] Stats show correct counts
- [ ] Route saves when clicking "Next"
- [ ] Can preview route on tour detail page

---

## Troubleshooting

### Map Not Showing?
```bash
# Check if map component exists
ls src/components/admin/tour-wizard/enhanced-route-map.tsx

# Check browser console for errors
# Open DevTools → Console tab
```

### Route Not Saving?
```sql
-- Check if tables exist
SELECT * FROM tour_routes LIMIT 1;
SELECT * FROM route_waypoints LIMIT 1;

-- If missing, run:
-- FIX_ROUTE_API_ERROR.sql
```

### Distance Wrong?
```
The distance is calculated using Haversine formula:
- Measures "as the crow flies" between points
- NOT following roads or trails
- Use more waypoints for accuracy
```

---

## Expected User Flow

```
1. Operator decides: "Does tour have a route?"
   ├─ No → Skip to Step 6
   └─ Yes → Continue to map

2. Set meeting point
   - Where customers meet (parking, hotel, office)

3. Set start point
   - Where hike actually begins (trailhead)

4. Draw route
   - Click to add waypoints along the path
   - Add key points: viewpoints, rest stops, photo spots

5. Enhance waypoints
   - Add titles, descriptions
   - Attach photos
   - Set elevation

6. Review stats
   - Total distance
   - Number of waypoints
   - Confirm it looks right

7. Save and preview
   - Route stored in database
   - Display on tour detail page
   - Customers see it when booking
```

---

## Tips for Testing

1. **Use North Macedonia coordinates** for realism:
   ```
   Jablanica Peak: 41.45°N, 20.48°E
   Skopje: 41.9973°N, 21.4280°E
   Ohrid: 41.1178°N, 20.8014°E
   ```

2. **Create realistic routes**:
   - 5-15 waypoints for hiking trail
   - 5-12 km typical day hike
   - Mark key features (summit, lake, viewpoint)

3. **Test edge cases**:
   - Very short route (2 points)
   - Very long route (50+ points)
   - Route with photos vs without
   - Deleting all waypoints

4. **Test on mobile** (if responsive):
   - Touch to add points
   - Pinch to zoom
   - Scroll to pan

---

**Ready to test? Go to http://localhost:3000/admin/tours/new and follow the steps above! 🗺️**

