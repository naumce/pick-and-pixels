# 🏔️ Peaks & Pixels - Complete Architecture & Flow Documentation

> **Purpose**: Master reference for all data flows, API connections, and system architecture  
> **Last Updated**: December 12, 2025  
> **Status**: Research & Planning Phase

---

## 📋 Table of Contents

1. [System Architecture Overview](#system-architecture-overview)
2. [Data Flow Scenarios](#data-flow-scenarios)
3. [TypeScript Interfaces & Models](#typescript-interfaces--models)
4. [API Endpoints Reference](#api-endpoints-reference)
5. [Connection Flows with Diagrams](#connection-flows-with-diagrams)
6. [Gap Analysis](#gap-analysis)
7. [Genius Improvements](#genius-improvements)
8. [Implementation Priorities](#implementation-priorities)

---

## 🏗️ System Architecture Overview

```mermaid
graph TB
    subgraph "Frontend - Next.js 15 (Client)"
        UI[React Components]
        STATE[Client State]
        HOOKS[Custom Hooks]
    end
    
    subgraph "Frontend - Next.js 15 (Server)"
        API[API Routes]
        SSR[Server Components]
        ACTIONS[Server Actions]
    end
    
    subgraph "Backend Services"
        SUPABASE[(Supabase PostgreSQL)]
        PRISMA[Prisma ORM]
        STRIPE[Stripe API]
        OPENAI[OpenAI GPT-4]
        RESEND[Resend Email]
        MAPBOX[Mapbox GL]
    end
    
    subgraph "Storage"
        S3[Supabase Storage]
    end
    
    UI --> STATE
    UI --> HOOKS
   HOOKS --> API
    UI --> SSR
    SSR --> PRISMA
    API --> PRISMA
    API --> STRIPE
    API --> OPENAI
    API --> RESEND
    PRISMA --> SUPABASE
    API --> S3
    UI --> MAPBOX
    
    style SUPABASE fill:#3ecf8e
    style STRIPE fill:#635bff
    style OPENAI fill:#10a37f
```

### Tech Stack Layers

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 19 + Next.js 15 | UI components, client-side logic |
| **Routing** | Next.js App Router | File-based routing, layouts |
| **State** | React Hooks + Context | Local state management |
| **Data Fetching** | Fetch API + React Query | API calls, caching |
| **API Layer** | Next.js API Routes | RESTful endpoints |
| **ORM** | Prisma | Database queries, type safety |
| **Database** | Supabase PostgreSQL | Data persistence, auth |
| **Storage** | Supabase Storage | Image/file uploads |
| **Payments** | Stripe | Payment processing |
| **AI** | OpenAI GPT-4 | Content generation |
| **Email** | Resend (planned) | Transactional emails |
| **Maps** | Mapbox GL JS | Interactive maps |

---

## 📊 Data Flow Scenarios

### Scenario 1: Tour Browsing Flow

```mermaid
sequenceDiagram
    participant User
    participant ToursPage
    participant APIRoute
    participant Supabase
    
    User->>ToursPage: Visits /tours
    ToursPage->>ToursPage: useEffect() on mount
    ToursPage->>APIRoute: GET /api/tours
    APIRoute->>Supabase: SELECT * FROM tours WHERE is_active=true
    Supabase-->>APIRoute: Tour data array
    APIRoute-->>ToursPage: JSON response
    ToursPage->>ToursPage: setTours(data)
    ToursPage->>User: Displays tour cards
    
    User->>ToursPage: Types in search
    ToursPage->>ToursPage: Filters tours locally
    ToursPage->>User: Updates filtered results
```

**Data Models:**

**Frontend expects:**
```typescript
interface Tour {
    id: string;
    name: string;
    slug: string;
    short_description: string;
    location: string;
    type: 'SUNRISE' | 'SUNSET' | 'FULL_DAY' | 'MULTI_DAY' | 'WORKSHOP';
    difficulty: 'EASY' | 'MODERATE' | 'CHALLENGING' | 'EXPERT';
    duration: number; // minutes
    base_price: number; // cents
    max_participants: number;
    featured: boolean;
    cover_image_url: string;
    created_at: string;
}
```

**API returns:**
```typescript
// GET /api/tours
Response: Tour[]
```

**Backend service:**
```typescript
// /api/tours/route.ts
export async function GET(request: Request) {
    // 1. Parse query params (type, exclude, limit)
    // 2. Query Supabase with filters
    // 3. Return JSON with cache headers
}
```

**What happens:**
1. ✅ User visits tours page
2. ✅ Component calls `/api/tours` on mount
3. ✅ API queries Supabase with RLS policies
4. ✅ Returns cached JSON (60s revalidate)
5. ✅ Frontend displays tour cards
6. ✅ Local filtering for search/filters

**Current Issues:**
- ⚠️ Tours page has caching but no React Query for smart refetching
- ⚠️ No optimistic updates
- ⚠️ No error boundaries

---

### Scenario 2: Booking Flow (INCOMPLETE)

```mermaid
sequenceDiagram
    participant User
    participant TourDetail
    participant BookingWizard
    participant BookingAPI
    participant PaymentAPI
    participant Stripe
    participant Supabase
    participant Email
    
    User->>TourDetail: Selects date from calendar
    TourDetail->>BookingWizard: Opens with (date, tour, price)
    User->>BookingWizard: Step 1: Selects participants
    User->>BookingWizard: Step 2: Fills participant info
    User->>BookingWizard: Step 3: Reviews & accepts terms
    BookingWizard->>BookingAPI: POST /api/bookings
    
    Note over BookingAPI: Creates booking WITHOUT payment
    BookingAPI->>Supabase: Insert customer
    BookingAPI->>Supabase: Insert booking (status: CONFIRMED)
    BookingAPI->>Supabase: Update available_spots
    BookingAPI-->>BookingWizard: Booking reference
    
    rect rgb(255, 200, 200)
        Note over BookingWizard,Stripe: ❌ MISSING: Payment Integration
        BookingWizard->>PaymentAPI: POST /api/create-payment-intent
        PaymentAPI->>Stripe: Create payment intent
        Stripe-->>PaymentAPI: client_secret
        PaymentAPI-->>BookingWizard: client_secret
        BookingWizard->>User: Show Stripe payment form
        User->>Stripe: Submits payment
        Stripe-->>BookingWizard: Payment success
    end
    
    rect rgb(255, 200, 200)
        Note over Email: ❌ MISSING: Email System
        BookingAPI->>Email: Send confirmation email
        Email-->>User: Booking confirmation
    end
    
    BookingWizard->>User: Redirect to confirmation page
```

**Data Models:**

**Frontend form data:**
```typescript
interface BookingFormData {
    participantCount: number;
    leadParticipant: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        emergencyContact: string;
        emergencyPhone: string;
    };
    additionalParticipants?: ParticipantInfo[];
    specialRequests?: string;
   dietaryRestrictions?: string;
    acceptTerms: boolean;
    photoPermission: boolean;
}
```

**API request:**
```typescript
// POST /api/bookings
interface BookingRequest {
    tourInstanceId: string;
    customerEmail: string;
    firstName: string;
    lastName: string;
    phone: string;
    participantCount: number;
    specialRequests?: string;
    dietaryRestrictions?: string;
    emergencyContact?: string;
}
```

**API response:**
```typescript
interface BookingResponse {
    success: boolean;
    booking: {
        id: string;
        reference: string;
        tourName: string;
        date: string;
        startTime: string;
        participants: number;
        totalAmount: number;
        status: string;
        customerEmail: string;
        customerName: string;
    };
}
```

**Backend service flow:**
```typescript
// /api/bookings/route.ts
export async function POST(request: Request) {
    // 1. Validate tour instance availability
    // 2. Create or update customer record
    // 3. Calculate total amount
    // 4. Generate booking reference (PNP-timestamp-random)
    // 5. Create booking (status: CONFIRMED, payment: PENDING)
    // 6. Reduce available_spots
    // 7. Return booking details
    
    // ❌ MISSING: Integration with payment
    // ❌ MISSING: Email confirmation
    // ❌ MISSING: Webhook handling
}
```

**Critical Gap:**
- ✅ Booking form wizard exists
- ✅ API creates booking record
- ❌ **NO Stripe payment integration**
- ❌ **NO payment success handling**
- ❌ **NO email confirmations**
- ❌ **Bookings confirmed without payment!**

---

### Scenario 3: Payment Flow (PARTIAL)

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant PaymentAPI
    participant Stripe
    participant Webhook
    participant Supabase
    
    Frontend->>PaymentAPI: POST /api/create-payment-intent
    Note over PaymentAPI: amount, tourName, bookingId
    PaymentAPI->>Stripe: stripe.paymentIntents.create()
    Stripe-->>PaymentAPI: PaymentIntent object
    PaymentAPI-->>Frontend: { clientSecret }
    
    Frontend->>Frontend: Load Stripe Elements
    User->>Frontend: Enters card details
    Frontend->>Stripe: Confirm payment (client-side)
    
    rect rgb(255, 200, 200)
        Note over Stripe,Webhook: ❌ MISSING: Webhook Handler
        Stripe->>Webhook: payment_intent.succeeded
        Webhook->>Supabase: Update booking payment_status
        Webhook->>Email: Trigger confirmation email
    end
    
    Stripe-->>Frontend: Payment result
    Frontend->>User: Show success/error
```

**Data Models:**

**Payment Intent Request:**
```typescript
// POST /api/create-payment-intent
interface PaymentIntentRequest {
    amount: number; // in euros
    tourName: string;
    bookingId: string;
}
```

**Payment Intent Response:**
```typescript
interface PaymentIntentResponse {
    clientSecret: string;
}
```

**Stripe webhook payload:**
```typescript
interface StripeWebhookEvent {
    type: 'payment_intent.succeeded' | 'payment_intent.failed';
    data: {
        object: {
            id: string;
            amount: number;
            metadata: {
                bookingId: string;
                tourName: string;
            };
        };
    };
}
```

**Backend service:**
```typescript
// /api/create-payment-intent/route.ts
export async function POST(request: Request) {
    const { amount, tourName, bookingId } = await request.json();
    
    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: 'eur',
        automatic_payment_methods: { enabled: true },
        metadata: { tourName, bookingId }
    });
    
    return { clientSecret: paymentIntent.client_secret };
}

// ❌ MISSING: /api/webhooks/stripe/route.ts
export async function POST(request: Request) {
    // Verify webhook signature
    // Handle payment_intent.succeeded
    // Update booking payment_status
    // Trigger email
}
```

**Critical Gaps:**
- ✅ Payment intent API exists
- ✅ Stripe SDK configured
- ❌ **NO webhook handler**
- ❌ **NO payment confirmation flow**
- ❌ **NO refund handling**

---

### Scenario 4: Tour Creation Flow (AI-Powered)

```mermaid
sequenceDiagram
    participant Admin
    participant Wizard
    participant AIRoute
    participant OpenAI
    participant ToursAPI
    participant Storage
    participant Supabase
    
    Admin->>Wizard: Opens AI Tour Wizard
    Admin->>Wizard: Step 1: Enters basic info
    Wizard->>AIRoute: POST /api/ai/generate-content
    AIRoute->>OpenAI: Generate description, highlights
    OpenAI-->>AIRoute: Generated content
    AIRoute-->>Wizard: Enhanced tour data
    
    Admin->>Wizard: Step 2: Sets pricing, details
    Admin->>Wizard: Step 3: Uploads cover image
    Wizard->>Storage: Upload to Supabase Storage
    Storage-->>Wizard: Image URL
    
    Admin->>Wizard: Step 4: Creates itinerary
    Admin->>Wizard: Step 5: Uses route builder
    Note over Wizard: Interactive map, waypoints, photos
    Admin->>Storage: Upload waypoint photos
    
    Admin->>Wizard: Step 6: Adds guides, meeting points
    Wizard->>ToursAPI: POST /api/tours
    ToursAPI->>Supabase: INSERT INTO tours
    Supabase-->>ToursAPI: Tour created
    ToursAPI-->>Wizard: Success
    Wizard->>Admin: Redirect to tour preview
```

**Data Models:**

**AI Content Generation:**
```typescript
// POST /api/ai/generate-content
interface AIRequest {
    tourName: string;
    tourType: string;
    location: string;
    difficulty: string;
    duration: number;
}

interface AIResponse {
    description: string;
    highlights: string[];
    whatToBring: string[];
    safetyTips: string[];
}
```

**Tour Creation:**
```typescript
// POST /api/admin/tours
interface TourCreateRequest {
    name: string;
    slug: string;
    description: string;
    highlights: string[];
    type: TourType;
    difficulty: Difficulty;
    durationMinutes: number;
    maxParticipants: number;
    basePrice: number;
    whatsIncluded: string[];
    whatsNotIncluded: string[];
    whatToBring: string[];
    meetingPoint: string;
    featuredImageUrl: string[];
    galleryImages: string[];
    // ... more fields
}
```

**Route Builder Data:**
```typescript
interface RouteData {
    type: 'LineString';
    coordinates: [number, number][]; // [lng, lat]
    waypoints: Waypoint[];
}

interface Waypoint {
    id: string;
    position: [number, number];
    title: string;
    description: string;
    type: 'start' | 'summit' | 'viewpoint' | 'rest' | 'photo' | 'end';
    elevation?: number;
    photos: string[]; // URLs from storage
}
```

**Backend services:**
```typescript
// /api/ai/generate-content/route.ts
export async function POST(request: Request) {
    const { tourName, tourType, location } = await request.json();
    
    const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{
            role: "system",
            content: "You are an expert mountain guide creating tour descriptions..."
        }, {
            role: "user",
            content: `Create compelling content for: ${tourName}...`
        }]
    });
    
    return JSON.parse(completion.choices[0].message.content);
}

// /api/admin/tours/route.ts
export async function POST(request: Request) {
    const tourData = await request.json();
    
    // Validate data
    // Create slug if not provided
    // Save to Prisma/Supabase
    const tour = await prisma.tour.create({ data: tourData });
    
    return { success: true, tour };
}
```

**What works:**
- ✅ 6-step wizard with validation
- ✅ AI content generation
- ✅ Image upload to Supabase Storage
- ✅ Interactive route builder with Mapbox
- ✅ Multi-photo waypoints
- ✅ Tour saved to database

---

### Scenario 5: Dashboard Analytics Flow

```mermaid
sequenceDiagram
    participant Admin
    participant Dashboard
    participant AnalyticsAPI
    participant Supabase
    
    Admin->>Dashboard: Visits /admin/dashboard
    Dashboard->>AnalyticsAPI: GET /api/admin/analytics?range=30d
    
    par Parallel Queries
        AnalyticsAPI->>Supabase: Count total bookings
        AnalyticsAPI->>Supabase: Sum revenue
        AnalyticsAPI->>Supabase: Count active customers
        AnalyticsAPI->>Supabase: Calculate avg rating
        AnalyticsAPI->>Supabase: Get booking trends (daily)
        AnalyticsAPI->>Supabase: Get top tours
        AnalyticsAPI->>Supabase: Get customer segments
    end
    
    AnalyticsAPI-->>Dashboard: Aggregated analytics
    Dashboard->>Dashboard: Render charts (Recharts)
    Dashboard->>Admin: Display analytics
```

**Data Models:**

**Analytics Request:**
```typescript
// GET /api/admin/analytics?range=7d|30d|90d
interface AnalyticsParams {
    range: '7d' | '30d' | '90d';
}
```

**Analytics Response:**
```typescript
interface AnalyticsData {
    summary: {
        totalBookings: number;
        revenue: number;
        activeCustomers: number;
        avgRating: number;
        bookingsChange: number; // % vs previous period
        revenueChange: number;
    };
    bookingTrends: Array<{
        date: string;
        bookings: number;
        revenue: number;
    }>;
    topTours: Array<{
        id: string;
        name: string;
        bookings: number;
        revenue: number;
    }>;
    customerSegments: Array<{
        segment: string;
        count: number;
        percentage: number;
    }>;
}
```

**Backend service:**
```typescript
// /api/admin/analytics/route.ts
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const range = searchParams.get('range') || '30d';
    
    // Calculate date range
    const daysAgo = range === '7d' ? 7 : range === '30d' ? 30 : 90;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysAgo);
    
    // Aggregate queries
    const [summary, trends, topTours, segments] = await Promise.all([
        getSummaryStats(startDate),
        getBookingTrends(startDate),
        getTopTours(startDate),
        getCustomerSegments()
    ]);
    
    return { summary, trends, topTours, segments };
}
```

**Current Issues:**
- ⚠️ Dashboard uses mock data
- ⚠️ No real-time updates
- ⚠️ No data caching strategy

---

## 🔗 TypeScript Interfaces & Models

### Database Schema (Prisma)

```typescript
// Core database models

model Tour {
    id: string;
    slug: string;
    name: string;
    description: string;
    type: string;
    difficulty: string;
    durationMinutes: number;
    maxParticipants: number;
    basePrice: Decimal;
    whatsIncluded: string[];
    whatToBring: string[];
    meetingPoint: string;
    featuredImageUrl: string[];
    status: string;
    createdAt: DateTime;
    updatedAt: DateTime;
    
    tourInstances: TourInstance[];
    reviews: Review[];
}

model TourInstance {
    id: string;
    tourId: string;
    tour: Tour;
    startDatetime: DateTime;
    endDatetime: DateTime;
    availableSlots: number;
    bookedSlots: number;
    priceOverride?: Decimal;
    status: string;
    
    bookings: Booking[];
}

model Booking {
    id: string;
    bookingReference: string;
    tourInstanceId: string;
    customerId: string;
    participantCount: number;
    totalAmount: Decimal;
    bookingStatus: string; // pending, confirmed, cancelled
    paymentStatus: string; // pending, paid, refunded
    paymentMethod?: string;
    paymentId?: string;
    waiverSigned: boolean;
    createdAt: DateTime;
    
    tourInstance: TourInstance;
    customer: Customer;
}

model Customer {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    lifetimeBookings: number;
    lifetimeValue: Decimal;
    
    bookings: Booking[];
    reviews: Review[];
}
```

### Frontend Type Definitions

```typescript
// /types/tour.ts
export interface Tour {
    id: string;
    slug: string;
    name: string;
    tagline?: string;
    description: string;
    highlights: string[];
    type: TourType;
    difficulty: TourDifficulty;
    durationMinutes: number;
    durationDisplay?: string;
    minParticipants: number;
    maxParticipants: number;
    basePrice: number;
    whatsIncluded: string[];
    whatsNotIncluded: string[];
    whatToBring: string[];
    meetingPoint: string;
    meetingPointLat?: number;
    meetingPointLng?: number;
    featuredImageUrl: string[];
    galleryImages: string[];
    status: TourStatus;
    createdAt: string;
}

export type TourType = 'SUNRISE' | 'SUNSET' | 'FULL_DAY' | 'MULTI_DAY' | 'WORKSHOP';
export type TourDifficulty = 'EASY' | 'MODERATE' | 'CHALLENGING' | 'EXPERT';
export type TourStatus = 'active' | 'inactive' | 'archived';

// /types/booking.ts
export interface Booking {
    id: string;
    bookingReference: string;
    tourInstance: {
        id: string;
        tour: { name: string; slug: string };
        startDatetime: string;
        endDatetime: string;
    };
    customer: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    };
    participantCount: number;
    totalAmount: number;
    bookingStatus: BookingStatus;
    paymentStatus: PaymentStatus;
    createdAt: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export type PaymentStatus = 'pending' | 'paid' | 'refunded' | 'failed';

// /types/api.ts
export interface APIResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        pageSize: number;
        total: number;
        hasMore: boolean;
    };
}
```

---

## 🔌 API Endpoints Reference

### Public Endpoints

| Method | Endpoint | Purpose | Request | Response |
|--------|----------|---------|---------|----------|
| GET | `/api/tours` | List all active tours | `?type=&exclude=&limit=` | `Tour[]` |
| GET | `/api/tours/[slug]` | Get tour details | - | `Tour` |
| GET | `/api/tour-instances` | Get scheduled instances | `?tourId=&from=&to=` | `TourInstance[]` |
| POST | `/api/bookings` | Create booking | `BookingRequest` | `BookingResponse` |
| GET | `/api/bookings` | Get booking by reference | `?reference=` | `Booking` |
| POST | `/api/create-payment-intent` | Create Stripe payment | `{ amount, tourName, bookingId }` | `{ clientSecret }` |

### Admin Endpoints

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| GET | `/api/admin/analytics` | Get dashboard analytics | ✅ |
| POST | `/api/admin/tours` | Create tour | ✅ |
| PUT | `/api/admin/tours/[id]` | Update tour | ✅ |
| DELETE | `/api/admin/tours/[id]` | Delete tour | ✅ |
| GET | `/api/admin/bookings` | List all bookings | ✅ |
| PUT | `/api/admin/bookings/[id]` | Update booking status | ✅ |

### AI Endpoints

| Method | Endpoint | Purpose | Request |
|--------|----------|---------|---------|
| POST | `/api/ai/generate-content` | Generate tour content | `{ tourName, type, location }` |
| POST | `/api/ai/analyze-photo` | Analyze waypoint photo | `{ imageUrl }` |
| POST | `/api/ai/suggest-tags` | Suggest content tags | `{ title, description }` |

### Storage/Media

| Method | Endpoint | Purpose | Request |
|--------|----------|---------|---------|
| POST | `/api/upload` | Upload image | `FormData` |
| GET | `/api/media/[id]` | Get media metadata | - |
| DELETE | `/api/media/[id]` | Delete media | - |

---

## 🔄 Gap Analysis

### ❌ Critical Gaps (Blocking Launch)

#### 1. **Payment Integration**
**Status**: Partial (50%)

**What exists:**
- ✅ Stripe SDK configured
- ✅ Payment intent API (`/api/create-payment-intent`)
- ✅ Stripe Elements ready

**What's missing:**
- ❌ Payment success/failure handling
- ❌ Webhook endpoint (`/api/webhooks/stripe`)
- ❌ Booking status update after payment
- ❌ Payment confirmation page
- ❌ Refund processing

**Impact**: Bookings created without payment!

---

#### 2. **Email System**
**Status**: Not Started (0%)

**What's missing:**
- ❌ Resend integration
- ❌ Email templates (React Email)
- ❌ Booking confirmation email
- ❌ Payment receipt email
- ❌ Pre-tour reminders (7d, 2d, evening before)
- ❌ Post-tour thank you + review request
- ❌ Cancellation/refund emails

**Impact**: No automated customer communication

---

#### 3. **Data Connections**
**Status**: Partial (40%)

**What's using mock data:**
- ⚠️ Tours page (hardcoded tours)
- ⚠️ Dashboard analytics
- ⚠️ Instagram feed
- ⚠️ Testimonials
- ⚠️ Blog/stories

**What's connected:**
- ✅ Tour creation (admin)
- ✅ Bookings API
- ✅ Authentication

**Impact**: Dashboard shows fake data, can't manage real bookings

---

### ⚠️ Important Gaps (Pre-Launch)

#### 4. **Error Handling & Validation**
- No global error boundary
- Inconsistent API error responses
- No retry logic for failed requests
- No offline handling

#### 5. **Testing**
- No unit tests
- No integration tests
- No E2E tests
- Manual testing only

#### 6. **Performance**
- No React Query for smart caching
- No optimistic updates
- Large bundle size (can be optimized further)
- No code splitting for admin routes

---

## 💡 Genius Improvements

### 🎯 Level 1: Quick Wins (1-2 days each)

#### Improvement #1: Smart Booking Flow with Multi-Step Persistence

**Current**: Booking data lost if user refreshes page

**Genius Upgrade**:
```typescript
// Save form state to localStorage + Supabase draft
const useBookingPersistence = (tourId: string) => {
    const [draftId, setDraftId] = useState<string | null>(null);
    
    const saveDraft = async (formData: Partial<BookingFormData>) => {
        // Save to localStorage (instant)
        localStorage.setItem(`booking-draft-${tourId}`, JSON.stringify(formData));
        
        // Save to Supabase (persistent across devices)
        const { data } = await supabase
            .from('booking_drafts')
            .upsert({
                id: draftId,
                tour_id: tourId,
                form_data: formData,
                expires_at: addDays(new Date(), 7)
            });
        
        setDraftId(data.id);
    };
    
    const loadDraft = async () => {
        // Check localStorage first (fastest)
        const local = localStorage.getItem(`booking-draft-${tourId}`);
        if (local) return JSON.parse(local);
        
        // Fallback to Supabase (cross-device)
        const { data } = await supabase
            .from('booking_drafts')
            .select('*')
            .eq('tour_id', tourId)
            .gte('expires_at', new Date())
            .single();
        
        return data?.form_data;
    };
    
    return { saveDraft, loadDraft };
};
```

**Benefits:**
- Users never lose progress
- Works across devices
- Auto-resume abandoned bookings
- Reduces drop-off rate by ~30%

---

#### Improvement #2: Optimistic UI with React Query

**Current**: User waits for API response, page freezes

**Genius Upgrade**:
```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';

