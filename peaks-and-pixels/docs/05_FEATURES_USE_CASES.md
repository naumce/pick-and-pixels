# 🎯 Features & Use Cases

**What users can do with Peaks & Pixels**

---

## 👥 User Roles

### **1. Guests** (No Account)
-  Browse tours
- View tour details
- Check availability
- Read reviews

### **2. Customers** (Booking Users)
- Everything guests can do +
- Create bookings
- Make payments
- Receive email confirmations
- View booking history

### **3. Operators** (Admin Users)
- Everything customers can do +
- Manage tours
- View bookings
- Access analytics
- Upload content
- Generate AI reels

---

## 🌄 Customer Features

### **Feature 1: Browse & Discover Tours**

**Use Case**: Sarah wants to find a sunrise photography tour

**Steps**:
1. Visit `/tours`
2. Browse 18+ curated mountain tours
3. Filter by:
   - Type (Sunrise, Sunset, Full Day, Multi-Day, Workshop)
   - Difficulty (Easy, Moderate, Challenging, Expert)
   - Price range
4. Click on tour card to view details

**Screenshots** (What they see):
- Beautiful tour cards with images
- Clear difficulty badges (🟢 Easy, 🟡 Moderate, 🟠 Challenging, 🔴 Expert)
- Price in EUR, duration, max participants
- "Featured" badge for top tours

---

### **Feature 2: View Tour Details**

**Use Case**: John wants to learn everything about "Jablanica Peak Sunrise"

**What they see**:
```
┌────────────────────────────────────────┐
│     HERO IMAGE (Full width)            │
│     Jablanica Peak at golden hour      │
└────────────────────────────────────────┘

┌─────────────────────┬─────────────────┐
│ LEFT COLUMN         │ RIGHT SIDEBAR   │
│                     │                 │
│ 📋 Overview         │ 📅 Calendar     │
│ 📸 Photo Gallery    │ Select Date     │
│ 🎒 What's Included  │ Real-time avail │
│ ❌ What's Excluded  │                 │
│ 🎯 Highlights       │ 💳 Book Now     │
│ ✅ Preparation List │ € 89 per person │
│ ⭐ Reviews (4.7/5)  │                 │
│ ❓ FAQ              │                 │
└─────────────────────┴─────────────────┘
```

**Key Elements**:
- **Hero Image**: Stunning cover photo
- **Quick Stats**: Duration, difficulty, price, group size
- **Gallery**: 4-8 beautiful images
- **Interactive Calendar**: Shows available dates, low spots, sold out
- **Preparation Checklist**: Step-by-step guide for before the tour
- **Reviews**: Real customer feedback with ratings
- **FAQ**: Common questions answered

---

### **Feature 3: Book a Tour**

**Use Case**: Maria wants to book "Lake Ohrid Photography Workshop" for Dec 25

**Booking Flow**:
```
1. Select Date
   ↓
2. Enter Details
   - Email
   - Name
   - Phone
   - Emergency Contact
   - Special Requests
   ↓
3. Review Booking
   - Tour name
   - Date & time
   - Participants
   - Total price
   ↓
4. Payment (Stripe)
   - Credit card
   - Secure checkout
   ↓
5. Confirmation
   - Booking reference (BOOK-12345)
   - Email confirmation
   - Calendar invite
```

**Email Confirmation Includes**:
- Booking reference number
- Tour details (name, date, time, location)
- Meeting point with map link
- What to bring list
- Contact information
- Cancellation policy

---

### **Feature 4: View Live Feed**

**Use Case**: Alex wants to see recent photos from tours

**Access**: Navigate to `/feed`

**What they see**:
- Instagram-style grid of posts
- Photos from recent tours
- Captions with tour names
- Likes and comments
- "Live Now" indicator for ongoing tours
- Filter by tour type or tag

**Interaction**:
- Double-tap to like
- Click to view full post
- Comment on posts
- Share to social media

---

### **Feature 5: Read Stories**

**Use Case**: Emma wants to see quick highlights

**Access**: Navigate to `/stories`

**What they see**:
- Vertical-format stories (24-hour content)
- Swipe through multiple stories
- Auto-play videos
- Tap to pause/resume
- View counter

**Content Types**:
- Behind-the-scenes moments
- Quick tour highlights
- Announcement

s
- Weather updates

---

## 👨‍💼 Operator Features

### **Feature 6: Admin Dashboard**

**Use Case**: Operator logs in to manage the business

**Access**: Click "Operator Login" → `/admin`

