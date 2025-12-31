# 🏗️ Content Machine - Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         PEAKS & PIXELS                               │
│                    Content Machine v1.0                              │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                         FRONTEND LAYER                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  PUBLIC ROUTES                      ADMIN ROUTES                     │
│  ┌──────────────┐                  ┌──────────────────────┐        │
│  │ /feed        │◄─────────────────┤ /admin/content       │        │
│  │ - Feed Grid  │                  │ - Dashboard          │        │
│  │ - Live Tours │                  │ - Stats              │        │
│  │ - Filters    │                  │ - Quick Actions      │        │
│  └──────────────┘                  └──────────────────────┘        │
│                                              │                       │
│                                     ┌────────┴────────┐            │
│                                     │                 │              │
│  NAVIGATION                  ┌──────▼───────┐  ┌─────▼──────┐     │
│  ┌──────────────┐            │   /library   │  │ /reels/new │     │
│  │ Header       │            │  Media Grid  │  │  Wizard    │     │
│  │ - Tours      │            │  Filters     │  │  4 Steps   │     │
│  │ - Live Feed  │◄───────────┤  Upload      │  │  Preview   │     │
│  │ - About      │            │  Collections │  └────────────┘     │
│  │ - Contact    │            └──────────────┘        │             │
│  └──────────────┘                   │                │             │
│                                      │         ┌──────▼───────┐    │
│                                      └────────►│  /upload     │    │
│                                                │  Drag & Drop │    │
│                                                │  Auto-tag    │    │
│                                                └──────────────┘    │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          API LAYER                                   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  CONTENT APIs              MEDIA APIs           AI APIs              │
│  ┌──────────────┐         ┌──────────────┐    ┌──────────────┐    │
│  │ /api/content │         │ /api/media   │    │ /api/ai      │    │
│  │              │         │              │    │              │    │
│  │ GET  posts   │         │ GET    :id   │    │ POST analyze │    │
│  │ POST posts   │         │ PATCH  :id   │    │ PUT  rank    │    │
│  │ POST like    │         │ DELETE :id   │    └──────┬───────┘    │
│  │ POST comment │         └──────────────┘           │             │
│  │ GET  live    │                                     │             │
│  │ POST upload  │         REEL APIs                  │             │
│  └──────────────┘         ┌──────────────┐           │             │
│                           │ /api/reels   │           │             │
│                           │              │           │             │
│                           │ POST generate│◄──────────┘             │
│                           │ GET  status  │                          │
│                           │ GET  list    │                          │
│                           └──────────────┘                          │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      EXTERNAL SERVICES                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  OPENAI GPT-4 Vision        SUPABASE              REMOTION           │
│  ┌──────────────┐          ┌──────────────┐     ┌──────────────┐  │
│  │ Photo        │          │ PostgreSQL   │     │ Video        │  │
│  │ Analysis     │          │ - posts      │     │ Generation   │  │
│  │              │          │ - media      │     │              │  │
│  │ • Tags       │          │ - comments   │     │ • Templates  │  │
│  │ • Captions   │          │ - likes      │     │ • Rendering  │  │
│  │ • Quality    │          │ - reels      │     │ • Export     │  │
│  │ • Faces      │          │ - collections│     └──────────────┘  │
│  │ • Mood       │          │              │                        │
│  └──────────────┘          │ Storage      │                        │
│                            │ - tour-media │                        │
│                            │ - reels      │                        │
│                            └──────────────┘                        │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────┐
│                       DATABASE SCHEMA                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  posts ──┬──< post_media >──── media_assets                         │
│    │     │                          │                                │
│    │     └──────────────────────────┴──> tours                      │
│    │                                                                  │
│    ├──< comments                                                     │
│    │                                                                  │
│    └──< likes                                                        │
│                                                                       │
│  reels ─────> media_assets (photo_ids)                              │
│                                                                       │
│  collections ──< collection_media >──> media_assets                 │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────┐
│                         DATA FLOW                                    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  1. PHOTO UPLOAD FLOW:                                               │
│     User uploads photo → Storage → Auto AI analysis → Tags/Score    │
│     → Save to media_assets → Show in library                         │
│                                                                       │
│  2. FEED POST CREATION:                                              │
│     Select photos from library → Create post → Link photos           │
│     → Publish → Appear in feed → Users can like/comment              │
│                                                                       │
│  3. REEL GENERATION:                                                 │
│     Select 10-30 photos → AI ranks by quality → Choose template     │
│     → Customize (music, captions) → Generate video → Save to DB     │
│     → Share on social media                                          │
│                                                                       │
│  4. SMART COLLECTIONS:                                               │
│     Upload photos → AI tags → Auto-sort into collections            │
│     (Recent, Top Rated, People, Landscapes, Golden Hour)             │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────┐
│                    COMPONENT HIERARCHY                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  Layout                                                              │
│  └── Header (with theme toggle)                                     │
│                                                                       │
│  Feed Page                                                           │
│  ├── LiveTourBanner                                                 │
│  ├── FeedFilters                                                    │
│  └── FeedGrid                                                       │
│      └── FeedPost (multiple)                                        │
│          ├── Image Gallery                                          │
│          ├── Like Button                                            │
│          └── Comment List                                           │
│                                                                       │
│  Library Page                                                        │
│  ├── LibraryFilters                                                 │
│  ├── SmartCollections                                               │
│  ├── BulkActions                                                    │
│  └── MediaGrid                                                      │
│      └── MediaCard (multiple)                                       │
│                                                                       │
│  Reel Generator                                                      │
│  ├── Step Indicator                                                 │
│  ├── PhotoSelector (AI scores)                                      │
│  ├── TemplateSelector (3 templates)                                │
│  ├── ReelCustomizer (music, captions)                              │
│  ├── ReelPreview                                                    │
│  └── GenerationQueue (progress)                                     │
│                                                                       │
│  Upload Page                                                         │
│  ├── Dropzone                                                       │
│  ├── File List                                                      │
│  └── Upload Progress                                                │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────┐
│                      SECURITY LAYERS                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  1. ROW-LEVEL SECURITY (RLS)                                         │
│     All tables have RLS policies                                     │
│     Users can only access their own content                          │
│                                                                       │
│  2. API VALIDATION                                                   │
│     Input validation on all endpoints                                │
│     File size limits (10MB)                                          │
│     MIME type checks                                                 │
│                                                                       │
│  3. ENVIRONMENT ISOLATION                                            │
│     Service role keys server-side only                               │
│     API keys in environment variables                                │
│     No sensitive data in client                                      │
│                                                                       │
│  4. STORAGE SECURITY                                                 │
│     Buckets with proper permissions                                  │
│     Signed URLs for private content                                  │
│     CDN with caching                                                 │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────┐
│                    PERFORMANCE OPTIMIZATIONS                         │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  FRONTEND:                        BACKEND:                           │
│  • Next.js Image optimization     • Database indexes                │
│  • Lazy loading                   • API caching (60s)               │
│  • Code splitting                 • Connection pooling              │
│  • Blur placeholders              • Query optimization              │
│  • Dynamic imports                • Batch operations                │
│                                                                       │
│  STORAGE:                         AI:                                │
│  • CDN delivery                   • Batch processing                │
│  • Image compression              • Async generation                │
│  • Format optimization            • Queue system ready              │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────┐
│                      DEPLOYMENT ARCHITECTURE                         │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  VERCEL (Frontend + API)                                             │
│  ┌────────────────────────────────────────┐                         │
│  │ Next.js App                            │                         │
│  │ • React Server Components              │                         │
│  │ • API Routes                           │                         │
│  │ • Static pages cached                  │                         │
│  │ • Edge functions ready                 │                         │
│  └────────────────────────────────────────┘                         │
│              │                │                                      │
│              ▼                ▼                                      │
│     ┌──────────────┐  ┌──────────────┐                             │
│     │ SUPABASE     │  │ OPENAI       │                             │
│     │ • Database   │  │ • GPT-4V API │                             │
│     │ • Storage    │  └──────────────┘                             │
│     │ • Auth       │                                                │
│     │ • Realtime   │                                                │
│     └──────────────┘                                                │
│                                                                       │
│  CDN (Cloudflare/Vercel)                                            │
│  ┌────────────────────────────────────────┐                         │
│  │ • Static assets                        │                         │
│  │ • Images                               │                         │
│  │ • Videos                               │                         │
│  │ • Global distribution                  │                         │
│  └────────────────────────────────────────┘                         │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────┐
│                         TECH STACK SUMMARY                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  FRONTEND                         BACKEND                            │
│  • Next.js 14                     • Next.js API Routes              │
│  • React 18                       • Supabase PostgreSQL             │
│  • TypeScript                     • Supabase Storage                │
│  • Tailwind CSS                   • OpenAI GPT-4 Vision             │
│  • Framer Motion                  • Remotion (video)                │
│  • React Dropzone                                                    │
│                                                                       │
│  DEPLOYMENT                       MONITORING                         │
│  • Vercel                         • Vercel Analytics                │
│  • Supabase Cloud                 • Error tracking ready            │
│  • CDN                            • Performance metrics             │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘
```

## Key Architectural Decisions

### 1. **Centralized Media Library**
All photos stored once, referenced multiple times. Reduces storage costs and ensures consistency.

### 2. **AI-First Pipeline**
Every photo analyzed on upload. Tags, quality scores, and metadata generated immediately.

### 3. **Separation of Concerns**
- Feed = Social engagement
- Library = Content management
- Reels = Marketing automation
- Each can operate independently

### 4. **Real-time Ready**
Database designed for Supabase Realtime. Can add live updates easily.

### 5. **Performance First**
- Lazy loading everywhere
- API caching
- Database indexes
- Image optimization
- Code splitting

### 6. **Security Hardened**
- RLS on all tables
- Server-side API keys
- Input validation
- File size limits
- XSS/SQL injection protection

### 7. **Scalable Design**
- Queue system ready for high volume
- CDN integration for global delivery
- Database can handle millions of records
- API can scale to edge functions

## Scaling Path

### Current Capacity:
- 10,000+ photos
- 1,000+ posts
- 100+ reels
- 10,000+ users
- 100 requests/second

### When to Scale:
- **50,000+ photos**: Add Redis cache
- **1M+ photos**: Shard database
- **500+ reels/day**: Dedicated workers
- **1000 req/s**: Edge functions + CDN

---

**This architecture supports rapid growth while maintaining performance and reliability.** 🚀

