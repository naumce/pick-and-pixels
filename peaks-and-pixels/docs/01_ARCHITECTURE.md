# 🏗️ System Architecture

**Complete architectural overview of Peaks & Pixels platform**

---

## 📐 Architecture Overview

Peaks & Pixels follows a **modern serverless architecture** with clear separation of concerns:

```
┌────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                             │
│  Browser (React/Next.js)                                        │
│  ├─ Public Pages (SSR)                                          │
│  ├─ Admin Portal (CSR)                                          │
│  └─ Live Feed (CSR with Realtime)                              │
└────────────────────────────────────────────────────────────────┘
                             ↕ HTTP/HTTPS
┌────────────────────────────────────────────────────────────────┐
│                     APPLICATION LAYER                           │
│  Next.js 14 (App Router)                                        │
│  ├─ Server Components (RSC)                                     │
│  ├─ Client Components (Hydration)                               │
│  ├─ API Routes (Serverless Functions)                           │
│  └─ Middleware (Auth, Redirects)                                │
└────────────────────────────────────────────────────────────────┘
                             ↕ REST API
┌────────────────────────────────────────────────────────────────┐
│                       BUSINESS LOGIC LAYER                      │
│  API Routes + Service Functions                                 │
│  ├─ Tour Management                                             │
│  ├─ Booking System                                              │
│  ├─ Content Management                                          │
│  ├─ AI Processing                                               │
│  └─ Payment Processing                                          │
└────────────────────────────────────────────────────────────────┘
                             ↕ SQL/REST
┌────────────────────────────────────────────────────────────────┐
│                         DATA LAYER                              │
│  Supabase (PostgreSQL + Storage + Auth)                        │
│  ├─ Relational Database (Tours, Bookings, etc.)                │
│  ├─ File Storage (Images, Videos)                              │
│  ├─ Real-time Subscriptions                                    │
│  └─ Row-Level Security (RLS)                                   │
└────────────────────────────────────────────────────────────────┘
                             ↕ External APIs
┌────────────────────────────────────────────────────────────────┐
│                      EXTERNAL SERVICES                          │
│  ├─ OpenAI (AI analysis, captions)                             │
│  ├─ Stripe (Payments)                                           │
│  ├─ Resend (Emails)                                             │
│  ├─ Unsplash (Image CDN)                                        │
│  └─ MapLibre (Maps)                                             │
└────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Layered Architecture

### **1. Presentation Layer** (Frontend)

**Technology**: Next.js 14 (App Router) + React Server Components

```
src/app/
├── (public)/              # Public-facing pages
│   ├── page.tsx           # Homepage (SSR)
│   ├── tours/             # Tour listing & detail (SSR)
│   ├── feed/              # Live feed (CSR)
│   └── stories/           # Stories view (CSR)
│
├── admin/                 # Protected admin routes
│   ├── layout.tsx         # Admin shell with nav
│   ├── tours/             # Tour management
│   ├── bookings/          # Booking management
│   ├── content/           # Content CMS
│   └── analytics/         # Analytics dashboard
│
└── api/                   # API routes (serverless)
    ├── tours/             # Tour APIs
    ├── bookings/          # Booking APIs
    ├── content/           # Content APIs
    └── ai/                # AI processing APIs
```

**Key Patterns**:
- **SSR (Server-Side Rendering)**: Public pages for SEO
- **CSR (Client-Side Rendering)**: Admin & interactive features
- **ISR (Incremental Static Regeneration)**: Tour pages with revalidation
- **Streaming**: Large data loads with Suspense boundaries

---

### **2. API Layer** (Backend Logic)

**Technology**: Next.js API Routes (Serverless Functions)

```
/api/
├── tours/
│   ├── route.ts                    # GET all tours
│   ├── [slug]/route.ts             # GET tour by slug
│   └── [slug]/route/route.ts       # GET tour route data
│
├── admin/
│   ├── tours/route.ts              # POST/GET admin tours
│   ├── tours/[id]/route.ts         # PATCH/DELETE tour
│   └── bookings/route.ts           # Manage bookings
│
├── content/
│   ├── posts/route.ts              # GET/POST feed posts
│   ├── posts/[id]/like/route.ts    # POST like
│   └── live/route.ts               # GET live tour data
│
├── ai/
│   ├── analyze-photo/route.ts      # POST analyze image
│   └── generate-caption/route.ts   # POST generate text
│
└── bookings/
    └── route.ts                    # POST create booking
```

**Communication Patterns**:
- **REST API**: Standard HTTP methods (GET, POST, PATCH, DELETE)
- **JSON Payloads**: All requests/responses use JSON
- **Status Codes**: Standard HTTP codes (200, 400, 500, etc.)
- **Error Handling**: Centralized try/catch with detailed errors

**Authentication Flow**:
```
Client Request
    ↓
