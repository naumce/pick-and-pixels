'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Globe, Users, Coffee, Landmark, Info } from 'lucide-react';

interface CulturalInsightsProps {
    location: string;
}

export function CulturalInsights({ location }: CulturalInsightsProps) {
    // In production, this would be fetched based on location
    const insights = [
        {
            icon: Globe,
            title: 'Local Language',
            content: 'Macedonian is the official language. "Здраво" (Zdravo) means hello!',
            color: 'text-blue-600'
        },
        {
            icon: Coffee,
            title: 'Local Customs',
            content: 'Coffee culture is strong. Expect warm hospitality and traditional rakija welcomes.',
            color: 'text-green-600'
        },
        {
            icon: Landmark,
            title: 'Cultural Heritage',
            content: 'Rich history spanning Byzantine, Ottoman, and Slavic influences.',
            color: 'text-purple-600'
        },
        {
            icon: Users,
            title: 'Photography Etiquette',
            content: 'Always ask permission before photographing locals or religious sites.',
            color: 'text-orange-600'
        }
    ];

    return (
        <GlassCard>
            <div className="flex items-center gap-3 mb-6">
                <Info className="w-6 h-6 text-primary-600" />
                <div>
                    <h3 className="text-xl font-bold">Cultural Insights</h3>
                    <p className="text-sm text-foreground-secondary">Know before you go</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                {insights.map((insight, index) => (
                    <div key={index} className="p-4 rounded-lg glass-card">
                        <div className="flex items-start gap-3">
                            <insight.icon className={`w-6 h-6 flex-shrink-0 mt-0.5 ${insight.color}`} />
                            <div>
                                <h4 className="font-bold mb-1">{insight.title}</h4>
                                <p className="text-sm text-foreground-secondary">{insight.content}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </GlassCard>
    );
}


