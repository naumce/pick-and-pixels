# 🚨 URGENT: Database Setup Required

## Why You're Seeing "No Tours"

Your Supabase database is either:
1. **PAUSED** (needs to be restored)
2. **EMPTY** (no tours have been added yet)

---

## 🔥 STEP-BY-STEP FIX

### Step 1: Restore Your Supabase Project (5 minutes)

1. Go to: **https://app.supabase.com**
2. Find your project: `cwzislaayqpvlxyishgc`
3. If you see a **"Paused"** banner → Click **"Restore"** or **"Resume"**
4. Wait 1-2 minutes for it to wake up

---

### Step 2: Check if Tables Exist (1 minute)

In your Supabase Dashboard:
1. Go to **"SQL Editor"**
2. Run this quick check:

```sql
SELECT COUNT(*) FROM tours;
```

**If you get an error** → Tables don't exist, proceed to Step 3
**If you get `0`** → Tables exist but are empty, skip to Step 4

---

### Step 3: Create Tables (IF NEEDED - 2 minutes)

In **SQL Editor**, run this file:
- Open: `supabase-setup.sql`
- Copy all content
- Paste in SQL Editor
- Click **"Run"**

---

### Step 4: Add Real Tour Data (1 minute)

In **SQL Editor**, run this file:
- Open: `SEED_REAL_TOURS.sql`
- Copy all content
- Paste in SQL Editor
- Click **"Run"**

This will add **5 beautiful real tours**:
- 🌅 Jablanica Peak Sunrise Summit
- 🌄 Galičica Ridge Golden Hour
- 🏔️ Pelister National Park Full Day
- 🎒 Šar Mountain 3-Day Expedition
- 📸 Lake Ohrid Photography Workshop

---

### Step 5: Verify (30 seconds)

Run in SQL Editor:

```sql
SELECT name, type, difficulty, base_price FROM tours;
```

You should see 5 tours!

---

### Step 6: Refresh Your App

Go back to: http://localhost:3000/admin/tours

Click **"Retry Connection"**

---

## 🎯 Quick Troubleshooting

**Still getting errors?**
- Check your `.env.local` file exists with:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY`

**How to get these values:**
1. Supabase Dashboard → Project Settings → API
2. Copy the values
3. Create `.env.local` in `peaks-and-pixels/` folder

---

## 💬 Quick Copy-Paste .env.local Template

```env
NEXT_PUBLIC_SUPABASE_URL=https://cwzislaayqpvlxyishgc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

**After creating/updating .env.local:**
1. Restart your dev server (Ctrl+C, then `npm run dev`)
2. Refresh your browser

---

## ✅ Success!

Once completed, you should see:
- 5 beautiful mountain tours
- Proper cards with images
- All filters working
- Dark/light mode looking crisp

**You'll be ready to add bookings, schedules, and routes!**

