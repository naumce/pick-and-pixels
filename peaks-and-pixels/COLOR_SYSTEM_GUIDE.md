# 🎨 PEAKS & PIXELS - COLOR SYSTEM GUIDE

## 🚨 **THE PROBLEM**

Components are using **hardcoded colors** like `bg-blue-50`, `text-gray-600` that DON'T change with dark mode.

This causes:
- ❌ Broken dark/light mode
- ❌ Inconsistent colors across components
- ❌ Poor contrast / readability
- ❌ Looks amateur, not 2025

---

## ✅ **THE SOLUTION: SEMANTIC COLOR TOKENS**

Use **semantic variables** that automatically adapt to light/dark mode.

---

## 📋 **COLOR USAGE RULES**

### **❌ NEVER USE:**
```tsx
// Hardcoded colors that don't change with theme
className="bg-white dark:bg-gray-900"          // ❌ NO
className="text-gray-600 dark:text-gray-300"   // ❌ NO
className="bg-blue-500"                        // ❌ NO
className="border-gray-200 dark:border-gray-700" // ❌ NO
```

### **✅ ALWAYS USE:**
```tsx
// Semantic tokens that auto-adapt
className="bg-background"                      // ✅ YES
className="text-foreground-secondary"          // ✅ YES
className="bg-primary"                         // ✅ YES
className="border-border"                      // ✅ YES
```

---

## 🎨 **COMPLETE COLOR TOKEN REFERENCE**

### **1. Backgrounds**

| Token | Usage | Light | Dark |
|-------|-------|-------|------|
| `bg-background` | **Main page background** | White | Very dark blue |
| `bg-background-elevated` | **Cards, modals** | Light gray | Dark gray |
| `bg-background-overlay` | **Overlays, dropdowns** | Lighter gray | Darker gray |
| `bg-card` | **Card backgrounds** | White | Very dark |
| `bg-popover` | **Popovers, tooltips** | White | Very dark |
| `bg-muted` | **Subtle backgrounds** | Light gray | Dark gray |
| `bg-secondary` | **Secondary backgrounds** | Light blue-gray | Dark blue-gray |

**Examples:**
```tsx
// Page wrapper
<main className="bg-background min-h-screen">

// Card
<div className="bg-card rounded-lg shadow">

// Elevated section
<section className="bg-background-elevated">

// Muted box
<div className="bg-muted p-4 rounded">
```

---

### **2. Text Colors**

| Token | Usage | Light | Dark |
|-------|-------|-------|------|
| `text-foreground` | **Primary text** | Very dark | Very light |
| `text-foreground-secondary` | **Secondary text** | Medium gray | Light gray |
| `text-foreground-tertiary` | **Subtle text, hints** | Light gray | Medium gray |
| `text-muted-foreground` | **Disabled, placeholder** | Light gray | Medium gray |
| `text-card-foreground` | **Text on cards** | Very dark | Very light |

**Examples:**
```tsx
// Heading
<h1 className="text-foreground text-4xl font-bold">

// Body text
<p className="text-foreground-secondary">

// Caption
<span className="text-foreground-tertiary text-sm">

// Disabled
<input placeholder="..." className="placeholder:text-muted-foreground" />
```

---

### **3. Brand Colors**

| Token | Usage | Light | Dark |
|-------|-------|-------|------|
| `bg-primary` | **Primary actions, highlights** | Blue | Lighter blue |
| `text-primary` | **Primary text color** | Blue | Lighter blue |
| `bg-accent` | **Accent features** | Purple | Lighter purple |
| `text-accent` | **Accent text** | Purple | Lighter purple |
| `border-primary` | **Primary borders** | Blue | Lighter blue |

**Examples:**
```tsx
// Primary button
<button className="bg-primary text-primary-foreground hover:bg-primary/90">

// Accent badge
<span className="bg-accent text-accent-foreground px-2 py-1 rounded">

// Primary link
<a className="text-primary hover:underline">
```

---

### **4. Semantic Colors**

| Token | Usage | Light | Dark |
|-------|-------|-------|------|
| `bg-success` | **Success states** | Green | Lighter green |
| `text-success` | **Success text** | Green | Lighter green |
| `bg-warning` | **Warning states** | Orange | Lighter orange |
| `text-warning` | **Warning text** | Orange | Lighter orange |
| `bg-error` / `bg-destructive` | **Error/danger** | Red | Lighter red |
| `text-error` / `text-destructive` | **Error text** | Red | Lighter red |

**Examples:**
```tsx
// Success message
<div className="bg-success/10 text-success p-4 rounded">
  ✅ Booking confirmed!
</div>

// Warning alert
<div className="bg-warning/10 text-warning p-4 rounded">
  ⚠️ Limited availability
</div>

// Error message
<div className="bg-destructive/10 text-destructive p-4 rounded">
  ❌ Payment failed
</div>
```

---

### **5. Borders & Dividers**

| Token | Usage | Light | Dark |
|-------|-------|-------|------|
| `border-border` | **Standard borders** | Light gray | Dark gray |
| `border-input` | **Input borders** | Light gray | Dark gray |
| `ring-ring` | **Focus rings** | Blue | Blue |

**Examples:**
```tsx
// Card with border
<div className="border border-border rounded-lg">

// Input
<input className="border border-input focus:ring-2 focus:ring-ring" />

// Divider
<hr className="border-border" />
```

---

### **6. Glass Effects**

