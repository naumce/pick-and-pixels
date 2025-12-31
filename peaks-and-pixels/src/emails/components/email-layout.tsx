import {
    Body,
    Container,
    Head,
    Heading,
    Html,
    Img,
    Link,
    Preview,
    Section,
    Text,
} from '@react-email/components';
import * as React from 'react';

interface EmailLayoutProps {
    preview: string;
    children: React.ReactNode;
}

export function EmailLayout({ preview, children }: EmailLayoutProps) {
    return (
        <Html>
            <Head />
            <Preview>{preview}</Preview>
            <Body style={main}>
                <Container style={container}>
                    {/* Header */}
                    <Section style={header}>
                        <Heading style={logo}>Peaks & Pixels</Heading>
                        <Text style={tagline}>Mountain Photography Tours</Text>
                    </Section>

                    {/* Content */}
                    <Section style={content}>{children}</Section>

                    {/* Footer */}
                    <Section style={footer}>
                        <Text style={footerText}>
                            © 2025 Peaks & Pixels. All rights reserved.
                        </Text>
                        <Text style={footerText}>
                            <Link href="https://peaksandpixels.com" style={link}>
                                Visit our website
                            </Link>
                            {' • '}
                            <Link href="https://peaksandpixels.com/contact" style={link}>
                                Contact us
                            </Link>
                            {' • '}
                            <Link href="https://peaksandpixels.com/privacy" style={link}>
                                Privacy Policy
                            </Link>
                        </Text>
                        <Text style={footerText}>
                            Galičica National Park, North Macedonia
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}

const main = {
    backgroundColor: '#f6f9fc',
    fontFamily:
        '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
    backgroundColor: '#ffffff',
    margin: '0 auto',
    padding: '20px 0 48px',
    marginBottom: '64px',
    maxWidth: '600px',
};

const header = {
    padding: '32px 48px',
    textAlign: 'center' as const,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
};

const logo = {
    color: '#ffffff',
    fontSize: '32px',
    fontWeight: 'bold',
    margin: '0',
    padding: '0',
};

const tagline = {
    color: '#e9d5ff',
    fontSize: '14px',
    margin: '8px 0 0 0',
    padding: '0',
};

const content = {
    padding: '0 48px',
};

const footer = {
    padding: '32px 48px',
    textAlign: 'center' as const,
    borderTop: '1px solid #e5e7eb',
    marginTop: '32px',
};

const footerText = {
    color: '#6b7280',
    fontSize: '12px',
    lineHeight: '16px',
    margin: '8px 0',
};

const link = {
    color: '#667eea',
    textDecoration: 'none',
};
