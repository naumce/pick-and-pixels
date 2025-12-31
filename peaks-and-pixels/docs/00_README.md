# 📚 Peaks & Pixels - Complete Documentation

**Mountain Photography Tours Platform**  
*Built in North Macedonia | Struga/Ohrid Region*

---

## 🎯 Project Overview

**Peaks & Pixels** is a premium SaaS platform for booking and managing mountain photography tours. It combines stunning visual design with powerful admin tools, real-time content management, and AI-powered media generation.

### **Quick Stats**
- **Platform Type**: Next.js 14 (App Router) + Supabase
- **Design**: Modern 2025 SaaS aesthetic (Linear meets Apple Wallet)
- **Features**: 50+ pages, 200+ components, AI integration
- **Performance**: Optimized for speed with CDN, caching, and lazy loading
- **Mobile**: Fully responsive, mobile-first design

---

## 📖 Documentation Structure

### **Core Documentation**
1. [**Architecture Overview**](./01_ARCHITECTURE.md) - System design, layers, communication
2. [**Tech Stack**](./02_TECH_STACK.md) - All technologies, versions, and justifications
3. [**Database Schema**](./03_DATABASE_SCHEMA.md) - Complete DB structure, relationships
4. [**API Reference**](./04_API_REFERENCE.md) - All endpoints, parameters, responses
5. [**Features & Use Cases**](./05_FEATURES_USE_CASES.md) - What users can do
6. [**Component Library**](./06_COMPONENT_LIBRARY.md) - UI components, design system
7. [**Deployment Guide**](./07_DEPLOYMENT.md) - How to deploy to production
8. [**Development Guide**](./08_DEVELOPMENT.md) - How to develop locally

### **Specialized Docs**
- [**Content Machine**](./09_CONTENT_MACHINE.md) - Instagram-like feed, AI reels
- [**Performance Optimizations**](./10_PERFORMANCE.md) - Speed, caching, CDN
- [**Color System**](./11_COLOR_SYSTEM.md) - Theme tokens, dark/light mode
- [**Troubleshooting**](./12_TROUBLESHOOTING.md) - Common issues and fixes

---

## 🚀 Quick Start

### **For Developers**
```bash
# 1. Clone and install
git clone <your-repo>
cd peaks-and-pixels
npm install

# 2. Set up environment
cp .env.example .env.local
# Add your Supabase credentials

# 3. Run database migrations
# Go to Supabase SQL Editor and run:
# - supabase-setup.sql
# - SEED_REAL_TOURS.sql

# 4. Start dev server
npm run dev
```

### **For Operators (Admin Users)**
1. Go to http://localhost:3000
2. Click "Operator Login"
3. Create tour, manage bookings, view analytics

### **For End Users (Customers)**
1. Browse tours at http://localhost:3000/tours
2. Select date and book
3. Receive confirmation email

---

## 🏗️ System Architecture (High-Level)

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (Next.js 14)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Public Pages │  │ Admin Portal │  │  Live Feed   │     │
│  │ (Tours, Book)│  │ (CMS, Stats) │  │ (Instagram)  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                      API LAYER (Next.js)                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Tours   │  │ Bookings │  │ Content  │  │   AI     │   │
│  │   API    │  │   API    │  │   API    │  │   API    │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE (Supabase/Postgres)               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Tours   │  │ Bookings │  │  Posts   │  │  Media   │   │
│  │  Table   │  │  Table   │  │  Table   │  │  Table   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                      EXTERNAL SERVICES                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Unsplash │  │  OpenAI  │  │  Stripe  │  │  Resend  │   │
│  │   CDN    │  │ (GPT-4)  │  │ Payments │  │  Email   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 Key Features

### **For Customers**
- ✅ Browse 18+ mountain photography tours
- ✅ View detailed tour pages with galleries
- ✅ Book tours with real-time availability
- ✅ Receive instant email confirmations
- ✅ View live feed of tour photos
- ✅ Read and write reviews

### **For Operators**
- ✅ Full admin dashboard
- ✅ Create/edit/delete tours
- ✅ Manage tour schedules and dates
- ✅ View bookings and customer data
- ✅ Content management system (CMS)
- ✅ Upload photos and generate AI reels
- ✅ Analytics and reporting
- ✅ Route editor with interactive maps

### **Content Machine** (Marketing Engine)
- ✅ Instagram-style live feed
- ✅ AI-powered reel generation
- ✅ Media library with auto-tagging
- ✅ Stories (vertical format)
- ✅ Analytics dashboard

---

## 📊 Tech Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 14 (App Router) | React framework with SSR |
| **Styling** | Tailwind CSS + Framer Motion | Utility CSS + animations |
| **Database** | Supabase (PostgreSQL) | Real-time database + auth |
| **Storage** | Supabase Storage | Image/file storage |
| **AI** | OpenAI GPT-4 Vision | Photo analysis, captions |
| **Payments** | Stripe | Booking payments |
| **Email** | Resend + React Email | Transactional emails |
| **Maps** | MapLibre GL | Interactive tour routes |
| **CDN** | Unsplash API | Image hosting |
| **Hosting** | Vercel (recommended) | Serverless deployment |

---

## 🔗 Navigation Guide

### **Where to Start**
1. **New to the project?** → Read [Architecture](./01_ARCHITECTURE.md) first
2. **Setting up locally?** → Follow [Development Guide](./08_DEVELOPMENT.md)
3. **Need API details?** → Check [API Reference](./04_API_REFERENCE.md)
4. **Deploying to production?** → Use [Deployment Guide](./07_DEPLOYMENT.md)
5. **Understanding features?** → Read [Features & Use Cases](./05_FEATURES_USE_CASES.md)

### **For Specific Tasks**
- **Adding a new tour** → Admin Portal + Database Schema
- **Customizing colors** → Color System doc
- **Optimizing performance** → Performance doc
- **Troubleshooting errors** → Troubleshooting doc

---

## 📞 Support & Contact

**Repository**: [Your GitHub URL]  
**Live Demo**: [Your deployed URL]  
**Documentation**: You're reading it!

**Common Questions**:
- **Supabase setup?** → See Development Guide section 2
- **Slow queries?** → See Performance doc, section on indexes
- **Theme colors wrong?** → See Color System doc
- **API 500 errors?** → See Troubleshooting doc

---

## 🎯 Project Status

**Current Version**: 1.0.0  
**Status**: ✅ Production-ready  
**Last Updated**: December 2025

### **What's Complete**
- ✅ All core features (tours, bookings, admin)
- ✅ Content machine (feed, reels, analytics)
- ✅ Design system with dark/light modes
- ✅ Performance optimizations
- ✅ Mobile responsiveness
- ✅ Complete documentation

### **Known Issues**
- ⚠️ Route/map tables need creation (see FIX_ROUTE_API_ERROR.sql)
- ⚠️ OpenAI API key needed for AI features
- ⚠️ Stripe keys needed for live payments

### **Recommended Improvements**
- 📝 Add end-to-end tests (Playwright)
- 📝 Implement email preferences
- 📝 Add multi-language support
- 📝 Create mobile apps (React Native)

---

## 🚀 Next Steps

1. **Read** [Architecture Overview](./01_ARCHITECTURE.md) to understand system design
2. **Set up** local environment with [Development Guide](./08_DEVELOPMENT.md)
3. **Explore** [API Reference](./04_API_REFERENCE.md) to understand endpoints
4. **Deploy** using [Deployment Guide](./07_DEPLOYMENT.md) when ready

---

**Built with ❤️ for mountain adventurers**  
*Peaks & Pixels - Where Mountains Meet Pixels*

