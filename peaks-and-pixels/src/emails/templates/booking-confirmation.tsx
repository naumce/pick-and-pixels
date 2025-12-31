import {
    Heading,
    Hr,
    Section,
    Text,
    Row,
    Column,
} from '@react-email/components';
import * as React from 'react';
import { EmailLayout } from '../components/email-layout';
import { EmailButton } from '../components/email-button';

interface BookingConfirmationEmailProps {
    customerName: string;
    tourName: string;
    tourDate: string;
    tourTime: string;
    participants: number;
    totalAmount: number;
    bookingReference: string;
    meetingPoint: string;
}

export function BookingConfirmationEmail({
    customerName = 'John Doe',
    tourName = 'Golden Hour Summit',
    tourDate = 'December 15, 2025',
    tourTime = '5:30 AM',
    participants = 2,
    totalAmount = 178,
    bookingReference = 'PP-2025-001234',
    meetingPoint = 'Parking lot at Galičica National Park entrance',
}: BookingConfirmationEmailProps) {
    return (
        <EmailLayout preview={`Your ${tourName} tour is confirmed!`}>
            <Section style={section}>
                <Heading style={h1}>Booking Confirmed! 🎉</Heading>
                <Text style={text}>Hi {customerName},</Text>
                <Text style={text}>
                    Great news! Your mountain photography adventure is confirmed. We can't wait to show you
                    the breathtaking beauty of the mountains at sunrise!
                </Text>
            </Section>

            <Section style={bookingDetails}>
                <Heading style={h2}>Booking Details</Heading>
                <Hr style={hr} />

                <Row style={detailRow}>
                    <Column style={detailLabel}>Tour:</Column>
                    <Column style={detailValue}>{tourName}</Column>
                </Row>

                <Row style={detailRow}>
                    <Column style={detailLabel}>Date:</Column>
                    <Column style={detailValue}>{tourDate}</Column>
                </Row>

                <Row style={detailRow}>
                    <Column style={detailLabel}>Time:</Column>
                    <Column style={detailValue}>{tourTime}</Column>
                </Row>

                <Row style={detailRow}>
                    <Column style={detailLabel}>Participants:</Column>
                    <Column style={detailValue}>{participants} person(s)</Column>
                </Row>

                <Row style={detailRow}>
                    <Column style={detailLabel}>Total Paid:</Column>
                    <Column style={detailValue}>€{totalAmount}</Column>
                </Row>

                <Row style={detailRow}>
                    <Column style={detailLabel}>Reference:</Column>
                    <Column style={detailValue}>{bookingReference}</Column>
                </Row>
            </Section>

            <Section style={section}>
                <Heading style={h2}>Meeting Point</Heading>
                <Text style={text}>{meetingPoint}</Text>
                <Text style={text}>
                    Please arrive 15 minutes before the scheduled start time. Your guide will be waiting
                    with a Peaks & Pixels sign.
                </Text>
            </Section>

            <Section style={section}>
                <Heading style={h2}>What to Bring</Heading>
                <Text style={text}>
                    • Camera with manual settings<br />
                    • Tripod (highly recommended)<br />
                    • Extra batteries and memory cards<br />
                    • Warm layers (mornings are cold)<br />
                    • Comfortable hiking shoes<br />
                    • Water bottle<br />
                    • Headlamp or flashlight
                </Text>
            </Section>

            <Section style={section}>
                <Heading style={h2}>What Happens Next?</Heading>
                <Text style={text}>
                    1. <strong>7 days before:</strong> We'll send you preparation tips and packing list<br />
                    2. <strong>2 days before:</strong> You'll receive weather forecast and any updates<br />
                    3. <strong>1 day before:</strong> Your guide will contact you with final details
                </Text>
            </Section>

            <Section style={ctaSection}>
                <EmailButton href={`https://peaksandpixels.com/bookings/${bookingReference}`}>
                    View Booking Details
                </EmailButton>
            </Section>

            <Section style={section}>
                <Text style={text}>
                    Have questions? Just reply to this email or contact us at{' '}
                    <a href="mailto:hello@peaksandpixels.com" style={link}>
                        hello@peaksandpixels.com
                    </a>
                </Text>
                <Text style={text}>
                    Looking forward to capturing amazing moments with you!
                </Text>
                <Text style={signature}>
                    The Peaks & Pixels Team
                </Text>
            </Section>
        </EmailLayout>
    );
}

export default BookingConfirmationEmail;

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

const bookingDetails = {
    backgroundColor: '#f9fafb',
    borderRadius: '8px',
    padding: '24px',
    margin: '24px 0',
};

const hr = {
    borderColor: '#e5e7eb',
    margin: '16px 0',
};

const detailRow = {
    marginBottom: '12px',
};

const detailLabel = {
    color: '#6b7280',
    fontSize: '14px',
    width: '40%',
};

const detailValue = {
    color: '#1f2937',
    fontSize: '14px',
    fontWeight: '600',
    width: '60%',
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
