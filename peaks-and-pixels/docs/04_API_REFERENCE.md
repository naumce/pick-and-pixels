# 🔌 API Reference

**Complete API documentation with endpoints, parameters, and examples**

---

## 📡 API Overview

**Base URL**: `http://localhost:3000/api` (development)  
**Format**: JSON  
**Auth**: JWT tokens (Supabase Auth)  
**Rate Limiting**: Not implemented (recommended for production)

---

## 🎯 Public APIs (No Auth Required)

### **Tours API**

#### `GET /api/tours`

Get list of all active tours.

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `type` | string | No | Filter by tour type (SUNRISE, SUNSET, etc.) |
| `exclude` | UUID | No | Exclude a specific tour ID |
| `limit` | number | No | Max results (default: 50) |

**Request Example**:
```bash
GET /api/tours?type=SUNRISE&limit=10
```

**Response** (200):
```json
[
  {
    "id": "uuid-1",
    "name": "Jablanica Peak Sunrise",
    "slug": "jablanica-sunrise",
    "short_description": "Witness the Balkans awaken from 2,465m...",
    "type": "SUNRISE",
    "difficulty": "CHALLENGING",
    "duration": 480,
    "base_price": 8900,
    "max_participants": 8,
    "location": "Jablanica Peak, North Macedonia",
    "cover_image_url": "https://images.unsplash.com/...",
    "featured": true,
    "created_at": "2025-12-01T10:00:00Z"
  }
]
```

**Cache**: 60 seconds

---

#### `GET /api/tours/[slug]`

Get single tour by slug with full details.

**Request Example**:
```bash
GET /api/tours/jablanica-sunrise
```

**Response** (200):
```json
{
  "id": "uuid-1",
  "name": "Jablanica Peak Sunrise",
  "slug": "jablanica-sunrise",
  "description": "Experience the ultimate mountain sunrise...",
  "short_description": "Witness the Balkans awaken...",
  "type": "SUNRISE",
  "difficulty": "CHALLENGING",
  "duration": 480,
  "max_participants": 8,
  "min_participants": 4,
  "base_price": 8900,
  "location": "Jablanica Peak, North Macedonia",
  "meeting_point": "Mavrovo National Park Entrance",
  "latitude": 41.6086,
  "longitude": 20.7314,
  "inclusions": ["Professional guide", "Safety equipment", ...],
  "exclusions": ["Personal meals", "Transportation", ...],
  "what_to_bring": ["Hiking boots", "Headlamp", ...],
  "highlights": ["360° panoramic views", ...],
  "cancellation_policy": "Free cancellation up to 48 hours...",
  "cover_image_url": "https://images.unsplash.com/...",
  "gallery_images": ["https://images.unsplash.com/...", ...],
  "tour_instances": [
    {
      "id": "instance-uuid",
      "scheduled_date": "2025-12-25",
      "start_time": "03:00",
      "end_time": "11:00",
      "available_spots": 6,
      "status": "SCHEDULED",
      "price": 8900
    }
  ],
  "reviews": [
    {
      "id": "review-uuid",
      "rating": 5,
      "comment": "Absolutely breathtaking!",
      "created_at": "2025-11-20T14:30:00Z"
    }
  ]
}
```

**Error** (404):
```json
{
  "error": "Tour not found"
}
```

---

#### `GET /api/tours/[slug]/route`

Get GPS route data for a tour.

**Response** (200):
```json
{
  "route_data": {
    "type": "LineString",
    "coordinates": [[20.7314, 41.6086], [20.7320, 41.6090], ...]
  },
  "distance_km": 12.5,
  "elevation_gain_m": 850,
  "elevation_loss_m": 200,
  "max_elevation_m": 2465,
  "min_elevation_m": 1615,
  "meeting_point_lat": 41.6080,
  "meeting_point_lng": 20.7310,
  "meeting_point_address": "Mavrovo National Park Entrance",
  "waypoints": [
    {
      "id": "waypoint-1",
      "order_index": 0,
      "latitude": 41.6086,
      "longitude": 20.7314,
      "elevation_m": 1615,
      "name": "Trailhead",
      "description": "Starting point",
      "type": "start",
      "images": []
    }
  ]
}
```

