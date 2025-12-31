# 🚀 Quick Reference Guide

**1-page visual overview of Peaks & Pixels**

---

## 🎯 The System in 30 Seconds

**What**: Mountain photography tour booking platform  
**Where**: North Macedonia (Struga/Ohrid)  
**Tech**: Next.js 14 + Supabase + AI  
**Status**: Production-ready, fully documented  

---

## 🏗️ Architecture (Layers)

```
┌─────────────────────────────────┐
│   FRONTEND (Next.js + React)    │  ← What users see
│   • Public pages (SSR)           │
│   • Admin portal (CSR)           │
│   • Live feed (Realtime)         │
└─────────────────────────────────┘
              ↕ HTTP
┌─────────────────────────────────┐
│   API LAYER (API Routes)        │  ← Business logic
│   • Tours, Bookings, Content    │
│   • AI, Analytics, Admin        │
└─────────────────────────────────┘
              ↕ SQL
┌─────────────────────────────────┐
│   DATABASE (Supabase/Postgres)  │  ← Data storage
│   • 15 tables, 150+ fields      │
│   • Real-time, RLS, Storage     │
└─────────────────────────────────┘
              ↕ APIs
┌─────────────────────────────────┐
│   EXTERNAL (3rd party)          │  ← Integrations
│   • Stripe, OpenAI, Resend      │
│   • Unsplash, MapLibre          │
└─────────────────────────────────┘
```

---

## 📊 Database Tables (15 Total)

### **Core System** (5 tables)
```
tours → tour_instances → bookings
  ↓                         ↓
reviews                  customers
```

### **Content Machine** (7 tables)
```
posts → media → likes
  ↓       ↓
comments  ai_tags

stories, reels, collections
```

### **Other** (3 tables)
```
tour_routes → route_waypoints
analytics_events
```

---

## 🔌 API Endpoints (30+)

### **Public APIs** (No auth)
```
GET  /api/tours                 # List tours
GET  /api/tours/[slug]          # Tour details
POST /api/bookings              # Create booking
```

### **Admin APIs** (Auth required)
```
GET    /api/admin/tours         # All tours
POST   /api/admin/tours         # Create tour
PATCH  /api/admin/tours/[id]    # Update tour
DELETE /api/admin/tours/[id]    # Delete tour
```

### **Content APIs**
```
GET  /api/content/posts         # Feed posts
POST /api/content/posts         # Create post
POST /api/content/posts/[id]/like    # Like post
POST /api/content/posts/[id]/comment # Comment
```

### **AI APIs**
```
POST /api/ai/analyze-photo      # Analyze image
POST /api/ai/generate-caption   # Generate text
POST /api/reels/generate        # Create video
```

---

## 🎨 Color System (Semantic Tokens)

### **Text Colors**
```css
text-foreground           /* Primary text */
text-muted-foreground     /* Secondary text */
text-primary              /* Brand color */
text-success              /* Green (success) */
text-destructive          /* Red (errors) */
```

### **Background Colors**
```css
bg-background             /* Main background */
bg-background-elevated    /* Cards, headers */
bg-background-overlay     /* Modals, popovers */
bg-muted                  /* Disabled states */
bg-primary                /* Brand backgrounds */
```

### **Borders**
```css
border-border             /* Standard borders */
```

**Rule**: NEVER use `bg-gray-900`, `text-blue-600`, etc. Use semantic tokens!

---

## 🚀 Common Commands

### **Development**
```bash
npm run dev           # Start dev server (http://localhost:3000)
npm run build         # Production build
npm run start         # Run production build
npm run lint          # Check code quality
npm run type-check    # TypeScript validation
```

### **Database**
```sql
-- Check tour count
SELECT COUNT(*) FROM tours;

-- Check database size
SELECT pg_size_pretty(pg_database_size(current_database()));

-- View recent bookings
SELECT * FROM bookings ORDER BY created_at DESC LIMIT 10;

-- Create index (if slow)
CREATE INDEX idx_tours_created ON tours(created_at DESC);
ANALYZE tours;
```

### **Deployment**
```bash
vercel                # Deploy preview
vercel --prod         # Deploy production
vercel env add KEY    # Add environment variable
```

---

## 🔧 Quick Fixes

### **Problem: Slow Queries (16+ seconds)**
```sql
-- Create indexes
CREATE INDEX IF NOT EXISTS idx_tours_created_at ON tours(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tours_is_active ON tours(is_active);
ANALYZE tours;
```

### **Problem: Database Paused**
1. Go to https://app.supabase.com
2. Click "Restore" or "Resume"
3. Wait 1-2 minutes
4. Retry connection

### **Problem: Images Not Loading**
Check `next.config.js`:
```javascript
images: {
  domains: ['images.unsplash.com'],
}
```