**Dashboard Overview**:
```
┌──────────────────────────────────────────┐
│  📊 Quick Stats                           │
│  • 18 Tours                               │
│  • 45 Bookings (this month)              │
│  • € 40,050 Revenue                      │
│  • 4.7 ⭐ Avg Rating                     │
└──────────────────────────────────────────┘

┌──────────────────────────────────────────┐
│  🎯 Quick Actions                         │
│  [ Create New Tour ]                     │
│  [ View Bookings ]                       │
│  [ Upload Content ]                      │
│  [ View Analytics ]                      │
└──────────────────────────────────────────┘

┌──────────────────────────────────────────┐
│  📅 Upcoming Tours (Next 7 Days)         │
│  Dec 12 - Jablanica Sunrise (6/8 spots) │
│  Dec 14 - Lake Ohrid Workshop (4/8)     │
│  Dec 15 - Galičica Sunset (8/12)       │
└──────────────────────────────────────────┘
```

---

### **Feature 7: Create/Edit Tours**

**Use Case**: Operator wants to add "New Mountain Adventure"

**Flow**: `/admin/tours/new`

**Wizard Steps**:

**Step 1: Basics**
- Tour name
- Short description
- Full description
- Type & difficulty
- Location

**Step 2: Details**
- Pricing
- Duration
- Group size (min/max)
- Inclusions list
- Exclusions list
- What to bring list

**Step 3: Images**
- Cover image (drag & drop)
- Gallery images (multiple upload)
- AI suggestions (optional)

**Step 4: Itinerary** (Multi-day only)
- Day-by-day breakdown
- Meals
- Accommodation

**Step 5: Route** (Optional)
- Interactive map
- Draw route
- Add waypoints
- Set meeting point

**Step 6: People**
- Assign guides
- Set meeting instructions
- Emergency contacts

---

### **Feature 8: Manage Tour Schedule**

**Use Case**: Operator wants to schedule dates for "Jablanica Sunrise"

**Access**: `/admin/tours/[id]/schedule`

**What they can do**:
- View calendar with all scheduled dates
- Add new date:
  - Select date
  - Set start time
  - Set end time
  - Set available spots
  - Override price (optional)
- Edit existing dates
- Cancel dates
- View bookings per date

---

### **Feature 9: View & Manage Bookings**

**Use Case**: Operator needs to see all bookings for tomorrow

**Access**: `/admin/bookings`

**Filters**:
- Date range
- Tour
- Status (Pending, Confirmed, Cancelled, Completed)
- Payment status

**Booking Details**:
```
┌──────────────────────────────────────┐
│  BOOKING: BOOK-12345                 │
│  Status: Confirmed ✅                │
│  Payment: Paid ✅                    │
├──────────────────────────────────────┤
│  Tour: Jablanica Peak Sunrise        │
│  Date: Dec 12, 2025 @ 03:00         │
│  Participants: 2                     │
│  Total: € 178                        │
├──────────────────────────────────────┤
│  Customer: John Doe                  │
│  Email: john@example.com             │
│  Phone: +38970123456                 │
│  Emergency: Jane: +38970654321       │
├──────────────────────────────────────┤
│  Special Requests:                   │
│  "Vegetarian meals please"           │
├──────────────────────────────────────┤
│  [ Send Email ] [ Cancel ] [ Print ] │
└──────────────────────────────────────┘
```

---

### **Feature 10: Content Management (CMS)**

**Use Case**: Operator wants to share today's tour photos

**Access**: `/admin/content`

**Content Hub**:

**Upload Photos**:
1. Drag & drop multiple images
2. AI auto-tags them (summit, sunrise, epic)
3. AI generates captions
4. Review and edit
5. Publish to feed

**Create Post**:
- Add caption
- Select tour
- Add location
- Choose photos (from library or upload)
- Add tags
- Publish or schedule

**Media Library**:
- View all uploaded media
- Filter by tour, date, tags
- Auto-organized collections:
  - "Sunrise Photos"
  - "Summit Shots"
  - "Epic Moments"
  - "Behind the Scenes"

---

### **Feature 11: AI Reel Generator**

**Use Case**: Operator wants to create a promotional video from 10 photos

**Access**: `/admin/content/reels/new`

**Wizard Steps**:

**Step 1: Select Photos**
- Choose 5-15 photos from library
- AI suggests best photos (quality score)
- Drag to reorder

**Step 2: Choose Template**
- 🌅 Sunrise Magic (golden, warm transitions)
- 🏔️ Summit Victory (epic, dramatic)
- 🎒 Journey Unfolds (storytelling style)

**Step 3: Customize**
- Add title
- Edit caption
- Choose music
- Adjust duration per photo

**Step 4: Generate**
- Click "Generate"
- AI creates video (2-5 minutes)
- Preview before publishing