---

### **Bookings API**

#### `POST /api/bookings`

Create a new booking.

**Request**:
```json
{
  "tourInstanceId": "instance-uuid",
  "participantCount": 2,
  "customer": {
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+38970123456",
    "emergencyContact": "Jane Doe: +38970654321"
  },
  "specialRequests": "Vegetarian meals please",
  "dietaryRestrictions": "Vegetarian"
}
```

**Response** (201):
```json
{
  "success": true,
  "booking": {
    "id": "booking-uuid",
    "booking_reference": "BOOK-12345",
    "status": "PENDING",
    "payment_status": "PENDING",
    "total_amount": 17800,
    "participant_count": 2,
    "created_at": "2025-12-11T10:30:00Z"
  },
  "paymentIntent": {
    "client_secret": "pi_xxx_secret_yyy",
    "amount": 17800
  }
}
```

**Errors**:
```json
// No spots available
{
  "error": "No spots available",
  "status": 400
}

// Tour instance not found
{
  "error": "Tour instance not found",
  "status": 404
}
```

---

## 🔐 Protected APIs (Auth Required)

### **Admin Tours API**

Requires authentication and admin role.

#### `GET /api/admin/tours`

Get all tours (including inactive).

**Headers**:
```
Authorization: Bearer <jwt_token>
```

**Response** (200):
```json
[
  {
    "id": "uuid-1",
    "name": "Jablanica Peak Sunrise",
    "slug": "jablanica-sunrise",
    "short_description": "...",
    "type": "SUNRISE",
    "difficulty": "CHALLENGING",
    "base_price": 8900,
    "max_participants": 8,
    "location": "Jablanica Peak",
    "is_active": true,
    "featured": false,
    "cover_image_url": "...",
    "created_at": "2025-12-01T10:00:00Z"
  }
]
```

---

#### `POST /api/admin/tours`

Create a new tour.

**Request**:
```json
{
  "name": "New Mountain Tour",
  "slug": "new-mountain-tour",
  "description": "Full description here...",
  "shortDescription": "Short description...",
  "type": "SUNRISE",
  "difficulty": "MODERATE",
  "duration": 300,
  "maxParticipants": 10,
  "minParticipants": 4,
  "basePrice": 7900,
  "location": "Pelister National Park",
  "meetingPoint": "Park Entrance",
  "latitude": 40.9981,
  "longitude": 21.2083,
  "inclusions": ["Guide", "Equipment", "Insurance"],
  "exclusions": ["Meals", "Transportation"],
  "whatToBring": ["Hiking boots", "Water", "Camera"],
  "highlights": ["Summit views", "Photography spots"],
  "cancellationPolicy": "Free cancellation 48h before...",
  "coverImage": "https://images.unsplash.com/...",
  "galleryImages": ["url1", "url2"],
  "featured": false
}
```

**Response** (201):
```json
{
  "success": true,
  "tour": {
    "id": "new-uuid",
    "name": "New Mountain Tour",
    "slug": "new-mountain-tour",
    ...
  }
}
```

---

#### `PATCH /api/admin/tours/[id]`

Update an existing tour.

**Request**:
```json
{
  "name": "Updated Tour Name",
  "basePrice": 8500,
  "isActive": true
}
```

**Response** (200):
```json
{
  "success": true,
  "tour": { ... }
}
```

---

#### `DELETE /api/admin/tours/[id]`

Delete a tour.

**Response** (200):
```json
{
  "success": true,
  "message": "Tour deleted"
}
```

---

### **Tour Instances API**

#### `GET /api/admin/tour-instances?tourId=[uuid]`

