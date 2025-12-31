'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, Mountain, Camera, ChevronLeft, ChevronRight, 
  Play, Pause, Share2, Download, X, Maximize2,
  TrendingUp, Navigation, Eye
} from 'lucide-react';
import Image from 'next/image';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';

interface Waypoint {
  lat: number;
  lng: number;
  type: string;
  title: string;
  description?: string;
  elevation?: number;
  images?: string[];
  order?: number;
}

interface EpicRoutePreviewProps {
  waypoints: Waypoint[];
  distance: number;
  elevationGain?: number;
  onWaypointClick?: (index: number) => void;
}

export function EpicRoutePreview({ waypoints, distance, elevationGain, onWaypointClick }: EpicRoutePreviewProps) {
  const [currentWaypoint, setCurrentWaypoint] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFullscreen, setShowFullscreen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout>();

  const currentWP = waypoints[currentWaypoint];
  const hasImages = currentWP?.images && currentWP.images.length > 0;
  const totalImages = currentWP?.images?.length || 0;

  // Auto-play through waypoints
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentWaypoint((prev) => {
          if (prev >= waypoints.length - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
        setCurrentImageIndex(0);
      }, 4000); // 4 seconds per waypoint
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, waypoints.length]);

  const goToNext = () => {
    if (currentWaypoint < waypoints.length - 1) {
      setCurrentWaypoint(currentWaypoint + 1);
      setCurrentImageIndex(0);
      onWaypointClick?.(currentWaypoint + 1);
    }
  };

  const goToPrevious = () => {
    if (currentWaypoint > 0) {
      setCurrentWaypoint(currentWaypoint - 1);
      setCurrentImageIndex(0);
      onWaypointClick?.(currentWaypoint - 1);
    }
  };

  const nextImage = () => {
    if (hasImages && currentImageIndex < totalImages - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const previousImage = () => {
    if (hasImages && currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  const handleShare = async () => {
    if (navigator.share && hasImages) {
      try {
        await navigator.share({
          title: currentWP.title,
          text: `Check out this amazing spot: ${currentWP.title}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share failed:', err);
      }
    }
  };

  const progress = ((currentWaypoint + 1) / waypoints.length) * 100;

  return (
    <>
      {/* Main Interactive Route Viewer */}
      <GlassCard className="overflow-hidden relative">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-background-elevated z-20">
          <motion.div
            className="h-full bg-gradient-to-r from-primary via-accent to-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Image/Visual Section */}
        <div className="relative aspect-[16/9] bg-gradient-to-br from-primary/20 to-accent/20">
          <AnimatePresence mode="wait">
            {hasImages ? (
              <motion.div
                key={`${currentWaypoint}-${currentImageIndex}`}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="relative w-full h-full"
              >
                <Image
                  src={currentWP.images![currentImageIndex]}
                  alt={currentWP.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
                
                {/* Image Counter */}
                {totalImages > 1 && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur text-white text-sm font-medium">
                    {currentImageIndex + 1} / {totalImages}
                  </div>
                )}

                {/* Image Navigation */}
                {totalImages > 1 && (
                  <>
                    <button
                      onClick={previousImage}
                      disabled={currentImageIndex === 0}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 backdrop-blur hover:bg-black/80 transition-colors disabled:opacity-30"
                    >
                      <ChevronLeft className="w-6 h-6 text-white" />
                    </button>
                    <button
                      onClick={nextImage}
                      disabled={currentImageIndex === totalImages - 1}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 backdrop-blur hover:bg-black/80 transition-colors disabled:opacity-30"
                    >
                      <ChevronRight className="w-6 h-6 text-white" />
                    </button>
                  </>
                )}

                {/* Fullscreen Button */}
                <button
                  onClick={() => setShowFullscreen(true)}
                  className="absolute bottom-4 right-4 p-2 rounded-lg bg-black/60 backdrop-blur hover:bg-black/80 transition-colors"
                >
                  <Maximize2 className="w-5 h-5 text-white" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={currentWaypoint}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full flex items-center justify-center"
              >
                <div className="text-center">
                  <Mountain className="w-24 h-24 text-primary mx-auto mb-4 opacity-50" />
                  <p className="text-foreground-secondary">No photos at this waypoint</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Gradient Overlay for Text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

          {/* Waypoint Info Overlay */}
          <motion.div
            key={currentWaypoint}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-0 left-0 right-0 p-6 text-white"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-primary/80 backdrop-blur text-sm font-semibold">
                    Point {currentWaypoint + 1} of {waypoints.length}
                  </span>
                  {currentWP.elevation && (
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur text-sm">
                      <TrendingUp className="w-3 h-3 inline mr-1" />
                      {currentWP.elevation}m
                    </span>
                  )}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{currentWP.title}</h3>
                {currentWP.description && (
                  <p className="text-white/90 text-sm md:text-base max-w-2xl">
                    {currentWP.description}
                  </p>
                )}
              </div>

              {/* Share Button */}
              {hasImages && (
                <button
                  onClick={handleShare}
                  className="p-3 rounded-full bg-black/60 backdrop-blur hover:bg-black/80 transition-colors ml-4"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Controls Section */}
        <div className="p-6 space-y-4">
          {/* Playback Controls */}
          <div className="flex items-center justify-between">
            <button
              onClick={goToPrevious}
              disabled={currentWaypoint === 0}
              className="p-3 rounded-lg glass-card hover:bg-background-elevated transition-colors disabled:opacity-30"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-4 rounded-full bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg transition-all"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6 ml-1" />
              )}
            </button>

            <button
              onClick={goToNext}
              disabled={currentWaypoint === waypoints.length - 1}
              className="p-3 rounded-lg glass-card hover:bg-background-elevated transition-colors disabled:opacity-30"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Waypoint Thumbnails */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {waypoints.map((wp, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentWaypoint(index);
                  setCurrentImageIndex(0);
                  onWaypointClick?.(index);
                }}
                className={`
                  relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all
                  ${index === currentWaypoint 
                    ? 'ring-4 ring-primary scale-110' 
                    : 'opacity-60 hover:opacity-100'
                  }
                `}
              >
                {wp.images && wp.images.length > 0 ? (
                  <Image
                    src={wp.images[0]}
                    alt={wp.title}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur text-white text-xs py-1 text-center">
                  {index + 1}
                </div>
              </button>
            ))}
          </div>

          {/* Route Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{distance.toFixed(1)} km</p>
              <p className="text-sm text-foreground-secondary">Distance</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">{waypoints.length}</p>
              <p className="text-sm text-foreground-secondary">Waypoints</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-success">
                {waypoints.filter(w => w.images && w.images.length > 0).length}
              </p>
              <p className="text-sm text-foreground-secondary">Photo Spots</p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Fullscreen Image Viewer */}
      <AnimatePresence>
        {showFullscreen && hasImages && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setShowFullscreen(false)}
          >
            <button
              onClick={() => setShowFullscreen(false)}
              className="absolute top-4 right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="relative w-full h-full max-w-6xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
              <Image
                src={currentWP.images![currentImageIndex]}
                alt={currentWP.title}
                fill
                className="object-contain"
                sizes="100vw"
              />

              {totalImages > 1 && (
                <>
                  <button
                    onClick={previousImage}
                    disabled={currentImageIndex === 0}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors disabled:opacity-30"
                  >
                    <ChevronLeft className="w-8 h-8 text-white" />
                  </button>
                  <button
                    onClick={nextImage}
                    disabled={currentImageIndex === totalImages - 1}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors disabled:opacity-30"
                  >
                    <ChevronRight className="w-8 h-8 text-white" />
                  </button>
                </>
              )}

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/60 backdrop-blur text-white">
                {currentImageIndex + 1} / {totalImages}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

