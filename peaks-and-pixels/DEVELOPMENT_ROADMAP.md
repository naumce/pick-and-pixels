# Peaks & Pixels - Development Roadmap 🗓️

**10-Week Implementation Plan**  
**243 Tasks → MVP Launch**

---

## 📋 Overview

This roadmap breaks down the complete implementation into 10 weekly sprints. Each sprint contains specific, actionable tasks from the master 243-item checklist found in `docs/03_architecture_design/03_design_mode.md`.

**Total Timeline**: 10 weeks (50 work days)  
**Average**: ~5 tasks per day  
**Complexity**: Progressive (simple → complex)  
**Approach**: Vertical slices (working features each week)

---

## 🎯 Success Criteria

Each week should result in a **deployable, testable feature** that can be demonstrated.

**Quality Gates**:
- ✅ All tasks in the week completed
- ✅ Code deployed to preview environment
- ✅ Manual testing passed
- ✅ No critical bugs
- ✅ Documentation updated

---

## 📅 Week-by-Week Breakdown

### **Week 1: Project Foundation** (Tasks 1-25)

**Goal**: Set up development environment, initialize project, establish design system

#### 📦 Phase 1: Project Initialization (Tasks 1-10)
- [ ] **Task 1**: Initialize Next.js 14+ with TypeScript, App Router
- [ ] **Task 2**: Configure `next.config.js` (images, env, security headers)
- [ ] **Task 3**: Set up ESLint + Prettier with strict rules
- [ ] **Task 4**: Install Tailwind CSS 4 with custom config
- [ ] **Task 5**: Install shadcn/ui CLI and dependencies
- [ ] **Task 6**: Set up project folder structure (`/app`, `/components`, `/lib`)
- [ ] **Task 7**: Create `.env.local` template with all required variables
- [ ] **Task 8**: Initialize Git repo with `.gitignore`
- [ ] **Task 9**: Create Vercel project and connect GitHub
- [ ] **Task 10**: Set up CI/CD pipeline (auto-deploy on push)

#### 🎨 Phase 2: Design System (Tasks 11-20)
- [ ] **Task 11**: Define color palette tokens (light/dark mode variables)
- [ ] **Task 12**: Configure typography system (Geist Sans, Inter Variable)
- [ ] **Task 13**: Set up spacing, border radius, shadow scales
- [ ] **Task 14**: Create base layout component with responsive container
- [ ] **Task 15**: Build `Button` component (variants: primary, secondary, ghost)
- [ ] **Task 16**: Build `Card` component with glassmorphism effects
- [ ] **Task 17**: Build `Input` component with validation states
- [ ] **Task 18**: Build `Badge` component for tags and status
- [ ] **Task 19**: Create animation presets (fade-in, slide-up, scale)
- [ ] **Task 20**: Build Storybook or component showcase page

#### 🗄️ Phase 3: Database Setup (Tasks 21-25)
- [ ] **Task 21**: Create Supabase project and note credentials
- [ ] **Task 22**: Install Prisma and initialize schema
- [ ] **Task 23**: Define all 9 database tables in `schema.prisma`
- [ ] **Task 24**: Run initial migration to create tables
- [ ] **Task 25**: Set up Supabase Row-Level Security (RLS) policies

**✅ Week 1 Deliverable**: Working Next.js app with design system deployed to Vercel

---

### **Weeks 2-3: Public Website** (Tasks 26-70)

**Goal**: Build customer-facing pages with premium UX

#### 🏠 Phase 4: Homepage (Tasks 26-40)
- [ ] **Task 26**: Design hero section with gradient background
- [ ] **Task 27**: Implement hero text with animated gradient effect
- [ ] **Task 28**: Add CTA buttons with hover animations
- [ ] **Task 29**: Create scroll-down indicator with bounce animation
- [ ] **Task 30**: Build "Featured Tours" section with 3-card grid
- [ ] **Task 31**: Add tour card hover effects (lift + glow)
- [ ] **Task 32**: Create "How It Works" section with 4 steps
- [ ] **Task 33**: Implement step icons with reveal animations
- [ ] **Task 34**: Build testimonials carousel with auto-rotate
- [ ] **Task 35**: Add social proof section (booking counter, reviews)
- [ ] **Task 36**: Create Instagram feed integration mockup
- [ ] **Task 37**: Build newsletter signup form with validation
- [ ] **Task 38**: Implement footer with links and contact info
- [ ] **Task 39**: Add scroll-triggered animations throughout
- [ ] **Task 40**: Optimize images with Next.js Image component