Get all instances for a tour.

**Response** (200):
```json
[
  {
    "id": "instance-uuid",
    "tour_id": "tour-uuid",
    "scheduled_date": "2025-12-25",
    "start_time": "03:00",
    "end_time": "11:00",
    "available_spots": 8,
    "status": "SCHEDULED",
    "price": 8900,
    "created_at": "2025-12-01T10:00:00Z"
  }
]
```

---

#### `POST /api/admin/tour-instances`

Create a new tour instance (scheduled date).

**Request**:
```json
{
  "tourId": "tour-uuid",
  "scheduledDate": "2025-12-25",
  "startTime": "03:00",
  "endTime": "11:00",
  "availableSpots": 8,
  "price": 8900
}
```

**Response** (201):
```json
{
  "success": true,
  "instance": { ... }
}
```

---

## 📱 Content API

### **Posts (Feed) API**

#### `GET /api/content/posts`

Get feed posts.

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `limit` | number | No | Max results (default: 20) |
| `offset` | number | No | Pagination offset |
| `tourId` | UUID | No | Filter by tour |
| `tag` | string | No | Filter by tag |

**Response** (200):
```json
{
  "posts": [
    {
      "id": "post-uuid",
      "caption": "Golden hour at Jablanica Peak! 🌄",
      "location": "Jablanica Peak",
      "tour_id": "tour-uuid",
      "likes_count": 24,
      "comments_count": 5,
      "views_count": 156,
      "tags": ["sunrise", "summit", "photography"],
      "is_live": false,
      "featured": true,
      "media": [
        {
          "id": "media-uuid",
          "url": "https://...",
          "type": "IMAGE",
          "width": 1920,
          "height": 1080
        }
      ],
      "created_at": "2025-12-10T06:30:00Z"
    }
  ],
  "total": 45,
  "hasMore": true
}
```

---

#### `POST /api/content/posts`

Create a new post.

**Request** (multipart/form-data):
```json
{
  "caption": "Amazing sunrise this morning!",
  "location": "Jablanica Peak",
  "tourId": "tour-uuid",
  "tags": ["sunrise", "epic"],
  "mediaUrls": ["https://...", "https://..."]
}
```

**Response** (201):
```json
{
  "success": true,
  "post": { ... }
}
```

---

#### `POST /api/content/posts/[id]/like`

Like a post.

**Response** (200):
```json
{
  "success": true,
  "likes_count": 25
}
```

---

#### `POST /api/content/posts/[id]/comment`

Comment on a post.

**Request**:
```json
{
  "text": "Amazing shot!"
}
```

**Response** (201):
```json
{
  "success": true,
  "comment": {
    "id": "comment-uuid",
    "text": "Amazing shot!",
    "author_id": "user-uuid",
    "created_at": "2025-12-11T10:45:00Z"
  }
}
```

---

### **Live API**

#### `GET /api/content/live`

Get currently live tours.

**Response** (200):
```json
{
  "live_tours": [
    {
      "id": "tour-uuid",
      "name": "Jablanica Peak Sunrise",
      "current_location": {
        "lat": 41.6090,
        "lng": 20.7318,
        "elevation_m": 2100
      },
      "progress_percent": 65,
      "participants_count": 6,
      "recent_photos": [
        {
          "url": "https://...",
          "timestamp": "2025-12-11T06:15:00Z"
        }
      ]
    }
  ]
}
```

---

## 🤖 AI API

### **Photo Analysis API**

#### `POST /api/ai/analyze-photo`

Analyze a photo with AI.

**Request**:
```json
{
  "imageUrl": "https://images.unsplash.com/photo-..."
}
```

**Response** (200):
```json
{
  "analysis": {
    "scene": "mountain_summit",
    "time_of_day": "sunrise",
    "weather": "clear",
    "quality_score": 0.92,
    "tags": ["summit", "sunrise", "epic", "landscape"],
    "caption": "Breathtaking sunrise from the summit with golden hour light illuminating the peaks",
    "difficulty": "challenging"
  }
}
```