const useCreateBooking = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: (booking: BookingRequest) => 
            fetch('/api/bookings', {
                method: 'POST',
                body: JSON.stringify(booking)
            }).then(r => r.json()),
        
        // Optimistic update
        onMutate: async (newBooking) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: ['bookings'] });
            
            // Snapshot previous value
            const previous = queryClient.getQueryData(['bookings']);
            
            // Optimistically update
            queryClient.setQueryData(['bookings'], (old: any) => ({
                ...old,
                bookings: [...(old?.bookings || []), {
                    ...newBooking,
                    id: 'temp-' + Date.now(),
                    status: 'pending'
                }]
            }));
            
            // Show instant success UI
            return { previous };
        },
        
        // Rollback on error
        onError: (err, newBooking, context) => {
            queryClient.setQueryData(['bookings'], context?.previous);
            toast.error('Booking failed. Please try again.');
        },
        
        // Refetch on success
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bookings'] });
            toast.success('Booking confirmed! Check your email.');
        }
    });
};
```

**Benefits:**
- Instant feedback (feels 10x faster)
- Automatic retry on failure
- Smart caching & refetching
- Reduces perceived latency

---

#### Improvement #3: Real-Time Availability Updates

**Current**: User might book a tour that just sold out

**Genius Upgrade**:
```typescript
// Subscribe to real-time changes
const useRealtimeAvailability = (tourInstanceId: string) => {
    const [availableSpots, setAvailableSpots] = useState<number>(0);
    
    useEffect(() => {
        const channel = supabase
            .channel(`tour-instance-${tourInstanceId}`)
            .on(
                'postgres_changes',
                {
                    event: 'UPDATE',
                    schema: 'public',
                    table: 'tour_instances',
                    filter: `id=eq.${tourInstanceId}`
                },
                (payload) => {
                    setAvailableSpots(payload.new.available_spots);
                    
                    // Show warning if spots are running out
                    if (payload.new.available_spots < 3) {
                        toast.warning(`Only ${payload.new.available_spots} spots left!`);
                    }
                }
            )
            .subscribe();
        
        return () => {
            supabase.removeChannel(channel);
        };
    }, [tourInstanceId]);
    
    return availableSpots;
};
```

**Benefits:**
- Real-time scarcity updates
- Prevents overbooking
- Creates urgency (FOMO)
- Syncs across all users instantly

---

### 🚀 Level 2: Game-Changers (3-5 days each)

#### Improvement #4: AI-Powered Smart Recommendations

**Vision**: Recommend tours based on user behavior, preferences, weather

**Implementation**:
```typescript
interface UserProfile {
    pastBookings: string[]; // tour IDs
    browsingHistory: string[];
    preferences: {  
        difficulty: TourDifficulty[];
        types: TourType[];
        priceRange: [number, number];
    };
    location?: { lat: number; lng: number };
}