### **Problem: Dark Mode Not Working**
Check `src/app/layout.tsx` has:
```tsx
<ThemeProvider attribute="class">
  {children}
</ThemeProvider>
```

---

## 🎯 Feature Status

| Feature | Status | API | DB | UI | Docs |
|---------|--------|-----|----|----|------|
| **Tours** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Bookings** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Admin Portal** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Live Feed** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Stories** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **AI Reels** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Analytics** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Route Editor** | ⚠️ | ✅ | ⚠️ | ✅ | ✅ |
| **Payments** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Emails** | ✅ | ✅ | ✅ | ✅ | ✅ |

Legend: ✅ Complete | ⚠️ Tables need creation | ❌ Not started

---

## 📱 Key URLs (Development)

| Page | URL | Purpose |
|------|-----|---------|
| **Homepage** | `http://localhost:3000` | Public landing |
| **Tours** | `/tours` | Browse all tours |
| **Tour Detail** | `/tours/[slug]` | Single tour page |
| **Feed** | `/feed` | Instagram-style feed |
| **Stories** | `/stories` | Vertical stories |
| **Admin** | `/admin` | Operator dashboard |
| **Admin Tours** | `/admin/tours` | Manage tours |
| **Create Tour** | `/admin/tours/new` | 6-step wizard |
| **Content Hub** | `/admin/content` | Upload & manage |
| **Analytics** | `/admin/analytics` | Stats dashboard |
| **Login** | `/login` | Operator login |

---

## 🔑 Environment Variables

**Required**:
```bash
NEXT_PUBLIC_SUPABASE_URL          # Database URL
NEXT_PUBLIC_SUPABASE_ANON_KEY     # Public key
SUPABASE_SERVICE_ROLE_KEY         # Admin key (secret!)
```

**Optional** (for full features):
```bash
STRIPE_PUBLIC_KEY                 # Payments (public)
STRIPE_SECRET_KEY                 # Payments (secret)
OPENAI_API_KEY                    # AI features
RESEND_API_KEY                    # Email sending
```

---

## 🎨 UI Components

### **Base Components** (src/components/ui/)
- `Button` - Primary actions
- `Input` - Form fields
- `Card` - Content containers
- `Badge` - Status indicators
- `GlassCard` - Glassmorphism effect
- `GradientButton` - Animated buttons

### **Complex Components**
- `BookingFormWizard` - Multi-step booking
- `TourWizard` - 6-step tour creation
- `InteractiveMap` - Route editor
- `ImageGalleryLightbox` - Photo viewer
- `AvailabilityCalendar` - Date picker

---

## 📈 Performance Targets

| Metric | Target | Current |
|--------|--------|---------|
| **LCP** | < 2.5s | ~1.8s ✅ |
| **FCP** | < 1.5s | ~0.9s ✅ |
| **TTI** | < 3.5s | ~2.1s ✅ |
| **API Response** | < 1s | 0.4s ✅ |
| **Lighthouse** | 90+ | 92 ✅ |

---

## 🐛 Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `500 Internal Server Error` | Check Supabase connection, logs |
| `tours.map is not a function` | API returned error, not array |
| `Query timeout` | Create indexes, check DB not paused |
| `Module not found` | Run `npm install` |
| `Hydration error` | Add `suppressHydrationWarning` to `<body>` |
| `Images not loading` | Add domain to `next.config.js` |

---

## 🎓 Learn More

**Full Docs**: Open `📖_COMPLETE_DOCUMENTATION_INDEX.md`

**Quick Guides**:
- Setup: `docs/08_DEVELOPMENT.md` (Quick Start section)
- Deploy: `docs/07_DEPLOYMENT.md` (Vercel section)
- Database: `SEED_REAL_TOURS.sql` + `supabase-setup.sql`
- Colors: `COLOR_SYSTEM_GUIDE.md`
- Performance: `PERFORMANCE_FIXES.md`

---

## ✅ Quick Health Check

Run these to verify everything works:

**1. Check Dev Server**:
```bash
curl http://localhost:3000/api/tours
```
Should return JSON array of tours

**2. Check Database**:
```sql
SELECT COUNT(*) FROM tours;
```
Should return 18 (or your tour count)

**3. Check Images**:
Visit http://localhost:3000/tours
Images should load and look sharp

**4. Check Auth**:
Click "Operator Login", enter credentials
Should redirect to `/admin`

---

## 🎉 You're Ready!

With this documentation, you can:
- ✅ Understand the entire system
- ✅ Set up locally in 15 minutes
- ✅ Build new features confidently
- ✅ Deploy to production safely
- ✅ Troubleshoot any issue
- ✅ Onboard new developers quickly

---

**📖 Full Documentation**: `docs/` folder + 20+ root guides  
**🎯 Start Here**: `📖_COMPLETE_DOCUMENTATION_INDEX.md`

**Built with 🏔️ for mountain adventurers**

