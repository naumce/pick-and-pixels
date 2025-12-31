'use client';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQBlockProps {
    content: {
        title?: string;
        faqs?: FAQItem[];
    };
}

export function FAQBlock({ content }: FAQBlockProps) {
    const faqs = content.faqs || [
        { question: "Do I need previous hiking experience?", answer: "It depends on the tour. We have difficulty ratings for every trip, from beginner-friendly walks to expert ascents." },
        { question: "What should I bring?", answer: "Standard hiking gear is recommended. We provide a detailed packing list for every booked tour." },
        { question: "Is food included?", answer: "Yes, most of our full-day tours include a traditional lunch with locally sourced ingredients." }
    ];

    return (
        <div className="py-24 bg-white">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4 text-stone-900">
                        {content.title || "Frequently Asked Questions"}
                    </h2>
                    <p className="text-stone-500">Everything you need to know before you go.</p>
                </div>

                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, idx) => (
                        <AccordionItem key={idx} value={`item-${idx}`}>
                            <AccordionTrigger className="text-left text-lg font-medium text-stone-800 hover:text-purple-600 transition-colors">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-stone-600 leading-relaxed text-base pb-4">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
    );
}
