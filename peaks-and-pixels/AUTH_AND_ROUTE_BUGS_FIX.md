# 🔧 Auth State & Route Saving Bugs - FIXED

**Date**: December 11, 2025  
**Critical Bugs**: Auth lost on preview + Route not saving

---

## 🚨 **Bug 1: Auth State Lost on Tour Preview**

### **The Problem:**
```
1. Operator creates tour in wizard
2. Clicks "Save & Publish"
3. Dialog: "Do you want to preview?"
4. Clicks "Yes"
5. Opens tour page
6. ❌ AUTH STATE LOST - Operator is logged out!
```

### **Root Cause:**

**Line 135 in `step6-people.tsx`:**
```tsx
// ❌ BEFORE (BROKEN)
window.open(previewUrl, '_blank');
```

**Problem**: `window.open()` with `_blank` opens a **new browser tab/window**:
- New context = no cookies
- No auth session transferred
- User appears logged out
- Can't access admin pages

**Why this happens**:
- Supabase stores auth in cookies
- New tab = separate cookie context
- Auth session not shared between tabs
- User loses admin access

---

### **The Fix:**

```tsx
// ✅ AFTER (FIXED)
window.location.href = previewUrl;
```

**What changed**:
- Same window navigation (not new tab)
- Cookies persist
- Auth session maintained
- User stays logged in ✅

**Alternative considered** (but not used):
```tsx
// Could use router.push() but window.location is simpler here
router.push(previewUrl);
```

---

## 🚨 **Bug 2: Route Not Saving**

### **The Problem:**
```
1. Operator creates tour with route
2. Draws waypoints in Step 5
3. Saves tour
4. Tour created ✅
5. Route API call returns empty []
6. Tour preview shows "No route"
```

### **Root Cause:**

**Multiple issues in route save logic:**

#### **Issue 1: Field Name Mismatches**
```tsx
// Wizard saves:
route.distanceKm = 12.5

// API expects:
body.distanceKm

// But wizard actually sends:
route.distance = 12.5  // ❌ Wrong field name!
```

#### **Issue 2: Waypoints Structure Mismatch**
```tsx
// Wizard creates:
waypoints: [{ lat, lng, title, ... }]

// API expects:
waypoints: [{ position: {lat, lng}, title, ... }]
```

#### **Issue 3: Missing routeData**
```tsx
// If routeData not created in Step 5:
routeData: undefined  // ❌ API fails!
```

#### **Issue 4: Silent Failures**
```tsx
// Old code:
if (!routeResponse.ok) {
    console.error('Route save failed:', error);
    // ❌ No user feedback!
}
```

---

### **The Fix:**

#### **1. Better Field Mapping**
```tsx
// ✅ AFTER (handles both field names)
distanceKm: tourData.route.distanceKm || tourData.route.distance || 0,
```

#### **2. Fixed Waypoints Transform**
```tsx
// ✅ AFTER (handles both structures)
const waypoints = (tourData.route.waypoints || tourData.route.points || []).map((wp: any, index: number) => ({
    position: { 
        lat: wp.lat || wp.position?.lat, 
        lng: wp.lng || wp.position?.lng 
    },
    type: wp.type || 'waypoint',
    title: wp.title || `Waypoint ${index + 1}`,
    description: wp.description || '',
    photoUrl: wp.images?.[0] || wp.photoUrl || null,
    elevation: wp.elevation || wp.elevation_m || 0,
    orderIndex: index,
}));
```

#### **3. Fallback for routeData**
```tsx
// ✅ AFTER (creates routeData if missing)
routeData: tourData.route.routeData || {
    type: 'LineString',
    coordinates: waypoints.map(w => [w.position.lng, w.position.lat])
},
```

#### **4. User Feedback**
```tsx
// ✅ AFTER (shows alerts on error)
if (!routeResponse.ok) {
    const error = await routeResponse.json();
    console.error('❌ Route save failed:', error);
    alert(`⚠️ Tour created but route save failed: ${error.error || 'Unknown error'}`);
}
```

#### **5. Enhanced Logging**
```tsx
// ✅ Added comprehensive logging
console.log('🗺️ Saving route data:', tourData.route);
console.log('🗺️ Transformed waypoints:', waypoints);
console.log('🗺️ Sending route payload:', routePayload);
console.log('✅ Route saved successfully:', routeResult);
```

---

## 📊 **Data Flow (Fixed)**

