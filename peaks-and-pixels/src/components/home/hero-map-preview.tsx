'use client';

import { useState } from 'react';
import { MapPin, Mountain, Camera, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface TourLocation {
    id: string;
    name: string;
    coordinates: { x: number; y: number };
    type: 'sunrise' | 'sunset' | 'mountain' | 'lake';
    tourCount: number;
}

export function HeroMapPreview() {
    const [activeLocation, setActiveLocation] = useState<string | null>(null);

    const locations: TourLocation[] = [
        { id: '1', name: 'Jablanica Peak', coordinates: { x: 35, y: 40 }, type: 'mountain', tourCount: 5 },
        { id: '2', name: 'Lake Ohrid', coordinates: { x: 60, y: 65 }, type: 'lake', tourCount: 8 },
        { id: '3', name: 'Mavrovo', coordinates: { x: 50, y: 30 }, type: 'sunrise', tourCount: 6 },
        { id: '4', name: 'Struga Valley', coordinates: { x: 70, y: 55 }, type: 'sunset', tourCount: 4 },
    ];

    const getIcon = (type: string) => {
        switch (type) {
            case 'mountain': return Mountain;
            case 'lake': return Camera;
            case 'sunrise': return Compass;
            case 'sunset': return MapPin;
            default: return MapPin;
        }
    };

    const getColor = (type: string) => {
        switch (type) {
            case 'mountain': return 'from-blue-500 to-cyan-500';
            case 'lake': return 'from-purple-500 to-pink-500';
            case 'sunrise': return 'from-orange-500 to-yellow-500';
            case 'sunset': return 'from-red-500 to-orange-500';
            default: return 'from-gray-500 to-gray-600';
        }
    };

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-primary/5 dark:to-primary/10">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
                        Explore by Location
                    </h2>
                    <p className="text-xl text-foreground-secondary max-w-2xl mx-auto">
                        Discover breathtaking photography spots across North Macedonia 🗺️
                    </p>
                </div>

                <div className="relative">
                    {/* Map Container */}
                    <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden glass-card p-8 bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10">
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10">
                            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#grid)" />
                            </svg>
                        </div>

                        {/* Location Markers */}
                        {locations.map((location) => {
                            const Icon = getIcon(location.type);
                            const isActive = activeLocation === location.id;

                            return (
                                <motion.div
                                    key={location.id}
                                    style={{
                                        position: 'absolute',
                                        left: `${location.coordinates.x}%`,
                                        top: `${location.coordinates.y}%`,
                                        transform: 'translate(-50%, -50%)'
                                    }}
                                    onMouseEnter={() => setActiveLocation(location.id)}
                                    onMouseLeave={() => setActiveLocation(null)}
                                    whileHover={{ scale: 1.1 }}
                                    className="cursor-pointer z-10"
                                >
                                    {/* Pulse Animation */}
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.5, 1],
                                            opacity: [0.5, 0, 0.5]
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: 'easeInOut'
                                        }}
                                        className={`absolute inset-0 rounded-full bg-gradient-to-r ${getColor(location.type)}`}
                                    />

                                    {/* Marker */}
                                    <div className={`relative w-12 h-12 rounded-full bg-gradient-to-r ${getColor(location.type)} shadow-2xl flex items-center justify-center text-primary-foreground ${
                                        isActive ? 'ring-4 ring-primary ring-offset-2 ring-offset-background' : ''
                                    }`}>
                                        <Icon className="w-6 h-6" />
                                    </div>

                                    {/* Info Card */}
                                    <AnimatePresence>
                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                                animate={{ opacity: 1, y: -80, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap"
                                            >
                                                <div className="glass-card rounded-2xl p-4 shadow-2xl backdrop-blur-xl">
                                                    <p className="font-bold text-lg mb-1">{location.name}</p>
                                                    <p className="text-sm text-foreground-secondary mb-3">
                                                        {location.tourCount} tours available
                                                    </p>
                                                    <Link href={`/tours?location=${location.id}`}>
                                                        <button className={`w-full px-4 py-2 rounded-lg bg-gradient-to-r ${getColor(location.type)} text-white font-medium text-sm hover:shadow-lg transition-all`}>
                                                            Explore Tours
                                                        </button>
                                                    </Link>
                                                </div>
                                                {/* Arrow */}
                                                <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white/20" />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Legend */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
                        {[
                            { type: 'mountain', label: 'Mountain Peaks', icon: Mountain },
                            { type: 'lake', label: 'Lakes & Rivers', icon: Camera },
                            { type: 'sunrise', label: 'Sunrise Spots', icon: Compass },
                            { type: 'sunset', label: 'Sunset Views', icon: MapPin }
                        ].map((item) => (
                            <div key={item.type} className="flex items-center gap-2">
                                <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${getColor(item.type)}`} />
                                <span className="text-sm font-medium text-foreground-secondary">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