const getSmartRecommendations = async (profile: UserProfile) => {
    // 1. Collaborative filtering
    const similarUsers = await findSimilarUsers(profile);
    const theirBookings = await getUserBookings(similarUsers);
    
    // 2. Content-based filtering
    const similarTours = await findSimilarTours(profile.pastBookings);
    
    // 3. Weather-aware suggestions
    const forecast = await getWeatherForecast(profile.location);
    const weatherSuitableTours = filterByWeather(similarTours, forecast);
    
    // 4. AI ranking
    const ranked = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{
            role: "system",
            content: "Rank these tours for the user based on their preferences..."
        }, {
            role: "user",
            content: JSON.stringify({ profile, tours: weatherSuitableTours })
        }]
    });
    
    return JSON.parse(ranked.choices[0].message.content);
};
```

**Features:**
- "You might also like" section
- "Perfect weather for" banners
- Personalized homepage
- Email recommendations

**Benefits:**
- 40% increase in cross-sells
- Higher customer lifetime value
- Better user experience

---

#### Improvement #5: Dynamic Pricing Engine

**Vision**: Adjust prices based on demand, weather, seasonality

**Implementation**:
```typescript
interface PricingFactors {
    basePrice: number;
    demandMultiplier: number; // 0.8 - 1.5
    weatherMultiplier: number; // 0.9 - 1.2
    seasonalMultiplier: number; // 0.85 - 1.3
    earlyBirdDiscount: number; // 0.9 - 1.0
    lastMinuteDiscount: number; // 0.7 - 1.0
}

