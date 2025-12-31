'use client';

import { Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function GenerationQueue() {
    const steps = [
        { id: 1, name: 'Analyzing photos', status: 'complete' },
        { id: 2, name: 'AI ranking & ordering', status: 'complete' },
        { id: 3, name: 'Generating transitions', status: 'active' },
        { id: 4, name: 'Syncing with music', status: 'pending' },
        { id: 5, name: 'Adding captions & branding', status: 'pending' },
        { id: 6, name: 'Rendering video', status: 'pending' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-8 right-8 w-96 glass-card rounded-2xl p-6 shadow-2xl"
        >
            <h4 className="text-lg font-bold text-foreground mb-4">Generation Progress</h4>
            
            <div className="space-y-3">
                {steps.map((step) => (
                    <div key={step.id} className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                            {step.status === 'complete' && (
                                <CheckCircle className="w-5 h-5 text-success" />
                            )}
                            {step.status === 'active' && (
                                <Loader2 className="w-5 h-5 text-primary animate-spin" />
                            )}
                            {step.status === 'pending' && (
                                <div className="w-5 h-5 rounded-full border-2 border-border" />
                            )}
                        </div>
                        <div className={`flex-1 ${
                            step.status === 'active' ? 'text-foreground font-medium' :
                            step.status === 'complete' ? 'text-success' :
                            'text-foreground-tertiary'
                        }`}>
                            {step.name}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground-secondary">Step 3 of 6</span>
                    <span className="font-semibold text-foreground">~2 min remaining</span>
                </div>
            </div>
        </motion.div>
    );
}

