'use client';

import { Play, Download, Share2, Sparkles } from 'lucide-react';

interface ReelPreviewProps {
    photos: string[];
    template: string | null;
    customization: any;
    onGenerate: () => void;
    generating: boolean;
}

export function ReelPreview({ photos, template, customization, onGenerate, generating }: ReelPreviewProps) {
    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    Preview & Generate
                </h2>
                <p className="text-foreground-secondary">
                    Review your settings and generate your reel
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Preview Area */}
                <div>
                    <div className="aspect-[9/16] bg-background-elevated rounded-2xl overflow-hidden shadow-2xl">
                        {!generating ? (
                            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                                <Play className="w-20 h-20 text-foreground-tertiary mb-4" />
                                <p className="text-foreground mb-2">Preview will appear here</p>
                                <p className="text-sm text-foreground-secondary">
                                    Click "Generate Reel" to create your video
                                </p>
                            </div>
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                                <Sparkles className="w-20 h-20 text-accent animate-spin mb-4" />
                                <p className="text-xl font-bold text-foreground mb-2">Generating Your Reel...</p>
                                <div className="w-full max-w-xs">
                                    <div className="h-2 bg-background-overlay rounded-full overflow-hidden">
                                        <div className="h-full bg-primary animate-pulse" style={{ width: '60%' }} />
                                    </div>
                                    <p className="text-sm text-foreground-secondary mt-2">
                                        AI is analyzing photos and creating transitions...
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Settings Summary */}
                <div className="space-y-6">
                    {/* Summary Card */}
                    <div className="glass-card rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-foreground mb-4">Reel Summary</h3>
                        
                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-foreground-secondary">Photos Selected:</span>
                                <span className="font-semibold text-foreground">{photos.length}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-foreground-secondary">Template:</span>
                                <span className="font-semibold text-foreground capitalize">
                                    {template?.replace('-', ' ') || 'None'}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-foreground-secondary">Duration:</span>
                                <span className="font-semibold text-foreground">{customization.duration}s</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-foreground-secondary">Music:</span>
                                <span className="font-semibold text-foreground capitalize">
                                    {customization.music?.replace('-', ' ') || 'None'}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-foreground-secondary">Branding:</span>
                                <span className="font-semibold text-foreground">
                                    {customization.branding ? 'Enabled' : 'Disabled'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Generation Info */}
                    <div className="glass-card rounded-xl p-6 bg-accent/5">
                        <h4 className="font-semibold text-foreground mb-3">⚡ What Happens Next</h4>
                        <ul className="space-y-2 text-sm text-foreground-secondary">
                            <li>• AI analyzes each photo for composition and quality</li>
                            <li>• Photos are automatically ordered for best flow</li>
                            <li>• Transitions are generated based on your template</li>
                            <li>• Music is synchronized with visual changes</li>
                            <li>• Captions and branding are added</li>
                            <li>• Video is rendered in HD (1080x1920)</li>
                        </ul>
                    </div>

                    {/* Estimated Time */}
                    <div className="glass-card rounded-xl p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm text-foreground-secondary mb-1">Estimated Generation Time</div>
                                <div className="text-2xl font-bold text-foreground">2-3 minutes</div>
                            </div>
                            <Sparkles className="w-12 h-12 text-accent" />
                        </div>
                    </div>

                    {/* Actions */}
                    {!generating && (
                        <div className="space-y-3">
                            <button
                                onClick={onGenerate}
                                className="w-full px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-bold text-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                            >
                                <Sparkles className="w-6 h-6" />
                                Generate Reel
                            </button>
                            <p className="text-xs text-center text-foreground-tertiary">
                                You'll be able to preview and edit before publishing
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

