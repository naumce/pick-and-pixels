'use client';

import { Music, Type, Palette, Clock } from 'lucide-react';

interface ReelCustomizerProps {
    customization: any;
    onCustomizationChange: (customization: any) => void;
}

export function ReelCustomizer({ customization, onCustomizationChange }: ReelCustomizerProps) {
    const musicOptions = [
        { id: 'epic-mountain', name: 'Epic Mountain', mood: 'Epic, Cinematic', duration: '2:15' },
        { id: 'peaceful-journey', name: 'Peaceful Journey', mood: 'Calm, Inspiring', duration: '2:30' },
        { id: 'upbeat-adventure', name: 'Upbeat Adventure', mood: 'Energetic, Fun', duration: '1:45' },
        { id: 'ambient-nature', name: 'Ambient Nature', mood: 'Peaceful, Atmospheric', duration: '3:00' },
    ];

    const durations = [
        { value: 15, label: '15 seconds', desc: 'TikTok, Instagram Stories' },
        { value: 30, label: '30 seconds', desc: 'Instagram Reels, TikTok' },
        { value: 60, label: '60 seconds', desc: 'YouTube Shorts, Instagram' },
    ];

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    Customize Your Reel
                </h2>
                <p className="text-foreground-secondary">
                    Fine-tune the music, captions, branding, and duration
                </p>
            </div>

            <div className="space-y-8">
                {/* Music Selection */}
                <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Music className="w-6 h-6 text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">Background Music</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {musicOptions.map((music) => {
                            const isSelected = customization.music === music.id;

                            return (
                                <button
                                    key={music.id}
                                    onClick={() => onCustomizationChange({ ...customization, music: music.id })}
                                    className={`
                                        p-4 rounded-lg border-2 transition-all text-left
                                        ${isSelected
                                            ? 'border-primary bg-primary/10'
                                            : 'border-border hover:border-primary/50 bg-background-elevated'
                                        }
                                    `}
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="font-semibold text-foreground">{music.name}</div>
                                        <div className="text-xs text-foreground-tertiary">{music.duration}</div>
                                    </div>
                                    <div className="text-sm text-foreground-secondary">{music.mood}</div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Duration */}
                <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Clock className="w-6 h-6 text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">Video Duration</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {durations.map((duration) => {
                            const isSelected = customization.duration === duration.value;

                            return (
                                <button
                                    key={duration.value}
                                    onClick={() => onCustomizationChange({ ...customization, duration: duration.value })}
                                    className={`
                                        p-4 rounded-lg border-2 transition-all text-center
                                        ${isSelected
                                            ? 'border-primary bg-primary/10'
                                            : 'border-border hover:border-primary/50 bg-background-elevated'
                                        }
                                    `}
                                >
                                    <div className="text-2xl font-bold text-foreground mb-1">{duration.label}</div>
                                    <div className="text-sm text-foreground-secondary">{duration.desc}</div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Captions */}
                <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Type className="w-6 h-6 text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">Text Captions</h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                Opening Text
                            </label>
                            <input
                                type="text"
                                placeholder="E.g., Jablanica Peak Adventure"
                                className="w-full px-4 py-3 bg-background-elevated border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                Closing Text
                            </label>
                            <input
                                type="text"
                                placeholder="E.g., Book Your Adventure Today"
                                className="w-full px-4 py-3 bg-background-elevated border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
                            />
                        </div>
                    </div>
                </div>

                {/* Branding */}
                <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Palette className="w-6 h-6 text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">Branding</h3>
                    </div>

                    <div className="space-y-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={customization.branding}
                                onChange={(e) => onCustomizationChange({ ...customization, branding: e.target.checked })}
                                className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                            />
                            <div>
                                <div className="font-medium text-foreground">Include Logo & Branding</div>
                                <div className="text-sm text-foreground-secondary">Add your logo and website URL to the video</div>
                            </div>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                defaultChecked
                                className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                            />
                            <div>
                                <div className="font-medium text-foreground">Add Call-to-Action</div>
                                <div className="text-sm text-foreground-secondary">Include "Book Now" button overlay</div>
                            </div>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                defaultChecked
                                className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                            />
                            <div>
                                <div className="font-medium text-foreground">Add Hashtags</div>
                                <div className="text-sm text-foreground-secondary">#MountainTour #Hiking #Adventure</div>
                            </div>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}