---

#### `POST /api/ai/generate-caption`

Generate a caption for an image.

**Request**:
```json
{
  "imageUrl": "https://...",
  "style": "casual",  // or "professional", "poetic"
  "includeEmoji": true
}
```

**Response** (200):
```json
{
  "caption": "Golden hour magic at 2,465m! 🌄✨ The summit never looked so good! #peaksandpixels #sunrise #mountainlife"
}
```

---

### **Reels API**

#### `POST /api/reels/generate`

Generate an AI reel from photos.

**Request**:
```json
{
  "title": "Jablanica Summit Day",
  "mediaIds": ["media-1", "media-2", "media-3"],
  "template": "SUNRISE_MAGIC",
  "music": "epic_orchestral"
}
```

**Response** (202 Accepted):
```json
{
  "reel_id": "reel-uuid",
  "status": "PROCESSING",
  "estimated_completion": "2025-12-11T11:00:00Z"
}
```

---

#### `GET /api/reels/list`

Get generated reels.

**Response** (200):
```json
{
  "reels": [
    {
      "id": "reel-uuid",
      "title": "Jablanica Summit Day",
      "video_url": "https://...",
      "thumbnail_url": "https://...",
      "status": "COMPLETED",
      "views_count": 234,
      "likes_count": 45,
      "created_at": "2025-12-10T10:00:00Z",
      "completed_at": "2025-12-10T10:05:00Z"
    }
  ]
}
```

---

## 📊 Analytics API

#### `GET /api/analytics/stats`

Get aggregate statistics.

**Response** (200):
```json
{
  "total_tours": 18,
  "total_bookings": 156,
  "total_revenue": 1389400,
  "avg_rating": 4.7,
  "total_posts": 45,
  "total_media": 203,
  "total_views": 12453
}
```

---

#### `GET /api/analytics/top-content`

Get top-performing content.

**Response** (200):
```json
{
  "top_tours": [
    {
      "id": "tour-uuid",
      "name": "Jablanica Peak Sunrise",
      "bookings_count": 45,
      "revenue": 400500,
      "avg_rating": 4.9
    }
  ],
  "top_posts": [
    {
      "id": "post-uuid",
      "caption": "...",
      "views": 2341,
      "likes": 156,
      "engagement_rate": 0.067
    }
  ]
}
```

---

## 🔐 Authentication Flow

### **Login**

```typescript
// Client-side
import { supabase } from '@/lib/supabase';

const { data, error } = await supabase.auth.signInWithPassword({
  email: 'operator@peaksandpixels.com',
  password: 'your-password',
});

// JWT token is stored in httpOnly cookie
```

### **Protected Request**

```typescript
// Token is automatically included by Supabase client
const response = await fetch('/api/admin/tours', {
  headers: {
    'Authorization': `Bearer ${session.access_token}`,
  },
});
```

---

## ⚡ Rate Limiting (Recommended for Production)

```typescript
// Example implementation
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## 🐛 Error Handling

### **Standard Error Format**

```json
{
  "error": "Error message for user",
  "details": "Technical details (dev only)",
  "code": "ERROR_CODE",
  "status": 400
}
```

### **Common Error Codes**

| Status | Meaning |
|--------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (invalid input) |
| 401 | Unauthorized (no/invalid token) |
| 403 | Forbidden (valid token, no permission) |
| 404 | Not Found |
| 429 | Too Many Requests (rate limit) |
| 500 | Internal Server Error |
| 503 | Service Unavailable (database timeout) |

---

## 📚 Related Documentation

- [Architecture Overview](./01_ARCHITECTURE.md)
- [Database Schema](./03_DATABASE_SCHEMA.md)
- [Development Guide](./08_DEVELOPMENT.md)

---

**Last Updated**: December 2025  
**API Version**: 1.0

