'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Mail, CheckCircle2 } from 'lucide-react';

export function NewsletterSignup() {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        setIsLoading(false);
        setIsSubmitted(true);
        setEmail('');

        // Reset after 3 seconds
        setTimeout(() => setIsSubmitted(false), 3000);
    };

    return (
        <Card className="p-8 max-w-2xl mx-auto">
            {isSubmitted ? (
                <div className="text-center space-y-4 py-4">
                    <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
                    <h3 className="text-2xl font-bold">Thank You!</h3>
                    <p className="text-muted-foreground">
                        You're now subscribed to our newsletter. Check your inbox for exclusive photography tips!
                    </p>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="text-center space-y-2">
                        <Mail className="w-12 h-12 text-primary mx-auto" />
                        <h3 className="text-2xl font-bold">Stay Updated</h3>
                        <p className="text-muted-foreground">
                            Get photography tips, tour updates, and exclusive offers delivered to your inbox.
                        </p>
                    </div>
                    <form onSubmit={handleSubmit} className="flex gap-2">
                        <Input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="flex-1"
                        />
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? 'Subscribing...' : 'Subscribe'}
                        </Button>
                    </form>
                    <p className="text-xs text-center text-muted-foreground">
                        We respect your privacy. Unsubscribe at any time.
                    </p>
                </div>
            )}
        </Card>
    );
}
