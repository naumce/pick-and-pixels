# Peaks & Pixels - Project Brief
## Premium Mountain Photography Tourism Platform

**Version**: 1.0  
**Date**: December 3, 2025  
**Status**: Ready for Implementation  
**Estimated Timeline**: 10 weeks to MVP launch  
**Budget**: €4,000-8,000 (development) + €20/year (Year 1 operating costs)

---

## 🎯 Executive Summary

**Peaks & Pixels** is a premium mountain tourism booking platform that combines guided mountain expeditions with professional photography instruction in the Struga/Ohrid region of North Macedonia. The platform positions itself as the "Linear/Notion of mountain tourism" with a cutting-edge 2025 SaaS aesthetic featuring glassmorphism, smooth animations, and a luxurious user experience.

**Market Position**: First-mover in photography-focused mountain tourism in North Macedonia  
**Target Market**: Photography enthusiasts, content creators, adventure tourists (Europe + Global)  
**Business Model**: Per-booking revenue (€40-350/person), commission-free direct bookings  
**Competitive Advantage**: Dual expertise (certified mountain guide + professional photographer), premium digital experience

---

## 🔥 The Problem

### Market Gaps
1. **Untapped Mountain Tourism**: Struga/Ohrid region attracts lake tourism, but mountain potential is underdeveloped
2. **Photography Tourism Deficit**: Global market for photography tours lacks offerings in Macedonia  
3. **Content Creator Needs**: Travel bloggers and Instagram creators seek photogenic experiences with expert guidance
4. **Disconnected Services**: Existing guides lack photography expertise; photographers lack mountain credentials

### Customer Pain Points
- Tourists want mountain access but lack local knowledge and safety guidance
- Photography enthusiasts struggle to find optimal locations and timing
- Content creators need unique viewpoints and photo spots
- Generic tourism sites don't match 2025 user experience expectations
- Manual booking processes are friction-heavy

---

## 💡 The Solution

### Platform Overview

A **premium booking and operations platform** that enables:

**For Customers**:
- 🏔️ Discover mountain photography tours with stunning visuals
- 📅 Book and pay online securely (Stripe, PayPal, bank transfer)
- 📧 Receive automated confirmations and pre-tour preparation emails
- 📱 Access booking details on mobile
- ⭐ Leave reviews and share experiences

**For Operator (Solo Founder)**:
- 📊 Manage tour schedules and availability
- 👥 Track bookings and participant information
- ✅ Use automated pre-tour checklists (safety, weather, equipment)
- 📱 Access mobile-optimized dashboard in the field
- 💰 Track revenue and financial performance
- 🤝 Manage partner referrals and commissions

### Tour Offerings

**Tier 1**: Sunrise/Sunset Photography Tours (€40-60/person, 3-4 hours)  
**Tier 2**: Full-Day Adventures (€80-120/person, 8-10 hours)  
**Tier 3**: Multi-Day Expeditions (€200-350/person, 2-3 days, camping)  
**Tier 4**: Specialized Workshops (€60-100/person, astrophotography, drone, wildlife)  
**Tier 5**: Private Custom Tours (€150-300/day, exclusive experiences)

---

## 🎨 Design Philosophy

### Premium 2025 SaaS Aesthetic

**Visual Language**:
- **Glassmorphism**: Backdrop blur, translucent surfaces, subtle borders
- **Gradients**: Soft, sophisticated color transitions
- **Shadows**: Layered depth with soft-lg shadows
- **Animations**: Smooth 300-400ms transitions with custom easing
- **Typography**: Geist Sans, Inter Variable (clean, modern)
- **Dark Mode**: Not inverted - designed separately for elite feel

**Inspiration**: Linear, Notion, Arc Browser, Vercel, Tailwind marketing sites

**Color Palette**:
- Light mode: Clean whites, soft grays, subtle blues
- Dark mode: Deep blacks, refined grays, accent highlights
- Both themes feel premium, balanced, emotionally satisfying

**Micro-interactions**:
- Hover states with scale and glow
- Button feedback with tactile motion
- Loading states with skeleton animations
- Form validation with inline feedback
- Scroll-triggered fade-ins and slide-ups

---

## 🛠️ Technology Stack

### The Cutting-Edge 2025 Stack

