# 🛠️ Tech Stack

**Complete technology stack with versions, justifications, and alternatives**

---

## 📊 Stack Overview

| Category | Technology | Version | Why? |
|----------|-----------|---------|------|
| **Framework** | Next.js | 14.2.x | Best React framework, App Router |
| **Runtime** | Node.js | 20.x | LTS, stable performance |
| **Language** | TypeScript | 5.x | Type safety, better DX |
| **UI Library** | React | 18.x | Industry standard, huge ecosystem |
| **Styling** | Tailwind CSS | 3.4.x | Utility-first, fast development |
| **Animation** | Framer Motion | 11.x | Smooth, declarative animations |
| **Database** | PostgreSQL (Supabase) | 15.x | Relational, powerful, real-time |
| **ORM** | Supabase Client | 2.x | Generated types, real-time |
| **Auth** | Supabase Auth | 2.x | JWT-based, secure, easy |
| **Storage** | Supabase Storage | 2.x | S3-compatible, CDN |
| **Payments** | Stripe | Latest | Industry standard |
| **Email** | Resend + React Email | Latest | Developer-friendly |
| **AI** | OpenAI GPT-4 Vision | Latest | Image analysis, captions |
| **Maps** | MapLibre GL JS | 4.x | Open-source, performant |
| **Deployment** | Vercel | Latest | Zero-config, edge functions |

---

## 🎯 Core Stack

### **1. Next.js 14 (App Router)**

**Version**: `^14.2.0`  
**Purpose**: Full-stack React framework

**Why We Chose It**:
- ✅ **App Router**: Modern file-based routing
- ✅ **Server Components**: Better performance, SEO
- ✅ **API Routes**: Built-in backend
- ✅ **Image Optimization**: Automatic WebP conversion
- ✅ **Edge Functions**: Low latency globally
- ✅ **TypeScript**: First-class support

**Key Features Used**:
```typescript
// Server Components (RSC)
async function ToursPage() {
  const tours = await fetchTours(); // Runs on server
  return <ToursList tours={tours} />;
}

// Client Components
'use client';
function InteractiveMap() { ... }

// API Routes
export async function GET(request: Request) { ... }

// Dynamic Routing
app/tours/[slug]/page.tsx

// Streaming with Suspense
<Suspense fallback={<Loading />}>
  <ToursList />
</Suspense>
```

**Configuration** (`next.config.js`):
```javascript
module.exports = {
  images: {
    domains: ['images.unsplash.com'],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    serverActions: true,
  },
};
```

---

### **2. TypeScript 5.x**

**Version**: `^5.0.0`  
**Purpose**: Type-safe JavaScript

**Why We Chose It**:
- ✅ Catch bugs at compile time
- ✅ Better autocomplete in IDE
- ✅ Self-documenting code
- ✅ Refactoring confidence

**Type Examples**:
```typescript
// Tour type
interface Tour {
  id: string;
  name: string;
  slug: string;
  type: 'SUNRISE' | 'SUNSET' | 'FULL_DAY';
  difficulty: 'EASY' | 'MODERATE' | 'CHALLENGING';
  base_price: number;
}

// API response type
type ApiResponse<T> = {
  data?: T;
  error?: string;
  status: number;
};

// Component props
interface TourCardProps {
  tour: Tour;
  onFavorite: (id: string) => void;
}
```

---

### **3. Tailwind CSS 3.4**

**Version**: `^3.4.0`  
**Purpose**: Utility-first CSS framework

**Why We Chose It**:
- ✅ No CSS file bloat
- ✅ Consistent design system
- ✅ Dark mode built-in
- ✅ Responsive by default
- ✅ JIT compilation (fast)

**Configuration** (`tailwind.config.ts`):
```typescript
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: 'hsl(var(--primary))',
        // ... semantic tokens
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};
```

**Usage Pattern**:
```tsx
<div className="
  bg-background 
  text-foreground 
  dark:bg-background-elevated
  hover:scale-105
  transition-transform
">
  {/* Content */}
</div>
```

---

### **4. Framer Motion 11**

**Version**: `^11.0.0`  
**Purpose**: Animation library

