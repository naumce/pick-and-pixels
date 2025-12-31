'use client';

import { GradientButton } from '@/components/ui/gradient-button';
import { Printer, Download, Mail } from 'lucide-react';

interface PrintItineraryProps {
    tourName: string;
    tourId: string;
}

export function PrintItinerary({ tourName, tourId }: PrintItineraryProps) {
    const handlePrint = () => {
        window.print();
    };

    const handleDownload = () => {
        // In production, generate PDF
        alert('📄 PDF download would start here!');
    };

    const handleEmail = () => {
        // In production, send email
        alert('📧 Email feature coming soon!');
    };

    return (
        <div className="flex flex-wrap gap-3">
            <GradientButton
                onClick={handlePrint}
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
            >
                <Printer className="w-4 h-4" />
                Print
            </GradientButton>

            <GradientButton
                onClick={handleDownload}
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
            >
                <Download className="w-4 h-4" />
                PDF
            </GradientButton>

            <GradientButton
                onClick={handleEmail}
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
            >
                <Mail className="w-4 h-4" />
                Email
            </GradientButton>
        </div>
    );
}