```
┌─────────────────────────────────────────────────┐
│ FRONTEND                                         │
│ • Next.js 14+ (App Router, Server Components)   │
│ • React 18+ (Suspense, Transitions)             │
│ • TypeScript 5+ (Strict mode, end-to-end types) │
│ • Tailwind CSS 4+ (Utility-first, purged)       │
│ • shadcn/ui (40+ accessible components)         │
│ • Framer Motion (Premium animations)            │
│ • React Hook Form + Zod (Type-safe forms)       │
├─────────────────────────────────────────────────┤
│ BACKEND                                          │
│ • Supabase (PostgreSQL + Auth + Storage)        │
│ • Next.js API Routes + Server Actions           │
│ • Prisma ORM (Type-safe database queries)       │
│ • Row-Level Security (Database-level auth)      │
├─────────────────────────────────────────────────┤
│ INFRASTRUCTURE                                   │
│ • Vercel (Hosting, Edge Network, Serverless)    │
│ • Vercel Analytics + Speed Insights             │
│ • Supabase PostgreSQL (500MB free → 8GB Pro)    │
│ • Supabase Storage (1GB free → 100GB Pro)       │
├─────────────────────────────────────────────────┤
│ INTEGRATIONS                                     │
│ • Stripe (Payments: Elements, Payment Intents)  │
│ • Resend (Email: React Email templates)         │
│ • Uploadthing (File uploads for photos)         │
│ • OpenWeatherMap (Weather forecasting)          │
│ • PSS (Mountain Rescue coordination)            │
└─────────────────────────────────────────────────┘
```

### Why This Stack?

✅ **Modern & Premium**: Latest React patterns (Server Components, Suspense)  
✅ **Type-Safe**: TypeScript everywhere catches errors before runtime  
✅ **Performant**: Server Components = zero JS for static content, edge caching  
✅ **Scalable**: Serverless auto-scales from 1 to 10,000+ users  
✅ **Developer Experience**: Hot reload, preview deployments, excellent tooling  
✅ **Cost-Effective**: Free tiers cover Year 1, scales with revenue  
✅ **Proven**: Used by Linear, Vercel, Cal.com, and other top SaaS companies

---

## 📊 Database Architecture

### PostgreSQL Schema (9 Tables)

**Core Tables**:
1. **tours** - Tour catalog (name, description, pricing, location, media, SEO)
2. **tour_instances** - Scheduled tours (date/time, availability, status)
3. **customers** - Customer profiles (contact info, preferences, CRM data)
4. **bookings** - Reservations (participants, payment, waivers, status)

**Supporting Tables**:
5. **partners** - Referral program (hotels, agencies, commission tracking)
6. **reviews** - Customer ratings and testimonials
7. **financial_transactions** - Payment and refund tracking
8. **equipment** - Inventory and maintenance logs
9. **incidents** - Safety incident reporting

**Security**: Row-Level Security (RLS) policies ensure customers only see their data, operators see everything

**Performance**: 20+ indexes, optimized queries, connection pooling

---

## ✨ Key Features

### Customer-Facing Features (Public)

**Tour Discovery**:
- 🔍 Search and filter by type, difficulty, duration, price
- 📸 Stunning photo galleries with lightbox
- 🗺️ Interactive maps showing meeting points
- 📱 Mobile-responsive, touch-optimized
- ⚡ Fast loading (< 3s via edge caching)
- 🔎 SEO-optimized (meta tags, structured data, sitemap)

**Booking Flow**:
- 📅 Visual calendar showing availability
- 👥 Multi-participant booking with details
- 💳 Secure payment (Stripe: card, Apple Pay, Google Pay)
- 🏦 Alternative payment (PayPal, bank transfer)
- ✍️ Electronic waiver signature
- 📧 Instant confirmation email with calendar invite

**Communication**:
- ✅ Immediate booking confirmation
- 📬 Pre-tour reminders (7 days, 2 days, evening before)
- ☁️ Weather updates and packing tips
- 📷 Post-tour photo delivery links
- ⭐ Review request with direct link

### Operator Dashboard (Private)

**Tour Management**:
- ➕ Create and schedule tours (one-time or recurring)
- 📋 Manage tour details, pricing, photos
- 📊 View booking status and capacity
- 🔄 Duplicate tours for easy scheduling

**Booking Management**:
- 📜 View all bookings with filters
- 👤 Access participant details and emergency contacts
- 💰 Process cancellations and refunds
- 📞 Manual booking creation (phone/email bookings)

**Pre-Tour Preparation**:
- ✅ Automated checklists (48 hours before tour)
- 🌤️ Weather forecasting and go/no-go decisions
- 🚨 PSS (Mountain Rescue) notification system
- 📱 Mobile-optimized tour day view (offline-capable)