**Step 5: Publish**
- Post to feed
- Download for Instagram/TikTok
- Share link

---

### **Feature 12: Analytics Dashboard**

**Use Case**: Operator wants to see which tours are performing best

**Access**: `/admin/analytics`

**Metrics Displayed**:

**Overview**:
- Total revenue (this month)
- Total bookings
- Average booking value
- Conversion rate (views → bookings)

**Top Tours**:
```
1. Jablanica Peak Sunrise
   • 45 bookings
   • € 40,050 revenue
   • 4.9 ⭐ rating

2. Lake Ohrid Workshop
   • 32 bookings
   • € 50,880 revenue
   • 4.8 ⭐ rating
```

**Charts**:
- Revenue over time (line chart)
- Bookings by tour type (pie chart)
- Difficulty distribution (bar chart)
- Monthly comparison

**Content Stats**:
- Total posts: 45
- Total media: 203
- Total views: 12,453
- Engagement rate: 6.7%

---

## 🎨 Design Features

### **Feature 13: Dark/Light Mode**

**Use Case**: User prefers dark mode for night browsing

**How to toggle**:
- Click sun/moon icon in header
- Persists across sessions
- Smooth transition animation

**What changes**:
- Background colors
- Text colors
- Card backgrounds
- Borders and shadows
- All components adapt

---

### **Feature 14: Responsive Design**

**Use Case**: User browses on phone, tablet, and desktop

**Breakpoints**:
- **Mobile** (< 768px): Single column, touch-optimized
- **Tablet** (768px - 1024px): Two columns
- **Desktop** (> 1024px): Three columns, sidebar

**Optimizations**:
- Touch targets 44x44px minimum
- Swipeable carousels on mobile
- Hamburger menu on mobile
- Full navigation on desktop

---

## 🔔 Notification Features

### **Feature 15: Email Notifications**

**Customer Emails**:
- Booking confirmation
- Payment receipt
- Reminder (24h before tour)
- Review request (after tour)
- Cancellation confirmation

**Operator Emails**:
- New booking alert
- Payment received
- Booking cancelled
- Low spots warning
- Daily summary

---

## 🌐 SEO Features

### **Feature 16: SEO Optimization**

**What's optimized**:
- Meta titles & descriptions
- Open Graph tags (social sharing)
- Structured data (schema.org)
- Sitemap.xml
- Robots.txt
- Image alt tags
- Semantic HTML

**Result**:
- Google-friendly URLs
- Rich snippets in search
- Beautiful social media previews

---

## 🔐 Security Features

### **Feature 17: Secure Bookings**

**Security measures**:
- **Authentication**: JWT tokens
- **Payments**: PCI-compliant Stripe
- **Data**: Encrypted in transit (HTTPS)
- **Database**: Row-Level Security (RLS)
- **Passwords**: Never stored (Supabase Auth)
- **Sessions**: Auto-expire after 7 days

---

## 📊 Use Case Scenarios

### **Scenario 1: First-Time Visitor**

```
1. Sarah googles "mountain photography tours Macedonia"
2. Finds Peaks & Pixels in results
3. Lands on homepage, sees stunning hero
4. Scrolls through featured tours
5. Clicks "Jablanica Peak Sunrise"
6. Reads details, sees 4.7★ rating
7. Checks calendar, sees Dec 25 available
8. Books 2 spots, pays €178
9. Receives confirmation email
10. Adds to calendar, counts down!
```

---

### **Scenario 2: Repeat Customer**

```
1. John returns to site
2. Goes to `/feed` to see recent photos
3. Sees live tour happening now
4. Gets inspired for next adventure
5. Browses `/tours` for new experiences
6. Discovers new "Šar Mountain 3-Day"
7. Books for next month
8. Receives 10% loyalty discount (future feature!)
```

---

### **Scenario 3: Operator's Morning**

```
1. Operator logs in at 8 AM
2. Checks dashboard - 3 new bookings overnight!
3. Reviews today's tour (Jablanica Sunrise)
   - 6/8 spots filled
   - All payments confirmed
   - Weather looks perfect ☀️
4. Sends reminder email to participants
5. Uploads yesterday's photos to feed
6. AI suggests 5-star photos
7. Creates post with AI caption
8. Publishes to feed
9. Generates reel for Instagram
10. Downloads and posts to social media
```

---

## 📚 Related Documentation

- [Architecture Overview](./01_ARCHITECTURE.md)
- [API Reference](./04_API_REFERENCE.md)
- [Component Library](./06_COMPONENT_LIBRARY.md)

---

**Last Updated**: December 2025  
**Features Version**: 1.0