#### 🔍 Phase 5: Tour Catalog (Tasks 41-55)
- [ ] **Task 41**: Create `/tours` page layout with sidebar
- [ ] **Task 42**: Build filter sidebar (type, difficulty, duration, price)
- [ ] **Task 43**: Implement search bar with debounced input
- [ ] **Task 44**: Create tour grid with responsive columns
- [ ] **Task 45**: Build tour card component (image, title, price, rating)
- [ ] **Task 46**: Add "Quick View" modal on card hover
- [ ] **Task 47**: Implement sorting dropdown (price, rating, date)
- [ ] **Task 48**: Add pagination or infinite scroll
- [ ] **Task 49**: Build empty state for no results
- [ ] **Task 50**: Add loading skeletons for tour cards
- [ ] **Task 51**: Implement filter reset button
- [ ] **Task 52**: Create URL params for shareable filtered views
- [ ] **Task 53**: Add tour count indicator ("24 tours found")
- [ ] **Task 54**: Optimize catalog page for SEO (meta tags)
- [ ] **Task 55**: Test mobile responsiveness

#### 📸 Phase 6: Tour Detail Page (Tasks 56-70)
- [ ] **Task 56**: Create `/tours/[slug]` dynamic route
- [ ] **Task 57**: Build hero image gallery with lightbox
- [ ] **Task 58**: Implement image zoom on hover
- [ ] **Task 59**: Add gallery thumbnails with smooth transitions
- [ ] **Task 60**: Create tour info section (duration, difficulty, group size)
- [ ] **Task 61**: Build description section with rich text formatting
- [ ] **Task 62**: Add "What's Included" list with icons
- [ ] **Task 63**: Create "What to Bring" checklist
- [ ] **Task 64**: Build interactive map with meeting point marker
- [ ] **Task 65**: Add weather widget showing 5-day forecast
- [ ] **Task 66**: Implement "Similar Tours" carousel
- [ ] **Task 67**: Build reviews section with ratings breakdown
- [ ] **Task 68**: Add sticky booking sidebar with price and CTA
- [ ] **Task 69**: Optimize SEO with structured data (JSON-LD)
- [ ] **Task 70**: Generate sitemap for all tour pages

**✅ Week 2-3 Deliverable**: Complete public website with tour discovery

---

### **Week 4: Booking System** (Tasks 71-110)

**Goal**: Implement end-to-end booking flow with payments

#### 📅 Phase 7: Availability Calendar (Tasks 71-80)
- [ ] **Task 71**: Install and configure `react-day-picker`
- [ ] **Task 72**: Create Supabase function to fetch tour instances
- [ ] **Task 73**: Build calendar component with available dates highlighted
- [ ] **Task 74**: Add date selection with visual feedback
- [ ] **Task 75**: Show capacity indicator on each date (e.g., "5/8 spots left")
- [ ] **Task 76**: Implement sold-out state styling
- [ ] **Task 77**: Add date range selection for multi-day tours
- [ ] **Task 78**: Create mobile-optimized calendar view
- [ ] **Task 79**: Add calendar legend (available, limited, sold out)
- [ ] **Task 80**: Implement date validation (no past dates)

#### 📝 Phase 8: Booking Form (Tasks 81-95)
- [ ] **Task 81**: Create multi-step booking form wizard (3 steps)
- [ ] **Task 82**: Build Step 1: Date selection recap with edit option
- [ ] **Task 83**: Build Step 2: Participant information form
- [ ] **Task 84**: Add dynamic participant fields (lead + additional)
- [ ] **Task 85**: Implement email validation with regex
- [ ] **Task 86**: Add phone number input with country code picker
- [ ] **Task 87**: Create emergency contact fields
- [ ] **Task 88**: Build Step 3: Payment method selection
- [ ] **Task 89**: Add payment options (Stripe, PayPal, bank transfer)
- [ ] **Task 90**: Implement booking summary sidebar
- [ ] **Task 91**: Add promo code input with validation
- [ ] **Task 92**: Calculate total price dynamically
- [ ] **Task 93**: Create terms & conditions checkbox
- [ ] **Task 94**: Add electronic waiver signature (signature pad)
- [ ] **Task 95**: Implement form validation with Zod schemas