**Customer Management**:
- 📇 Customer database with booking history
- 💬 Communication logs
- 🏆 Loyalty tracking
- 📊 Lifetime value metrics

**Analytics**:
- 💵 Revenue tracking by tour type and time period
- 📈 Booking conversion rates
- ⭐ Customer satisfaction scores
- 🤝 Partner referral performance

---

## 📅 Implementation Plan

### 10-Week Development Timeline

**Week 1: Foundation** (Tasks 1-25)
- Next.js project setup with TypeScript
- Tailwind CSS + shadcn/ui configuration
- Supabase project creation
- Vercel deployment pipeline
- Design system tokens

**Weeks 2-3: Public Website** (Tasks 26-50)
- Homepage with hero and animations
- Tour catalog with filters
- Tour detail pages with galleries
- About, contact, blog pages
- SEO optimization

**Week 4: Booking Flow** (Tasks 51-80)
- Availability calendar
- Multi-step booking form
- Stripe payment integration
- Booking confirmation

**Week 5: Email System** (Tasks 81-95)
- Resend setup and templates
- Automated email scheduling
- 7 email types (confirmation, reminders, review requests)

**Week 6: Authentication** (Tasks 96-105)
- Supabase Auth setup
- Dashboard layout with sidebar
- Route protection

**Weeks 6-7: Tour Management** (Tasks 106-118)
- Tour CRUD operations
- Tour scheduling
- Image uploads
- Capacity management

**Week 7: Booking Management** (Tasks 119-128)
- Bookings list and filters
- Booking details and modifications
- Cancellations and refunds
- Participant rosters

**Week 8: Pre-Tour Features** (Tasks 129-140)
- Automated checklists
- Weather integration
- PSS notification
- Mobile tour day view

**Weeks 8-9: Additional Features** (Tasks 141-160)
- Customer management
- Partner management
- Settings and configuration
- Stripe webhooks
- Reviews system

**Week 10: Polish & Launch** (Tasks 161-243)
- Performance optimization
- SEO and analytics
- Security hardening
- Testing (E2E, mobile, accessibility)
- Content population
- Soft launch

### 243-Item Implementation Checklist

Each task is:
- ✅ **Atomic**: Single, focused action
- 📋 **Sequential**: Tasks build on previous work
- 🎯 **Specific**: Clear acceptance criteria
- ⏱️ **Estimated**: Time estimates included
- 📝 **Documented**: References to architecture docs

---

## 💰 Budget & Costs

### Development Investment (One-Time)

**Option 1: Freelance Developer** (Recommended)
- Cost: €4,000-8,000
- Timeline: 10 weeks (2-3 months)
- Deliverable: Complete MVP as specified
- Risk: Low (clear specs, proven stack)

**Option 2: Technical Co-Founder**
- Cost: Equity/revenue share
- Timeline: 10-12 weeks (part-time)
- Deliverable: Complete MVP + ongoing support
- Risk: Medium (availability, commitment)

**Option 3: Development Agency**
- Cost: €10,000-20,000
- Timeline: 12-16 weeks
- Deliverable: MVP + documentation + support
- Risk: Low (professional delivery)

### Operating Costs

**Year 1** (500 bookings, €32,000 revenue):
- Vercel: €0 (free tier, 100GB bandwidth)
- Supabase: €0 (free tier, 500MB DB, 1GB storage)
- Resend: €0 (free tier, 3,000 emails/month)
- Stripe: €0 base (2.9% + €0.30 = ~€1,000 on transactions)
- Domain: €20/year
- **Total Fixed**: €20/year
- **Total Variable**: ~€1,000/year

**Year 2-3** (1,000-2,000 bookings, €64K-128K revenue):
- Vercel Pro: €240/year
- Supabase Pro: €300/year
- Resend: €0-240/year
- Stripe: ~€2,000-4,000/year (on transactions)
- Domain: €20/year
- **Total Fixed**: €560-800/year
- **Total Variable**: ~€2,000-4,000/year

### ROI Projections

**Year 1** (Moderate Scenario):
- Revenue: €32,000
- Development: €6,000 (amortized)
- Fixed Costs: €20
- Variable Costs: €1,000
- **Net Profit**: €25,000
- **ROI**: 357%

**Year 2** (no development cost):
- Revenue: €64,000
- Total Costs: €2,560
- **Net Profit**: €61,440
- **ROI**: 2,400%

---

## 📈 Business Projections

### Revenue Scenarios (Year 1)

**Conservative** (50 tours, 5 participants avg, €70 avg):
- Total Revenue: **€17,500**
- Net Profit: ~€10,500
- ROI: 75%

