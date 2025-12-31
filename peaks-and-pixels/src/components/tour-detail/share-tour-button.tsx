'use client';

import { useState } from 'react';
import { GradientButton } from '@/components/ui/gradient-button';
import { Share2, Copy, Check, Facebook, Twitter, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ShareTourButtonProps {
    tourName: string;
    tourUrl: string;
}

export function ShareTourButton({ tourName, tourUrl }: ShareTourButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const fullUrl = typeof window !== 'undefined' ? window.location.href : tourUrl;

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(fullUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error('Failed to copy:', error);
        }
    };

    const shareOnFacebook = () => {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`, '_blank');
    };

    const shareOnTwitter = () => {
        const text = `Check out this amazing tour: ${tourName}`;
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(fullUrl)}`, '_blank');
    };

    const shareByEmail = () => {
        const subject = `Check out this tour: ${tourName}`;
        const body = `I thought you might be interested in this tour:\n\n${tourName}\n\n${fullUrl}`;
        window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    };

    return (
        <div className="relative">
            <GradientButton
                onClick={() => setIsOpen(!isOpen)}
                gradient="ocean"
                size="lg"
                className="w-full"
            >
                <Share2 className="w-5 h-5" />
                Share Tour
            </GradientButton>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full mt-2 left-0 right-0 glass-card rounded-xl p-4 shadow-2xl z-50"
                    >
                        <div className="space-y-2">
                            {/* Copy Link */}
                            <button
                                onClick={copyToClipboard}
                                className="w-full flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-white/20 transition-colors"
                            >
                                {copied ? (
                                    <>
                                        <Check className="w-5 h-5 text-success" />
                                        <span className="font-medium text-success">Link Copied!</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="w-5 h-5" />
                                        <span className="font-medium">Copy Link</span>
                                    </>
                                )}
                            </button>

                            {/* Facebook */}
                            <button
                                onClick={shareOnFacebook}
                                className="w-full flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-white/20 transition-colors"
                            >
                                <Facebook className="w-5 h-5 text-blue-600" />
                                <span className="font-medium">Share on Facebook</span>
                            </button>

                            {/* Twitter */}
                            <button
                                onClick={shareOnTwitter}
                                className="w-full flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-white/20 transition-colors"
                            >
                                <Twitter className="w-5 h-5 text-blue-400" />
                                <span className="font-medium">Share on Twitter</span>
                            </button>

                            {/* Email */}
                            <button
                                onClick={shareByEmail}
                                className="w-full flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-white/20 transition-colors"
                            >
                                <Mail className="w-5 h-5 text-green-600" />
                                <span className="font-medium">Share by Email</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}


