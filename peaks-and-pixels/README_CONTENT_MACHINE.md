# 🔥 Content Machine - Quick Start Guide

## What is this?

The **Content Machine** is an AI-powered content management system built into Peaks & Pixels that turns tour photos into marketing gold.

## Features

### 📸 Live Feed
Instagram-style feed of your tour photos with likes, comments, and real-time updates.

### 🎬 AI Reel Generator
Create TikTok/Instagram-style reels automatically from your photos using AI.

### 📚 Smart Library
Intelligent photo library with AI auto-tagging, smart collections, and bulk actions.

### 🤖 AI-Powered
- Auto-tagging with GPT-4 Vision
- Quality scoring (0-10)
- Photo ranking for reels
- Face detection
- Mood analysis

## Quick Start

### 1. Setup Database
```bash
# In Supabase SQL Editor, run:
CONTENT_MACHINE_SCHEMA.sql
```

### 2. Add Environment Variables
```bash
OPENAI_API_KEY=your-key
# (other vars in .env.local)
```

### 3. Create Storage Buckets
In Supabase:
- Create `tour-media` bucket (public)
- Create `generated-reels` bucket (public)

### 4. Start Using

1. **Upload Photos**: Go to `/admin/content/upload`
2. **Browse Library**: Check `/admin/content/library`
3. **Create Reel**: Visit `/admin/content/reels/new`
4. **View Feed**: Check `/feed`

## Routes

- `/feed` - Public live feed
- `/admin/content` - Content dashboard
- `/admin/content/library` - Media library
- `/admin/content/upload` - Upload photos
- `/admin/content/reels/new` - Create reel

## Tech Stack

- **Next.js 14** - React framework
- **Supabase** - Database + Storage
- **OpenAI GPT-4 Vision** - AI analysis
- **Remotion** - Video generation
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling

## Documentation

- **CONTENT_MACHINE_COMPLETE.md** - Full feature docs
- **DEPLOYMENT_CHECKLIST.md** - Deployment guide
- **FINAL_BUILD_STATUS.md** - Complete build report

## Support

For issues or questions, check the documentation files or create an issue.

---

**🚀 Ready to create content at scale!**

