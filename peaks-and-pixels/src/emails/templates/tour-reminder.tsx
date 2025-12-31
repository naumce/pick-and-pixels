import {
    Heading,
    Section,
    Text,
} from '@react-email/components';
import * as React from 'react';
import { EmailLayout } from '../components/email-layout';
import { EmailButton } from '../components/email-button';

interface TourReminderEmailProps {
    customerName: string;
    tourName: string;
    tourDate: string;
    tourTime: string;
    daysUntil: number;
    meetingPoint: string;
    weatherForecast?: string;
}

export function TourReminderEmail({
    customerName = 'John Doe',
    tourName = 'Golden Hour Summit',
    tourDate = 'December 15, 2025',
    tourTime = '5:30 AM',
    daysUntil = 2,
    meetingPoint = 'Parking lot at Galičica National Park entrance',
    weatherForecast = 'Clear skies, -2°C to 5°C',
}: TourReminderEmailProps) {
    const isLastDay = daysUntil === 1;
    const title = isLastDay
        ? 'Your tour is tomorrow!'
        : `${daysUntil} days until your tour!`;

    return (
        <EmailLayout preview={`${title} - ${tourName}`}>
            <Section style={section}>
                <Heading style={h1}>{title} 🏔️</Heading>
                <Text style={text}>Hi {customerName},</Text>
                <Text style={text}>
                    {isLastDay
                        ? "We're excited to see you tomorrow for your mountain photography adventure!"
                        : `Just ${daysUntil} days until your ${tourName} tour. Here's everything you need to know:`}
                </Text>
            </Section>

            <Section style={highlightBox}>
                <Heading style={h2}>Tour Details</Heading>
                <Text style={text}>
                    <strong>Tour:</strong> {tourName}<br />
                    <strong>Date:</strong> {tourDate}<br />
                    <strong>Time:</strong> {tourTime}<br />
                    <strong>Meeting Point:</strong> {meetingPoint}
                </Text>
            </Section>

            {weatherForecast && (
                <Section style={section}>
                    <Heading style={h2}>Weather Forecast ☀️</Heading>
                    <Text style={text}>{weatherForecast}</Text>
                    <Text style={text}>
                        Perfect conditions for photography! Make sure to dress in layers.
                    </Text>
                </Section>
            )}

            <Section style={section}>
                <Heading style={h2}>Final Checklist ✓</Heading>
                <Text style={text}>
                    ✓ Camera with fully charged batteries<br />
                    ✓ Tripod<br />
                    ✓ Extra memory cards<br />
                    ✓ Warm layers (it's cold at sunrise!)<br />
                    ✓ Comfortable hiking shoes<br />
                    ✓ Headlamp or flashlight<br />
                    ✓ Water and light snacks
                </Text>
            </Section>

            {isLastDay && (
                <Section style={section}>
                    <Heading style={h2}>Important Reminders</Heading>
                    <Text style={text}>
                        • Arrive 15 minutes early<br />
                        • Look for your guide with a Peaks & Pixels sign<br />
                        • Bring a positive attitude and creative spirit!<br />
                        • If you need to cancel, please contact us ASAP
                    </Text>
                </Section>
            )}

            <Section style={ctaSection}>
                <EmailButton href="https://peaksandpixels.com/contact">
                    Contact Us
                </EmailButton>
            </Section>

            <Section style={section}>
                <Text style={text}>
                    Have any last-minute questions? Just reply to this email or call us at +389 XX XXX XXX.
                </Text>
                <Text style={signature}>
                    See you soon!<br />
                    The Peaks & Pixels Team
                </Text>
            </Section>
        </EmailLayout>
    );
}

export default TourReminderEmail;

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

const highlightBox = {
    backgroundColor: '#fef3c7',
    borderLeft: '4px solid #f59e0b',
    borderRadius: '8px',
    padding: '24px',
    margin: '24px 0',
};

const ctaSection = {
    textAlign: 'center' as const,
    margin: '32px 0',
};

const signature = {
    color: '#374151',
    fontSize: '16px',
    fontWeight: '600',
    margin: '24px 0 0 0',
};