**Moderate** (80 tours, 5 participants avg, €80 avg):
- Total Revenue: **€32,000**
- Net Profit: ~€25,000
- ROI: 357%

**Optimistic** (120 tours, 6 participants avg, €85 avg):
- Total Revenue: **€61,200**
- Net Profit: ~€54,000
- ROI: 800%

### Growth Trajectory

**Year 1**: Establish brand, 250-500 participants  
**Year 2**: Expand offerings, 500-1,000 participants  
**Year 3**: Add guides, 1,000-2,000 participants, €128K revenue

---

## 🎯 Success Metrics

### Technical KPIs

- ⚡ Page load time: < 3 seconds (Target: < 2s)
- 🔄 Booking conversion rate: 3-5% (visitors to bookings)
- 💳 Payment success rate: > 95%
- 📧 Email delivery rate: > 99%
- 📱 Mobile traffic: 60-70% (mobile-optimized)
- ⭐ Lighthouse score: 90+ (performance, accessibility, SEO)

### Business KPIs

- 📊 Bookings per month: 6-10 (Year 1)
- 💰 Average booking value: €350-500
- 🔁 Repeat customer rate: 20-30%
- ⭐ Average review rating: 4.5+ / 5
- 🤝 Partner referrals: 30-40% of bookings
- 📈 Revenue growth: 50-100% year-over-year

### Tourism Impact (Municipality Reporting)

- 👥 Participants: 250-500 (Year 1)
- 🌍 Social media reach: 50,000+ impressions
- 💼 Local partnerships: 5-10 businesses engaged
- 💶 Economic impact: €30,000-60,000 tourism spend
- 📰 Media coverage: Regional and international features

---

## 🔐 Security & Compliance

### Security Measures

✅ **Payment Security**: PCI DSS Level 1 via Stripe (no card data stored)  
✅ **Data Encryption**: TLS 1.3 in transit, AES-256 at rest  
✅ **Authentication**: Secure JWT tokens, refresh tokens, optional 2FA  
✅ **Authorization**: Row-level security at database level  
✅ **Input Validation**: Zod schemas prevent injection attacks  
✅ **API Security**: Rate limiting, CORS, CSRF protection  
✅ **Security Headers**: CSP, HSTS, X-Frame-Options configured  

### Compliance

✅ **GDPR**: Data minimization, right to erasure, data portability, consent management  
✅ **PCI DSS**: Level 1 compliance via Stripe  
✅ **WCAG 2.1 AA**: Accessible to users with disabilities  
✅ **Local Regulations**: Macedonian data protection laws (verified with legal counsel)  

### Backup & Recovery

✅ **Daily Backups**: Automated database backups, 30-day retention  
✅ **Disaster Recovery**: < 24 hour restore capability  
✅ **Uptime**: 99.5% target (Vercel 99.99% + Supabase 99.9% SLAs)  

---

## 🚀 Launch Strategy

### Pre-Launch (Weeks 8-10)

1. **Beta Testing**: 5-10 friends/family test bookings
2. **Content Creation**: Professional tour photos, descriptions, blog posts
3. **Partner Outreach**: 5-10 hotels/agencies for referral program
4. **Social Media Setup**: Instagram, Facebook, YouTube channels
5. **SEO Preparation**: Submit sitemap, set up Search Console

### Soft Launch (Week 11)

1. **Limited Availability**: 2-3 tour types, limited dates
2. **Promotional Pricing**: Early bird discounts for first 50 bookings
3. **Feedback Collection**: Survey all participants, iterate quickly
4. **Social Proof**: Collect reviews and testimonials
5. **Analytics Monitoring**: Track conversions, fix friction points

### Full Launch (Month 4)

1. **Full Tour Portfolio**: All 5 tiers available
2. **Marketing Campaign**: Social media ads, influencer partnerships
3. **Partnership Activation**: Hotels, agencies referring customers
4. **PR Outreach**: Regional tourism media, travel blogs
5. **Scaling**: Increase tour frequency based on demand

---

## 📋 Requirements Summary

### What's Needed to Start

**From Founder**:
- [ ] Mountain guide certification (in progress or obtained)
- [ ] Photography portfolio (showcase work)
- [ ] Business registration (individual entrepreneur or association)
- [ ] Insurance (liability and accident coverage)
- [ ] Tour content (descriptions, photos, logistics)

**From Developer** (if hiring):
- [ ] 10 weeks availability (can be part-time: 20-30 hours/week)
- [ ] Next.js, React, TypeScript experience
- [ ] Tailwind CSS familiarity
- [ ] Supabase or PostgreSQL knowledge
- [ ] Stripe integration experience

