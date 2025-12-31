# 💻 Development Guide

**How to set up and develop Peaks & Pixels locally**

---

## 🚀 Quick Start (15 minutes)

### **Prerequisites**
- Node.js 20+ ([download](https://nodejs.org/))
- Git
- VS Code (recommended)
- Supabase account (free)

### **1. Clone Repository**
```bash
git clone <your-repo-url>
cd peaks-and-pixels
```

### **2. Install Dependencies**
```bash
npm install
```

This installs:
- Next.js, React, TypeScript
- Tailwind CSS, Framer Motion
- Supabase client
- Stripe, OpenAI, Resend
- ~200 MB of packages

**Expected time**: 2-3 minutes

---

### **3. Set Up Supabase**

#### **A. Create Project**
1. Go to https://app.supabase.com
2. Click "New Project"
3. Name: `peaks-pixels-dev`
4. Region: Europe (closest to Macedonia)
5. Password: (save this!)
6. Wait 2 minutes for provisioning

#### **B. Get API Keys**
1. Go to **Settings** → **API**
2. Copy:
   - `URL` (Project URL)
   - `anon` `public` key
   - `service_role` `secret` key (⚠️ keep secret!)

#### **C. Run Database Setup**
1. Go to **SQL Editor**
2. Click "New Query"
3. Open `supabase-setup.sql` from project
4. Copy/paste and click "Run"
5. Repeat for:
   - `enhanced-tours-migration.sql`
   - `CONTENT_MACHINE_SCHEMA.sql`
   - `FIX_ROUTE_API_ERROR.sql`
   - `SEED_REAL_TOURS.sql`

**Expected result**: 5 tables created, 5 sample tours inserted

---

### **4. Configure Environment**

Create `.env.local` in project root:

```bash
# Copy template
cp .env.example .env.local

# Edit with your keys
nano .env.local
```

**.env.local** content:
```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Stripe (Test Mode)
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# OpenAI (Optional for AI features)
OPENAI_API_KEY=sk-...

# Resend (Optional for emails)
RESEND_API_KEY=re_...

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

### **5. Start Development Server**
```bash
npm run dev
```

**Output**:
```
✓ Ready in 11.4s
○ Local: http://localhost:3000
```

**Open in browser**: http://localhost:3000

---

## 🛠️ Development Workflow

### **Daily Workflow**

```bash
# 1. Pull latest changes
git pull origin main

# 2. Install any new dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Make changes
# Edit files in src/

# 5. Test locally
# Visit http://localhost:3000

# 6. Commit changes
git add .
git commit -m "feat: add new feature"
git push origin main
```

---

### **Project Structure**

```
peaks-and-pixels/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx            # Homepage (/)
│   │   ├── tours/              # Tours pages
│   │   ├── admin/              # Admin pages
│   │   └── api/                # API routes
│   │
│   ├── components/             # React components
│   │   ├── ui/                 # Base UI components
│   │   ├── admin/              # Admin-specific
│   │   ├── home/               # Homepage components
│   │   └── tour-detail/        # Tour page components
│   │
│   ├── lib/                    # Utilities
│   │   ├── supabase.ts         # DB client
│   │   ├── utils.ts            # Helper functions
│   │   ├── ai-analysis.ts      # AI integration
│   │   └── storage.ts          # File uploads
│   │
│   └── emails/                 # Email templates
│       └── templates/
│
├── public/                     # Static files
├── docs/                       # Documentation
├── *.sql                       # Database migrations
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

---

### **Key Files to Know**

| File | Purpose |
|------|---------|
| `src/app/layout.tsx` | Root layout, theme provider |
| `src/app/globals.css` | Global styles, CSS variables |
| `src/lib/supabase.ts` | Database client setup |
| `tailwind.config.ts` | Theme configuration |
| `next.config.js` | Next.js configuration |
| `.env.local` | Environment variables (not committed) |

---

## 🎨 Development Tools

### **VS Code Extensions (Recommended)**

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "supabase.supabase-vscode",
    "ms-vscode.vscode-typescript-next"
  ]
}
```

### **VS Code Settings**

`.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "tailwindCSS.experimental.classRegex": [
    ["cn\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

---

## 🧪 Testing

### **Manual Testing Checklist**

**Public Pages**:
- [ ] Homepage loads and looks good
- [ ] Tours page shows all tours
- [ ] Filters work (type, difficulty)
- [ ] Tour detail page loads
- [ ] Calendar shows availability
- [ ] Booking flow works end-to-end

**Admin Pages**:
- [ ] Login with test credentials
- [ ] Dashboard shows stats
- [ ] Create new tour works
- [ ] Edit tour works
- [ ] Schedule dates works
- [ ] View bookings works
- [ ] Upload content works

**Dark Mode**:
- [ ] Toggle works
- [ ] All pages look good in dark mode
- [ ] No contrast issues

**Mobile**:
- [ ] Responsive on phone
- [ ] Touch targets are big enough
- [ ] Navigation menu works

---

### **Running Tests** (When implemented)

```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Type checking
npm run type-check

# Linting
npm run lint
```

---

## 🐛 Debugging

### **VS Code Debugger**

`.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js: debug server-side",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev"
    },
    {
      "name": "Next.js: debug client-side",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:3000"
    }
  ]
}
```

### **Browser DevTools**

**Useful tabs**:
- **Console**: See logs, errors
- **Network**: Check API calls
- **Application**: View cookies, local storage
- **Performance**: Profile page load

**Useful Console Commands**:
```javascript
// Check current session
supabase.auth.getSession()

// Check theme
document.documentElement.classList

// Force dark mode
document.documentElement.classList.add('dark')
```

---

## 📊 Database Development

### **Supabase Studio**

Access at: http://localhost:54323 (if using local Supabase)

Or use cloud dashboard: https://app.supabase.com

**Useful Features**:
- **Table Editor**: View/edit data visually
- **SQL Editor**: Run custom queries
- **Auth**: Manage users
- **Storage**: Browse files
- **Logs**: Debug API calls

### **Common SQL Queries**

```sql
-- Check tour count
SELECT COUNT(*) FROM tours;

-- View recent bookings
SELECT 
    b.booking_reference,
    c.email,
    t.name as tour_name,
    ti.scheduled_date,
    b.status
FROM bookings b
JOIN customers c ON c.id = b.customer_id
JOIN tour_instances ti ON ti.id = b.tour_instance_id
JOIN tours t ON t.id = ti.tour_id
ORDER BY b.created_at DESC
LIMIT 10;

-- Check database size
SELECT pg_size_pretty(pg_database_size(current_database()));

-- Find slow queries
SELECT 
    pid,
    now() - query_start as duration,
    query
FROM pg_stat_activity
WHERE state = 'active'
AND query NOT LIKE '%pg_stat_activity%'
ORDER BY duration DESC;
```

---

## 🎨 Component Development

### **Creating a New Component**

```bash
# Create component file
touch src/components/tours/new-component.tsx
```

**Template**:
```tsx
'use client'; // If needs interactivity

import { motion } from 'framer-motion';

interface NewComponentProps {
  title: string;
  onAction: () => void;
}

export function NewComponent({ title, onAction }: NewComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-bold text-foreground">{title}</h3>
      <button 
        onClick={onAction}
        className="btn-primary"
      >
        Click Me
      </button>
    </motion.div>
  );
}
```

**Use semantic color tokens**:
- `text-foreground` (not `text-gray-900`)
- `bg-background` (not `bg-white`)
- `text-primary` (not `text-blue-600`)
- See `COLOR_SYSTEM_GUIDE.md` for full list

---

### **Creating a New Page**

```bash
# Create page file
mkdir src/app/my-page
touch src/app/my-page/page.tsx
```

**Server Component Template**:
```tsx
import { supabase } from '@/lib/supabase';

export default async function MyPage() {
  // Fetch data on server
  const { data: tours } = await supabase
    .from('tours')
    .select('*');

  return (
    <div className="min-h-screen bg-background">
      <h1 className="text-3xl font-bold text-foreground">
        My Page
      </h1>
      {/* Render data */}
    </div>
  );
}
```

**Client Component Template**:
```tsx
'use client';

import { useState, useEffect } from 'react';

export default function MyPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('/api/my-endpoint')
      .then(res => res.json())
      .then(setData);
  }, []);

  return <div>{/* Render data */}</div>;
}
```

---

### **Creating a New API Route**

```bash
# Create API file
mkdir -p src/app/api/my-endpoint
touch src/app/api/my-endpoint/route.ts
```

**Template**:
```typescript
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const param = searchParams.get('param');

    const { data, error } = await supabaseAdmin
      .from('tours')
      .select('*')
      .eq('some_field', param);

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { data, error } = await supabaseAdmin
      .from('tours')
      .insert(body)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create' },
      { status: 500 }
    );
  }
}
```

---

## 🎨 Styling Guide

### **Using Tailwind**

**DO**:
```tsx
<div className="bg-background text-foreground p-4 rounded-lg">
  <h1 className="text-2xl font-bold text-foreground">Title</h1>
  <p className="text-muted-foreground">Description</p>
</div>
```

**DON'T**:
```tsx
<div className="bg-white dark:bg-gray-800 text-black dark:text-white p-4">
  <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Title</h1>
</div>
```

**Why?** Semantic tokens automatically adapt to light/dark mode!

---

### **Adding Custom Animations**

```tsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  {/* Content */}
</motion.div>
```

---

## 🗄️ Working with Database

### **Querying Data**

```typescript
// Select all
const { data, error } = await supabase
  .from('tours')
  .select('*');

// With filters
const { data } = await supabase
  .from('tours')
  .select('*')
  .eq('type', 'SUNRISE')
  .gte('base_price', 5000)
  .order('created_at', { ascending: false })
  .limit(10);

// Joins
const { data } = await supabase
  .from('bookings')
  .select(`
    *,
    customer:customers(*),
    tour_instance:tour_instances(
      *,
      tour:tours(*)
    )
  `)
  .eq('status', 'CONFIRMED');

// Insert
const { data, error } = await supabase
  .from('tours')
  .insert({
    name: 'New Tour',
    slug: 'new-tour',
    type: 'SUNRISE',
    // ...
  })
  .select()
  .single();

// Update
const { data, error } = await supabase
  .from('tours')
  .update({ is_active: false })
  .eq('id', tourId);

// Delete
const { error } = await supabase
  .from('tours')
  .delete()
  .eq('id', tourId);
```

---

### **Real-time Subscriptions**

```typescript
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export function LiveFeed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Subscribe to new posts
    const channel = supabase
      .channel('posts')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'posts',
        },
        (payload) => {
          console.log('New post:', payload.new);
          setPosts(prev => [payload.new, ...prev]);
        }
      )
      .subscribe();

    // Cleanup
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
```

---

## 🔐 Authentication in Development

### **Test Accounts**

Create test operator account:

```sql
-- In Supabase SQL Editor
INSERT INTO auth.users (
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
) VALUES (
  'operator@test.com',
  crypt('password123', gen_salt('bf')),
  NOW(),
  '{"provider":"email","providers":["email"],"role":"admin"}',
  '{"name":"Test Operator"}',
  NOW(),
  NOW()
);
```

**Login**:
- Email: `operator@test.com`
- Password: `password123`

---

### **Checking Auth in Components**

```typescript
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function ProtectedPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      router.push('/login');
      return;
    }
    
    setLoading(false);
  }

  if (loading) return <div>Loading...</div>;

  return <div>Protected content</div>;
}
```

---

## 📦 Adding New Dependencies

```bash
# Install package
npm install package-name

# Install as dev dependency
npm install -D package-name

# Update package
npm update package-name

# Remove package
npm uninstall package-name
```

**Always commit `package.json` and `package-lock.json`!**

---

## 🔥 Hot Reload

Next.js automatically reloads when you save files:

- **Fast Refresh**: Preserves React state
- **Full Reload**: For config changes

**Trigger full reload**:
- Edit `next.config.js`
- Edit `tailwind.config.ts`
- Edit `.env.local` (must restart server)

**Restart server manually**:
```bash
Ctrl+C  # Stop
npm run dev  # Start
```

---

## 🐛 Common Development Issues

### **Issue: Module not found**
```bash
npm install
```

### **Issue: Port 3000 already in use**
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
PORT=3001 npm run dev
```

### **Issue: Supabase connection fails**
1. Check `.env.local` has correct keys
2. Check Supabase project is not paused
3. Check internet connection

### **Issue: Images not loading**
1. Check `next.config.js` has image domain
2. Check image URLs are valid
3. Check CORS not blocking

### **Issue: Styles not applying**
```bash
# Rebuild Tailwind
npm run dev
# Or delete .next folder
rm -rf .next
npm run dev
```

---

## 📚 Learning Resources

### **Next.js**
- Official docs: https://nextjs.org/docs
- Learn course: https://nextjs.org/learn
- Examples: https://github.com/vercel/next.js/tree/canary/examples

### **Supabase**
- Docs: https://supabase.com/docs
- Tutorials: https://supabase.com/docs/guides
- Examples: https://github.com/supabase/supabase/tree/master/examples

### **Tailwind CSS**
- Docs: https://tailwindcss.com/docs
- Components: https://tailwindui.com
- Cheat sheet: https://nerdcave.com/tailwind-cheat-sheet

---

## 🎯 Best Practices

### **1. Component Organization**
- One component per file
- Use descriptive names (`BookingFormWizard`, not `Form`)
- Group related components in folders

### **2. Type Safety**
- Always define TypeScript interfaces
- Avoid `any` type
- Use strict mode

### **3. Error Handling**
- Always handle Supabase errors
- Show user-friendly messages
- Log technical details for debugging

### **4. Performance**
- Use Server Components when possible
- Lazy load heavy components
- Optimize images with Next.js `<Image>`
- Add loading states

### **5. Security**
- Never commit `.env.local`
- Use `supabaseAdmin` only on server
- Validate all user inputs
- Sanitize before database insert

---

## 📚 Related Documentation

- [Architecture Overview](./01_ARCHITECTURE.md)
- [Tech Stack](./02_TECH_STACK.md)
- [API Reference](./04_API_REFERENCE.md)
- [Deployment Guide](./07_DEPLOYMENT.md)

---

**Last Updated**: December 2025  
**Development Guide Version**: 1.0

