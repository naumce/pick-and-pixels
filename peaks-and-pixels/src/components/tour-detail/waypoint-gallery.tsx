'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Camera, Mountain, Info, AlertTriangle, MapPin, ArrowRight } from 'lucide-react';
import Image from 'next/image';

interface WaypointGalleryProps {
    waypoints: Array<{
        lat: number;
        lng: number;
        type: string;
        title: string;
        description?: string;
        elevation?: number;
        images?: string[];
    }>;
    selectedIndex?: number;
    onWaypointSelect?: (index: number) => void;
}

export function WaypointGallery({ waypoints, selectedIndex = -1, onWaypointSelect }: WaypointGalleryProps) {
    const [expandedIndex, setExpandedIndex] = useState<number>(selectedIndex);

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'photo': return <Camera className="w-5 h-5 text-purple-600" />;
            case 'viewpoint': return <Mountain className="w-5 h-5 text-green-600" />;
            case 'rest': return <Info className="w-5 h-5 text-blue-600" />;
            case 'danger': return <AlertTriangle className="w-5 h-5 text-red-600" />;
            default: return <MapPin className="w-5 h-5 text-gray-600" />;
        }
    };

    const getTypeBadge = (type: string) => {
        switch (type) {
            case 'photo': return { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-300', label: 'Photo Spot' };
            case 'viewpoint': return { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-300', label: 'Viewpoint' };
            case 'rest': return { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300', label: 'Rest Stop' };
            case 'danger': return { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300', label: 'Caution' };
            default: return { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-300', label: 'Waypoint' };
        }
    };

    if (!waypoints || waypoints.length === 0) {
        return null;
    }

    return (
        <div className="space-y-4">
            <div>
                <h2 className="text-3xl font-bold mb-2">Route Highlights</h2>
                <p className="text-foreground-secondary">
                    {waypoints.length} key points along the journey
                </p>
            </div>

            <div className="space-y-4">
                {waypoints.map((waypoint, index) => {
                    const isExpanded = expandedIndex === index;
                    const badge = getTypeBadge(waypoint.type);
                    const hasPhotos = waypoint.images && waypoint.images.length > 0;

                    return (
                        <GlassCard 
                            key={index}
                            variant={isExpanded ? 'elevated' : 'default'}
                            className="transition-all duration-300"
                        >
                            <button
                                onClick={() => {
                                    setExpandedIndex(isExpanded ? -1 : index);
                                    if (onWaypointSelect) onWaypointSelect(index);
                                }}
                                className="w-full text-left"
                            >
                                <div className="flex items-start gap-4">
                                    {/* Number Circle */}
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-primary-600 to-primary-500 text-white flex items-center justify-center font-bold text-xl shadow-lg">
                                        {index + 1}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                                            {getTypeIcon(waypoint.type)}
                                            <h3 className="font-bold text-lg">{waypoint.title}</h3>
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${badge.bg} ${badge.text}`}>
                                                {badge.label}
                                            </span>
                                            {hasPhotos && (
                                                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                                                    📷 {waypoint.images.length} photos
                                                </span>
                                            )}
                                            {waypoint.elevation && (
                                                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                                                    🏔️ {waypoint.elevation}m
                                                </span>
                                            )}
                                        </div>

                                        {waypoint.description && (
                                            <p className={`text-foreground-secondary text-sm ${!isExpanded ? 'line-clamp-2' : ''}`}>
                                                {waypoint.description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Expand Arrow */}
                                    <div className="flex-shrink-0">
                                        <ArrowRight 
                                            className={`w-5 h-5 text-foreground-secondary transition-transform ${isExpanded ? 'rotate-90' : ''}`} 
                                        />
                                    </div>
                                </div>
                            </button>

                            {/* Expanded Content */}
                            {isExpanded && hasPhotos && (
                                <div className="mt-4 pt-4 border-t border-white/20 dark:border-gray-800/50">
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {waypoint.images.map((img, imgIndex) => (
                                            <div 
                                                key={imgIndex}
                                                className="aspect-video relative rounded-lg overflow-hidden group cursor-pointer"
                                            >
                                                <img
                                                    src={img}
                                                    alt={`${waypoint.title} - Photo ${imgIndex + 1}`}
                                                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                                                    <span className="text-white text-xs">Click to enlarge</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </GlassCard>
                    );
                })}
            </div>
        </div>
    );
}

