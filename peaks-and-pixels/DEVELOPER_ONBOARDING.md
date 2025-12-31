# Developer Onboarding Guide 👨‍💻

**Welcome to Peaks & Pixels!**

This guide will get you from zero to productive in 2 hours.

---

## 🎯 Your Mission

Build a **premium mountain photography tourism platform** in **10 weeks** that:
- Looks like Linear/Notion (cutting-edge 2025 design)
- Allows customers to book mountain photography tours online
- Provides operators with complete tour management tools
- Processes payments securely via Stripe
- Automates all customer communications

---

## 📚 Step 1: Read the Docs (90 minutes)

### Required Reading (60 min)

1. **Project Brief** (15 min):
   ```
   docs/PEAKS_AND_PIXELS_PROJECT_BRIEF.md
   ```
   - Understand what you're building and why
   - Review tech stack and architecture overview
   - Note budget and timeline expectations

2. **Architecture Design** (30 min):
   ```
   docs/03_architecture_design/03_design_mode.md
   ```
   - Study the system architecture diagram
   - Review database schema (9 tables)
   - Understand security architecture
   - Scan the 243-item checklist

3. **Development Roadmap** (15 min):
   ```
   DEVELOPMENT_ROADMAP.md
   ```
   - Week-by-week plan
   - Your daily task list for 10 weeks
   - Quality checklist for each feature

### Optional Reading (30 min)

4. **Functional Requirements** (if you want feature details):
   ```
   docs/02_functional_requirements/04_document_summary.md
   ```

5. **Component Specs** (when you need implementation details):
   ```
   docs/03_architecture_design/04_document_mode.md
   ```

---

## 🛠️ Step 2: Set Up Your Environment (30 minutes)

### Prerequisites

Install these if you don't have them:

```bash
# Node.js 18+ and npm
node --version  # Should be 18.x or higher
npm --version

# Git
git --version

# VS Code (recommended) or your preferred editor
code --version
```

### Clone and Initialize

```bash
# Navigate to project
cd peaks-and-pixels/src

# Initialize Next.js project
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir

# Answer prompts:
# ✓ TypeScript? → Yes
# ✓ ESLint? → Yes  
# ✓ Tailwind CSS? → Yes
# ✓ App Router? → Yes
# ✓ Import alias? → Yes (@/*)

# Install core dependencies
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs
npm install @stripe/stripe-js stripe
npm install resend react-email @react-email/components
npm install framer-motion
npm install react-hook-form zod @hookform/resolvers
npm install date-fns react-day-picker
npm install uploadthing @uploadthing/react

# Install dev dependencies
npm install -D prisma
npm install -D @types/node

# Install shadcn/ui
npx shadcn-ui@latest init

# Answer prompts:
# ✓ Style → Default
# ✓ Base color → Slate
# ✓ CSS variables → Yes
```

### Create Environment File

Create `.env.local` in `src/` directory:

```env
# Supabase (get from Supabase dashboard)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Stripe (get from Stripe dashboard)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Resend (get from Resend dashboard)
RESEND_API_KEY=re_...

# Uploadthing (get from Uploadthing dashboard)
UPLOADTHING_SECRET=sk_...
UPLOADTHING_APP_ID=...

# OpenWeatherMap (get from OpenWeatherMap)
OPENWEATHER_API_KEY=...

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Test the Setup

```bash
# Start dev server
npm run dev

# Open http://localhost:3000
# You should see the Next.js welcome page
```

---

## 🎨 Step 3: Understand the Design System (20 minutes)

### Color Palette

You'll be implementing this color system:

**Light Mode**:
```css
--background: 0 0% 100%        /* Pure white */
--foreground: 222.2 84% 4.9%   /* Near black */
--primary: 221.2 83.2% 53.3%   /* Vibrant blue */
--accent: 210 40% 96.1%        /* Subtle blue-gray */
```

**Dark Mode**:
```css
--background: 222.2 84% 4.9%   /* Deep navy */
--foreground: 210 40% 98%      /* Soft white */
--primary: 217.2 91.2% 59.8%   /* Bright blue */
--accent: 217.2 32.6% 17.5%    /* Muted blue-gray */
```

### Typography

- **Headings**: Geist Sans (weights: 600, 700)
- **Body**: Inter Variable (weights: 400, 500)
- **Code**: Geist Mono

### Component Philosophy

Every component must:
- ✨ Have smooth animations (300-400ms)
- 📱 Be mobile-responsive
- ♿ Be keyboard accessible
- 🌙 Support dark mode
- 🎭 Have hover/active states

### Key Components (from shadcn/ui)

Install these as you need them:

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add form
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add calendar
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add table
```