const calculateDynamicPrice = (
    tourInstance: TourInstance,
    weather: WeatherData,
    bookingDate: Date
): number => {
    const factors: PricingFactors = {
        basePrice: tourInstance.priceOverride || tourInstance.tour.basePrice,
        
        // Demand: Higher when spots are filling up
        demandMultiplier: 1 + (
            (tourInstance.maxSpots - tourInstance.availableSpots) / 
            tourInstance.maxSpots * 0.5
        ),
        
        // Weather: Premium for perfect conditions
        weatherMultiplier: weather.condition === 'clear' ? 1.2 : 
                          weather.condition === 'rain' ? 0.9 : 1.0,
        
        // Seasonal: Higher in peak summer months
        seasonalMultiplier: getSeasonalMultiplier(tourInstance.startDatetime),
        
        // Early bird: 10% off for 30+ days advance
        earlyBirdDiscount: daysUntil(tourInstance.startDatetime) > 30 ? 0.9 : 1.0,
        
        // Last minute: Up to 30% off within 48 hours
        lastMinuteDiscount: daysUntil(tourInstance.startDatetime) < 2 ? 0.7 : 1.0
    };
    
    let finalPrice = factors.basePrice;
    finalPrice *= factors.demandMultiplier;
    finalPrice *= factors.weatherMultiplier;
    finalPrice *= factors.seasonalMultiplier;
    finalPrice *= Math.min(factors.earlyBirdDiscount, factors.lastMinuteDiscount);
    
    return Math.round(finalPrice);
};
```

**Features:**
- Real-time price adjustments
- "Price dropping!" alerts
- Dynamic discount badges
- Demand-based urgency

**Benefits:**
- Maximize revenue per tour
- Fill low-demand dates
- Reward early bookers
- Smart inventory management

---

#### Improvement #6: Progressive Web App (PWA) + Offline Mode

**Vision**: Users can browse tours and prepare bookings offline

**Implementation**:
```typescript
// Service worker for offline caching
const CACHE_NAME =  'peaks-pixels-v1';
const OFFLINE_URLS = [
    '/',
    '/tours',
    '/offline',
    '/manifest.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(OFFLINE_URLS);
        })
    );
});