Middleware checks auth
    ↓
Supabase validates session
    ↓
API executes if authorized
    ↓
Response with data
```

---

### **3. Data Access Layer**

**Technology**: Supabase Client + SQL Queries

```typescript
// Pattern: Repository-like functions
export async function getTours(filters: TourFilters) {
  const { data, error } = await supabase
    .from('tours')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });
    
  if (error) throw error;
  return data;
}
```

**Connection Types**:
- **supabase** (client): For client-side, respects RLS
- **supabaseAdmin** (service role): For server-side, bypasses RLS

**Key Features**:
- **Connection Pooling**: Prevents connection exhaustion
- **Row-Level Security**: Database-level auth
- **Real-time Subscriptions**: Live updates for feed
- **Storage**: File uploads with signed URLs

---

## 🔄 Data Flow Patterns

### **Pattern 1: Server-Side Data Fetching (SSR)**

Used for: Public pages, SEO-critical content

```
User requests /tours
    ↓
Next.js Server Component runs
    ↓
Fetches data from Supabase
    ↓
Renders HTML server-side
    ↓
Sends complete HTML to browser
    ↓
Client hydrates for interactivity
```

**Example**:
```typescript
// app/tours/page.tsx (Server Component)
export default async function ToursPage() {
  // Runs on server
  const tours = await supabase
    .from('tours')
    .select('*')
    .eq('is_active', true);
    
  return <ToursList tours={tours.data} />;
}
```

---

### **Pattern 2: Client-Side Data Fetching (CSR)**

Used for: Admin pages, dynamic content

```
User clicks "Load More"
    ↓
Client makes fetch() to /api/tours
    ↓
API route queries Supabase
    ↓
Returns JSON data
    ↓
Client updates UI (React state)
```

**Example**:
```typescript
// Client Component
const [tours, setTours] = useState([]);

useEffect(() => {
  fetch('/api/admin/tours')
    .then(res => res.json())
    .then(data => setTours(data));
}, []);
```

---

### **Pattern 3: Real-time Updates**

Used for: Live feed, booking notifications

```
Client subscribes to Supabase channel
    ↓
Another user creates post
    ↓
Database triggers insert
    ↓
Supabase broadcasts to all subscribers
    ↓
Client receives update via WebSocket
    ↓
UI updates automatically
```

**Example**:
```typescript
supabase
  .channel('posts')
  .on('postgres_changes', 
    { event: 'INSERT', schema: 'public', table: 'posts' },
    (payload) => {
      // Add new post to feed
      setPosts(prev => [payload.new, ...prev]);
    }
  )
  .subscribe();
```

---

## 🔐 Security Architecture

### **Authentication Flow**

```
┌────────────┐     ┌────────────┐     ┌────────────┐
│   Client   │────▶│  Supabase  │────▶│    JWT     │
│  (Login)   │     │    Auth    │     │   Token    │
└────────────┘     └────────────┘     └────────────┘
                                             │
                                             ▼
                                      ┌────────────┐
                                      │  Cookies   │
                                      │  (httpOnly)│
                                      └────────────┘
```

**Security Layers**:
1. **Supabase Auth**: Handles login, signup, sessions
2. **JWT Tokens**: Secure, signed tokens with expiry
3. **HTTP-only Cookies**: Prevents XSS attacks
4. **Row-Level Security**: Database-level permissions
5. **Middleware**: Route protection for admin pages

### **Row-Level Security (RLS) Examples**

```sql
-- Public can only see active tours
CREATE POLICY "Anyone can view active tours"
ON tours FOR SELECT
USING (is_active = true);

-- Only authenticated users can create bookings
CREATE POLICY "Authenticated users can book"
ON bookings FOR INSERT
WITH CHECK (auth.uid() IS NOT NULL);

-- Only admin can delete tours
CREATE POLICY "Only admin can delete"
ON tours FOR DELETE
USING (auth.jwt() ->> 'role' = 'admin');
```

---

## 📡 Communication Protocols

### **1. HTTP/REST API**

**Standard Endpoints**:
```
GET    /api/tours              # List tours
GET    /api/tours/[slug]       # Get single tour
POST   /api/bookings           # Create booking
PATCH  /api/admin/tours/[id]   # Update tour
DELETE /api/admin/tours/[id]   # Delete tour
```

**Request/Response Format**:
```typescript
// Request
POST /api/bookings
Content-Type: application/json

{
  "tourId": "uuid",
  "date": "2025-12-25",
  "participants": 2
}

