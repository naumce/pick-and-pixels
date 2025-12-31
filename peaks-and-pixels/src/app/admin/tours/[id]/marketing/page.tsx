'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Plus, Save, Monitor, Layout, Image as ImageIcon, Map as MapIcon, Type, Video, MoveVertical, Trash2, Eye } from 'lucide-react';
import Link from 'next/link';

// Mock Component Types
type BlockType = 'hero' | 'text' | 'image_grid' | 'itinerary_map' | 'video_banner';

interface PageBlock {
    id: string;
    type: BlockType;
    content: any;
}

export default function MarketingBuilderPage() {
    const router = useRouter();
    const params = useParams();
    const tourId = params.id as string;

    // State
    const [blocks, setBlocks] = useState<PageBlock[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');

    // Load Data
    useEffect(() => {
        loadConfig();
    }, []);

    const loadConfig = async () => {
        try {
            const res = await fetch(`/api/admin/tours/${tourId}/marketing`);
            const data = await res.json();
            if (data.layout_config?.blocks) {
                setBlocks(data.layout_config.blocks);
            }
        } catch (error) {
            console.error('Failed to load marketing config:', error);
        } finally {
            setLoading(false);
        }
    };

    // Actions
    const addBlock = (type: BlockType) => {
        const newBlock: PageBlock = {
            id: Math.random().toString(36).substr(2, 9),
            type,
            content: getDefaultContent(type)
        };
        setBlocks([...blocks, newBlock]);
    };

    const removeBlock = (id: string) => {
        setBlocks(blocks.filter(b => b.id !== id));
    };

    const moveBlock = (index: number, direction: 'up' | 'down') => {
        if (direction === 'up' && index === 0) return;
        if (direction === 'down' && index === blocks.length - 1) return;

        const newBlocks = [...blocks];
        const swapIndex = direction === 'up' ? index - 1 : index + 1;
        [newBlocks[index], newBlocks[swapIndex]] = [newBlocks[swapIndex], newBlocks[index]];
        setBlocks(newBlocks);
    };

    const updateBlockContent = (id: string, newContent: any) => {
        setBlocks(blocks.map(b => b.id === id ? { ...b, content: { ...b.content, ...newContent } } : b));
    };

    const saveConfig = async () => {
        setSaving(true);
        try {
            const res = await fetch(`/api/admin/tours/${tourId}/marketing`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    layoutConfig: { blocks },
                    themeSettings: {}, // Future
                    status: 'draft'
                })
            });
            if (res.ok) {
                alert('✅ Page Saved!');
            }
        } catch (error) {
            alert('❌ Failed to save');
        } finally {
            setSaving(false);
        }
    };

    // Content Defaults
    const getDefaultContent = (type: BlockType) => {
        switch (type) {
            case 'hero': return { title: 'Epic Adventure Awaits', subtitle: 'Experience the unseen.', background: 'image' };
            case 'text': return { text: 'Write your story here...' };
            case 'image_grid': return { images: [] };
            case 'itinerary_map': return { showRoute: true };
            case 'video_banner': return { videoUrl: '' };
            default: return {};
        }
    };

    if (loading) return <div className="p-10 text-center">Loading Builder...</div>;

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Header */}
            <header className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <Link href="/admin/tours">
                        <Button variant="ghost" size="sm"><ArrowLeft className="w-4 h-4 mr-2" />Back</Button>
                    </Link>
                    <h1 className="font-bold text-lg">Visual Page Builder</h1>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" onClick={() => window.open(`/tours/${tourId}/preview`, '_blank')}>
                        <Eye className="w-4 h-4 mr-2" /> Preview
                    </Button>
                    <Button size="sm" onClick={saveConfig} disabled={saving}>
                        <Save className="w-4 h-4 mr-2" />
                        {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar: Toolbox */}
                <aside className="w-64 bg-white border-r p-4 overflow-y-auto">
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Content Blocks</h2>
                    <div className="space-y-3">
                        <ToolButton icon={<Layout className="w-4 h-4" />} label="Hero Section" onClick={() => addBlock('hero')} />
                        <ToolButton icon={<Type className="w-4 h-4" />} label="Rich Text" onClick={() => addBlock('text')} />
                        <ToolButton icon={<ImageIcon className="w-4 h-4" />} label="Photo Grid" onClick={() => addBlock('image_grid')} />
                        <ToolButton icon={<Video className="w-4 h-4" />} label="Video Banner" onClick={() => addBlock('video_banner')} />
                        <ToolButton icon={<MapIcon className="w-4 h-4" />} label="Story Map" onClick={() => addBlock('itinerary_map')} />
                    </div>
                </aside>

                {/* Main Canvas */}
                <main className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-3xl mx-auto space-y-4">
                        {blocks.length === 0 ? (
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center text-gray-500">
                                <p>Canvas is empty.</p>
                                <p className="text-sm">Click a block on the left to add content.</p>
                            </div>
                        ) : (
                            blocks.map((block, index) => (
                                <BlockRenderer
                                    key={block.id}
                                    block={block}
                                    index={index}
                                    total={blocks.length}
                                    onMove={moveBlock}
                                    onDelete={removeBlock}
                                    onUpdate={updateBlockContent}
                                />
                            ))
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}

// Sub-components
function ToolButton({ icon, label, onClick }: { icon: any, label: string, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-3 w-full p-3 rounded-md hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all text-sm font-medium text-gray-700 text-left"
        >
            {icon}
            {label}
        </button>
    );
}

function BlockRenderer({ block, index, total, onMove, onDelete, onUpdate }: any) {
    return (
        <div className="bg-white rounded-lg border shadow-sm group relative overflow-hidden ring-1 ring-black/5">
            {/* Block Controls (Hover) */}
            <div className="absolute right-2 top-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 p-1 rounded border shadow-sm z-10">
                <button onClick={() => onMove(index, 'up')} disabled={index === 0} className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"><MoveVertical className="w-3 h-3" /></button>
                <button onClick={() => onDelete(block.id)} className="p-1 hover:bg-red-50 text-red-500 rounded"><Trash2 className="w-3 h-3" /></button>
            </div>

            <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold uppercase text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{block.type.replace('_', ' ')}</span>
                </div>

                {/* Block Content Editor */}
                {block.type === 'hero' && (
                    <div className="space-y-2">
                        <input
                            placeholder="Headline Title"
                            className="text-2xl font-bold w-full border-b border-dashed focus:border-blue-500 outline-none pb-1"
                            value={block.content.title}
                            onChange={(e) => onUpdate(block.id, { title: e.target.value })}
                        />
                        <input
                            placeholder="Subtitle..."
                            className="text-gray-600 w-full border-b border-dashed focus:border-blue-500 outline-none pb-1"
                            value={block.content.subtitle}
                            onChange={(e) => onUpdate(block.id, { subtitle: e.target.value })}
                        />
                        <div className="h-32 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-sm mt-4 border border-dashed">
                            Background Image Preview Area
                        </div>
                    </div>
                )}

                {block.type === 'image_grid' && (
                    <div className="h-24 bg-gray-50 border border-dashed rounded flex items-center justify-center text-gray-400 text-sm">
                        <ImageIcon className="w-4 h-4 mr-2" />
                        Drag photos here or click to upload
                    </div>
                )}

                {block.type === 'text' && (
                    <textarea
                        className="w-full min-h-[100px] border rounded p-2 text-sm"
                        placeholder="Enter your text here..."
                        value={block.content.text}
                        onChange={(e) => onUpdate(block.id, { text: e.target.value })}
                    />
                )}

                {block.type === 'itinerary_map' && (
                    <div className="h-32 bg-blue-50 border border-blue-100 rounded flex items-center justify-center text-blue-500 text-sm">
                        <MapIcon className="w-4 h-4 mr-2" />
                        Scrollytelling Interactive Map Component
                    </div>
                )}
            </div>
        </div>
    );
}