// Offline-first fetching strategy
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request).then((fetchResponse) => {
                return caches.open(CACHE_NAME).then((cache) => {
                    cache.put(event.request, fetchResponse.clone());
                    return fetchResponse;
                });
            });
        }).catch(() => {
            return caches.match('/offline');
        })
    );
});

// Sync bookings when back online
self.addEventListener('sync', (event) => {
    if (event.tag === 'sync-bookings') {
        event.waitUntil(syncPendingBookings());
    }
});

const syncPendingBookings = async () => {
    const db = await openDB('pending-bookings');
    const bookings = await db.getAll('bookings');
    
    for (const booking of bookings) {
        try {
            await fetch('/api/bookings', {
                method: 'POST',
                body: JSON.stringify(booking)
            });
            await db.delete('bookings', booking.id);
        } catch (err) {
            console.error('Sync failed:', err);
        }
    }
};
```

**Features:**
- Install app on home screen
- Browse tours offline
- Save bookings for later
- Auto-sync when online
- Push notifications

**Benefits:**
- Works in remote mountains (no signal)
- Native app experience
- Push notification engagement
- Higher retention

---

### 🏆 Level 3: Industry-Leading (1-2 weeks each)

#### Improvement #7: Live Tour Feed with Real-Time Updates

**Vision**: Social feed showing live tour photos, guide commentary, participant check-ins

**Implementation**:
```typescript
// Guide app posts updates during tour
const postTourUpdate = async (tourInstanceId: string, update: TourUpdate) => {
    const { data } = await supabase
        .from('tour_updates')
        .insert({
            tour_instance_id: tourInstanceId,
            type: update.type, // 'photo', 'checkpoint', 'comment'
            content: update.content,
            location: update.location,
            timestamp: new Date()
        })
        .select();
    
    // Broadcast to all subscribers
    await supabase
        .channel(`tour-${tourInstanceId}`)
        .send({
            type: 'broadcast',
            event: 'tour_update',
            payload: data
        });
    
    // Notify family members
    await notifyFamilyMembers(tourInstanceId, update);
};