### **Step 5: Route Drawing**
```typescript
// User draws route on map
handleRouteChange({
    points: [
        { lat: 41.1, lng: 20.5, title: 'Start' },
        { lat: 41.2, lng: 20.6, title: 'Summit' },
    ],
    distance: 12.5  // km
})

// Saved to wizard context:
tourData.route = {
    routeData: { type: 'LineString', coordinates: [...] },
    distanceKm: 12.5,
    waypoints: [...],
    points: [...]
}
```

### **Step 6: Save Tour**
```typescript
// 1. Create tour
POST /api/admin/tours
→ Returns: { tour: { id: 'uuid', ... } }

// 2. Save route
POST /api/admin/routes
Body: {
    tourId: 'uuid',
    routeName: 'Tour Name Route',
    routeData: { type: 'LineString', coordinates: [...] },
    distanceKm: 12.5,
    waypoints: [
        { position: {lat, lng}, title, description, ... }
    ]
}

// 3. API saves to database:
INSERT INTO tour_routes (tour_id, route_data, distance_km, ...)
INSERT INTO route_waypoints (route_id, position, title, ...)
```

### **Tour Preview: Fetch Route**
```typescript
GET /api/tours/{slug}/route
→ Returns: {
    route_data: { type: 'LineString', ... },
    distance_km: 12.5,
    waypoints: [...]
}
```

---

## 🧪 **Testing Checklist**

### **Test 1: Auth Persistence**
- [ ] Create tour in wizard
- [ ] Click "Save & Publish"
- [ ] Click "Yes" to preview
- [ ] Check: Still see admin header? ✅
- [ ] Check: Can navigate to /admin/tours? ✅
- [ ] Check: Logout button visible? ✅

### **Test 2: Route Saving**
- [ ] Create tour with route
- [ ] Draw 5+ waypoints in Step 5
- [ ] Add titles to waypoints
- [ ] Save tour
- [ ] Check console: "✅ Route saved successfully"
- [ ] Go to tour preview page
- [ ] Check: Route section visible? ✅
- [ ] Check: Waypoints show? ✅
- [ ] Check: Distance correct? ✅

### **Test 3: Error Handling**
- [ ] Create tour without route
- [ ] Save tour
- [ ] Check: No route errors in console ✅
- [ ] Create tour with route but no waypoints
- [ ] Check: Alert shows error? ✅

---

## 🔍 **Debugging Guide**

### **If Route Still Not Saving:**

1. **Check Console Logs**
   ```
   Look for:
   🗺️ Saving route data: {...}
   🗺️ Transformed waypoints: [...]
   🗺️ Sending route payload: {...}
   ✅ Route saved successfully: {...}
   
   Or errors:
   ❌ Route save failed: {...}
   ```

2. **Check Network Tab**
   ```
   POST /api/admin/routes
   Status: 200 (success) or 500 (error)
   Response: Check for error messages
   ```

3. **Check Database**
   ```sql
   -- Check if route was created
   SELECT * FROM tour_routes 
   WHERE tour_id = 'your-tour-id';
   
   -- Check waypoints
   SELECT * FROM route_waypoints 
   WHERE route_id = 'your-route-id';
   ```

4. **Check Wizard Data**
   ```tsx
   // Add this in Step 5 to debug:
   console.log('Current route data:', tourData.route);
   ```

---

## 📝 **Files Changed**

1. **`src/components/admin/tour-wizard/steps/step6-people.tsx`**
   - Changed `window.open()` to `window.location.href`
   - Fixed route data field mapping
   - Added comprehensive logging
   - Added error alerts for user feedback
   - Handle both `waypoints` and `points` arrays
   - Fallback for missing `routeData`
   - Added `routeName` field

2. **`src/app/api/admin/routes/route.ts`**
   - Enhanced logging for waypoints
   - Added `.select()` to return created waypoints
   - Better error messages

3. **`src/contexts/loading-context.tsx`**
   - Made SSR-compatible (no-op functions)

---

## ✅ **Summary**

| Bug | Cause | Fix | Status |
|-----|-------|-----|--------|
| Auth lost | `window.open()` new tab | `window.location.href` same window | ✅ Fixed |
| Route not saving | Field name mismatches | Flexible field mapping | ✅ Fixed |
| Silent failures | No error feedback | Alerts + logging | ✅ Fixed |
| Data structure mismatch | Wizard vs API format | Transform layer | ✅ Fixed |

---

## 🚀 **Test Now!**

1. Create a tour with route
2. Draw 5-10 waypoints
3. Save tour
4. Click "Yes" to preview
5. Check:
   - ✅ Still logged in?
   - ✅ Route shows on page?
   - ✅ Waypoints visible?
   - ✅ Can click waypoints?

---

**Both bugs CRUSHED! Test and confirm! 🔥**

