# Peaks & Pixels - Immediate Action Plan
## What to Do Right Now (Next 7 Days)

**Status**: Ready to Execute  
**Estimated Time**: 40 hours (1 week full-time)  
**Priority**: HIGH - Foundation for all future work

---

## 🎯 Week 1 Goals

Transform the visual experience from "functional prototype" to "premium product" while maintaining all existing functionality.

**Success Criteria**:
- [ ] Design system fully implemented
- [ ] All pages using premium components
- [ ] Tours page connected to real data
- [ ] Dark mode working perfectly
- [ ] Mobile responsive everywhere
- [ ] Loading states for all async operations

---

## 📅 Day-by-Day Plan

### **Monday: Foundation Setup** (8 hours)

#### Morning (4 hours): Dependencies & Configuration

**Task 1.1**: Install Required Packages (30 min)
```bash
cd peaks-and-pixels/src

# Core libraries
npm install framer-motion @tanstack/react-query

# UI enhancements
npm install @radix-ui/react-toast @radix-ui/react-dropdown-menu

# Charts
npm install recharts

# Geist fonts
npm install geist
```

**Task 1.2**: Update Tailwind Config (1 hour)
- Copy the enhanced `tailwind.config.ts` from IMPLEMENTATION_GUIDE.md
- Test the build: `npm run build`
- Verify no errors

**Task 1.3**: Update Global CSS (1 hour)
- Copy the premium `globals.css` from IMPLEMENTATION_GUIDE.md
- Add CSS custom properties for light/dark mode
- Test theme switching

**Task 1.4**: Update Root Layout (1.5 hours)
- Install Geist fonts properly
- Add ThemeProvider
- Create theme toggle component
- Test in browser

#### Afternoon (4 hours): Core Components

**Task 1.5**: Create Component Directory Structure (30 min)
```bash
mkdir -p src/components/ui/premium
mkdir -p src/components/animations
mkdir -p src/lib/hooks
```

**Task 1.6**: Build GlassCard Component (1.5 hours)
- Create `src/components/ui/glass-card.tsx`
- Add variants (default, elevated, interactive)
- Add animation support
- Test in Storybook or component showcase

**Task 1.7**: Build GradientButton Component (1 hour)
- Create `src/components/ui/gradient-button.tsx`
- Add gradient presets (primary, accent, purple, ocean, sunset)
- Add Framer Motion hover effects
- Test all variants

**Task 1.8**: Build Skeleton Components (1 hour)
- Create `src/components/ui/skeleton.tsx`
- Build SkeletonCard, SkeletonTourCard, SkeletonTable
- Test loading states

**Monday Deliverable**: 
✅ Design system foundation ready
✅ 5+ premium components built
✅ Dark mode working

---

### **Tuesday: Homepage Transformation** (8 hours)

#### Morning (4 hours): Hero Section

**Task 2.1**: Create New Hero Component (2 hours)

