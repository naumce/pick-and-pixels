import {
    Heading,
    Section,
    Text,
} from '@react-email/components';
import * as React from 'react';
import { EmailLayout } from '../components/email-layout';
import { EmailButton } from '../components/email-button';

interface ReviewRequestEmailProps {
    customerName: string;
    tourName: string;
    tourDate: string;
    reviewLink: string;
}

export function ReviewRequestEmail({
    customerName = 'John Doe',
    tourName = 'Golden Hour Summit',
    tourDate = 'December 15, 2025',
    reviewLink = 'https://peaksandpixels.com/reviews/new',
}: ReviewRequestEmailProps) {
    return (
        <EmailLayout preview={`How was your ${tourName} experience?`}>
            <Section style={section}>
                <Heading style={h1}>Thank You for Joining Us! 🙏</Heading>
                <Text style={text}>Hi {customerName},</Text>
                <Text style={text}>
                    We hope you had an amazing time on your {tourName} tour! It was wonderful having you
                    with us.
                </Text>
                <Text style={text}>
                    We'd love to hear about your experience. Your feedback helps us improve and helps other
                    photography enthusiasts discover the magic of mountain photography.
                </Text>
            </Section>

            <Section style={ctaSection}>
                <EmailButton href={reviewLink}>
                    Leave a Review
                </EmailButton>
                <Text style={smallText}>
                    Takes less than 2 minutes
                </Text>
            </Section>

            <Section style={section}>
                <Heading style={h2}>Share Your Photos! 📸</Heading>
                <Text style={text}>
                    We'd love to see the amazing shots you captured! Tag us on Instagram{' '}
                    <a href="https://instagram.com/peaksandpixels" style={link}>
                        @peaksandpixels
                    </a>{' '}
                    or use the hashtag #PeaksAndPixelsTours
                </Text>
            </Section>

            <Section style={highlightBox}>
                <Heading style={h2}>Book Again & Save 10%</Heading>
                <Text style={text}>
                    As a thank you for being an amazing guest, here's a special discount code for your next
                    adventure:
                </Text>
                <Text style={promoCode}>RETURNER10</Text>
                <Text style={text}>
                    Valid for 90 days on any tour. Share the magic with friends and family!
                </Text>
            </Section>

            <Section style={section}>
                <Text style={text}>
                    Thank you again for choosing Peaks & Pixels. We hope to see you on the trails again
                    soon!
                </Text>
                <Text style={signature}>
                    With gratitude,<br />
                    The Peaks & Pixels Team
                </Text>
            </Section>
        </EmailLayout>
    );
}

export default ReviewRequestEmail;

const section = {
    padding: '24px 0',
};

const h1 = {
    color: '#1f2937',
    fontSize: '28px',
    fontWeight: 'bold',
    margin: '0 0 16px 0',
};

const h2 = {
    color: '#1f2937',
    fontSize: '20px',
    fontWeight: 'bold',
    margin: '0 0 12px 0',
};

const text = {
    color: '#374151',
    fontSize: '16px',
    lineHeight: '24px',
    margin: '0 0 12px 0',
};

const smallText = {
    color: '#6b7280',
    fontSize: '14px',
    textAlign: 'center' as const,
    margin: '8px 0 0 0',
};

const highlightBox = {
    backgroundColor: '#f0fdf4',
    borderLeft: '4px solid #10b981',
    borderRadius: '8px',
    padding: '24px',
    margin: '24px 0',
};

const promoCode = {
    backgroundColor: '#ffffff',
    border: '2px dashed #10b981',
    borderRadius: '8px',
    color: '#047857',
    fontSize: '24px',
    fontWeight: 'bold',
    textAlign: 'center' as const,
    padding: '16px',
    margin: '16px 0',
    letterSpacing: '2px',
};

const ctaSection = {
    textAlign: 'center' as const,
    margin: '32px 0',
};

const link = {
    color: '#667eea',
    textDecoration: 'underline',
};

const signature = {
    color: '#374151',
    fontSize: '16px',
    fontWeight: '600',
    margin: '24px 0 0 0',
};