**Service Accounts** (free tiers initially):
- [ ] Vercel account (connect GitHub)
- [ ] Supabase project
- [ ] Stripe account (test mode → live mode)
- [ ] Resend account
- [ ] Domain registration (€10-20/year)

---

## ✅ Why This Will Succeed

### Market Advantages

1. **First-Mover**: No direct competition in photography mountain tourism in North Macedonia
2. **Growing Market**: Photography tourism growing 15-20% annually globally
3. **Social Media Driven**: Instagram/TikTok drive demand for photogenic destinations
4. **Balkan Discovery**: Western Europe increasingly exploring Balkan destinations
5. **Year-Round**: Different seasons offer different photography opportunities

### Product Advantages

1. **Premium Positioning**: 2025 SaaS aesthetic attracts premium customers willing to pay more
2. **Dual Expertise**: Certified guide + professional photographer = unique value proposition
3. **Efficient Operations**: Automated systems reduce operator overhead
4. **Scalable Technology**: Can grow from 500 to 50,000 participants without rebuilding
5. **Low Fixed Costs**: €20/year Year 1 = sustainable even with slow start

### Execution Advantages

1. **Clear Plan**: 243-item checklist removes ambiguity
2. **Proven Stack**: Technologies used by top SaaS companies (Linear, Notion, Cal.com)
3. **Complete Documentation**: Architecture, design, security all specified
4. **Low Risk**: €4K-8K investment, high ROI potential (357%+ Year 1)
5. **Municipal Support**: Subsidy program validates market need

---

## 🎬 Next Steps

### Immediate Actions (Week 0)

1. **Review & Approve**: Architecture documentation (Phase 3)
2. **Secure Funding**: Development budget (€4,000-8,000)
3. **Hire Developer**: Post job listing or engage freelancer
4. **Register Services**: Vercel, Supabase, Stripe, Resend accounts
5. **Register Domain**: peaksandpixels.com or .mk

### Week 1: Kickoff

1. **Developer Onboarding**: Share architecture docs, checklist
2. **Project Setup**: Initialize Next.js, configure tools
3. **Design Review**: Finalize color palette, typography, components
4. **Content Preparation**: Start writing tour descriptions

### Weeks 2-10: Development

- Follow 243-item checklist sequentially
- Weekly progress reviews
- Continuous deployment to preview environment
- Test each feature as it's built

### Week 11: Launch

- Soft launch to beta testers
- Collect feedback and iterate
- Full public launch with marketing campaign

---

## 📞 Project Contacts

**Founder/Operator**: [Name]  
**Email**: [Email]  
**Phone**: [Phone]  
**Location**: Struga, North Macedonia  

**Project Repository**: [GitHub URL]  
**Staging Environment**: [Vercel preview URL]  
**Production URL**: https://peaksandpixels.com (post-launch)

---

## 📚 Reference Documents

**Phase 1**: Business Analysis (`tourism_subsidy_planning/01_business_analysis/`)
- Business concept: Peaks & Pixels
- Market analysis and competitive landscape
- Financial projections and revenue model
- Quality Score: 93/100

**Phase 2**: Functional Requirements (`tourism_subsidy_planning/02_functional_requirements/`)
- 10 Epics, 46 User Stories
- Complete acceptance criteria
- Data models and business rules
- Quality Score: 92/100

**Phase 3**: Architecture Design (`tourism_subsidy_planning/03_architecture_design/`)
- Complete system architecture
- 243-item implementation checklist
- Database schema and security architecture
- Quality Score: 96/100

---

## 💎 Final Thoughts

Peaks & Pixels is positioned to become the **premier mountain photography tourism brand in the Balkans** by combining:

- ✨ **Premium digital experience** (Linear/Notion-quality UX)
- 🏔️ **Unique dual expertise** (guide + photographer)
- 🚀 **Modern technology** (cutting-edge 2025 stack)
- 💰 **Cost-effective operations** (€20/year Year 1)
- 📈 **Scalable architecture** (10x growth ready)
- 🎯 **Clear execution plan** (243-item checklist)

With €4K-8K investment and 10 weeks of development, this project can generate **€25K+ profit in Year 1** (357% ROI) while establishing a sustainable, scalable mountain tourism business.

**The architecture is complete. The plan is clear. It's time to build.** 🚀

---

**Document Status**: ✅ Ready for Implementation  
**Last Updated**: December 3, 2025  
**Version**: 1.0

