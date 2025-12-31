import { Loader2, Mountain } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="relative">
          {/* Animated mountain icon */}
          <Mountain className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
          
          {/* Spinner */}
          <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" />
        </div>

        <p className="text-foreground-secondary mt-4 animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
}

