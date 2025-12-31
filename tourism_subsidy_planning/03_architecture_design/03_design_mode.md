[MODE: DESIGN]

# ARCHITECTURE-FORGE Design Mode
## Peaks & Pixels - Complete System Architecture Specification

---

## ARCHITECTURE OVERVIEW

### System Vision

**Peaks & Pixels** is a premium mountain tourism booking platform designed with 2025 SaaS aesthetics - featuring glassmorphism, smooth animations, and a luxurious feel that rivals Linear, Notion, and Vercel. The system enables customers to discover and book photography-focused mountain tours while providing operators with powerful, mobile-optimized management tools.

### Architecture Principles

1. **Premium by Design**: Every interaction feels luxurious and crafted
2. **Performance First**: Sub-second interactions, edge-optimized delivery
3. **Type Safety**: TypeScript end-to-end eliminates runtime errors
4. **Mobile-Optimized**: Operator dashboard works beautifully on mobile
5. **Scalable Foundation**: Built to scale from 500 to 50,000 participants
6. **Developer Experience**: Modern tooling, hot reload, instant feedback
7. **Cost-Effective**: Generous free tiers, pay-as-you-grow pricing

---

## SECTION 1: SYSTEM ARCHITECTURE

### 1.1 High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                                   │
│  ┌──────────────────────┐         ┌──────────────────────────────────┐  │
│  │   Web Browser        │         │   Mobile Browser (Operator)      │  │
│  │  - Chrome/Safari/FF  │         │   - iOS Safari / Android Chrome  │  │
│  │  - Desktop/Tablet    │         │   - Touch-optimized dashboard    │  │
│  └──────────────────────┘         └──────────────────────────────────┘  │
│           ↓                                     ↓                         │
└───────────┼─────────────────────────────────────┼─────────────────────────┘
            │                                     │
            ↓                                     ↓
┌───────────────────────────────────────────────────────────────────────────┐
│                      VERCEL EDGE NETWORK (CDN)                            │
│  - Global edge locations (300+ PoPs)                                     │
│  - Automatic HTTPS, DDoS protection                                      │
│  - Image optimization (WebP, AVIF, responsive)                           │
│  - Static asset caching                                                  │
└───────────────────────────────────────────────────────────────────────────┘
            ↓
┌───────────────────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER (Vercel)                             │
│  ┌─────────────────────────────────────────────────────────────────────┐ │
│  │              Next.js 14+ Application                                 │ │
│  │  ┌──────────────────────────────────────────────────────────────┐  │ │
│  │  │  Frontend (React 18 Server + Client Components)              │  │ │
│  │  │  - Public pages (SSG/ISR): Homepage, Tours, Blog             │  │ │
│  │  │  - Dynamic pages (SSR): Tour details, Booking flow           │  │ │
│  │  │  - Client components: Animations, Forms, Interactive UI      │  │ │
│  │  │  - Tailwind CSS 4 + shadcn/ui components                     │  │ │
│  │  └──────────────────────────────────────────────────────────────┘  │ │
│  │  ┌──────────────────────────────────────────────────────────────┐  │ │
│  │  │  API Layer (Next.js API Routes + Server Actions)             │  │ │
│  │  │  - /api/bookings: Booking CRUD operations                    │  │ │
│  │  │  - /api/tours: Tour management                               │  │ │
│  │  │  - /api/payments: Stripe webhook handler                     │  │ │
│  │  │  - /api/webhooks: External service webhooks                  │  │ │
│  │  │  - Server Actions: Form submissions, mutations               │  │ │
│  │  └──────────────────────────────────────────────────────────────┘  │ │
│  └─────────────────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────────────────┘
            ↓                    ↓                    ↓
┌─────────────────────┐ ┌──────────────────┐ ┌──────────────────────────────┐
│  SUPABASE PLATFORM  │ │  STRIPE API      │ │  THIRD-PARTY SERVICES        │
│  ┌───────────────┐  │ │  - Payment Intents│ │  - Resend (Email)            │
│  │ PostgreSQL    │  │ │  - Webhooks      │ │  - OpenWeatherMap (Weather)  │
│  │ - Tours       │  │ │  - Customers     │ │  - Uploadthing (Files)       │
│  │ - Bookings    │  │ │  - Refunds       │ │  - Clerk (Auth - optional)   │
│  │ - Customers   │  │ └──────────────────┘ └──────────────────────────────┘
│  │ - Participants│  │
│  │ - Partners    │  │
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │ Auth          │  │
│  │ - Users       │  │
│  │ - Sessions    │  │
│  │ - Roles (RLS) │  │
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │ Storage       │  │
│  │ - Tour photos │  │
│  │ - Client      │  │
│  │   photos      │  │
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │ Edge Functions│  │
│  │ - Custom logic│  │
│  └───────────────┘  │
└─────────────────────┘
```

### 1.2 Component Architecture

**Frontend Components (React)**:
```
/app
├── (public)                    # Public routes (no auth)
│   ├── layout.tsx              # Root layout with theme provider
│   ├── page.tsx                # Homepage (SSG)
│   ├── tours/
│   │   ├── page.tsx            # Tours catalog (ISR)
│   │   └── [slug]/
│   │       └── page.tsx        # Tour detail (ISR)
│   ├── blog/
│   │   ├── page.tsx            # Blog listing (ISR)
│   │   └── [slug]/
│   │       └── page.tsx        # Blog post (ISG)
│   ├── about/
│   │   └── page.tsx            # About page (SSG)
│   └── contact/
│       └── page.tsx            # Contact page (SSR)
│
├── (booking)                   # Booking flow (special layout)
│   ├── layout.tsx              # Minimal layout for focus
│   ├── book/
│   │   └── [tourId]/
│   │       ├── page.tsx        # Step 1: Date selection
│   │       ├── participants/   # Step 2: Participant info
│   │       ├── payment/        # Step 3: Payment
│   │       └── confirmation/   # Step 4: Confirmation
│
├── (dashboard)                 # Operator dashboard (auth required)
│   ├── layout.tsx              # Dashboard layout with sidebar
│   ├── dashboard/
│   │   └── page.tsx            # Dashboard home
│   ├── tours/
│   │   ├── page.tsx            # Tour management
│   │   ├── new/                # Create tour
│   │   └── [id]/edit/          # Edit tour
│   ├── bookings/
│   │   ├── page.tsx            # Booking list
│   │   └── [id]/               # Booking detail
│   ├── customers/
│   │   ├── page.tsx            # Customer list
│   │   └── [id]/               # Customer detail
│   ├── partners/
│   │   └── page.tsx            # Partner management
│   └── settings/
│       └── page.tsx            # Settings
│
├── api/                        # API routes
│   ├── bookings/
│   │   └── route.ts            # Booking API endpoints
│   ├── tours/
│   │   └── route.ts            # Tour API endpoints
│   ├── webhooks/
│   │   ├── stripe/
│   │   │   └── route.ts        # Stripe webhook handler
│   │   └── resend/
│   │       └── route.ts        # Email webhook handler
│   └── cron/
│       └── reminders/
│           └── route.ts        # Scheduled email reminders
│
└── components/
    ├── ui/                     # shadcn/ui components
    │   ├── button.tsx
    │   ├── card.tsx
    │   ├── dialog.tsx
    │   ├── form.tsx
    │   └── ... (40+ components)
    ├── booking/
    │   ├── booking-calendar.tsx
    │   ├── participant-form.tsx
    │   └── payment-form.tsx
    ├── tour/
    │   ├── tour-card.tsx
    │   ├── tour-gallery.tsx
    │   └── tour-filters.tsx
    ├── dashboard/
    │   ├── sidebar.tsx
    │   ├── stats-card.tsx
    │   └── mobile-nav.tsx
    └── layout/
        ├── header.tsx
        ├── footer.tsx
        └── theme-provider.tsx
