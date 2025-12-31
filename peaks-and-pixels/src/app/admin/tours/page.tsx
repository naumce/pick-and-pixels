'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Calendar, Edit, Trash2, MapPin, Monitor, Eye } from 'lucide-react';

// Simple in-memory cache so dev/StrictMode doesn't spam /api/admin/tours
let toursCache: any[] | null = null;
let errorCache: string | null = null;
let hasLoadedTours = false;

export default function ToursListPage() {
  const router = useRouter();
  const [tours, setTours] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTours();
  }, []);

  const loadTours = async () => {
    console.log('🔍 Loading tours...');

    // If we've already loaded once in this session, reuse cached data
    if (hasLoadedTours) {
      console.log('♻️ Using cached tours (no extra network call)');
      setTours(toursCache || []);
      setError(errorCache);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/admin/tours');
      console.log('📡 Response status:', res.status);
      
      const data = await res.json();
      console.log('📦 Response data:', data);
      
      // Handle API errors gracefully
      if (!res.ok) {
        setError(data.error || 'Failed to load tours');
        setTours([]);
        return;
      }
      
      if (!Array.isArray(data)) {
        console.error('❌ Data is not an array:', data);
        setError('Invalid data format received');
        setTours([]);
        toursCache = [];
        errorCache = 'Invalid data format received';
        return;
      }
      
      console.log('✅ Tours loaded:', data.length);
      setTours(data);
      setError(null);
      toursCache = data;
      errorCache = null;
    } catch (error) {
      console.error('❌ Failed to load tours:', error);
      setError(error instanceof Error ? error.message : 'Unknown error');
      setTours([]);
      toursCache = [];
      errorCache = error instanceof Error ? error.message : 'Unknown error';
    } finally {
      console.log('🏁 Loading complete');
      setLoading(false);
      hasLoadedTours = true;
    }
  };

  const deleteTour = async (id: string) => {
    if (!confirm('Are you sure you want to delete this tour?')) return;

    try {
      const res = await fetch(`/api/admin/tours/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setTours(tours.filter(t => t.id !== id));
      }
    } catch (error) {
      console.error('Failed to delete tour:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="text-lg text-foreground mb-2">Loading tours...</div>
          <div className="text-sm text-muted-foreground">Check console for details</div>
        </div>
      </div>
    );
  }

  if (error) {
    const isTimeout = error.includes('fetch failed') || 
                     error.includes('timeout') || 
                     error.includes('waking up') ||
                     error.includes('canceling statement');
    
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="max-w-2xl w-full">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">{isTimeout ? '⏳' : '⚠️'}</div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {isTimeout ? 'Database is Waking Up...' : 'Cannot Connect to Database'}
              </h1>
              <p className="text-muted-foreground">{error}</p>
            </div>

            {isTimeout && (
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 mb-6">
                <h2 className="font-bold text-foreground mb-3 flex items-center gap-2">
                  <span>💡</span> Your Database is Starting Up
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Supabase free tier projects pause after ~7 days of inactivity. The database is now waking up - this takes 1-2 minutes.
                </p>
                <div className="bg-background rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    <div>
                      <p className="font-medium text-foreground">Please wait...</p>
                      <p className="text-xs text-muted-foreground">This is normal for paused projects</p>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
                  </div>
                </div>
                <ol className="text-sm text-foreground space-y-2 ml-5 list-decimal">
                  <li>Wait 1-2 minutes for the database to fully start</li>
                  <li>Click the "Retry Connection" button below</li>
                  <li>If still timing out, go to <a href="https://app.supabase.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">Supabase Dashboard</a> and check project status</li>
                </ol>
              </div>
            )}

            <div className="space-y-3">
              <Button 
                onClick={() => {
                  setLoading(true);
                  setError(null);
                  loadTours();
                }}
                className="w-full"
              >
                🔄 Retry Connection
              </Button>
              <Button 
                variant="outline"
                onClick={() => router.push('/admin')}
                className="w-full"
              >
                ← Back to Admin Dashboard
              </Button>
            </div>

            <div className="mt-6 p-4 bg-background-elevated rounded-lg">
              <details className="text-sm">
                <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
                  🔍 Technical Details
                </summary>
                <pre className="mt-2 text-xs text-muted-foreground overflow-auto p-2 bg-background rounded">
                  {JSON.stringify({ error, timestamp: new Date().toISOString() }, null, 2)}
                </pre>
              </details>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-background-elevated border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Tours</h1>
              <p className="text-sm text-muted-foreground">Manage your tour offerings</p>
            </div>
            <Link href="/admin/tours/new">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Tour
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="bg-primary/10 dark:bg-primary/5 border-b border-primary/20 p-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Monitor className="w-5 h-5 text-primary" />
            <span className="font-medium text-foreground">Website Builder</span>
          </div>
          <Link href="/admin/cms/home">
            <Button variant="secondary" size="sm">
              Edit Homepage
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {tours.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground mb-4">No tours yet</p>
              <Link href="/admin/tours/new">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Tour
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <Card key={tour.id} className="overflow-hidden">
                <div className={`h-32 bg-gradient-to-br ${tour.type === 'SUNRISE' ? 'from-orange-400 to-pink-500' :
                  tour.type === 'SUNSET' ? 'from-purple-400 to-pink-500' :
                    tour.type === 'FULL_DAY' ? 'from-blue-400 to-cyan-500' :
                      tour.type === 'MULTI_DAY' ? 'from-green-400 to-teal-500' :
                        'from-indigo-400 to-purple-500'
                  }`} />
                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold mb-1 text-foreground">{tour.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {tour.short_description}
                    </p>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="font-medium text-foreground">{tour.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Difficulty:</span>
                      <span className="font-medium text-foreground">{tour.difficulty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price:</span>
                      <span className="font-medium text-foreground">€{(tour.base_price / 100).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Max Participants:</span>
                      <span className="font-medium text-foreground">{tour.max_participants}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span className={`font-medium ${tour.is_active ? 'text-success' : 'text-destructive'}`}>
                        {tour.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {/* Preview Button - Prominent */}
                    <Link href={`/tours/${tour.slug}`} target="_blank" className="block">
                      <Button className="w-full bg-primary hover:bg-primary/90">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview Tour
                      </Button>
                    </Link>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-3 gap-2">
                      <Link href={`/admin/tours/${tour.id}/route`}>
                        <Button variant="outline" size="sm" className="w-full">
                          <MapPin className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Link href={`/admin/tours/${tour.id}/schedule`}>
                        <Button variant="outline" size="sm" className="w-full">
                          <Calendar className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Link href={`/admin/tours/${tour.id}/edit`}>
                        <Button variant="outline" size="sm" className="w-full">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>

                    {/* Delete Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-destructive hover:bg-destructive/10"
                      onClick={() => deleteTour(tour.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