**Why We Chose It**:
- ✅ Declarative animations
- ✅ Gesture support
- ✅ Layout animations
- ✅ Exit animations
- ✅ Server component compatible

**Usage Examples**:
```tsx
// Fade in on mount
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  <TourCard />
</motion.div>

// Hover scale
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Book Now
</motion.button>

// Stagger children
<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {tours.map((tour) => (
    <motion.div key={tour.id} variants={itemVariants}>
      <TourCard tour={tour} />
    </motion.div>
  ))}
</motion.div>
```

---

## 🗄️ Backend Stack

### **5. Supabase (PostgreSQL)**

**Version**: `^2.39.0`  
**Purpose**: Database, Auth, Storage, Real-time

**Why We Chose It**:
- ✅ **PostgreSQL**: Mature, reliable, ACID compliant
- ✅ **Real-time**: WebSocket subscriptions out of the box
- ✅ **Auth**: JWT-based, secure, easy to use
- ✅ **Storage**: S3-compatible, CDN
- ✅ **Row-Level Security**: Database-level permissions
- ✅ **Generated Types**: TypeScript types from schema
- ✅ **Free Tier**: 500 MB DB, perfect for starting

**Client Usage**:
```typescript
import { createClient } from '@supabase/supabase-js';

// Client-side (respects RLS)
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Server-side (bypasses RLS)
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);
```

**Query Examples**:
```typescript
// Simple select
const { data, error } = await supabase
  .from('tours')
  .select('*')
  .eq('is_active', true);

// Join tables
const { data } = await supabase
  .from('bookings')
  .select(`
    *,
    tour:tours(*),
    customer:customers(*)
  `)
  .eq('status', 'CONFIRMED');

// Real-time subscription
supabase
  .channel('posts')
  .on('postgres_changes', 
    { event: 'INSERT', schema: 'public', table: 'posts' },
    (payload) => {
      console.log('New post:', payload.new);
    }
  )
  .subscribe();
```

---

### **6. Stripe**

**Version**: `^14.0.0`  
**Purpose**: Payment processing

**Why We Chose It**:
- ✅ Industry standard
- ✅ Best documentation
- ✅ Secure by default
- ✅ Supports 135+ currencies
- ✅ Great testing tools

**Integration**:
```typescript
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

// Create payment intent
const paymentIntent = await stripe.paymentIntents.create({
  amount: totalAmount,
  currency: 'eur',
  metadata: {
    bookingId: booking.id,
    tourName: tour.name,
  },
});
```

---

### **7. OpenAI (GPT-4 Vision)**

**Version**: `^4.0.0`  
**Purpose**: AI image analysis and caption generation

**Why We Chose It**:
- ✅ Best-in-class image understanding
- ✅ Natural language generation
- ✅ Reliable API
- ✅ Well-documented

**Usage**:
```typescript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Analyze photo
const response = await openai.chat.completions.create({
  model: 'gpt-4-vision-preview',
  messages: [
    {
      role: 'user',
      content: [
        { type: 'text', text: 'Analyze this mountain photo' },
        { type: 'image_url', image_url: { url: imageUrl } },
      ],
    },
  ],
});
```

---

### **8. Resend + React Email**

**Versions**: `^2.0.0` + `^1.9.0`  
**Purpose**: Transactional emails

**Why We Chose It**:
- ✅ **Resend**: Developer-friendly API, great DX
- ✅ **React Email**: Build emails with React components
- ✅ Preview emails locally
- ✅ TypeScript support
- ✅ Free tier: 3,000 emails/month

**Email Template Example**:
```tsx
// src/emails/booking-confirmation.tsx
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
} from '@react-email/components';

export default function BookingConfirmation({ booking }) {
  return (
    <Html>
      <Head />
      <Body>
        <Container>
          <Text>Your booking is confirmed!</Text>
          <Text>Reference: {booking.reference}</Text>
          <Button href={`/booking/${booking.id}`}>
            View Details
          </Button>
        </Container>
      </Body>
    </Html>
  );
}
```

**Sending**:
```typescript
import { Resend } from 'resend';
import BookingConfirmation from '@/emails/booking-confirmation';

const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'Peaks & Pixels <bookings@peaksandpixels.com>',
  to: customer.email,
  subject: 'Booking Confirmed',
  react: BookingConfirmation({ booking }),
});
```

