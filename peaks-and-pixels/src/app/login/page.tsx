'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { GradientButton } from '@/components/ui/gradient-button';
import { GlassCard } from '@/components/ui/glass-card';
import { Input } from '@/components/ui/input';
import { Mountain, Lock, Mail } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;

            if (data.session) {
                router.push('/admin');
            }
        } catch (err: any) {
            setError(err.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <GlassCard className="w-full max-w-md" padding="lg">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <Mountain className="w-8 h-8 text-primary" />
                        <h1 className="text-3xl font-bold gradient-text">Peaks & Pixels</h1>
                    </div>
                    <p className="text-foreground-secondary">Operator Dashboard Login</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    {error && (
                        <div className="glass-card bg-error/10 border-error/20 text-error px-4 py-3 rounded-xl">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Email
                        </label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="operator@peaksandpixels.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="glass-card"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium flex items-center gap-2">
                            <Lock className="w-4 h-4" />
                            Password
                        </label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="glass-card"
                        />
                    </div>

                    <GradientButton
                        type="submit"
                        className="w-full"
                        gradient="purple"
                        size="lg"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login to Dashboard'}
                    </GradientButton>

                    <div className="text-center text-sm text-foreground-secondary">
                        Don't have an account?{' '}
                        <Link href="/signup" className="text-primary hover:underline font-medium">
                            Create one here
                        </Link>
                    </div>
                </form>
            </GlassCard>
        </div>
    );
}