#### 💳 Phase 9: Stripe Integration (Tasks 96-110)
- [ ] **Task 96**: Install `@stripe/stripe-js` and `stripe` packages
- [ ] **Task 97**: Set up Stripe account and get API keys
- [ ] **Task 98**: Create Stripe Products and Prices in dashboard
- [ ] **Task 99**: Build Next.js API route `/api/create-payment-intent`
- [ ] **Task 100**: Implement Stripe Elements (CardElement)
- [ ] **Task 101**: Add 3D Secure (SCA) compliance
- [ ] **Task 102**: Handle payment success and failure states
- [ ] **Task 103**: Create booking confirmation page
- [ ] **Task 104**: Store booking in database on payment success
- [ ] **Task 105**: Send confirmation email via Resend
- [ ] **Task 106**: Implement Stripe webhooks for async events
- [ ] **Task 107**: Add webhook signature verification
- [ ] **Task 108**: Handle payment intent status updates
- [ ] **Task 109**: Build payment error handling UI
- [ ] **Task 110**: Test with Stripe test cards

**✅ Week 4 Deliverable**: Working booking system with real payments

---

### **Week 5: Email Automation** (Tasks 111-130)

**Goal**: Implement all transactional emails with beautiful templates

#### 📧 Phase 10: Email Infrastructure (Tasks 111-120)
- [ ] **Task 111**: Create Resend account and get API key
- [ ] **Task 112**: Install `resend` and `@react-email/components`
- [ ] **Task 113**: Set up email template folder structure
- [ ] **Task 114**: Create base email layout with branding
- [ ] **Task 115**: Build reusable email components (Button, Header, Footer)
- [ ] **Task 116**: Create email preview development server
- [ ] **Task 117**: Implement email sending utility function
- [ ] **Task 118**: Add email logging to database
- [ ] **Task 119**: Set up email rate limiting
- [ ] **Task 120**: Configure SPF, DKIM, DMARC records

#### ✉️ Phase 11: Email Templates (Tasks 121-130)
- [ ] **Task 121**: Build "Booking Confirmation" email template
- [ ] **Task 122**: Add calendar invite (.ics file) attachment
- [ ] **Task 123**: Build "Payment Received" email
- [ ] **Task 124**: Create "7-Day Reminder" email with tour prep tips
- [ ] **Task 125**: Build "2-Day Reminder" email with weather forecast
- [ ] **Task 126**: Create "Evening Before" email with final details
- [ ] **Task 127**: Build "Post-Tour Thank You" email
- [ ] **Task 128**: Create "Review Request" email with direct link
- [ ] **Task 129**: Build "Booking Cancelled" email template
- [ ] **Task 130**: Create "Refund Processed" email

**✅ Week 5 Deliverable**: Complete automated email system

---

### **Week 6: Authentication & Dashboard** (Tasks 131-155)

**Goal**: Implement secure operator login and dashboard framework

#### 🔐 Phase 12: Authentication (Tasks 131-140)
- [ ] **Task 131**: Configure Supabase Auth (email/password)
- [ ] **Task 132**: Create `/login` page with form
- [ ] **Task 133**: Implement login with error handling
- [ ] **Task 134**: Add "Forgot Password" flow
- [ ] **Task 135**: Build password reset page
- [ ] **Task 136**: Create middleware for route protection
- [ ] **Task 137**: Implement automatic token refresh
- [ ] **Task 138**: Add logout functionality
- [ ] **Task 139**: Create session persistence (remember me)
- [ ] **Task 140**: Build user profile page