Create `src/components/home/premium-hero.tsx`:
```typescript
'use client';

import { motion } from 'framer-motion';
import { GradientButton } from '@/components/ui/gradient-button';
import { ArrowRight, Mountain, Camera, MapPin } from 'lucide-react';
import Link from 'next/link';

export function PremiumHero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900" />
            
            {/* Floating Orbs */}
            <motion.div
                className="absolute top-20 left-20 w-72 h-72 bg-purple-400/30 rounded-full blur-3xl"
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            <motion.div
                className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl"
                animate={{
                    x: [0, -100, 0],
                    y: [0, 50, 0],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            
            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
                    >
                        <Mountain className="w-4 h-4 text-primary-600" />
                        <span className="text-sm font-medium">Premium Mountain Experiences</span>
                    </motion.div>
                    
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-6xl md:text-8xl font-bold tracking-tight mb-6"
                    >
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">
                            Peaks & Pixels
                        </span>
                    </motion.h1>
                    
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-foreground-secondary max-w-3xl mx-auto mb-10"
                    >
                        Where mountains meet masterpieces. Guided photography tours in the breathtaking landscapes of North Macedonia.
                    </motion.p>
                    
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Link href="/tours">
                            <GradientButton size="xl" gradient="purple">
                                Explore Tours
                                <ArrowRight className="w-5 h-5" />
                            </GradientButton>
                        </Link>
                        <Link href="/about">
                            <GradientButton size="xl" gradient="ocean">
                                <Camera className="w-5 h-5" />
                                Watch Demo
                            </GradientButton>
                        </Link>
                    </motion.div>
                    
                    {/* Trust Indicators */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="mt-16 flex flex-wrap justify-center gap-8 text-sm"
                    >
                        <div className="flex items-center gap-2">
                            <Mountain className="w-4 h-4 text-primary-600" />
                            <span className="text-foreground-secondary">500+ Tours Completed</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Camera className="w-4 h-4 text-primary-600" />
                            <span className="text-foreground-secondary">Expert Guides</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-primary-600" />
                            <span className="text-foreground-secondary">Struga & Ohrid Region</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
            
            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 rounded-full border-2 border-foreground-tertiary flex items-start justify-center p-2">
                    <motion.div
                        className="w-1.5 h-3 bg-foreground-tertiary rounded-full"
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </motion.div>
        </section>
    );
}
```

**Task 2.2**: Create Stats Section (1 hour)
- Build animated counter component
- Add stats cards with icons
- Connect to real stats API

**Task 2.3**: Update Homepage (1 hour)
- Replace old hero with PremiumHero
- Add spacing and rhythm
- Test animations

#### Afternoon (4 hours): Homepage Features

**Task 2.4**: Featured Tours Section (2 hours)
- Use GlassCard for tour cards
- Add hover animations
- Connect to Supabase for real tours
- Add "View All" CTA

**Task 2.5**: Testimonials Carousel (1.5 hours)
- Create carousel component
- Add smooth transitions
- Load from database

**Task 2.6**: Newsletter Section (30 min)
- Premium form design
- Add submission handling
- Success toast notification

**Tuesday Deliverable**:
✅ Premium homepage live
✅ Animations working smoothly
✅ Real data connected

---

### **Wednesday: Tours Page Enhancement** (8 hours)

#### Morning (4 hours): Data Connection

**Task 3.1**: Fix Tours Data Fetching (2 hours)
- Copy the updated tours page from IMPLEMENTATION_GUIDE
- Test Supabase query
- Add error handling
- Implement ISR (Incremental Static Regeneration)

**Task 3.2**: Add Loading States (1 hour)
- Use SkeletonTourCard
- Add Suspense boundaries
- Test loading experience

**Task 3.3**: Enhance Tour Cards (1 hour)
- Use GlassCard component
- Add image optimization
- Improve hover states
- Add availability indicators

#### Afternoon (4 hours): Filters & Search

**Task 3.4**: Build Filter Sidebar (2 hours)
```typescript
// src/components/tours/tour-filters.tsx
'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Mountain, Clock, Users, DollarSign } from 'lucide-react';

export function TourFilters({ onFilterChange }: { onFilterChange: (filters: any) => void }) {
    return (
        <GlassCard padding="lg" className="sticky top-4">
            <h3 className="text-lg font-semibold mb-6">Filters</h3>
            
            {/* Difficulty */}
            <div className="space-y-3 mb-6">
                <label className="text-sm font-medium flex items-center gap-2">
                    <Mountain className="w-4 h-4" />
                    Difficulty
                </label>
                <div className="flex flex-wrap gap-2">
                    {['Easy', 'Moderate', 'Challenging', 'Expert'].map((level) => (
                        <Badge key={level} variant="outline" className="cursor-pointer hover:bg-primary hover:text-white">
                            {level}
                        </Badge>
                    ))}
                </div>
            </div>
            
            {/* Duration */}
            <div className="space-y-3 mb-6">
                <label className="text-sm font-medium flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Duration (hours)
                </label>
                <Slider
                    defaultValue={[0, 24]}
                    max={24}
                    step={1}
                    className="mt-2"
                />
            </div>
            
            {/* Group Size */}
            <div className="space-y-3 mb-6">
                <label className="text-sm font-medium flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Max Group Size
                </label>
                <Slider
                    defaultValue={[12]}
                    max={20}
                    step={1}
                />
            </div>
            
            {/* Price Range */}
            <div className="space-y-3">
                <label className="text-sm font-medium flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Price (€)
                </label>
                <Slider
                    defaultValue={[0, 500]}
                    max={500}
                    step={10}
                />
            </div>
        </GlassCard>
    );
}
```

