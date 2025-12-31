'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Shield, AlertTriangle, Phone, Heart, Radio } from 'lucide-react';

interface SafetyInfoProps {
    difficulty: string;
    hasRoute: boolean;
}

export function SafetyInfo({ difficulty, hasRoute }: SafetyInfoProps) {
    const isAdvanced = ['CHALLENGING', 'EXPERT'].includes(difficulty.toUpperCase());

    return (
        <GlassCard>
            <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-green-600" />
                <div>
                    <h3 className="text-xl font-bold">Safety & Support</h3>
                    <p className="text-sm text-foreground-secondary">Your safety is our priority</p>
                </div>
            </div>

            <div className="space-y-4">
                {/* Safety Features */}
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg glass-card">
                        <div className="flex items-start gap-2">
                            <Phone className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold text-sm">Emergency Contact</p>
                                <p className="text-xs text-foreground-secondary">24/7 support line available</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-3 rounded-lg glass-card">
                        <div className="flex items-start gap-2">
                            <Heart className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold text-sm">First Aid</p>
                                <p className="text-xs text-foreground-secondary">Certified guides with medical training</p>
                            </div>
                        </div>
                    </div>

                    {hasRoute && (
                        <div className="p-3 rounded-lg glass-card">
                            <div className="flex items-start gap-2">
                                <Radio className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-semibold text-sm">GPS Tracking</p>
                                    <p className="text-xs text-foreground-secondary">Real-time location monitoring</p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="p-3 rounded-lg glass-card">
                        <div className="flex items-start gap-2">
                            <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold text-sm">Insurance</p>
                                <p className="text-xs text-foreground-secondary">Comprehensive coverage included</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Important Notice */}
                {isAdvanced && (
                    <div className="p-4 rounded-lg bg-warning/10 border border-warning">
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="font-bold text-sm mb-1">Advanced Tour Notice</p>
                                <p className="text-sm text-foreground-secondary">
                                    This is a {difficulty.toLowerCase()} tour. Good physical fitness and prior hiking experience are required.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Cancellation Policy */}
                <div className="p-4 rounded-lg glass-card">
                    <p className="font-semibold text-sm mb-2">Cancellation Policy</p>
                    <p className="text-sm text-foreground-secondary">
                        Free cancellation up to 48 hours before the tour. Full refund guaranteed.
                    </p>
                </div>
            </div>
        </GlassCard>
    );
}