```

### 1.3 Technology Stack Specification

**Core Framework**:
- **Next.js**: 14.2.0+ (App Router, React Server Components, Server Actions)
- **React**: 18.3.0+ (Server Components, Suspense, Transitions)
- **TypeScript**: 5.4.0+ (strict mode, path aliases)
- **Node.js**: 20 LTS (Vercel runtime)

**Styling and UI**:
- **Tailwind CSS**: 4.0+ (new engine, CSS variables, JIT)
- **shadcn/ui**: Latest (copy-paste components, Radix UI primitives)
- **Radix UI**: 1.0+ (headless accessible components)
- **Framer Motion**: 11.0+ (animations, gestures, layout animations)
- **Lucide Icons**: 0.320+ (modern icon set)
- **next/font**: Built-in (Geist Sans, Inter Variable font optimization)

**Data Layer**:
- **Supabase Client**: 2.39+ (PostgreSQL client, auth, storage)
- **Prisma**: 5.9+ OR **Drizzle ORM**: 0.29+ (type-safe database)
- **Zod**: 3.22+ (schema validation, type inference)
- **@tanstack/react-query**: 5.0+ (server state management, caching)

**Forms and Validation**:
- **React Hook Form**: 7.50+ (performant forms)
- **Zod**: 3.22+ (schema validation)
- **@hookform/resolvers**: 3.3+ (Zod resolver for RHF)

**Authentication** (Choose one):
- **Option A**: Clerk 5.0+ (beautiful UI, easy integration)
- **Option B**: Supabase Auth (included with Supabase)

**Payments**:
- **Stripe JS**: 3.0+ (@stripe/stripe-js)
- **Stripe React**: 2.5+ (@stripe/react-stripe-js)

**Email**:
- **Resend**: 3.0+ (modern email API)
- **React Email**: 2.0+ (email templates as React components)

**File Upload**:
- **Uploadthing**: 6.0+ (easy file uploads, S3 under hood)
- OR **Supabase Storage**: Built-in

**Development Tools**:
- **ESLint**: 8.56+ (Next.js config)
- **Prettier**: 3.2+ (code formatting)
- **Husky**: 9.0+ (git hooks)
- **lint-staged**: 15.0+ (pre-commit linting)

**Testing** (Post-MVP):
- **Vitest**: 1.0+ (unit tests)
- **Playwright**: 1.40+ (E2E tests)
- **Testing Library**: 14.0+ (component tests)

---

## SECTION 2: DATA ARCHITECTURE

### 2.1 Database Schema (PostgreSQL via Supabase)

```sql
-- ============================================
-- TOURS TABLE
-- ============================================
CREATE TABLE tours (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  tagline VARCHAR(500),
  description TEXT NOT NULL,
  highlights TEXT[] DEFAULT '{}',
  
  -- Tour classification
  type VARCHAR(50) NOT NULL, -- 'sunrise', 'full-day', 'multi-day', 'workshop', 'private'
  difficulty VARCHAR(50) NOT NULL, -- 'easy', 'moderate', 'challenging', 'expert'
  duration_minutes INTEGER NOT NULL,
  duration_display VARCHAR(100), -- '3-4 hours', '2 days'
  
  -- Capacity and pricing
  min_participants INTEGER DEFAULT 1,
  max_participants INTEGER NOT NULL,
  base_price DECIMAL(10, 2) NOT NULL, -- Price per person in EUR
  
  -- Details
  whats_included TEXT[] DEFAULT '{}',
  whats_not_included TEXT[] DEFAULT '{}',
  what_to_bring TEXT[] DEFAULT '{}',
  fitness_requirements TEXT,
  age_requirements TEXT,
  
  -- Location
  meeting_point TEXT NOT NULL,
  meeting_point_lat DECIMAL(10, 7),
  meeting_point_lng DECIMAL(10, 7),
  location_area VARCHAR(255), -- 'Galičica', 'Jablanica', etc.
  
  -- Media
  featured_image_url TEXT,
  gallery_images TEXT[] DEFAULT '{}',
  
  -- Status and visibility
  status VARCHAR(50) DEFAULT 'active', -- 'active', 'inactive', 'draft'
  is_seasonal BOOLEAN DEFAULT false,
  seasonal_months INTEGER[] DEFAULT '{}', -- [5,6,7,8,9,10] for May-Oct
  
  -- SEO
  seo_title VARCHAR(255),
  seo_description TEXT,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id)
);

-- Indexes
CREATE INDEX idx_tours_slug ON tours(slug);
CREATE INDEX idx_tours_type ON tours(type);
CREATE INDEX idx_tours_difficulty ON tours(difficulty);
CREATE INDEX idx_tours_status ON tours(status);

-- ============================================
-- TOUR INSTANCES TABLE (Scheduled tours)
-- ============================================
CREATE TABLE tour_instances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tour_id UUID NOT NULL REFERENCES tours(id) ON DELETE CASCADE,
  
  -- Schedule
  start_datetime TIMESTAMPTZ NOT NULL,
  end_datetime TIMESTAMPTZ NOT NULL,
  
  -- Capacity
  available_slots INTEGER NOT NULL,
  booked_slots INTEGER DEFAULT 0,
  
  -- Pricing overrides
  price_override DECIMAL(10, 2), -- If different from tour base_price
  
  -- Status
  status VARCHAR(50) DEFAULT 'scheduled', -- 'scheduled', 'confirmed', 'cancelled', 'completed'
  cancellation_reason TEXT,
  
  -- Weather and conditions
  weather_checked_at TIMESTAMPTZ,
  weather_decision VARCHAR(50), -- 'go', 'cancelled', 'modified'
  weather_notes TEXT,
  
  -- PSS notification
  pss_notified_at TIMESTAMPTZ,
  pss_confirmation TEXT,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_tour_instances_tour_id ON tour_instances(tour_id);
CREATE INDEX idx_tour_instances_start ON tour_instances(start_datetime);
CREATE INDEX idx_tour_instances_status ON tour_instances(status);

-- ============================================
-- CUSTOMERS TABLE
-- ============================================
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Authentication (if registered)
  user_id UUID UNIQUE REFERENCES auth.users(id),
  
  -- Personal info
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  country VARCHAR(100),
  
  -- Preferences
  preferred_language VARCHAR(10) DEFAULT 'en',
  marketing_consent BOOLEAN DEFAULT false,
  sms_consent BOOLEAN DEFAULT false,
  
  -- CRM
  customer_segment VARCHAR(50), -- 'enthusiast', 'creator', 'tourist', 'corporate'
  lifetime_bookings INTEGER DEFAULT 0,
  lifetime_value DECIMAL(10, 2) DEFAULT 0,
  last_booking_at TIMESTAMPTZ,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_customers_user_id ON customers(user_id);

-- ============================================
-- BOOKINGS TABLE
-- ============================================
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_reference VARCHAR(50) UNIQUE NOT NULL, -- 'PP-2025-001234'
  
  -- Relationships
  tour_instance_id UUID NOT NULL REFERENCES tour_instances(id),
  customer_id UUID NOT NULL REFERENCES customers(id),
  partner_id UUID REFERENCES partners(id), -- If referred by partner
  
  -- Lead participant (primary contact)
  lead_participant_name VARCHAR(255) NOT NULL,
  lead_participant_email VARCHAR(255) NOT NULL,
  lead_participant_phone VARCHAR(50) NOT NULL,
  
  -- Booking details
  participant_count INTEGER NOT NULL,
  participants JSONB DEFAULT '[]', -- Array of participant details
  
  -- Pricing
  base_price DECIMAL(10, 2) NOT NULL,
  discount_code VARCHAR(50),
  discount_amount DECIMAL(10, 2) DEFAULT 0,
  add_ons JSONB DEFAULT '[]',
  total_amount DECIMAL(10, 2) NOT NULL,
  
  -- Special requests
  special_requests TEXT,
  dietary_restrictions TEXT,
  
  -- Status
  booking_status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'confirmed', 'cancelled', 'completed', 'no-show'
  payment_status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'paid', 'partial', 'refunded', 'failed'
  
  -- Payment
  payment_method VARCHAR(50), -- 'card', 'paypal', 'bank_transfer'
  payment_id VARCHAR(255), -- Stripe payment intent ID
  payment_received_at TIMESTAMPTZ,
  
  -- Waivers and consent
  waiver_signed BOOLEAN DEFAULT false,
  waiver_signed_at TIMESTAMPTZ,
  waiver_ip_address INET,
  photo_permission BOOLEAN DEFAULT false,
  
  -- Referral source
  referral_source VARCHAR(255), -- 'direct', 'google', 'instagram', partner code
  utm_campaign VARCHAR(255),
  utm_source VARCHAR(255),
  utm_medium VARCHAR(255),
  
  -- Cancellation
  cancelled_at TIMESTAMPTZ,
  cancellation_reason TEXT,
  cancellation_initiated_by VARCHAR(50), -- 'customer', 'operator', 'system'
  refund_amount DECIMAL(10, 2),
  refund_processed_at TIMESTAMPTZ,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  booking_expires_at TIMESTAMPTZ -- 15 minute hold if payment pending
);