**Use the `.glass-card` utility** - it auto-adapts!

```tsx
// Glass card - automatically themed
<div className="glass-card p-6 rounded-2xl">
  Content here
</div>
```

**What it does:**
- Light mode: White with blur
- Dark mode: Dark with blur
- Smooth borders and shadows

---

### **7. Gradients (Use Sparingly)**

**For special hero sections, CTAs, or highlights:**

```tsx
// Gradient background (theme-aware)
<div className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10">

// Gradient text
<h1 className="gradient-text text-6xl font-bold">
  Peaks & Pixels
</h1>

// Gradient border
<div className="bg-gradient-to-r from-primary to-accent p-[1px] rounded-lg">
  <div className="bg-background rounded-lg p-6">
    Content
  </div>
</div>
```

**✅ When to use gradients:**
- Hero sections
- CTA buttons
- Special highlights
- Brand elements

**❌ When NOT to use:**
- Regular text
- Cards (use `bg-card` or `glass-card`)
- Body content
- Navigation

---

## 🎯 **COMPONENT EXAMPLES**

### **Hero Section**
```tsx
<section className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 dark:from-primary/10 dark:via-accent/10 dark:to-primary/10">
  <div className="max-w-7xl mx-auto px-4 py-20">
    <h1 className="text-foreground text-6xl font-bold mb-4">
      Peaks & Pixels
    </h1>
    <p className="text-foreground-secondary text-xl">
      Mountain photography adventures
    </p>
  </div>
</section>
```

### **Card**
```tsx
<div className="bg-card border border-border rounded-lg p-6 shadow-sm">
  <h3 className="text-foreground text-xl font-semibold mb-2">
    Tour Name
  </h3>
  <p className="text-foreground-secondary mb-4">
    Description text here
  </p>
  <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90">
    Book Now
  </button>
</div>
```

### **Glass Card**
```tsx
<div className="glass-card p-8 rounded-2xl">
  <h2 className="text-foreground text-2xl font-bold mb-4">
    Featured Tour
  </h2>
  <p className="text-foreground-secondary">
    Glassmorphism auto-adapts to theme
  </p>
</div>
```

### **Stats Section**
```tsx
<section className="bg-background-elevated py-16">
  <div className="max-w-7xl mx-auto px-4">
    <div className="grid grid-cols-3 gap-8">
      <div className="glass-card p-6 rounded-xl text-center">
        <div className="text-4xl font-bold text-foreground mb-2">500+</div>
        <div className="text-foreground-secondary">Tours Completed</div>
      </div>
    </div>
  </div>
</section>
```

### **Form**
```tsx
<form className="bg-card p-6 rounded-lg border border-border">
  <label className="block text-foreground font-medium mb-2">
    Email
  </label>
  <input 
    type="email"
    className="w-full px-4 py-2 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
    placeholder="you@example.com"
  />
  <button className="mt-4 w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90">
    Submit
  </button>
</form>
```

---

## 📊 **QUICK REFERENCE CHEAT SHEET**

| Need | Use This Token |
|------|----------------|
| Page background | `bg-background` |
| Card background | `bg-card` or `glass-card` |
| Main text | `text-foreground` |
| Subtle text | `text-foreground-secondary` |
| Very subtle text | `text-foreground-tertiary` |
| Primary button | `bg-primary text-primary-foreground` |
| Border | `border-border` |
| Input | `bg-background border-input` |
| Success message | `bg-success/10 text-success` |
| Warning message | `bg-warning/10 text-warning` |
| Error message | `bg-destructive/10 text-destructive` |
| Glass effect | `glass-card` utility |

---

## ✅ **TESTING CHECKLIST**

After updating components, test BOTH modes:

### Light Mode:
- [ ] Text is readable (dark on light)
- [ ] Cards have subtle backgrounds
- [ ] Borders are visible but subtle
- [ ] Gradients are soft, not overwhelming
- [ ] Buttons have clear hover states

### Dark Mode:
- [ ] Text is readable (light on dark)
- [ ] No pure white backgrounds (use theme colors)
- [ ] Glass effects look elegant
- [ ] Gradients are vibrant but not blinding
- [ ] Focus states are visible

---

## 🎨 **CONTRAST REQUIREMENTS**

**WCAG AAA Compliance:**
- Main text: 7:1 contrast ratio
- Secondary text: 4.5:1 contrast ratio
- Interactive elements: 3:1 contrast ratio

**Our tokens ensure this automatically!**

---

## 💡 **TIPS FOR SUCCESS**

1. **Start with semantic tokens** - If a token exists, use it
2. **Never hardcode** - Always use theme variables
3. **Test both modes** - Check light AND dark
4. **Use glass effects** - They look premium and auto-theme
5. **Gradients sparingly** - Only for hero, CTA, special moments
6. **Keep contrast high** - Readability > aesthetics

---

## 🚀 **NEXT: COMPONENT AUDIT**

Every component needs to be checked and fixed:

### Priority 1 (User-facing):
- [ ] Homepage (hero, stats, sections)
- [ ] Tour catalog
- [ ] Tour detail page
- [ ] Booking flow

### Priority 2 (Admin):
- [ ] Dashboard
- [ ] Tour wizard
- [ ] Analytics

### Priority 3 (Shared):
- [ ] Header/Footer
- [ ] Modals
- [ ] Forms
- [ ] Buttons

---

**STATUS: Design system defined ✅**  
**NEXT: Fix all components to use this system**

