'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientButton } from '@/components/ui/gradient-button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Wand2, Copy, Check, Loader2 } from 'lucide-react';

interface AIWizardProps {
    tourName: string;
    tourType: string;
    difficulty: string;
    location: string;
    onApplyContent: (content: any) => void;
}

export function AITourWizard({ tourName, tourType, difficulty, location, onApplyContent }: AIWizardProps) {
    const [loading, setLoading] = useState(false);
    const [generatedContent, setGeneratedContent] = useState<any>(null);
    const [copied, setCopied] = useState<string | null>(null);

    const generateContent = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/ai/generate-tour', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tourName,
                    tourType,
                    difficulty,
                    location,
                }),
            });

            const data = await response.json();
            if (data.success) {
                setGeneratedContent(data.content);
            }
        } catch (error) {
            console.error('AI generation failed:', error);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text: string, field: string) => {
        navigator.clipboard.writeText(text);
        setCopied(field);
        setTimeout(() => setCopied(null), 2000);
    };

    const applyAll = () => {
        if (generatedContent) {
            onApplyContent(generatedContent);
        }
    };

    return (
        <GlassCard className="mb-6">
            <div className="flex items-center gap-3 mb-4">
                <Wand2 className="w-6 h-6 text-purple-600" />
                <h3 className="text-xl font-bold gradient-text">AI Tour Content Generator</h3>
                <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">BETA</Badge>
            </div>

            <p className="text-sm text-foreground-secondary mb-6">
                Let AI help you write compelling tour descriptions, highlights, and more based on your tour details.
            </p>

            {!generatedContent ? (
                <GradientButton
                    onClick={generateContent}
                    disabled={loading || !tourName}
                    gradient="purple"
                    size="lg"
                    className="w-full"
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Generating Amazing Content...
                        </>
                    ) : (
                        <>
                            <Sparkles className="w-5 h-5" />
                            Generate Tour Content with AI
                        </>
                    )}
                </GradientButton>
            ) : (
                <div className="space-y-4">
                    {/* Description */}
                    <div className="p-4 rounded-xl glass-card">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">Description</h4>
                            <button
                                onClick={() => copyToClipboard(generatedContent.description, 'description')}
                                className="p-1 hover:bg-white/20 rounded transition-colors"
                            >
                                {copied === 'description' ? (
                                    <Check className="w-4 h-4 text-success" />
                                ) : (
                                    <Copy className="w-4 h-4" />
                                )}
                            </button>
                        </div>
                        <p className="text-sm text-foreground-secondary">{generatedContent.description}</p>
                    </div>

                    {/* Short Description */}
                    <div className="p-4 rounded-xl glass-card">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">Short Description</h4>
                            <button
                                onClick={() => copyToClipboard(generatedContent.shortDescription, 'short')}
                                className="p-1 hover:bg-white/20 rounded transition-colors"
                            >
                                {copied === 'short' ? (
                                    <Check className="w-4 h-4 text-success" />
                                ) : (
                                    <Copy className="w-4 h-4" />
                                )}
                            </button>
                        </div>
                        <p className="text-sm text-foreground-secondary">{generatedContent.shortDescription}</p>
                    </div>

                    {/* Highlights */}
                    <div className="p-4 rounded-xl glass-card">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">Highlights</h4>
                            <button
                                onClick={() => copyToClipboard(generatedContent.highlights.join('\n'), 'highlights')}
                                className="p-1 hover:bg-white/20 rounded transition-colors"
                            >
                                {copied === 'highlights' ? (
                                    <Check className="w-4 h-4 text-success" />
                                ) : (
                                    <Copy className="w-4 h-4" />
                                )}
                            </button>
                        </div>
                        <ul className="space-y-1 text-sm text-foreground-secondary">
                            {generatedContent.highlights.map((h: string, i: number) => (
                                <li key={i}>• {h}</li>
                            ))}
                        </ul>
                    </div>

                    {/* What's Included */}
                    <div className="p-4 rounded-xl glass-card">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">What's Included</h4>
                        </div>
                        <ul className="space-y-1 text-sm text-foreground-secondary">
                            {generatedContent.included.map((item: string, i: number) => (
                                <li key={i}>• {item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* What to Bring */}
                    <div className="p-4 rounded-xl glass-card">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">What to Bring</h4>
                        </div>
                        <ul className="space-y-1 text-sm text-foreground-secondary">
                            {generatedContent.whatToBring.map((item: string, i: number) => (
                                <li key={i}>• {item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                        <GradientButton
                            onClick={applyAll}
                            gradient="purple"
                            size="lg"
                            className="flex-1"
                        >
                            <Check className="w-5 h-5" />
                            Apply All Content
                        </GradientButton>
                        <GradientButton
                            onClick={() => setGeneratedContent(null)}
                            gradient="ocean"
                            size="lg"
                        >
                            <Sparkles className="w-5 h-5" />
                            Regenerate
                        </GradientButton>
                    </div>
                </div>
            )}
        </GlassCard>
    );
}