---

## 🎨 UI/UX Stack

### **9. MapLibre GL JS**

**Version**: `^4.0.0`  
**Purpose**: Interactive maps

**Why We Chose It**:
- ✅ Open-source (Mapbox fork)
- ✅ No API key required
- ✅ High performance
- ✅ Vector tiles
- ✅ 3D terrain support

**Usage**:
```tsx
import maplibregl from 'maplibre-gl';

const map = new maplibregl.Map({
  container: mapContainer.current!,
  style: 'https://demotiles.maplibre.org/style.json',
  center: [20.8018, 41.1170], // Ohrid
  zoom: 10,
});

// Add tour route
map.addSource('route', {
  type: 'geojson',
  data: routeGeoJSON,
});
```

---

### **10. Lucide React**

**Version**: `^0.300.0`  
**Purpose**: Icon library

**Why We Chose It**:
- ✅ 1,000+ icons
- ✅ Tree-shakeable
- ✅ Consistent design
- ✅ Easy to customize

**Usage**:
```tsx
import { MapPin, Calendar, Users, Heart } from 'lucide-react';

<MapPin className="w-5 h-5 text-primary" />
```

---

## 📦 Key Dependencies

### **Production Dependencies**

```json
{
  "next": "^14.2.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "@supabase/supabase-js": "^2.39.0",
  "tailwindcss": "^3.4.0",
  "framer-motion": "^11.0.0",
  "stripe": "^14.0.0",
  "openai": "^4.0.0",
  "resend": "^2.0.0",
  "@react-email/components": "^0.0.14",
  "maplibre-gl": "^4.0.0",
  "lucide-react": "^0.300.0",
  "next-themes": "^0.2.1",
  "react-hook-form": "^7.49.0",
  "zod": "^3.22.4"
}
```

### **Development Dependencies**

```json
{
  "typescript": "^5.0.0",
  "@types/node": "^20.0.0",
  "@types/react": "^18.2.0",
  "eslint": "^8.0.0",
  "eslint-config-next": "^14.2.0",
  "prettier": "^3.0.0",
  "autoprefixer": "^10.4.0",
  "postcss": "^8.4.0"
}
```

---

## 🔄 Alternative Considerations

### **What We Could Have Used Instead**

| Category | Chosen | Alternative | Why Not? |
|----------|--------|-------------|----------|
| Framework | Next.js | Remix | Less mature ecosystem |
| Database | Supabase | Firebase | Prefer SQL over NoSQL |
| Styling | Tailwind | Styled Components | Slower, more boilerplate |
| Payments | Stripe | PayPal | Worse developer experience |
| Email | Resend | SendGrid | More complex API |
| Maps | MapLibre | Google Maps | Costs money, closed source |

---

## 📊 Bundle Size Analysis

**Estimated Production Bundle**:
- First Load JS: ~250 KB
- Shared chunks: ~180 KB
- Page-specific: ~70 KB

**Optimization Techniques**:
- Tree-shaking (only import what you use)
- Code splitting (dynamic imports)
- Image optimization (Next.js Image)
- Font optimization (next/font)

---

## 🚀 Performance Benchmarks

**Lighthouse Scores** (Target):
- Performance: 90+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

**Key Metrics**:
- FCP (First Contentful Paint): < 1.5s
- LCP (Largest Contentful Paint): < 2.5s
- TTI (Time to Interactive): < 3.5s
- CLS (Cumulative Layout Shift): < 0.1

---

## 🔐 Security Stack

- **Authentication**: Supabase Auth (JWT)
- **Authorization**: Row-Level Security (RLS)
- **API Security**: CORS, rate limiting
- **Payment Security**: Stripe (PCI compliant)
- **Environment Vars**: Encrypted in Vercel
- **HTTPS**: Enforced on all routes

---

## 📚 Related Documentation

- [Architecture Overview](./01_ARCHITECTURE.md)
- [Database Schema](./03_DATABASE_SCHEMA.md)
- [Performance Guide](./10_PERFORMANCE.md)

---

**Last Updated**: December 2025  
**Stack Version**: 1.0