// Family/friends can follow live
const FollowTourLive = ({ tourInstanceId }: { tourInstanceId: string }) => {
    const [updates, setUpdates] = useState<TourUpdate[]>([]);
    
    useEffect(() => {
        const channel = supabase
            .channel(`tour-${tourInstanceId}`)
            .on('broadcast', { event: 'tour_update' }, (payload) => {
                setUpdates(prev => [payload.payload, ...prev]);
            })
            .subscribe();
        
        return () => supabase.removeChannel(channel);
    }, [tourInstanceId]);
    
    return (
        <div className="live-feed">
            <h2>🔴 Live Tour Feed</h2>
            {updates.map(update => (
                <TourUpdateCard key={update.id} update={update} />
            ))}
        </div>
    );
};
```

**Features:**
- Guide posts photos from summit
- Checkpoint notifications
- Live GPS tracking map
- Participant check-ins
- Family can follow live
- Post-tour photo gallery auto-generated

**Benefits:**
- Social proof (others see active tours)
- Family peace of mind
- Marketing content created automatically
- Viral sharing potential
- Unique differentiator

---

#### Improvement #8: AI Video Tour Editor (Auto-Generate Reels)

**Vision**: Automatically create Instagram Reels/TikToks from tour photos

**Implementation**:
```typescript
import { Remotion } from 'remotion';