**Task 3.5**: Implement Search (1 hour)
- Add instant search
- Highlight results
- Show search count

**Task 3.6**: Add Sorting (1 hour)
- Sort by price, rating, date
- Smooth transitions
- Save preference

**Wednesday Deliverable**:
✅ Tours page fully functional
✅ Real-time search and filters
✅ Connected to Supabase

---

### **Thursday: Tour Detail Page** (8 hours)

#### Full Day: Complete Tour Detail Experience

**Task 4.1**: Create Tour Detail Layout (2 hours)
- Hero image gallery
- Lightbox functionality
- Breadcrumb navigation
- Share buttons

**Task 4.2**: Build Info Sections (2 hours)
- Overview section
- What's included
- What to bring
- Meeting point with map

**Task 4.3**: Add Interactive Map (1.5 hours)
```bash
npm install react-leaflet leaflet
```
- Show meeting point
- Route visualization
- Nearby landmarks

**Task 4.4**: Availability Section (2 hours)
- Calendar with available dates
- Capacity indicators
- "Book Now" CTA
- Connect to tour_instances

**Task 4.5**: Reviews Section (30 min)
- Display existing reviews
- Rating breakdown
- Filter by rating
- Pagination

**Thursday Deliverable**:
✅ Complete tour detail page
✅ Interactive elements working
✅ Ready for bookings

---

### **Friday: Booking Flow Part 1** (8 hours)

#### Morning (4 hours): Availability Calendar

**Task 5.1**: Build Premium Calendar Component (3 hours)
```typescript
// src/components/booking/premium-calendar.tsx
'use client';

import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import 'react-day-picker/dist/style.css';

interface TourInstance {
    id: string;
    start_datetime: string;
    available_slots: number;
    booked_slots: number;
    price: number;
}

export function PremiumCalendar({ 
    tourId, 
    onSelectDate 
}: { 
    tourId: string;
    onSelectDate: (date: Date, instance: TourInstance) => void;
}) {
    const [selected, setSelected] = useState<Date>();
    const [instances, setInstances] = useState<TourInstance[]>([]);
    
    // Fetch available dates
    // ... implementation
    
    return (
        <GlassCard className="p-6">
            <h3 className="text-xl font-semibold mb-4">Select Your Date</h3>
            
            <DayPicker
                mode="single"
                selected={selected}
                onSelect={(date) => {
                    setSelected(date);
                    // Find instance and call onSelectDate
                }}
                disabled={(date) => {
                    // Disable dates without availability
                    return false;
                }}
                modifiers={{
                    available: instances.map(i => new Date(i.start_datetime)),
                    limited: instances
                        .filter(i => (i.available_slots - i.booked_slots) < 3)
                        .map(i => new Date(i.start_datetime)),
                }}
                modifiersClassNames={{
                    available: 'bg-green-100 dark:bg-green-900/30',
                    limited: 'bg-yellow-100 dark:bg-yellow-900/30',
                }}
            />
            
            {/* Legend */}
            <div className="mt-6 flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-green-100 dark:bg-green-900/30" />
                    <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-yellow-100 dark:bg-yellow-900/30" />
                    <span>Limited</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gray-200 dark:bg-gray-700" />
                    <span>Sold Out</span>
                </div>
            </div>
        </GlassCard>
    );
}
```

**Task 5.2**: Connect Calendar to Database (1 hour)
- Fetch tour_instances
- Calculate availability
- Update in real-time

#### Afternoon (4 hours): Booking Form Enhancement

**Task 5.3**: Enhance Form Layout (2 hours)
- Use GlassCard for sections
- Add smooth transitions
- Improve mobile layout
- Add field icons