---

## 🚀 Step 4: Week 1 Kickoff (Start Building!)

### Day 1: Foundation (Tasks 1-10)

**Morning** (4 hours):
- [ ] Task 1-3: Next.js setup ✅ (you just did this!)
- [ ] Task 4-6: Tailwind config and folder structure
- [ ] Task 7-10: Git, Vercel, CI/CD

**Config Files to Create**:

**`tailwind.config.ts`**:
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)'],
        mono: ['var(--font-geist-mono)'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config
```

**Project Structure**:
```
src/
├── app/
│   ├── (public)/           # Customer-facing pages
│   │   ├── page.tsx        # Homepage
│   │   ├── tours/          # Tour catalog and details
│   │   └── booking/        # Booking flow
│   ├── (dashboard)/        # Operator dashboard
│   │   └── dashboard/      # Protected routes
│   ├── api/                # API routes
│   ├── layout.tsx          # Root layout
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── layout/             # Layout components
│   ├── tours/              # Tour-related components
│   └── booking/            # Booking-related components
├── lib/
│   ├── supabase/           # Supabase client and helpers
│   ├── stripe/             # Stripe utilities
│   ├── email/              # Email templates and sender
│   └── utils.ts            # General utilities
├── types/
│   └── index.ts            # TypeScript types
└── prisma/
    └── schema.prisma       # Database schema
```

**Afternoon** (4 hours):
- [ ] Set up Supabase project
- [ ] Create database tables (run migrations)
- [ ] Deploy to Vercel
- [ ] Test preview environment

### Day 2: Design System (Tasks 11-20)

Build reusable components with premium feel:

**`components/ui/button.tsx`** (via shadcn):
```bash
npx shadcn-ui@latest add button
```

Then customize for premium feel in your theme.

**`components/ui/card.tsx`** with glassmorphism:
```typescript
import { cn } from "@/lib/utils"

export function GlassCard({ 
  className, 
  children 
}: { 
  className?: string
  children: React.ReactNode 
}) {
  return (
    <div className={cn(
      "backdrop-blur-lg bg-white/70 dark:bg-gray-900/70",
      "border border-gray-200/50 dark:border-gray-800/50",
      "rounded-2xl shadow-lg",
      "transition-all duration-300",
      "hover:shadow-xl hover:scale-[1.02]",
      className
    )}>
      {children}
    </div>
  )
}
```

Focus on:
- Smooth transitions
- Subtle shadows
- Glassmorphism effects
- Dark mode support

### Day 3-5: Database & Auth (Tasks 21-30)

Set up Supabase tables and authentication.

**`prisma/schema.prisma`**:
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Tour {
  id              String   @id @default(cuid())
  slug            String   @unique
  name            String
  description     String
  shortDescription String
  difficulty      String
  duration        Int      // minutes
  groupSizeMin    Int
  groupSizeMax    Int
  pricePerPerson  Decimal
  location        String
  meetingPoint    String
  meetingPointLat Float?
  meetingPointLng Float?
  images          String[] // Array of image URLs
  highlights      String[]
  included        String[]
  toBring         String[]
  isPublished     Boolean  @default(false)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  instances       TourInstance[]
  
  @@index([slug])
  @@index([isPublished])
}

model TourInstance {
  id              String   @id @default(cuid())
  tourId          String
  tour            Tour     @relation(fields: [tourId], references: [id], onDelete: Cascade)
  startDateTime   DateTime
  endDateTime     DateTime
  capacity        Int
  bookedSpots     Int      @default(0)
  status          String   @default("scheduled") // scheduled, confirmed, cancelled, completed
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  bookings        Booking[]
  
  @@index([tourId])
  @@index([startDateTime])
  @@index([status])
}

// Add other models (Customer, Booking, etc.) from architecture docs
```

Run migrations:
```bash
cd src
npx prisma migrate dev --name init
npx prisma generate
```

---

## 📖 Step 5: Daily Workflow

### Every Morning

1. **Review roadmap**: Check today's tasks in `DEVELOPMENT_ROADMAP.md`
2. **Pull latest**: `git pull origin main`
3. **Check preview**: Visit Vercel preview URL, test latest deploy
4. **Prioritize**: Pick 5-6 tasks to complete today

### During Development

1. **Follow checklist**: Work through tasks sequentially
2. **Commit often**: Small, focused commits with clear messages
3. **Push regularly**: `git push` triggers auto-deploy to preview
4. **Test immediately**: Test each feature on preview URL before moving on

### Every Evening

1. **Test your work**: Manual testing on desktop and mobile
2. **Update roadmap**: Check off completed tasks
3. **Document blockers**: Note any issues for tomorrow
4. **Push code**: Ensure day's work is deployed

### Weekly Review (Friday afternoon)

1. **Complete week's deliverable**: Ensure working feature deployed
2. **Quality check**: Run through quality checklist
3. **Update README**: Document any architecture changes
4. **Plan next week**: Review upcoming tasks

---

## 🎯 Key Principles

### Code Quality

- **TypeScript strict mode**: No `any` types
- **Component composition**: Small, reusable components
- **Server Components first**: Use client components only when needed
- **Error boundaries**: Wrap risky code
- **Loading states**: Always show feedback

### Performance

- **Image optimization**: Use Next.js `<Image>`
- **Code splitting**: Dynamic imports for heavy components
- **Caching**: React Query for data, ISR for pages
- **Bundle size**: Check with `npm run build`

### Security

- **Never trust client input**: Validate everything
- **Use Supabase RLS**: Row-level security for data access
- **Environment variables**: Never commit secrets
- **Rate limiting**: Protect all API routes
- **CSRF protection**: Use Next.js built-in CSRF

### User Experience

- **Mobile first**: Design for phones, scale up
- **Accessibility**: Keyboard nav, ARIA labels, screen reader tested
- **Loading states**: Skeletons, spinners, optimistic updates
- **Error handling**: Clear, actionable error messages
- **Micro-interactions**: Delight users with smooth animations

---

## 🆘 Getting Help

### When Stuck

1. **Check the docs**: Architecture docs have code examples
2. **Search Discord**: Next.js, Supabase, Stripe communities
3. **Read official docs**: Next.js, Supabase, Stripe documentation
4. **Stack Overflow**: Search first, then ask with context
5. **AI assistants**: Claude, ChatGPT, GitHub Copilot

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| **Supabase RLS blocking queries** | Check policies, use service role key in API routes |
| **Stripe test payments failing** | Use test card `4242 4242 4242 4242`, check API keys |
| **Images not loading** | Use Next.js Image, configure `next.config.js` domains |
| **TypeScript errors** | Read the error message carefully, hover in VS Code for hints |
| **Vercel build failing** | Check build logs, test locally with `npm run build` |
| **Mobile layout broken** | Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`) |

---

## ✅ Week 1 Success Checklist

By end of Week 1, you should have:

- [ ] Next.js project initialized and running locally
- [ ] Vercel deployment pipeline working (auto-deploy on push)
- [ ] Tailwind CSS configured with custom theme
- [ ] Design system components built (Button, Card, Input, Badge)
- [ ] Supabase project created with database tables
- [ ] Prisma schema defined and migrations run
- [ ] Basic layout component with header and footer
- [ ] Dark mode toggle working
- [ ] Mobile responsive design tested
- [ ] Git repo with clear commit history

**Preview URL should show**: A working, beautiful (even if empty) Next.js app with your design system.

---

## 📞 Contact & Support

**Project Owner**: [Name/Email]  
**Project Repo**: [GitHub URL]  
**Staging URL**: [Vercel Preview URL]  
**Documentation**: `peaks-and-pixels/docs/`

---

## 🎓 Learning Resources

### Must-Watch Videos

- **Next.js App Router**: [Lee Robinson's playlist]
- **Supabase in 100 Seconds**: [Fireship]
- **Stripe Payments Tutorial**: [Web Dev Simplified]

### Essential Bookmarks

- Next.js Docs: https://nextjs.org/docs
- Supabase Docs: https://supabase.com/docs
- Stripe Docs: https://stripe.com/docs/payments
- Tailwind Docs: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com

### Join Communities

- Next.js Discord: https://nextjs.org/discord
- Supabase Discord: https://discord.supabase.com
- Stripe Discord: https://discord.gg/stripe

---

## 🚀 Ready to Start?

1. ✅ Read this guide (you just did!)
2. ✅ Review project brief and architecture
3. ✅ Set up your environment
4. 🎯 **Start Week 1, Task 1** in `DEVELOPMENT_ROADMAP.md`

**Let's build something amazing!** 🏔️📸

---

**Last Updated**: December 4, 2025  
**Your ETA to MVP**: 10 weeks (February 12, 2026)  
**Questions?**: Refer to `docs/` folder or reach out to project owner