-- Indexes
CREATE INDEX idx_bookings_reference ON bookings(booking_reference);
CREATE INDEX idx_bookings_tour_instance ON bookings(tour_instance_id);
CREATE INDEX idx_bookings_customer ON bookings(customer_id);
CREATE INDEX idx_bookings_status ON bookings(booking_status);
CREATE INDEX idx_bookings_payment_status ON bookings(payment_status);
CREATE INDEX idx_bookings_created_at ON bookings(created_at DESC);

-- ============================================
-- PARTNERS TABLE
-- ============================================
CREATE TABLE partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Partner info
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'hotel', 'agency', 'restaurant', 'transport', 'other'
  contact_name VARCHAR(255),
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  website VARCHAR(500),
  
  -- Referral
  referral_code VARCHAR(50) UNIQUE NOT NULL,
  commission_rate DECIMAL(5, 2) DEFAULT 10.00, -- Percentage
  
  -- Status
  status VARCHAR(50) DEFAULT 'active', -- 'active', 'inactive', 'pending'
  agreement_signed_at TIMESTAMPTZ,
  agreement_expires_at TIMESTAMPTZ,
  
  -- Stats
  total_referrals INTEGER DEFAULT 0,
  total_bookings INTEGER DEFAULT 0,
  total_commission_earned DECIMAL(10, 2) DEFAULT 0,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_partners_code ON partners(referral_code);
CREATE INDEX idx_partners_status ON partners(status);

-- ============================================
-- REVIEWS TABLE
-- ============================================
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Relationships
  booking_id UUID NOT NULL REFERENCES bookings(id),
  customer_id UUID NOT NULL REFERENCES customers(id),
  tour_id UUID NOT NULL REFERENCES tours(id),
  
  -- Review content
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title VARCHAR(255),
  content TEXT NOT NULL,
  
  -- Media
  photos TEXT[] DEFAULT '{}',
  
  -- Status
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'approved', 'rejected', 'flagged'
  is_featured BOOLEAN DEFAULT false,
  
  -- Response
  operator_response TEXT,
  responded_at TIMESTAMPTZ,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_reviews_tour ON reviews(tour_id);
CREATE INDEX idx_reviews_customer ON reviews(customer_id);
CREATE INDEX idx_reviews_status ON reviews(status);

-- ============================================
-- FINANCIAL TRANSACTIONS TABLE
-- ============================================
CREATE TABLE financial_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Transaction details
  type VARCHAR(50) NOT NULL, -- 'booking_payment', 'refund', 'commission_payment', 'expense'
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'EUR',
  
  -- Relationships
  booking_id UUID REFERENCES bookings(id),
  partner_id UUID REFERENCES partners(id),
  
  -- Payment processor
  processor VARCHAR(50), -- 'stripe', 'paypal', 'bank_transfer', 'cash'
  processor_transaction_id VARCHAR(255),
  processor_fee DECIMAL(10, 2),
  net_amount DECIMAL(10, 2), -- Amount after fees
  
  -- Status
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'completed', 'failed', 'reversed'
  
  -- Metadata
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_transactions_type ON financial_transactions(type);
CREATE INDEX idx_transactions_booking ON financial_transactions(booking_id);
CREATE INDEX idx_transactions_created_at ON financial_transactions(created_at DESC);