#### 🎛️ Phase 13: Dashboard Layout (Tasks 141-155)
- [ ] **Task 141**: Create `/dashboard` route group
- [ ] **Task 142**: Build dashboard sidebar with navigation
- [ ] **Task 143**: Add active link highlighting
- [ ] **Task 144**: Implement mobile sidebar drawer
- [ ] **Task 145**: Create dashboard header with user menu
- [ ] **Task 146**: Build breadcrumb navigation
- [ ] **Task 147**: Add quick stats cards (bookings, revenue, reviews)
- [ ] **Task 148**: Create dashboard home page overview
- [ ] **Task 149**: Build recent bookings widget
- [ ] **Task 150**: Add upcoming tours timeline
- [ ] **Task 151**: Create revenue chart (line graph)
- [ ] **Task 152**: Build booking status pie chart
- [ ] **Task 153**: Add notification badge system
- [ ] **Task 154**: Implement dashboard search
- [ ] **Task 155**: Optimize dashboard for mobile

**✅ Week 6 Deliverable**: Secure dashboard with overview metrics

---

### **Week 7: Tour & Booking Management** (Tasks 156-190)

**Goal**: Complete CRUD operations for tours and bookings

#### 🏔️ Phase 14: Tour Management (Tasks 156-175)
- [ ] **Task 156**: Create `/dashboard/tours` list page
- [ ] **Task 157**: Build tour table with sorting and filtering
- [ ] **Task 158**: Add "Create New Tour" button and page
- [ ] **Task 159**: Build tour form with all fields
- [ ] **Task 160**: Implement image upload with Uploadthing
- [ ] **Task 161**: Add drag-and-drop image reordering
- [ ] **Task 162**: Create tour preview mode
- [ ] **Task 163**: Build "Edit Tour" page
- [ ] **Task 164**: Implement tour deletion with confirmation
- [ ] **Task 165**: Add tour duplication feature
- [ ] **Task 166**: Create tour scheduling interface
- [ ] **Task 167**: Build recurring tour generator
- [ ] **Task 168**: Implement bulk tour instance creation
- [ ] **Task 169**: Add tour status management (draft, published, archived)
- [ ] **Task 170**: Create tour analytics page
- [ ] **Task 171**: Build SEO optimization tab
- [ ] **Task 172**: Add tour capacity management
- [ ] **Task 173**: Implement pricing variants (group discounts)
- [ ] **Task 174**: Create tour category management
- [ ] **Task 175**: Add tour export (CSV, PDF)

#### 📋 Phase 15: Booking Management (Tasks 176-190)
- [ ] **Task 176**: Create `/dashboard/bookings` list page
- [ ] **Task 177**: Build bookings table with filters
- [ ] **Task 178**: Add status badges (pending, confirmed, completed, cancelled)
- [ ] **Task 179**: Create booking detail modal
- [ ] **Task 180**: Build participant list view
- [ ] **Task 181**: Add emergency contact quick access
- [ ] **Task 182**: Implement booking status update
- [ ] **Task 183**: Build manual booking creation form
- [ ] **Task 184**: Add booking cancellation workflow
- [ ] **Task 185**: Implement refund processing UI
- [ ] **Task 186**: Create booking notes/comments system
- [ ] **Task 187**: Add booking export (participant roster PDF)
- [ ] **Task 188**: Build booking search with autocomplete
- [ ] **Task 189**: Implement bulk actions (send email, export)
- [ ] **Task 190**: Add booking calendar view

**✅ Week 7 Deliverable**: Complete tour and booking management

---

### **Week 8: Pre-Tour Preparation** (Tasks 191-210)

**Goal**: Implement safety checklists and integrations

#### ✅ Phase 16: Preparation System (Tasks 191-200)
- [ ] **Task 191**: Create automated checklist generator
- [ ] **Task 192**: Build checklist template editor
- [ ] **Task 193**: Implement 48-hour pre-tour trigger
- [ ] **Task 194**: Create checklist dashboard view
- [ ] **Task 195**: Add checklist item completion tracking
- [ ] **Task 196**: Build go/no-go decision interface
- [ ] **Task 197**: Implement tour cancellation notification
- [ ] **Task 198**: Add manual checklist creation
- [ ] **Task 199**: Create checklist history log
- [ ] **Task 200**: Build mobile-optimized checklist view

#### 🌤️ Phase 17: Weather Integration (Tasks 201-205)
- [ ] **Task 201**: Set up OpenWeatherMap API account
- [ ] **Task 202**: Create weather fetching utility
- [ ] **Task 203**: Build weather widget for tour details
- [ ] **Task 204**: Add weather-based tour alerts
- [ ] **Task 205**: Implement weather history logging

