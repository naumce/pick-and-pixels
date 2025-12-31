// =====================================================
// COMPREHENSIVE ROUTE PERFORMANCE TESTING
// Run with: node TEST_ALL_ROUTES.js
// =====================================================

const routes = [
  // Public Routes
  { name: 'Homepage', url: 'http://localhost:3000/', expected: 'fast' },
  { name: 'Tours List', url: 'http://localhost:3000/tours', expected: 'fast' },
  { name: 'Feed', url: 'http://localhost:3000/feed', expected: 'medium' },
  { name: 'Stories', url: 'http://localhost:3000/stories', expected: 'fast' },
  { name: 'Login', url: 'http://localhost:3000/login', expected: 'fast' },
  { name: 'Signup', url: 'http://localhost:3000/signup', expected: 'fast' },
  
  // Admin Routes (require auth)
  { name: 'Admin Dashboard', url: 'http://localhost:3000/admin', expected: 'fast', requiresAuth: true },
  { name: 'Admin Tours', url: 'http://localhost:3000/admin/tours', expected: 'medium', requiresAuth: true },
  { name: 'Admin Bookings', url: 'http://localhost:3000/admin/bookings', expected: 'fast', requiresAuth: true },
  { name: 'Admin Content', url: 'http://localhost:3000/admin/content', expected: 'fast', requiresAuth: true },
  { name: 'Admin Analytics', url: 'http://localhost:3000/admin/analytics', expected: 'medium', requiresAuth: true },
  { name: 'Admin Settings', url: 'http://localhost:3000/admin/settings', expected: 'fast', requiresAuth: true },
  
  // API Routes
  { name: 'API: Tours', url: 'http://localhost:3000/api/tours', expected: 'fast', isAPI: true },
  { name: 'API: Admin Tours', url: 'http://localhost:3000/api/admin/tours', expected: 'medium', isAPI: true },
];

// Performance thresholds (milliseconds)
const THRESHOLDS = {
  fast: 500,      // < 500ms = Fast ✅
  medium: 2000,   // 500-2000ms = Medium ⚠️
  slow: 5000,     // 2000-5000ms = Slow 🐌
  critical: Infinity // > 5000ms = CRITICAL 🚨
};

function getPerformanceRating(ms, expected) {
  const threshold = THRESHOLDS[expected] || THRESHOLDS.medium;
  
  if (ms < 500) return { emoji: '✅', color: '\x1b[32m', rating: 'FAST' };
  if (ms < 2000) return { emoji: '⚠️', color: '\x1b[33m', rating: 'MEDIUM' };
  if (ms < 5000) return { emoji: '🐌', color: '\x1b[31m', rating: 'SLOW' };
  return { emoji: '🚨', color: '\x1b[35m', rating: 'CRITICAL' };
}

async function testRoute(route) {
  const start = Date.now();
  
  try {
    const response = await fetch(route.url, {
      method: 'GET',
      headers: {
        'User-Agent': 'RoutePerformanceTester/1.0'
      }
    });
    
    const end = Date.now();
    const duration = end - start;
    const perf = getPerformanceRating(duration, route.expected);
    
    return {
      ...route,
      duration,
      status: response.status,
      success: response.ok,
      ...perf
    };
  } catch (error) {
    const end = Date.now();
    const duration = end - start;
    
    return {
      ...route,
      duration,
      status: 'ERROR',
      success: false,
      error: error.message,
      emoji: '❌',
      color: '\x1b[31m',
      rating: 'FAILED'
    };
  }
}

async function runAllTests() {
  console.log('\n🧪 TESTING ALL ROUTES...\n');
  console.log('━'.repeat(80));
  
  const results = [];
  
  for (const route of routes) {
    process.stdout.write(`Testing: ${route.name}...`);
    const result = await testRoute(route);
    results.push(result);
    console.log(` ${result.emoji} ${result.duration}ms`);
  }
  
  console.log('\n' + '━'.repeat(80));
  console.log('\n📊 PERFORMANCE REPORT\n');
  
  // Sort by duration (slowest first)
  const sorted = [...results].sort((a, b) => b.duration - a.duration);
  
  console.log('SLOWEST ROUTES:');
  sorted.slice(0, 5).forEach((r, i) => {
    console.log(`${i + 1}. ${r.emoji} ${r.name}: ${r.duration}ms (${r.rating})`);
  });
  
  console.log('\nFASTEST ROUTES:');
  sorted.slice(-5).reverse().forEach((r, i) => {
    console.log(`${i + 1}. ${r.emoji} ${r.name}: ${r.duration}ms (${r.rating})`);
  });
  
  console.log('\n' + '━'.repeat(80));
  console.log('\n📈 STATISTICS\n');
  
  const durations = results.map(r => r.duration);
  const avg = durations.reduce((a, b) => a + b, 0) / durations.length;
  const max = Math.max(...durations);
  const min = Math.min(...durations);
  
  console.log(`Average: ${Math.round(avg)}ms`);
  console.log(`Slowest: ${max}ms`);
  console.log(`Fastest: ${min}ms`);
  
  const fast = results.filter(r => r.duration < 500).length;
  const medium = results.filter(r => r.duration >= 500 && r.duration < 2000).length;
  const slow = results.filter(r => r.duration >= 2000).length;
  
  console.log(`\n✅ Fast (<500ms): ${fast} routes`);
  console.log(`⚠️  Medium (500-2000ms): ${medium} routes`);
  console.log(`🐌 Slow (>2000ms): ${slow} routes`);
  
  // Problems
  const problems = results.filter(r => r.duration > 2000 || !r.success);
  if (problems.length > 0) {
    console.log('\n' + '━'.repeat(80));
    console.log('\n🚨 PROBLEMS FOUND:\n');
    problems.forEach(p => {
      console.log(`${p.emoji} ${p.name}: ${p.duration}ms`);
      console.log(`   URL: ${p.url}`);
      console.log(`   Status: ${p.status}`);
      if (p.error) console.log(`   Error: ${p.error}`);
      console.log('');
    });
  }
  
  console.log('\n' + '━'.repeat(80) + '\n');
}

// Run tests
runAllTests().catch(console.error);

