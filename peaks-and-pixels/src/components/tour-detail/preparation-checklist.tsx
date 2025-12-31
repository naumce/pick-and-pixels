'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { CheckCircle, Circle, Clock, Calendar, Backpack, FileText } from 'lucide-react';

interface PreparationChecklistProps {
    tourDate?: string;
}

export function PreparationChecklist({ tourDate }: PreparationChecklistProps) {
    const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

    const checklistItems = [
        { category: '1 Week Before', icon: Calendar, items: [
            'Book your tour date',
            'Check weather forecast',
            'Prepare camera equipment',
            'Review what to bring list'
        ]},
        { category: '1 Day Before', icon: Clock, items: [
            'Charge camera batteries',
            'Clean camera lenses',
            'Pack your backpack',
            'Get good sleep'
        ]},
        { category: 'Morning Of', icon: Backpack, items: [
            'Light breakfast 2 hours before',
            'Dress in layers',
            'Double-check equipment',
            'Arrive 15 minutes early'
        ]}
    ];

    const toggleItem = (itemId: number) => {
        const newChecked = new Set(checkedItems);
        if (newChecked.has(itemId)) {
            newChecked.delete(itemId);
        } else {
            newChecked.add(itemId);
        }
        setCheckedItems(newChecked);
    };

    let itemCounter = 0;

    return (
        <GlassCard>
            <div className="flex items-center gap-3 mb-6">
                <FileText className="w-6 h-6 text-primary-600" />
                <div>
                    <h3 className="text-xl font-bold">Preparation Checklist</h3>
                    <p className="text-sm text-foreground-secondary">
                        {checkedItems.size} of 12 completed
                    </p>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-gradient-to-r from-primary-600 to-purple-600 transition-all duration-500"
                        style={{ width: `${(checkedItems.size / 12) * 100}%` }}
                    />
                </div>
            </div>

            <div className="space-y-6">
                {checklistItems.map((category, catIndex) => (
                    <div key={catIndex}>
                        <div className="flex items-center gap-2 mb-3">
                            <category.icon className="w-5 h-5 text-primary-600" />
                            <h4 className="font-bold">{category.category}</h4>
                        </div>
                        <div className="space-y-2">
                            {category.items.map((item) => {
                                const itemId = itemCounter++;
                                const isChecked = checkedItems.has(itemId);
                                
                                return (
                                    <button
                                        key={itemId}
                                        onClick={() => toggleItem(itemId)}
                                        className="w-full flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-white/20 transition-colors text-left"
                                    >
                                        {isChecked ? (
                                            <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                                        ) : (
                                            <Circle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                        )}
                                        <span className={isChecked ? 'line-through text-foreground-tertiary' : ''}>
                                            {item}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {checkedItems.size === 12 && (
                <div className="mt-6 p-4 rounded-xl bg-success/20 border border-success text-center">
                    <p className="font-bold text-success">🎉 All Set! You're Ready to Go!</p>
                </div>
            )}
        </GlassCard>
    );
}