#### 🚨 Phase 18: PSS Coordination (Tasks 206-210)
- [ ] **Task 206**: Create PSS notification system
- [ ] **Task 207**: Build PSS contact management
- [ ] **Task 208**: Implement pre-tour PSS alert
- [ ] **Task 209**: Add PSS communication log
- [ ] **Task 210**: Create emergency contact quick dial

**✅ Week 8 Deliverable**: Complete pre-tour preparation system

---

### **Week 9: Additional Features** (Tasks 211-230)

**Goal**: Customer management, partners, reviews, settings

#### 👥 Phase 19: Customer Management (Tasks 211-215)
- [ ] **Task 211**: Create `/dashboard/customers` page
- [ ] **Task 212**: Build customer profile cards
- [ ] **Task 213**: Add booking history view
- [ ] **Task 214**: Implement customer segmentation (VIP, regular, new)
- [ ] **Task 215**: Create customer export

#### 🤝 Phase 20: Partner Management (Tasks 216-220)
- [ ] **Task 216**: Create `/dashboard/partners` page
- [ ] **Task 217**: Build partner profile management
- [ ] **Task 218**: Implement referral tracking
- [ ] **Task 219**: Add commission calculation
- [ ] **Task 220**: Create partner performance reports

#### ⭐ Phase 21: Reviews System (Tasks 221-225)
- [ ] **Task 221**: Build review submission form
- [ ] **Task 222**: Create review moderation dashboard
- [ ] **Task 223**: Implement review approval workflow
- [ ] **Task 224**: Add review display on tour pages
- [ ] **Task 225**: Create review analytics

#### ⚙️ Phase 22: Settings & Configuration (Tasks 226-230)
- [ ] **Task 226**: Create `/dashboard/settings` page
- [ ] **Task 227**: Build general settings form
- [ ] **Task 228**: Add email template customization
- [ ] **Task 229**: Implement branding settings (logo, colors)
- [ ] **Task 230**: Create payment settings management

**✅ Week 9 Deliverable**: Complete operator feature set

---

### **Week 10: Polish & Launch** (Tasks 231-243)

**Goal**: Optimize, test, and prepare for production launch

#### ⚡ Phase 23: Performance Optimization (Tasks 231-235)
- [ ] **Task 231**: Implement React Query for data caching
- [ ] **Task 232**: Add Incremental Static Regeneration (ISR)
- [ ] **Task 233**: Optimize images (WebP, responsive sizes)
- [ ] **Task 234**: Implement code splitting and lazy loading
- [ ] **Task 235**: Add loading states and skeletons everywhere

#### 🔍 Phase 24: SEO & Analytics (Tasks 236-238)
- [ ] **Task 236**: Install Vercel Analytics and Speed Insights
- [ ] **Task 237**: Set up Google Analytics 4
- [ ] **Task 238**: Implement conversion tracking

#### 🔒 Phase 25: Security Hardening (Tasks 239-241)
- [ ] **Task 239**: Run security audit (npm audit, Snyk)
- [ ] **Task 240**: Implement rate limiting on all API routes
- [ ] **Task 241**: Add CSRF protection

#### 🧪 Phase 26: Testing & Launch (Tasks 242-243)
- [ ] **Task 242**: Perform end-to-end testing (booking flow)
- [ ] **Task 243**: Create production environment and soft launch

**✅ Week 10 Deliverable**: Production-ready MVP launched! 🚀

---

## 📊 Progress Tracking

### Daily Standup Template

**Yesterday**: [Tasks completed]  
**Today**: [Tasks planned]  
**Blockers**: [Any issues]  
**Preview URL**: [Vercel deployment link]

### Weekly Review Template

**Week**: [Number]  
**Tasks Completed**: [X/Y]  
**Deliverable Status**: ✅ / ⚠️ / ❌  
**Key Achievements**: [Bullet list]  
**Issues Encountered**: [Bullet list]  
**Next Week Focus**: [Preview]

---

## 🎯 Quality Checklist (Each Feature)

Before marking a feature complete, ensure:

