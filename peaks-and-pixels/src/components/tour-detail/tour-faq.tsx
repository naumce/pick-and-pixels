'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
    question: string;
    answer: string;
}

export function TourFAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs: FAQItem[] = [
        {
            question: 'What should I bring?',
            answer: 'Camera with extra batteries, memory cards, tripod (if available), comfortable hiking boots, weather-appropriate layers, water bottle, snacks, and sunscreen. We provide additional equipment if needed.'
        },
        {
            question: 'What\'s your cancellation policy?',
            answer: 'Free cancellation up to 48 hours before the tour. Full refund, no questions asked. For cancellations within 48 hours, we offer a 50% refund or free rescheduling.'
        },
        {
            question: 'What if the weather is bad?',
            answer: 'We monitor weather closely. If conditions are unsafe, we\'ll contact you 24 hours in advance to reschedule or provide a full refund. Sometimes cloudy weather creates amazing photography opportunities!'
        },
        {
            question: 'Is this suitable for beginners?',
            answer: 'Absolutely! Our guides adapt to all skill levels. We provide photography tips and techniques throughout the tour. The only requirement is enthusiasm and a camera!'
        },
        {
            question: 'Are meals included?',
            answer: 'Light snacks and water are included. For full-day and multi-day tours, traditional Macedonian meals are provided at local restaurants and mountain huts.'
        },
        {
            question: 'What about transportation?',
            answer: 'We provide all transportation from the meeting point. Our comfortable 4x4 vehicles can access remote locations safely.'
        },
        {
            question: 'Can I bring a non-photographer friend?',
            answer: 'Yes! Everyone is welcome. They\'ll enjoy the stunning scenery and cultural experience. We provide basic cameras if they want to try photography.'
        },
        {
            question: 'Do you offer private tours?',
            answer: 'Absolutely! Private tours can be customized to your schedule and interests. Contact us for a personalized quote.'
        }
    ];

    return (
        <GlassCard>
            <div className="flex items-center gap-3 mb-6">
                <HelpCircle className="w-6 h-6 text-primary-600" />
                <div>
                    <h3 className="text-xl font-bold">Frequently Asked Questions</h3>
                    <p className="text-sm text-foreground-secondary">Everything you need to know</p>
                </div>
            </div>

            <div className="space-y-3">
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className="glass-card rounded-lg overflow-hidden"
                    >
                        <button
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="w-full flex items-center justify-between p-4 text-left hover:bg-white/10 transition-colors"
                        >
                            <span className="font-semibold pr-4">{faq.question}</span>
                            <ChevronDown
                                className={`w-5 h-5 flex-shrink-0 transition-transform ${
                                    openIndex === index ? 'rotate-180' : ''
                                }`}
                            />
                        </button>

                        <AnimatePresence>
                            {openIndex === index && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <div className="px-4 pb-4 text-foreground-secondary">
                                        {faq.answer}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>

            {/* Contact Support */}
            <div className="mt-6 pt-6 border-t border-white/20 dark:border-gray-800/50 text-center">
                <p className="text-sm text-foreground-secondary mb-2">Still have questions?</p>
                <a
                    href="mailto:info@peaksandpixels.com"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                >
                    Contact our support team →
                </a>
            </div>
        </GlassCard>
    );
}