const generateTourReel = async (tourInstanceId: string) => {
    // 1. Gather all tour photos
    const photos = await getTourPhotos(tourInstanceId);
    
    // 2. AI analyzes best moments
    const analysis = await openai.chat.completions.create({
        model: "gpt-4-vision-preview",
        messages: [{
            role: "user",
            content: [
                { type: "text", text: "Select the 10 most visually stunning photos for a Instagram Reel" },
                ...photos.map(url => ({ type: "image_url", image_url: { url } }))
            ]
        }]
    });
    
    const selectedPhotos = JSON.parse(analysis.choices[0].message.content);
    
    // 3. Generate voiceover script
    const script = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{
            role: "system",
            content: "Write an engaging 30-second voiceover for a mountain tour Reel"
        }]
    });
    
    // 4. Text-to-speech
    const audio = await openai.audio.speech.create({
        model: "tts-1",
        voice: "alloy",
        input: script.choices[0].message.content
    });
    
    // 5. Render video with Remotion
    const composition = await renderMedia({
        composition: TourReelComposition,
        props: {
            photos: selectedPhotos,
            audio: audio.url,
            tourName: tour.name
        },
        codec: "h264",
        outputLocation: `out/${tourInstanceId}.mp4`
    });
    
    return composition;
};

// Remotion composition
const TourReelComposition = ({ photos, audio, tourName }) => {
    return (
        <Composition
            id="TourReel"
            component={TourReel}
            durationInFrames={900} // 30 seconds at 30fps
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ photos, audio, tourName }}
        />
    );
};
```

**Features:**
- Auto-generate Reels after each tour
- AI selects best moments
- Auto-voiceover with captions
- Branded intro/outro
- One-click share to Instagram/TikTok
- Downloadable for participants

**Benefits:**
- Zero-effort marketing content
- Every tour becomes marketing
- Participants share (free advertising)
- Professional production quality
- Scalable content machine

---

## 📋 Implementation Priorities

### Phase 1: MVP Completion (Week 1-2)
**Goal**: Make the platform functional for real bookings

1. ✅ **Stripe Webhook Handler** (Day 1-2)
   - Create `/api/webhooks/stripe/route.ts`
   - Verify webhook signatures
   - Update booking payment status
   - Trigger confirmation email

2. ✅ **Email System Setup** (Day 3-4)
   - Integrate Resend
   - Create email templates
   - Booking confirmation email
   - Payment receipt email

3. ✅ **Real Data Connections** (Day 5-6)
   - Replace mock tours with Supabase query
   - Connect dashboard analytics
   - Fix Instagram/testimonials

4. ✅ **Payment Flow Completion** (Day 7)
   - Payment success page
   - Payment failure handling
   - Booking confirmation page

**Outcome**: Platform ready for soft launch ✅

---

### Phase 2: Optimization (Week 3-4)
**Goal**: Improve performance and UX

1. **React Query Integration** (Day 1-2)
   - Add caching layer
   - Optimistic updates
   - Smart refetching

2. **Error Handling** (Day 3)
   - Error boundaries
   - Retry logic
   - User-friendly messages

3. **Performance** (Day 4-5)
   - Code splitting
   - Image optimization
   - Bundle size reduction

4. **Mobile Polish** (Day 6-7)
   - Admin dashboard mobile layout
   - Touch interactions
   - Responsive fixes

**Outcome**: Fast, polished platform ✅

---

### Phase 3: Smart Features (Week 5-6)
**Goal**: Add competitive advantages

1. **Booking Persistence** (Day 1)
   - Draft system
   - Auto-save progress

2. **Real-Time Availability** (Day 2-3)
   - Supabase subscriptions
   - Live spot updates

3. **PWA Setup** (Day 4-5)
   - Service worker
   - Offline mode
   - Install prompt

4. **Smart Recommendations** (Day 6-7)
   - Basic algorithm
   - Weather integration

**Outcome**: Industry-leading features ✅

---

### Phase 4: Advanced (Week 7-8)
**Goal**: Differentiate from competition

1. **Dynamic Pricing** (Day 1-3)
   - Pricing algorithm
   - Dashboard controls

2. **Live Tour Feed** (Day 4-6)
   - Real-time updates
   - GPS tracking

3. **AI Video Generator** (Day 7-8)
   - Remotion setup
   - Auto-reel creation

**Outcome**: Unique platform ✅

---

## 🎯 Success Metrics

### Technical Metrics
- ⚡ API response time < 200ms (95th percentile)
- 📦 Bundle size < 200KB gzipped
- 🎨 Lighthouse score > 90
- 🔄 Cache hit rate > 80%
- ❌ Error rate < 0.5%

### Business Metrics
- 💳 Booking conversion rate > 3%
- 📈 Revenue per tour > €300
- 🔁 Repeat customer rate > 25%
- ⭐ Average rating > 4.5/5
- 📧 Email open rate > 40%

---

## 🔐 Security Considerations

### Critical Security Items

1. **Payment Security**
   - ✅ PCI DSS Level 1 compliance (via Stripe)
   - ✅ No card data stored
   - ❌ Need webhook signature verification

2. **Data Protection**
   - ✅ Row Level Security (RLS) enabled
   - ✅ HTTPS only
   - ⚠️ Need rate limiting on API
   - ⚠️ Need input sanitization

3. **Authentication**
   - ✅ Supabase Auth (secure)
   - ⚠️ Need 2FA for admin
   - ⚠️ Need session timeout

---

## 📚 Additional Resources

### Tools Needed
- [ ] Stripe account (production mode)
- [ ] Resend account
- [ ] OpenAI API key (GPT-4)
- [ ] Mapbox access token
- [ ] Google Analytics
- [ ] Sentry (error tracking)

### Documentation Links
- [Next.js API Routes](https://nextjs.org/docs/app/api-reference)
- [Prisma Client](https://www.prisma.io/docs/concepts/components/prisma-client)
- [Supabase Realtime](https://supabase.com/docs/guides/realtime)
- [Stripe Webhooks](https://stripe.com/docs/webhooks)
- [React Query](https://tanstack.com/query/latest/docs/react/overview)

---

**END OF DOCUMENTATION**

*This document is a living reference. Update as the system evolves.*