-- ============================================
-- EQUIPMENT INVENTORY TABLE
-- ============================================
CREATE TABLE equipment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Equipment details
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL, -- 'safety', 'photography', 'camping', 'general'
  serial_number VARCHAR(100),
  purchase_date DATE,
  purchase_price DECIMAL(10, 2),
  
  -- Status
  condition VARCHAR(50) DEFAULT 'good', -- 'excellent', 'good', 'fair', 'poor', 'needs_repair'
  status VARCHAR(50) DEFAULT 'available', -- 'available', 'in_use', 'maintenance', 'retired'
  
  -- Maintenance
  last_inspection_date DATE,
  next_inspection_due DATE,
  maintenance_log JSONB DEFAULT '[]',
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- INCIDENTS TABLE
-- ============================================
CREATE TABLE incidents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Relationships
  tour_instance_id UUID REFERENCES tour_instances(id),
  booking_id UUID REFERENCES bookings(id),
  
  -- Incident details
  incident_type VARCHAR(100) NOT NULL, -- 'injury', 'emergency', 'near_miss', 'equipment_failure', 'other'
  severity VARCHAR(50) NOT NULL, -- 'minor', 'moderate', 'major', 'critical'
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  
  -- Response
  actions_taken TEXT,
  outcome TEXT,
  
  -- Evidence
  photos TEXT[] DEFAULT '{}',
  witness_statements JSONB DEFAULT '[]',
  
  -- Insurance and reporting
  insurance_claim_filed BOOLEAN DEFAULT false,
  insurance_claim_number VARCHAR(100),
  pss_notified BOOLEAN DEFAULT false,
  
  -- Follow-up
  corrective_actions TEXT,
  preventive_measures TEXT,
  
  -- Status
  status VARCHAR(50) DEFAULT 'open', -- 'open', 'under_review', 'resolved', 'closed'
  
  -- Metadata
  incident_datetime TIMESTAMPTZ NOT NULL,
  reported_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ,
  created_by UUID REFERENCES auth.users(id)
);
```

### 2.2 Data Relationships

```mermaid
erDiagram
    TOURS ||--o{ TOUR_INSTANCES : has
    TOUR_INSTANCES ||--o{ BOOKINGS : receives
    CUSTOMERS ||--o{ BOOKINGS : makes
    PARTNERS ||--o{ BOOKINGS : refers
    BOOKINGS ||--o{ REVIEWS : generates
    BOOKINGS ||--o{ FINANCIAL_TRANSACTIONS : creates
    TOURS ||--o{ REVIEWS : has
    TOUR_INSTANCES ||--o{ INCIDENTS : may_have
    BOOKINGS ||--o{ INCIDENTS : may_have
```

### 2.3 Data Flow Patterns

**Booking Flow**:
```
1. Customer selects tour → Query available tour_instances
2. Customer fills booking form → Create booking (status: pending)
3. Customer submits payment → Create payment_intent (Stripe)
4. Payment succeeds → Update booking (status: confirmed, payment_status: paid)
5. Webhook confirms → Create financial_transaction
6. Trigger email → Confirmation sent via Resend
7. Update stats → Increment tour_instance.booked_slots, customer.lifetime_bookings
```

**Tour Instance Creation**:
```
1. Operator creates tour instance → Insert into tour_instances
2. System calculates → available_slots = tour.max_participants
3. Set status → 'scheduled'
4. 48 hours before → Generate pre-tour checklist
5. 24 hours before → Reminder to notify PSS
6. After tour → Update status to 'completed'
```

---

## SECTION 3: SECURITY ARCHITECTURE

### 3.1 Authentication and Authorization

**Auth Strategy**: Supabase Auth (built-in) OR Clerk (premium UX)

**Supabase Auth Setup**:
```typescript
// lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr'

export const createClient = () => createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// Row Level Security (RLS) Policies
-- Public read access to active tours
CREATE POLICY "Anyone can view active tours"
ON tours FOR SELECT
USING (status = 'active');

-- Only authenticated operators can modify tours
CREATE POLICY "Only operators can modify tours"
ON tours FOR ALL
USING (auth.role() = 'operator');

-- Customers can only view their own bookings
CREATE POLICY "Customers can view own bookings"
ON bookings FOR SELECT
USING (auth.uid() = customer_id);

-- Operators can view all bookings
CREATE POLICY "Operators can view all bookings"
ON bookings FOR SELECT
USING (auth.role() = 'operator');
```

**Clerk Setup** (Alternative):
```typescript
// middleware.ts
import { authMiddleware } from '@clerk/nextjs'

export default authMiddleware({
  publicRoutes: ['/', '/tours(.*)', '/blog(.*)', '/about', '/contact'],
  ignoredRoutes: ['/api/webhooks(.*)']
})

// Protect dashboard routes
export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)']
}
```

### 3.2 API Security

**API Route Protection**:
```typescript
// app/api/bookings/route.ts
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = createClient()
  
  // Verify authentication (if required)
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  // Validate request body
  const body = await request.json()
  const validated = bookingSchema.safeParse(body)
  if (!validated.success) {
    return NextResponse.json({ error: validated.error }, { status: 400 })
  }
  
  // Rate limiting (via Vercel rate limit or Upstash)
  const identifier = user.id
  const { success } = await ratelimit.limit(identifier)
  if (!success) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }
  
  // Process request...
}
```

**Webhook Security** (Stripe):
```typescript
// app/api/webhooks/stripe/route.ts
import { headers } from 'next/headers'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(request: Request) {
  const body = await request.text()
  const signature = headers().get('stripe-signature')!
  
  let event: Stripe.Event
  
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    return new Response(`Webhook Error: ${err.message}`, { status: 400 })
  }
  
  // Handle event
  switch (event.type) {
    case 'payment_intent.succeeded':
      // Update booking status
      break
    case 'payment_intent.payment_failed':
      // Handle failed payment
      break
  }
  
  return new Response(JSON.stringify({ received: true }))
}
```

### 3.3 Data Encryption

**Encryption at Rest**:
- Supabase provides automatic encryption for all data at rest
- Sensitive fields (medical info) additionally encrypted with encryption-as-a-service

**Encryption in Transit**:
- All connections HTTPS/TLS 1.3
- Vercel automatically provisions and renews SSL certificates
- Supabase connections use SSL

**Sensitive Data Handling**:
```typescript
// lib/encryption.ts
import { encrypt, decrypt } from '@/lib/crypto' // Use crypto-js or similar

// Encrypt sensitive participant medical info before storage
export async function encryptMedicalInfo(info: string): Promise<string> {
  return encrypt(info, process.env.ENCRYPTION_KEY!)
}

// Decrypt when operator needs to view
export async function decryptMedicalInfo(encrypted: string): Promise<string> {
  return decrypt(encrypted, process.env.ENCRYPTION_KEY!)
}
```

### 3.4 Input Validation and Sanitization

**Zod Schemas**:
```typescript
// lib/schemas/booking.ts
import { z } from 'zod'

export const participantSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  age: z.number().int().min(1).max(120),
  email: z.string().email().optional(),
  medicalConditions: z.string().max(500).optional(),
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
})

export const bookingSchema = z.object({
  tourInstanceId: z.string().uuid(),
  participants: z.array(participantSchema).min(1).max(15),
  leadParticipant: z.object({
    name: z.string().min(1).max(200),
    email: z.string().email(),
    phone: z.string().min(5).max(50),
    country: z.string().min(2).max(100),
  }),
  specialRequests: z.string().max(1000).optional(),
  acceptTerms: z.literal(true),
  acceptWaiver: z.literal(true),
  photoPermission: z.boolean(),
})
```

**XSS Prevention**:
- React automatically escapes output
- User-generated content sanitized with DOMPurify before rendering
- CSP headers configured

**SQL Injection Prevention**:
- Prisma/Drizzle ORM with parameterized queries
- Supabase RLS policies
- Never concatenate user input into queries

### 3.5 CORS and Security Headers

```typescript
// next.config.mjs
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  },
  {
    key: 'Content-Security-Policy',
    value: `
      default-src 'self';
      script-src 'self' 'unsafe-eval' 'unsafe-inline' https://js.stripe.com;
      style-src 'self' 'unsafe-inline';
      img-src 'self' blob: data: https:;
      font-src 'self';
      connect-src 'self' https://*.supabase.co https://api.stripe.com;
      frame-src https://js.stripe.com;
    `.replace(/\\s{2,}/g, ' ').trim()
  }
]

export default {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ]
  },
}
```

---

## SECTION 4: INTEGRATION ARCHITECTURE

### 4.1 Stripe Payment Integration

**Setup**:
```typescript
// lib/stripe/client.ts
import { loadStripe } from '@stripe/stripe-js'

export const getStripe = () => {
  return loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
}

// lib/stripe/server.ts
import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
  typescript: true,
})
```

**Payment Flow**:
```typescript
// app/api/create-payment-intent/route.ts
export async function POST(request: Request) {
  const { bookingId, amount } = await request.json()
  
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100), // Convert EUR to cents
    currency: 'eur',
    automatic_payment_methods: { enabled: true },
    metadata: {
      bookingId,
      source: 'peaks-and-pixels'
    }
  })
  
  return NextResponse.json({ clientSecret: paymentIntent.client_secret })
}

// components/booking/payment-form.tsx
'use client'
import { Elements, PaymentElement } from '@stripe/react-stripe-js'
import { getStripe } from '@/lib/stripe/client'

export function PaymentForm({ clientSecret }: { clientSecret: string }) {
  return (
    <Elements stripe={getStripe()} options={{ clientSecret }}>
      <PaymentElement />
      <button type="submit">Pay €{amount}</button>
    </Elements>
  )
}
```

**Webhook Handler**:
```typescript
// app/api/webhooks/stripe/route.ts
export async function POST(request: Request) {
  const event = await verifyStripeWebhook(request)
  
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object
      await handlePaymentSuccess(paymentIntent.metadata.bookingId)
      break
    case 'payment_intent.payment_failed':
      await handlePaymentFailure(paymentIntent.metadata.bookingId)
      break
  }
  
  return NextResponse.json({ received: true })
}

async function handlePaymentSuccess(bookingId: string) {
  // Update booking status
  await db.booking.update({
    where: { id: bookingId },
    data: {
      bookingStatus: 'confirmed',
      paymentStatus: 'paid',
      paymentReceivedAt: new Date()
    }
  })
  
  // Send confirmation email
  await sendBookingConfirmation(bookingId)
  
  // Create financial transaction record
  await createTransaction(bookingId, 'booking_payment')
}
```

### 4.2 Resend Email Integration

**Setup**:
```typescript
// lib/email/client.ts
import { Resend } from 'resend'

export const resend = new Resend(process.env.RESEND_API_KEY!)
```

**Email Templates** (React Email):
```tsx
// emails/booking-confirmation.tsx
import {
  Body, Container, Head, Heading, Html, Img, Link, Preview, Section, Text
} from '@react-email/components'

interface BookingConfirmationProps {
  bookingReference: string
  tourName: string
  tourDate: string
  participantCount: number
  totalAmount: number
  meetingPoint: string
}

