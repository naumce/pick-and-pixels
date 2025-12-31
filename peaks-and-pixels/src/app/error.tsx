'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console for debugging
    console.error('Global Error:', error);
    
    // TODO: Send to error tracking service (Sentry, LogRocket, etc.)
    // sendToErrorTracking(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <GlassCard className="max-w-2xl w-full text-center" padding="xl">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="w-10 h-10 text-destructive" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-foreground mb-4">
          Oops! Something went wrong
        </h1>
        
        <p className="text-foreground-secondary mb-8">
          We encountered an unexpected error. Don't worry, our team has been notified 
          and we're working on it.
        </p>

        {/* Show error message in development */}
        {process.env.NODE_ENV === 'development' && (
          <details className="mb-8 text-left">
            <summary className="cursor-pointer text-sm font-medium text-foreground-secondary hover:text-foreground mb-2">
              Technical Details (Dev Only)
            </summary>
            <div className="glass-card bg-destructive/5 border-destructive/20 p-4 rounded-lg overflow-auto">
              <pre className="text-xs text-destructive whitespace-pre-wrap">
                {error.message}
                {error.stack && `\n\n${error.stack}`}
              </pre>
            </div>
          </details>
        )}

        <div className="flex gap-4 justify-center">
          <GradientButton
            onClick={reset}
            variant="primary"
          >
            <RefreshCcw className="w-4 h-4 mr-2" />
            Try Again
          </GradientButton>

          <GradientButton
            onClick={() => window.location.href = '/'}
            variant="secondary"
          >
            <Home className="w-4 h-4 mr-2" />
            Go Home
          </GradientButton>
        </div>
      </GlassCard>
    </div>
  );
}

