import { Button as ReactEmailButton } from '@react-email/components';
import * as React from 'react';

interface EmailButtonProps {
    href: string;
    children: React.ReactNode;
}

export function EmailButton({ href, children }: EmailButtonProps) {
    return (
        <ReactEmailButton href={href} style={button}>
            {children}
        </ReactEmailButton>
    );
}

const button = {
    backgroundColor: '#667eea',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: 'bold',
    textDecoration: 'none',
    textAlign: 'center' as const,
    display: 'inline-block',
    padding: '12px 32px',
    margin: '16px 0',
};
