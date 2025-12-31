'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageGalleryProps {
    images: string[];
    coverImage?: string;
}

export function ImageGalleryLightbox({ images, coverImage }: ImageGalleryProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const allImages = coverImage ? [coverImage, ...images] : images;

    if (!allImages || allImages.length === 0) return null;

    const openLightbox = (index: number) => {
        setCurrentIndex(index);
        setIsOpen(true);
    };

    const next = () => setCurrentIndex((prev) => (prev + 1) % allImages.length);
    const prev = () => setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);

    return (
        <>
            {/* Gallery Grid */}
            <div className="grid grid-cols-4 gap-2">
                {allImages.slice(0, 8).map((img, index) => (
                    <button
                        key={index}
                        onClick={() => openLightbox(index)}
                        className="relative aspect-video rounded-lg overflow-hidden group cursor-pointer"
                    >
                        <img
                            src={img}
                            alt={`Gallery ${index + 1}`}
                            className="w-full h-full object-cover transition-transform group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                            <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        {index === 7 && allImages.length > 8 && (
                            <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                                <span className="text-white text-2xl font-bold">+{allImages.length - 8}</span>
                            </div>
                        )}
                    </button>
                ))}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
                        onClick={() => setIsOpen(false)}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
                        >
                            <X className="w-6 h-6 text-white" />
                        </button>

                        {/* Counter */}
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur text-white text-sm font-medium z-50">
                            {currentIndex + 1} / {allImages.length}
                        </div>

                        {/* Previous Button */}
                        {allImages.length > 1 && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    prev();
                                }}
                                className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
                            >
                                <ChevronLeft className="w-8 h-8 text-white" />
                            </button>
                        )}

                        {/* Next Button */}
                        {allImages.length > 1 && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    next();
                                }}
                                className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
                            >
                                <ChevronRight className="w-8 h-8 text-white" />
                            </button>
                        )}

                        {/* Image */}
                        <motion.img
                            key={currentIndex}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: 'spring', damping: 25 }}
                            src={allImages[currentIndex]}
                            alt={`Image ${currentIndex + 1}`}
                            className="max-w-[90vw] max-h-[90vh] object-contain"
                            onClick={(e) => e.stopPropagation()}
                        />

                        {/* Thumbnails */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 max-w-[90vw] overflow-x-auto pb-2">
                            {allImages.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setCurrentIndex(index);
                                    }}
                                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                                        index === currentIndex
                                            ? 'border-white scale-110'
                                            : 'border-white/30 opacity-50 hover:opacity-100'
                                    }`}
                                >
                                    <img src={img} alt={`Thumb ${index + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}