**Task 5.4**: Add Real-time Validation (1.5 hours)
- Email validation
- Phone number formatting
- Credit card validation (for Stripe)
- Show validation status

**Task 5.5**: Add Progress Indicator (30 min)
- Visual stepper
- Completed steps check
- Smooth animations

**Friday Deliverable**:
✅ Premium booking experience
✅ Calendar fully functional
✅ Form validation working

---

### **Saturday/Sunday: Polish & Testing** (8-10 hours)

#### Testing Checklist

**Visual Testing** (2 hours):
- [ ] All pages look premium on desktop
- [ ] All pages work on mobile (iPhone, Android)
- [ ] All pages work on tablet (iPad)
- [ ] Dark mode looks good everywhere
- [ ] No layout shifts
- [ ] Animations smooth (60fps)

**Functionality Testing** (2 hours):
- [ ] Tours page loads real data
- [ ] Filters work correctly
- [ ] Search is instant
- [ ] Tour detail shows all info
- [ ] Calendar shows availability
- [ ] Booking form validates
- [ ] Can navigate entire flow

**Performance Testing** (2 hours):
- [ ] Run Lighthouse (target: 90+)
- [ ] Check bundle size
- [ ] Test loading speeds
- [ ] Optimize images
- [ ] Add lazy loading

**Bug Fixes** (2-4 hours):
- Fix any issues found during testing
- Polish animations
- Improve error messages
- Add missing loading states

**Documentation** (1 hour):
- Update README
- Document new components
- Add usage examples
- Update .env.example

---

## ✅ Week 1 Success Metrics

### Must Have:
- ✅ Design system 100% implemented
- ✅ Homepage transformed with premium UI
- ✅ Tours page connected to real data
- ✅ Tour detail page complete
- ✅ Booking calendar functional
- ✅ Dark mode perfect
- ✅ Mobile responsive

### Nice to Have:
- ⭐ Lighthouse score > 90
- ⭐ All animations at 60fps
- ⭐ Zero console errors
- ⭐ Beautiful loading states
- ⭐ Toast notifications working

### Next Week Preview:
- Week 2: Complete booking flow + Stripe
- Week 3: Email automation
- Week 4: Admin dashboard transformation
- Week 5: Advanced features

---

## 🚀 Getting Started Right Now

### Step 1: Verify Environment
```bash
cd peaks-and-pixels/src
node --version  # Should be 20+
npm --version
```

### Step 2: Install Dependencies
```bash
npm install framer-motion @tanstack/react-query @radix-ui/react-toast recharts geist
```

### Step 3: Start Dev Server
```bash
npm run dev
```

### Step 4: Open Documentation
- Read DESIGN_AUDIT_AND_PROPOSAL.md
- Follow IMPLEMENTATION_GUIDE.md
- Use this file as daily checklist

---

## 📞 Support & Questions

### If You Get Stuck:
1. Check the IMPLEMENTATION_GUIDE for code examples
2. Review existing components in src/components/ui
3. Test incrementally (don't build everything at once)
4. Commit frequently
5. Deploy to Vercel preview for each major change

### Common Issues:

**"Fonts not loading"**
- Verify Geist fonts installed
- Check layout.tsx configuration
- Clear .next cache: `rm -rf .next`

**"Tailwind classes not working"**
- Rebuild: `npm run build`
- Check tailwind.config.ts syntax
- Verify @import in globals.css

**"Animations laggy"**
- Use transform instead of top/left
- Add will-change CSS property
- Reduce blur amount
- Test on actual device, not just emulator

---

## 🎉 Expected Outcome

By end of Week 1, you'll have:
- ✨ A visually stunning application
- 🎨 Complete premium design system
- 🚀 Real data flowing throughout
- 📱 Perfect mobile experience
- 🌙 Polished dark mode
- ⚡ Smooth animations everywhere

**The foundation will be set for completing the entire application over the next 9 weeks.**

---

**Ready? Let's transform Peaks & Pixels!** 🏔️✨

Start with Monday, Task 1.1 →