- [ ] **Functionality**: Feature works as specified
- [ ] **Mobile Responsive**: Tested on phone, tablet, desktop
- [ ] **Accessibility**: Keyboard navigation, screen reader tested
- [ ] **Performance**: No layout shifts, < 3s load time
- [ ] **Error Handling**: All edge cases covered
- [ ] **Security**: Input validated, SQL injection prevented
- [ ] **UI/UX**: Matches design system, animations smooth
- [ ] **Documentation**: Code commented, README updated
- [ ] **Testing**: Manual testing passed
- [ ] **Deployment**: Pushed to preview environment

---

## 🚨 Risk Mitigation

### Common Blockers & Solutions

| Blocker | Solution |
|---------|----------|
| **Stripe API issues** | Use test mode first, read docs thoroughly, check webhook logs |
| **Supabase RLS complexity** | Start with simple policies, test with different user roles |
| **Email deliverability** | Verify domain, configure DNS records, use test mode |
| **Performance issues** | Use React DevTools Profiler, optimize images, add caching |
| **Mobile layout breaks** | Test early and often, use responsive design patterns |
| **TypeScript errors** | Don't use `any`, leverage type inference, read error messages |

### When to Ask for Help

- Stuck on same issue for > 2 hours
- Security or data integrity concerns
- Performance below targets (> 5s load time)
- Critical bug in production
- Deadline at risk

---

## 📈 Success Metrics

Track these KPIs weekly:

| Metric | Target | How to Measure |
|--------|--------|---------------|
| **Tasks Completed** | 24/week | Check off tasks in this doc |
| **Deployment Frequency** | 3-5x/week | Count Vercel deployments |
| **Preview Testing** | Daily | Test preview URL daily |
| **Lighthouse Score** | 90+ | Run Lighthouse on preview |
| **Build Time** | < 2 min | Check Vercel build logs |
| **Zero Critical Bugs** | 100% | Manual testing each deploy |

---

## 🎓 Learning Resources

### Essential Documentation
- **Next.js**: https://nextjs.org/docs
- **Supabase**: https://supabase.com/docs
- **Stripe**: https://stripe.com/docs/payments/accept-a-payment
- **Tailwind**: https://tailwindcss.com/docs
- **shadcn/ui**: https://ui.shadcn.com

### Video Tutorials
- Next.js 14 App Router: [Lee Robinson on YouTube]
- Supabase Auth: [Official Supabase Channel]
- Stripe Integration: [Web Dev Simplified]

### Communities
- Next.js Discord
- Supabase Discord
- Stripe Discord
- Stack Overflow

---

## 🎉 Launch Day Checklist

Final checks before going live:

- [ ] All 243 tasks completed
- [ ] Manual end-to-end test passed
- [ ] 5 beta testers completed bookings
- [ ] Payment processing tested with real card
- [ ] All emails sending correctly
- [ ] Mobile experience smooth
- [ ] Lighthouse score 90+
- [ ] Security audit passed
- [ ] Backups configured
- [ ] Domain DNS configured
- [ ] SSL certificate active
- [ ] Analytics tracking
- [ ] Error monitoring (Sentry) active
- [ ] Tour content populated (photos, descriptions)
- [ ] Terms & privacy policy published
- [ ] Support email set up
- [ ] Social media accounts created
- [ ] Launch announcement prepared
- [ ] Press release ready
- [ ] Soft launch to friends/family

---

## 🚀 Post-Launch Roadmap

### Month 2-3: Iteration
- Collect user feedback
- Fix bugs and friction points
- Add most-requested features
- A/B test booking flow
- Optimize conversion rate

### Month 4-6: Growth
- Launch marketing campaigns
- Partner with hotels and agencies
- Create content (blog, video, social)
- Implement referral program
- Add multi-language support

### Month 7-12: Scale
- Hire additional guides
- Expand tour offerings
- Uncover routes from Via Egnatia (collaboration with locals)
- Build mobile app
- Add advanced features (gift cards, subscriptions)
- Explore international expansion

---

## 📞 Questions?

Refer to detailed architecture documentation:
- `docs/03_architecture_design/03_design_mode.md` - Complete 243-task checklist with code examples
- `docs/03_architecture_design/04_document_mode.md` - Component-level specifications
- `docs/PEAKS_AND_PIXELS_PROJECT_BRIEF.md` - High-level project overview

---

**Last Updated**: December 4, 2025  
**Status**: Ready to Start Week 1 🎯  
**Estimated Completion**: February 12, 2026 (Q1 2026) 🚀