// Response
{
  "success": true,
  "booking": {
    "id": "uuid",
    "reference": "BOOK-123",
    "status": "CONFIRMED"
  }
}
```

### **2. WebSocket (Real-time)**

**Used for**:
- Live feed updates
- Booking notifications
- Real-time analytics

```typescript
// Subscribe to live updates
const channel = supabase.channel('realtime:posts');

channel.on('INSERT', (payload) => {
  console.log('New post:', payload);
});

channel.subscribe();
```

### **3. Server-Sent Events (SSE)**

**Used for**:
- AI reel generation progress
- Long-running tasks

---

## 🎨 Component Architecture

### **Atomic Design Principles**

```
atoms/
├── Button.tsx           # Basic button
├── Input.tsx            # Form input
└── Badge.tsx            # Status badge

molecules/
├── TourCard.tsx         # Tour preview card
├── DatePicker.tsx       # Calendar picker
└── SearchBar.tsx        # Search with icon

organisms/
├── ToursList.tsx        # Grid of tour cards
├── BookingForm.tsx      # Multi-step form
└── AdminHeader.tsx      # Nav + user menu

templates/
├── TourDetailLayout.tsx # Tour page structure
└── AdminLayout.tsx      # Admin shell

pages/
├── ToursPage.tsx        # /tours route
└── TourDetailPage.tsx   # /tours/[slug] route
```

### **Component Communication**

**Props Down, Events Up**:
```typescript
<ToursList 
  tours={tours}                    // Props down
  onFavorite={(id) => {...}}       // Events up
/>
```

**Context for Global State**:
```typescript
<ThemeProvider>
  <CartProvider>
    <App />
  </CartProvider>
</ThemeProvider>
```

---

## 🗄️ Database Architecture

**See [Database Schema](./03_DATABASE_SCHEMA.md) for full details**

**Key Tables**:
- `tours` - Tour definitions
- `tour_instances` - Scheduled dates
- `bookings` - Customer reservations
- `posts` - Feed content
- `media` - Images/videos
- `reels` - Generated videos

**Relationships**:
```
tours (1) ─→ (N) tour_instances
tour_instances (1) ─→ (N) bookings
bookings (N) ─→ (1) customers
tours (1) ─→ (N) posts
posts (1) ─→ (N) media
```

---

## 🚀 Deployment Architecture

**Recommended Stack**:
```
┌─────────────┐
│   Vercel    │  ← Next.js hosting (serverless)
└─────────────┘
      │
      ↓
┌─────────────┐
│  Supabase   │  ← Database + Storage + Auth
└─────────────┘
      │
      ↓
┌─────────────┐
│  Cloudflare │  ← CDN (optional, for images)
└─────────────┘
```

**Environment-based Configuration**:
- **Development**: Local Next.js + Supabase
- **Staging**: Vercel preview + Supabase staging
- **Production**: Vercel production + Supabase production

---

## 📊 Performance Architecture

### **Caching Strategy**

```
Browser Cache (Client)
    ↓ (miss)
CDN Cache (Cloudflare/Vercel)
    ↓ (miss)
Next.js Cache (ISR)
    ↓ (miss)
Database Cache (Supabase)
    ↓ (miss)
Database (Source of Truth)
```

### **Optimization Techniques**
- **Image Optimization**: Next.js `<Image>` with CDN
- **Code Splitting**: Dynamic imports for large components
- **Connection Pooling**: Prevents DB connection exhaustion
- **Query Optimization**: Indexes on frequently queried columns
- **Lazy Loading**: Images and components load on scroll

---

## 🎯 Scalability Considerations

### **Current Limits (Free Tier)**
- Supabase: 500 MB DB, 5 GB bandwidth/month
- Vercel: 100 GB bandwidth/month
- Expected capacity: ~1,000 users/month

### **Scaling Path**
1. **Stage 1** (0-1K users): Current setup works
2. **Stage 2** (1K-10K): Upgrade to Supabase Pro ($25/mo)
3. **Stage 3** (10K-100K): Add Redis cache, CDN
4. **Stage 4** (100K+): Consider dedicated database, load balancing

---

## 🔍 Monitoring & Observability

**Logging**:
- Server logs: Vercel logs
- Database logs: Supabase logs
- Client errors: Browser console

**Recommended Additions**:
- **Sentry**: Error tracking
- **PostHog**: Analytics
- **Uptime Robot**: Monitoring

---

## 📚 Related Documentation

- [Tech Stack Details](./02_TECH_STACK.md)
- [Database Schema](./03_DATABASE_SCHEMA.md)
- [API Reference](./04_API_REFERENCE.md)
- [Performance Guide](./10_PERFORMANCE.md)

---

**Last Updated**: December 2025  
**Architecture Version**: 1.0