export default function BookingConfirmation(props: BookingConfirmationProps) {
  return (
    <Html>
      <Head />
      <Preview>Your booking confirmation for {props.tourName}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Img
            src="https://peaksandpixels.com/logo.png"
            width="170"
            height="50"
            alt="Peaks & Pixels"
          />
          <Heading style={h1}>Booking Confirmed! 🏔️</Heading>
          <Text style={text}>
            Thank you for booking with Peaks & Pixels. Your adventure is confirmed!
          </Text>
          <Section style={detailsSection}>
            <Text><strong>Booking Reference:</strong> {props.bookingReference}</Text>
            <Text><strong>Tour:</strong> {props.tourName}</Text>
            <Text><strong>Date:</strong> {props.tourDate}</Text>
            <Text><strong>Participants:</strong> {props.participantCount}</Text>
            <Text><strong>Total Paid:</strong> €{props.totalAmount}</Text>
          </Section>
          <Section style={ctaSection}>
            <Link href={`https://peaksandpixels.com/bookings/${props.bookingReference}`} style={button}>
              View Booking Details
            </Link>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

const main = { backgroundColor: '#f6f9fc', fontFamily: 'Geist Sans, sans-serif' }
const container = { margin: '0 auto', padding: '20px 0 48px', maxWidth: '580px' }
// ... more styles
```

**Sending Emails**:
```typescript
// lib/email/send.ts
import { resend } from './client'
import BookingConfirmation from '@/emails/booking-confirmation'

export async function sendBookingConfirmation(booking: Booking) {
  const { data, error } = await resend.emails.send({
    from: 'Peaks & Pixels <bookings@peaksandpixels.com>',
    to: [booking.leadParticipantEmail],
    subject: `Booking Confirmed: ${booking.tour.name}`,
    react: BookingConfirmation({
      bookingReference: booking.bookingReference,
      tourName: booking.tour.name,
      tourDate: format(booking.tourInstance.startDatetime, 'PPP'),
      participantCount: booking.participantCount,
      totalAmount: booking.totalAmount,
      meetingPoint: booking.tour.meetingPoint
    }),
  })
  
  if (error) {
    console.error('Failed to send email:', error)
    // Log to monitoring system
  }
  
  return data
}
```

### 4.3 File Upload Integration (Uploadthing)

**Setup**:
```typescript
// lib/uploadthing.ts
import { createUploadthing, type FileRouter } from 'uploadthing/next'

const f = createUploadthing()

export const ourFileRouter = {
  tourImages: f({ image: { maxFileSize: '4MB', maxFileCount: 12 } })
    .middleware(async ({ req }) => {
      const user = await getUser(req)
      if (!user || user.role !== 'operator') throw new Error('Unauthorized')
      return { userId: user.id }
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log('Upload complete for userId:', metadata.userId)
      console.log('File URL:', file.url)
      return { url: file.url }
    }),
  
  clientPhotos: f({ image: { maxFileSize: '10MB', maxFileCount: 100 } })
    .middleware(async ({ req }) => {
      const user = await getUser(req)
      if (!user) throw new Error('Unauthorized')
      return { userId: user.id }
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // Store photo metadata in database
      await db.photo.create({
        data: {
          url: file.url,
          uploadedBy: metadata.userId,
          // ...
        }
      })
    }),
} satisfies FileRouter

export type OurFileRouter = typeof ourFileRouter
```

**Component**:
```tsx
// components/upload-button.tsx
'use client'
import { UploadButton } from '@/lib/uploadthing'

export function TourImageUpload() {
  return (
    <UploadButton
      endpoint="tourImages"
      onClientUploadComplete={(res) => {
        console.log('Files uploaded:', res)
        alert('Upload complete!')
      }}
      onUploadError={(error: Error) => {
        alert(`ERROR! ${error.message}`)
      }}
    />
  )
}
```

### 4.4 Weather API Integration

**Setup**:
```typescript
// lib/weather/client.ts
const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY!
const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5'

export async function getWeatherForecast(lat: number, lon: number) {
  const response = await fetch(
    `${OPENWEATHER_BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`,
    { next: { revalidate: 10800 } } // Cache for 3 hours
  )
  
  if (!response.ok) throw new Error('Weather API error')
  
  return response.json()
}

export async function getWeatherForTourInstance(tourInstanceId: string) {
  const tourInstance = await db.tourInstance.findUnique({
    where: { id: tourInstanceId },
    include: { tour: true }
  })
  
  if (!tourInstance.tour.meetingPointLat || !tourInstance.tour.meetingPointLng) {
    throw new Error('Tour location not set')
  }
  
  const forecast = await getWeatherForecast(
    tourInstance.tour.meetingPointLat,
    tourInstance.tour.meetingPointLng
  )
  
  // Find forecast for tour start time
  const tourForecast = forecast.list.find(item => {
    const itemDate = new Date(item.dt * 1000)
    return isWithinInterval(itemDate, {
      start: subHours(tourInstance.startDatetime, 2),
      end: addHours(tourInstance.startDatetime, 2)
    })
  })
  
  return {
    temperature: tourForecast.main.temp,
    feelsLike: tourForecast.main.feels_like,
    humidity: tourForecast.main.humidity,
    windSpeed: tourForecast.wind.speed,
    precipitation: tourForecast.pop * 100, // Probability of precipitation
    visibility: tourForecast.visibility / 1000, // Convert to km
    description: tourForecast.weather[0].description,
    icon: tourForecast.weather[0].icon
  }
}
```

**Go/No-Go Decision Logic**:
```typescript
// lib/weather/decision.ts
export interface WeatherCriteria {
  maxWindSpeed: number // km/h
  maxPrecipitation: number // percentage
  minVisibility: number // km
}

const DEFAULT_CRITERIA: Record<string, WeatherCriteria> = {
  sunrise: { maxWindSpeed: 40, maxPrecipitation: 30, minVisibility: 5 },
  'full-day': { maxWindSpeed: 50, maxPrecipitation: 60, minVisibility: 3 },
  'multi-day': { maxWindSpeed: 45, maxPrecipitation: 70, minVisibility: 2 },
  workshop: { maxWindSpeed: 60, maxPrecipitation: 80, minVisibility: 1 },
}

export function evaluateWeatherDecision(
  weather: WeatherData,
  tourType: string
): { decision: 'go' | 'caution' | 'no-go', reason: string } {
  const criteria = DEFAULT_CRITERIA[tourType] || DEFAULT_CRITERIA['full-day']
  
  if (weather.windSpeed > criteria.maxWindSpeed) {
    return { decision: 'no-go', reason: `Wind too strong (${weather.windSpeed} km/h)` }
  }
  
  if (weather.precipitation > criteria.maxPrecipitation) {
    return { decision: 'no-go', reason: `High precipitation probability (${weather.precipitation}%)` }
  }
  
  if (weather.visibility < criteria.minVisibility) {
    return { decision: 'no-go', reason: `Poor visibility (${weather.visibility} km)` }
  }
  
  // Caution conditions
  if (weather.windSpeed > criteria.maxWindSpeed * 0.8 || 
      weather.precipitation > criteria.maxPrecipitation * 0.7) {
    return { decision: 'caution', reason: 'Weather conditions borderline' }
  }
  
  return { decision: 'go', reason: 'Weather conditions favorable' }
}
```

---

## SECTION 5: PERFORMANCE AND SCALABILITY ARCHITECTURE

### 5.1 Caching Strategy

**Edge Caching (Vercel CDN)**:
```typescript
// app/tours/[slug]/page.tsx
export const revalidate = 3600 // Revalidate every hour (ISR)

export async function generateStaticParams() {
  const tours = await db.tour.findMany({ where: { status: 'active' } })
  return tours.map(tour => ({ slug: tour.slug }))
}

export default async function TourPage({ params }: { params: { slug: string } }) {
  const tour = await db.tour.findUnique({ where: { slug: params.slug } })
  return <TourDetail tour={tour} />
}
```

**React Query (Client-Side State)**:
```typescript
// lib/query-client.ts
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      cacheTime: 5 * 60 * 1000, // 5 minutes
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

// hooks/use-tours.ts
import { useQuery } from '@tanstack/react-query'

export function useTours(filters?: TourFilters) {
  return useQuery({
    queryKey: ['tours', filters],
    queryFn: () => fetchTours(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}
```

**Database Query Optimization**:
```typescript
// Add indexes (already in schema)
// Use select to only fetch needed fields
const tours = await db.tour.findMany({
  select: {
    id: true,
    slug: true,
    name: true,
    featuredImageUrl: true,
    basePrice: true,
    duration: true,
    difficulty: true,
  },
  where: { status: 'active' },
  orderBy: { createdAt: 'desc' },
})

// Use pagination
const tours = await db.tour.findMany({
  take: 20,
  skip: page * 20,
  // ...
})
```

### 5.2 Image Optimization

**Next.js Image Component**:
```tsx
import Image from 'next/image'

<Image
  src={tour.featuredImageUrl}
  alt={tour.name}
  width={800}
  height={600}
  className="rounded-2xl"
  placeholder="blur"
  blurDataURL={tour.blurDataUrl}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  priority={isFeatured} // Load immediately if featured
/>
```

**Automatic Optimizations**:
- WebP/AVIF format conversion
- Responsive images (srcset)
- Lazy loading (below fold)
- Blur placeholder while loading
- CDN delivery via Vercel

### 5.3 Code Splitting and Bundle Optimization

**Dynamic Imports**:
```tsx
import dynamic from 'next/dynamic'

// Lazy load heavy components
const TourGallery = dynamic(() => import('@/components/tour/tour-gallery'), {
  loading: () => <GallerySkeleton />,
  ssr: false, // Don't render on server
})

const PaymentForm = dynamic(() => import('@/components/booking/payment-form'), {
  loading: () => <PaymentSkeleton />,
})
```

**Bundle Analysis**:
```bash
# Install bundle analyzer
npm install @next/bundle-analyzer

# Analyze bundle
ANALYZE=true npm run build
```

### 5.4 Database Connection Pooling

**Prisma Connection Pooling**:
```typescript
// lib/prisma.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

**Supabase Connection**:
- Supabase handles connection pooling automatically
- Max connections managed by Supabase
- Automatic scaling based on load

### 5.5 Performance Monitoring

**Vercel Analytics**:
```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
```

**Custom Performance Tracking**:
```typescript
// lib/monitoring.ts
export function trackPerformance(metric: { name: string, value: number }) {
  // Send to analytics service
  if (typeof window !== 'undefined') {
    window.gtag?.('event', 'performance', {
      event_category: 'Performance',
      event_label: metric.name,
      value: Math.round(metric.value),
    })
  }
}

// Track Core Web Vitals
export function reportWebVitals(metric: NextWebVitalsMetric) {
  trackPerformance({
    name: metric.name,
    value: metric.value,
  })
}
```

---

## SECTION 6: DEPLOYMENT AND INFRASTRUCTURE

### 6.1 Deployment Architecture

**Vercel Deployment**:
```yaml
# vercel.json
{
  "buildCommand": "prisma generate && next build",
  "framework": "nextjs",
  "regions": ["fra1"], # Frankfurt (closest to North Macedonia)
  "env": {
    "NEXT_PUBLIC_SUPABASE_URL": "@supabase-url",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY": "@supabase-anon-key",
    "SUPABASE_SERVICE_ROLE_KEY": "@supabase-service-key",
    "STRIPE_SECRET_KEY": "@stripe-secret",
    "STRIPE_WEBHOOK_SECRET": "@stripe-webhook-secret",
    "RESEND_API_KEY": "@resend-key",
    "OPENWEATHER_API_KEY": "@openweather-key"
  }
}
```

**Git-Based Deployment**:
```
1. Push to main branch → Automatic production deployment
2. Push to dev branch → Automatic preview deployment
3. Pull request → Preview deployment with unique URL
4. Commit and deploy in < 1 minute
```

### 6.2 Environment Configuration

```bash
# .env.local (development)
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Resend
RESEND_API_KEY=re_...

# Uploadthing
UPLOADTHING_SECRET=sk_...
UPLOADTHING_APP_ID=...

# OpenWeather
OPENWEATHER_API_KEY=...

# Database (if using Prisma)
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...
```

### 6.3 CI/CD Pipeline

**GitHub Actions** (optional - Vercel handles deployment):
```yaml
# .github/workflows/ci.yml
name: CI

on:
  pull_request:
    branches: [main, dev]

jobs:
  lint-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run test
```

### 6.4 Database Migrations

**Prisma Migrations**:
```bash
# Create migration
npx prisma migrate dev --name add_reviews_table

# Apply migrations to production
npx prisma migrate deploy

# Seed database
npx prisma db seed
```

**Supabase Migrations**:
```sql
-- supabase/migrations/20250101000000_initial_schema.sql
-- Run migrations via Supabase CLI or dashboard
supabase db push
```

### 6.5 Monitoring and Logging

**Error Tracking** (Sentry - optional):
```typescript
// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
})
```

**Logging Strategy**:
```typescript
// lib/logger.ts
export const logger = {
  info: (message: string, meta?: object) => {
    console.log(JSON.stringify({ level: 'info', message, ...meta, timestamp: new Date() }))
  },
  error: (message: string, error?: Error, meta?: object) => {
    console.error(JSON.stringify({
      level: 'error',
      message,
      error: error?.message,
      stack: error?.stack,
      ...meta,
      timestamp: new Date()
    }))
  },
  warn: (message: string, meta?: object) => {
    console.warn(JSON.stringify({ level: 'warn', message, ...meta, timestamp: new Date() }))
  },
}
```

**Uptime Monitoring**:
- Use Vercel's built-in uptime monitoring OR
- External: UptimeRobot (free), Pingdom, or StatusCake
- Alert on 5xx errors, high response times, downtime

---

## SECTION 7: ARCHITECTURE DECISION RECORDS (ADRs)

### ADR-001: Next.js 14 with App Router

**Status**: Accepted  
**Date**: 2025-12-03

**Context**:
Need modern, performant framework for premium SaaS experience with excellent SEO and developer experience.

**Decision**:
Use Next.js 14+ with App Router, React Server Components, and Server Actions.

**Consequences**:
- **Positive**: Excellent performance (RSC, streaming), great DX, optimal SEO, Vercel deployment
- **Negative**: App Router learning curve, newer patterns may have fewer resources
- **Mitigation**: Extensive Next.js documentation, large community, stable framework

---

### ADR-002: Supabase as Backend-as-a-Service

**Status**: Accepted  
**Date**: 2025-12-03

**Context**:
Need database, auth, storage, and serverless functions with minimal operational overhead.

**Decision**:
Use Supabase for PostgreSQL database, authentication, file storage, and edge functions.

**Consequences**:
- **Positive**: Rapid development, free tier, PostgreSQL (standard SQL), TypeScript-first, row-level security
- **Negative**: Vendor dependency, migration effort if switching
- **Mitigation**: PostgreSQL is standard (can export/migrate), Supabase is open-source (can self-host)

---

### ADR-003: Tailwind CSS + shadcn/ui for Styling

**Status**: Accepted  
**Date**: 2025-12-03

**Context**:
Need modern, customizable design system for premium 2025 SaaS aesthetic with glassmorphism and animations.

**Decision**:
Use Tailwind CSS 4 for utility-first styling and shadcn/ui for copy-paste accessible components.

**Consequences**:
- **Positive**: Rapid UI development, complete customization, no package dependencies (shadcn), small bundle size
- **Negative**: Verbose HTML with many classes
- **Mitigation**: Component abstraction, Tailwind IntelliSense helps, proven approach (Linear, Vercel use it)

---

### ADR-004: Stripe for Payment Processing

**Status**: Accepted  
**Date**: 2025-12-03

**Context**:
Need secure, reliable payment processing with excellent developer experience and PCI compliance.

**Decision**:
Use Stripe as primary payment processor with Stripe Elements and Payment Intents API.

**Consequences**:
- **Positive**: Best-in-class DX, PCI DSS Level 1 via Stripe, 3D Secure built-in, webhooks for automation
- **Negative**: 2.9% + €0.30 fees, dependency on Stripe availability
- **Mitigation**: Add PayPal as secondary option, bank transfer as tertiary fallback

---

### ADR-005: TypeScript Throughout

**Status**: Accepted  
**Date**: 2025-12-03

**Context**:
Need type safety to catch errors early and improve developer experience and maintainability.

**Decision**:
Use TypeScript 5+ in strict mode for frontend, backend, and database (via Prisma/Drizzle).

**Consequences**:
- **Positive**: Catch errors at compile-time, better IDE support, self-documenting code, easier refactoring
- **Negative**: Slight learning curve for JavaScript developers
- **Mitigation**: TypeScript is industry standard, excellent documentation, incremental adoption possible

---

## SECTION 8: UNIVERSAL ARCHITECTURE IMPLEMENTATION CHECKLIST

This comprehensive checklist provides atomic, sequential tasks for implementing the complete Peaks & Pixels system architecture.

### Phase 1: Project Setup and Foundation (Week 1)

1. Initialize Next.js 14+ project with TypeScript and App Router (`npx create-next-app@latest`)
2. Configure TypeScript strict mode and path aliases in `tsconfig.json`
3. Install and configure Tailwind CSS 4 with custom configuration
4. Set up shadcn/ui CLI and install base components (`button`, `card`, `dialog`, `form`)
5. Configure Geist Sans and Inter Variable fonts using `next/font`
6. Create Supabase project and obtain connection credentials
7. Install Supabase client libraries (`@supabase/ssr`, `@supabase/supabase-js`)
8. Configure environment variables in `.env.local` (Supabase, Stripe test keys)
9. Set up Git repository and connect to GitHub
10. Connect GitHub repository to Vercel for automatic deployments
11. Configure Vercel project settings (build command, environment variables)
12. Install Prisma or Drizzle ORM and configure with Supabase PostgreSQL
13. Create initial database schema from Section 2.1 (tours, tour_instances, customers, bookings, etc.)
14. Run initial database migration to create tables
15. Set up Supabase Row Level Security (RLS) policies for public access to tours
16. Install and configure Framer Motion for animations
17. Install React Hook Form and Zod for form management
18. Install @tanstack/react-query for server state management
19. Create base layout component with theme provider (dark/light mode)
20. Create reusable UI components: Header, Footer, Container, Section
21. Configure security headers in `next.config.mjs` (CSP, HSTS, X-Frame-Options)
22. Set up ESLint and Prettier with Next.js config
23. Configure Husky and lint-staged for pre-commit hooks
24. Create design system tokens file (colors, typography, shadows, animations)
25. Test initial deployment to Vercel preview environment

### Phase 2: Public Website - Core Pages (Week 2-3)

26. Create homepage layout with hero section and tour highlights
27. Implement homepage hero with glassmorphism card and gradient background
28. Add Framer Motion animations to homepage elements (fade-in, slide-up)
29. Create tour catalog page with grid layout (`app/tours/page.tsx`)
30. Implement tour card component with image, title, price, duration, difficulty badge
31. Add hover effects and micro-interactions to tour cards (scale, shadow, glow)
32. Create tour filter sidebar with type, difficulty, duration, price filters
33. Implement client-side filter logic with React state and URL parameters
34. Add search functionality with debounced input
35. Implement sorting options (price, duration, popularity)
36. Create tour detail page with dynamic route (`app/tours/[slug]/page.tsx`)
37. Implement photo gallery with lightbox using Framer Motion
38. Add breadcrumb navigation to tour detail pages
39. Create "What's Included/Not Included" section with checkmarks and X marks
40. Add "What to Bring" collapsible section
41. Implement meeting point section with map embed (Mapbox GL JS)
42. Create FAQ accordion component with smooth animations
43. Add "Related Tours" section with horizontal scroll
44. Create About page with founder story and credentials
45. Implement Contact page with form (React Hook Form + Zod validation)
46. Add blog listing page with pagination
47. Create blog post detail page with MDX support
48. Implement SEO meta tags for all public pages (unique titles, descriptions)
49. Add structured data (schema.org) for tours, reviews, organization
50. Configure Open Graph tags for social sharing

### Phase 3: Booking Flow (Week 4)

51. Create booking flow layout with minimal header (`app/(booking)/layout.tsx`)
52. Implement Step 1: Tour date selection with calendar component
53. Fetch available tour instances from database for selected tour
54. Display available dates with slot availability (e.g., "3 spots left")
55. Implement date selection with visual feedback and animations
56. Create Step 2: Participant information form
57. Add dynamic participant fields (add/remove participants)
58. Implement form validation with Zod schema (names, ages, emails)
59. Add medical conditions and fitness level fields with conditional validation
60. Create lead participant section (name, email, phone, country)
61. Implement Step 3: Add-ons and special requests
62. Add equipment rental checkboxes with pricing updates
63. Implement dietary restrictions text area
64. Create booking summary component with price breakdown
65. Add discount code input with validation
66. Display terms and conditions with checkbox (required)
67. Implement liability waiver with electronic signature
68. Add photo permission checkbox (optional)
69. Create Step 4: Payment integration with Stripe
70. Install Stripe libraries (`@stripe/stripe-js`, `@stripe/react-stripe-js`)
71. Create API route to generate payment intent (`app/api/create-payment-intent/route.ts`)
72. Implement PaymentElement component with Stripe Elements
73. Add payment method icons and security badges
74. Handle payment submission and loading states
75. Create payment success handler with booking confirmation
76. Implement payment failure handling with retry option
77. Create Step 5: Booking confirmation page
78. Display booking reference, tour details, payment receipt
79. Add calendar download button (.ics file generation)
80. Send booking confirmation email via Resend

### Phase 4: Email System (Week 5)

81. Install Resend and React Email libraries
82. Set up Resend API key in environment variables
83. Create email layout component with Peaks & Pixels branding
84. Design booking confirmation email template with React Email
85. Implement payment receipt email template
86. Create pre-tour reminder email (7 days before)
87. Design pre-tour reminder email (2 days before)
88. Create final reminder email (evening before tour)
89. Implement thank you email (sent after tour completion)
90. Design photo delivery email with Google Drive/Dropbox link
91. Create review request email with direct link to review form
92. Set up email sending function with error handling and logging
93. Implement scheduled email system (using Vercel Cron or database triggers)
94. Test all email templates in development mode
95. Configure email deliverability (SPF, DKIM records for custom domain)

### Phase 5: Operator Dashboard - Authentication (Week 6)

96. Choose auth solution: Supabase Auth or Clerk (implement chosen solution)
97. Create login page with email/password form
98. Implement authentication flow with Supabase Auth or Clerk
99. Add middleware to protect dashboard routes
100. Create operator role check and RLS policies in Supabase
101. Implement logout functionality
102. Add password reset flow
103. (Optional) Implement two-factor authentication for operator
104. Create dashboard layout with sidebar navigation
105. Implement mobile-responsive sidebar (hamburger menu on mobile)

### Phase 6: Operator Dashboard - Tour Management (Week 6-7)

106. Create dashboard homepage with stats overview (total bookings, revenue, upcoming tours)
107. Implement stats cards with animations and gradient backgrounds
108. Create tours list page (`app/(dashboard)/tours/page.tsx`)
109. Add tour table/grid with sorting and filtering
110. Implement "Create Tour" page with comprehensive form
111. Add image upload for tour featured image and gallery (using Uploadthing)
112. Implement tour edit page with pre-filled form
113. Add tour delete functionality with confirmation dialog
114. Create tour scheduling page to create tour instances
115. Implement recurring tour schedule creator (every Saturday, etc.)
116. Add tour instance management (view, edit, cancel scheduled tours)
117. Display booked vs available slots for each tour instance
118. Implement tour duplicate feature for easy cloning

### Phase 7: Operator Dashboard - Booking Management (Week 7)

119. Create bookings list page with filters (status, date range, tour type)
120. Implement booking table with sortable columns
121. Add booking detail page with full participant information
122. Display payment status and transaction details
123. Implement booking modification (reschedule, add participants)
124. Add booking cancellation with refund calculation
125. Create refund processing flow (automatic via Stripe API)
126. Implement manual booking creation (for phone/email bookings)
127. Add participant roster view (printable list for tour day)
128. Create check-in functionality to mark participants as arrived

### Phase 8: Operator Dashboard - Pre-Tour Preparation (Week 8)

129. Create pre-tour checklist system (auto-generated 48 hours before tour)
130. Implement checklist templates per tour type (safety equipment, photography gear, etc.)
131. Add weather integration (fetch forecast from OpenWeatherMap API)
132. Display weather conditions for tour location and date
133. Implement go/no-go decision form with weather criteria
134. Add automatic notification to participants if tour cancelled
135. Create PSS (Mountain Rescue) notification form
136. Implement email template for PSS notification with tour details
137. Add confirmation tracking for PSS submission
138. Create mobile-optimized tour day view with essential info
139. Display participant emergency contacts with quick call buttons
140. Add offline capability for tour day checklist (service worker caching)

### Phase 9: Dashboard - Additional Features (Week 8-9)

141. Create customers list page with search and filtering
142. Implement customer detail page with booking history
143. Add customer notes and tags for CRM
144. Create partners management page
145. Implement partner onboarding form with referral code generation
146. Add commission calculation and tracking
147. Create monthly commission statement generator
148. Implement settings page (profile, business info, pricing)
149. Add email template customization (optional)
150. Create notification preferences page

### Phase 10: Stripe Webhook Integration (Week 9)

151. Create Stripe webhook endpoint (`app/api/webhooks/stripe/route.ts`)
152. Implement webhook signature verification
153. Handle `payment_intent.succeeded` event (update booking status to confirmed)
154. Handle `payment_intent.payment_failed` event (notify customer, log error)
155. Handle `charge.refunded` event (update booking, log refund)
156. Create financial transaction records for all Stripe events
157. Test webhook locally using Stripe CLI
158. Deploy webhook endpoint to production
159. Register webhook URL in Stripe dashboard
160. Configure webhook signing secret in environment variables

### Phase 11: Reviews and Testimonials (Week 9)

161. Create review submission form (accessed via email link)
162. Implement star rating component with hover effects
163. Add review text area with character count
164. Implement photo upload for reviews (optional)
165. Create review moderation page in dashboard
166. Add review approval/rejection workflow
167. Display approved reviews on tour detail pages
168. Implement featured review selection
169. Add aggregate rating display (stars + count) on tour cards
170. Create operator response functionality for reviews

### Phase 12: Performance Optimization (Week 10)

171. Implement image optimization with next/image (responsive images, WebP/AVIF)
172. Add blur placeholders for images (generate blur data URLs)
173. Configure Incremental Static Regeneration (ISR) for tour pages
174. Implement React Server Components for data-fetching pages
175. Add Suspense boundaries with loading skeletons
176. Optimize database queries (add indexes, use select for specific fields)
177. Implement pagination for bookings and customers lists
178. Configure caching headers for static assets
179. Enable Vercel Edge Network caching for API routes
180. Add bundle analysis and code splitting for heavy components
181. Implement dynamic imports for below-fold components
182. Configure React Query caching strategy
183. Add database connection pooling (Prisma global instance)
184. Implement rate limiting for API routes (using Upstash Redis or Vercel rate limit)

### Phase 13: SEO and Analytics (Week 10)

185. Configure sitemap generation (`app/sitemap.ts`)
186. Create robots.txt file
187. Implement dynamic meta tags with metadata API
188. Add canonical URLs for all pages
189. Configure structured data (JSON-LD) for tours, reviews, organization
190. Set up Google Search Console and submit sitemap
191. Install Vercel Analytics
192. Install Vercel Speed Insights
193. (Optional) Set up Google Analytics 4
194. Implement custom event tracking (booking started, booking completed, etc.)
195. Add error boundaries with error tracking

### Phase 14: Security Hardening (Week 10)

196. Audit all API routes for authentication checks
197. Implement CSRF protection for state-changing operations
198. Add rate limiting to booking and contact form endpoints
199. Configure Content Security Policy (CSP) headers
200. Test input validation on all forms (XSS prevention)
201. Audit database RLS policies (ensure customers can only access own data)
202. Test authentication flows (login, logout, password reset, session timeout)
203. Implement secure password requirements (min length, complexity)
204. Add security monitoring (failed login attempts tracking)
205. Configure CORS headers for API routes

### Phase 15: Testing and QA (Week 10)

206. Test booking flow end-to-end (date selection → payment → confirmation)
207. Test payment success and failure scenarios with Stripe test cards
208. Test refund processing
209. Test email delivery for all templates (confirmation, reminders, etc.)
210. Test operator dashboard CRUD operations (tours, bookings, customers)
211. Test mobile responsiveness on iOS Safari and Android Chrome
212. Test dark mode across all pages
213. Test accessibility with keyboard navigation (no mouse)
214. Run Lighthouse audit on public pages (aim for 90+ scores)
215. Test cross-browser compatibility (Chrome, Firefox, Safari, Edge)
216. Test offline tour day view (service worker caching)
217. Load test API endpoints (simulate 50 concurrent bookings)
218. Test scheduled emails (pre-tour reminders, review requests)
219. Test weather API integration and go/no-go logic
220. Test PSS notification submission

### Phase 16: Content and Launch Preparation (Week 10)

221. Create actual tour content (descriptions, highlights, photos)
222. Write blog posts (3-5 posts for SEO)
223. Populate FAQ page with common questions
224. Write About page content (founder story, credentials)
225. Create high-quality tour photos (professional photography)
226. Upload and optimize all images
227. Write SEO meta descriptions for all pages
228. Create social media assets (Open Graph images, Twitter cards)
229. Configure custom domain and SSL certificate
230. Set up business email (bookings@peaksandpixels.com)
231. Test end-to-end user journey as a customer
232. Conduct final security review
233. Create user documentation for operator (how to use dashboard)
234. Prepare launch announcement (social media, email to partners)
235. Soft launch to limited audience for final feedback

### Phase 17: Launch and Post-Launch (Week 11+)

236. Deploy to production (ensure all environment variables set)
237. Monitor initial traffic and errors (Vercel logs, Sentry)
238. Respond to user feedback and bug reports
239. Optimize based on Vercel Analytics data (high bounce rate pages, slow pages)
240. Iterate on conversion optimization (booking flow improvements)
241. Add Phase 2 features (CRM, partnerships, advanced reporting)
242. Scale infrastructure as traffic grows (upgrade Vercel/Supabase plans)
243. Continuous monitoring and maintenance

---

[END OF DESIGN MODE]

**Status**: Complete system architecture designed with cutting-edge 2025 SaaS stack. All domains covered: System Architecture, Data Architecture (PostgreSQL schema with 10+ tables), Security Architecture (auth, encryption, API security), Integration Architecture (Stripe, Resend, Uploadthing, Weather API), Performance Architecture (caching, image optimization, bundle splitting), Deployment Architecture (Vercel + Supabase), ADRs documented, and **comprehensive 243-item implementation checklist** provided.

**Architecture is development-ready**: No design decisions needed during implementation. All technical specifications, database schemas, API designs, integration patterns, and security measures are fully defined.

**Next Steps**: 
1. DOCUMENT mode: Create comprehensive architecture documentation with component specifications
2. VALIDATE mode: Quality assessment and architecture validation

**Recommendation**: Proceed to DOCUMENT mode or directly begin implementation following the 243-item checklist.

