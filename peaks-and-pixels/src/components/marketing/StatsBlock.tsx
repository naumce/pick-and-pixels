'use client';

import { Shield, Users, Trophy, Heart, Mountain } from 'lucide-react';

interface Stat {
    label: string;
    value: string;
    icon?: string; // name of icon
}

interface StatsBlockProps {
    content: {
        stats?: Stat[];
        background?: 'light' | 'dark' | 'brand';
    };
}

const iconMap: any = {
    Shield, Users, Trophy, Heart, Mountain
};

export function StatsBlock({ content }: StatsBlockProps) {
    const stats = content.stats || [
        { label: "Happy Guests", value: "500+", icon: "Users" },
        { label: "Years Experience", value: "10+", icon: "Trophy" },
        { label: "Safety Record", value: "100%", icon: "Shield" },
        { label: "km Traveled", value: "2500+", icon: "Mountain" }
    ];

    const bgClass = content.background === 'dark' ? 'bg-stone-900 text-white' :
        content.background === 'brand' ? 'bg-purple-900 text-white' :
            'bg-white text-stone-900 border-y';

    return (
        <div className={`py-20 ${bgClass}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
                    {stats.map((stat, idx) => {
                        const Icon = iconMap[stat.icon || 'Users'] || Users;
                        return (
                            <div key={idx} className="p-4 transform hover:scale-105 transition-transform duration-300">
                                <Icon className={`w-10 h-10 mx-auto mb-4 ${content.background === 'light' ? 'text-purple-600' : 'text-purple-300'}`} />
                                <div className="text-4xl md:text-5xl font-black tracking-tight mb-2">
                                    {stat.value}
                                </div>
                                <div className={`text-sm md:text-base uppercase tracking-wider font-bold ${content.background === 'light' ? 'text-gray-500' : 'text-white/60'}`}>
                                    {stat.label}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
