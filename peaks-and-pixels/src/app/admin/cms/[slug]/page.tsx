'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { MediaLibrary } from '@/components/admin/MediaLibrary';
import { ArrowLeft, Save, Eye, Layout, Type, Image as ImageIcon, Video, Map as MapIcon, Star, Users, Quote, Trophy, Megaphone, HelpCircle } from 'lucide-react';
import Link from 'next/link';

// Mock Component Types
type BlockType = 'hero' | 'text' | 'image_grid' | 'tour_showcase' | 'guide_profile' | 'testimonial' | 'stats' | 'cta' | 'faq';

interface PageBlock {
    id: string;
    type: BlockType;
    content: any;
}

export default function CMSBuilderPage() {
    const router = useRouter();
    const params = useParams();
    const slug = params.slug as string || 'home';
    console.log('Rendering CMS Builder for:', slug);

    // State
    const [blocks, setBlocks] = useState<PageBlock[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showMedia, setShowMedia] = useState(false);

    // Load Data
    useEffect(() => {
        loadConfig();
    }, [slug]);

    const loadConfig = async () => {
        try {
            const res = await fetch(`/api/admin/cms/${slug}`);
            const data = await res.json();
            if (data.layout_config?.blocks) {
                setBlocks(data.layout_config.blocks);
            }
        } catch (error) {
            console.error('Failed to load CMS config:', error);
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
            const res = await fetch(`/api/admin/cms/${slug}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    layoutConfig: { blocks },
                    themeSettings: {},
                    isPublished: true
                })
            });
            if (res.ok) {
                alert('✅ Page Saved using CMS API!');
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
            case 'hero': return { title: 'Welcome to Peaks & Pixels', subtitle: 'Discover the world with us.', background: 'image' };
            case 'text': return { text: 'Our mission is to explore...' };
            case 'image_grid': return { images: [] };
            case 'tour_showcase': return { title: 'Popular Adventures', tourIds: [] };
            default: return {};
        }
    };

    if (loading) return <div className="p-10 text-center">Loading Builder...</div>;

    // AI Generation
    const generateText = async (blockId: string, field: string, type: 'title' | 'subtitle' | 'improve', context?: string) => {
        // Find current value if improving
        const block = blocks.find(b => b.id === blockId);
        const currentVal = block?.content[field];

        if (type === 'improve' && !currentVal) return; // Nothing to improve

        const prompt = context || currentVal || "Travel adventure";

        try {
            // Visual feedback could be added here (loader on button)
            const res = await fetch('/api/ai/generate', {
                method: 'POST',
                body: JSON.stringify({ prompt, type, currentText: currentVal })
            });
            const data = await res.json();

            if (data.result) {
                updateBlockContent(blockId, { [field]: data.result });
            }
        } catch (e) {
            alert('AI Generation Failed');
        }
    };



    // ... (keep earlier code the same, focus on return)

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Header */}
            <header className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <Link href="/admin/tours">
                        <Button variant="ghost" size="sm"><ArrowLeft className="w-4 h-4 mr-2" />Back</Button>
                    </Link>
                    <h1 className="font-bold text-lg">Editing Page: {slug.toUpperCase()}</h1>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant={showMedia ? 'secondary' : 'outline'} size="sm" onClick={() => setShowMedia(!showMedia)}>
                        <ImageIcon className="w-4 h-4 mr-2" /> Photo Bucket
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => window.open(`/`, '_blank')}>
                        <Eye className="w-4 h-4 mr-2" /> View Site
                    </Button>
                    <Button size="sm" onClick={saveConfig} disabled={saving}>
                        <Save className="w-4 h-4 mr-2" />
                        {saving ? 'Saving...' : 'Publish Changes'}
                    </Button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar: Toolbox */}
                <aside className="w-64 bg-white border-r p-4 overflow-y-auto">
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Blocks</h2>
                    <div className="space-y-3">
                        <ToolButton icon={<Layout className="w-4 h-4" />} label="Hero Section" onClick={() => addBlock('hero')} />
                        <ToolButton icon={<Type className="w-4 h-4" />} label="Rich Text" onClick={() => addBlock('text')} />
                        <ToolButton icon={<Star className="w-4 h-4" />} label="Tour Showcase" onClick={() => addBlock('tour_showcase')} />
                        <ToolButton icon={<ImageIcon className="w-4 h-4" />} label="Photo Grid" onClick={() => addBlock('image_grid')} />
                        <ToolButton icon={<Users className="w-4 h-4" />} label="Meet the Guides" onClick={() => addBlock('guide_profile')} />
                        <ToolButton icon={<Quote className="w-4 h-4" />} label="Testimonials" onClick={() => addBlock('testimonial')} />
                        <ToolButton icon={<Trophy className="w-4 h-4" />} label="Stats/Trust" onClick={() => addBlock('stats')} />
                        <ToolButton icon={<Megaphone className="w-4 h-4" />} label="Call to Action" onClick={() => addBlock('cta')} />
                        <ToolButton icon={<HelpCircle className="w-4 h-4" />} label="FAQ" onClick={() => addBlock('faq')} />
                    </div>
                </aside>

                {/* Main Canvas */}
                <main className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-3xl mx-auto space-y-4">
                        {blocks.length === 0 ? (
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center text-gray-500">
                                <p>Page is empty.</p>
                                <p className="text-sm">Add a Hero or Showcase block to start.</p>
                            </div>
                        ) : (
                            blocks.map((block, index) => (
                                <CMSBlockRenderer
                                    key={block.id}
                                    block={block}
                                    index={index}
                                    onMove={moveBlock}
                                    onDelete={removeBlock}
                                    onUpdate={updateBlockContent}
                                    onGenerate={generateText}
                                />
                            ))
                        )}
                    </div>
                </main>

                {/* Right Sidebar: Media Library */}
                {showMedia && (
                    <aside className="w-80 bg-white border-l transition-all">
                        <MediaLibrary onSelect={(url) => {
                            alert('Copied URL: ' + url);
                            navigator.clipboard.writeText(url);
                        }} />
                    </aside>
                )}
            </div >
        </div >
    );
}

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

import { Sparkles } from 'lucide-react';

// --- Sub-components (GuideEditor) ---
function GuideEditor({ guides, onChange, onGenerate }: any) {
    const addGuide = () => {
        const newGuide = {
            name: "New Guide",
            role: "Guide",
            bio: "Bio here...",
            image: "",
            badges: ["Certified"]
        };
        onChange([...(guides || []), newGuide]);
    };

    const updateGuide = (index: number, field: string, value: any) => {
        const newGuides = [...(guides || [])];
        newGuides[index] = { ...newGuides[index], [field]: value };
        onChange(newGuides);
    };

    const removeGuide = (index: number) => {
        const newGuides = [...(guides || [])];
        newGuides.splice(index, 1);
        onChange(newGuides);
    };

    return (
        <div className="space-y-4">
            <div className="grid gap-4">
                {(guides || []).map((guide: any, idx: number) => (
                    <div key={idx} className="border rounded-md p-4 bg-gray-50 relative group">
                        <button onClick={() => removeGuide(idx)} className="absolute top-2 right-2 text-red-400 hover:text-red-600">×</button>
                        <div className="grid grid-cols-2 gap-4 mb-2">
                            <div>
                                <label className="text-[10px] uppercase font-bold text-gray-500">Name</label>
                                <input className="w-full text-sm border rounded p-1" value={guide.name} onChange={e => updateGuide(idx, 'name', e.target.value)} />
                            </div>
                            <div>
                                <label className="text-[10px] uppercase font-bold text-gray-500">Role</label>
                                <input className="w-full text-sm border rounded p-1" value={guide.role} onChange={e => updateGuide(idx, 'role', e.target.value)} />
                            </div>
                        </div>
                        <div className="mb-2">
                            <label className="text-[10px] uppercase font-bold text-gray-500">Photo</label>
                            <div className="flex gap-2">
                                <input className="w-full text-sm border rounded p-1" placeholder="Paste URL or use Image Upload" value={guide.image} onChange={e => updateGuide(idx, 'image', e.target.value)} />
                                <ImageUpload value={guide.image} onChange={(url) => updateGuide(idx, 'image', url)} className="w-10 h-10 rounded shrink-0" />
                            </div>
                        </div>
                        <div className="relative">
                            <label className="text-[10px] uppercase font-bold text-gray-500">Bio</label>
                            <div className="flex gap-1">
                                <textarea className="w-full text-sm border rounded p-2 min-h-[60px]" value={guide.bio} onChange={e => updateGuide(idx, 'bio', e.target.value)} />
                                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => onGenerate(`guide-${idx}`, 'improve', 'improve', guide.bio)}>
                                    <Sparkles className="w-3 h-3 text-purple-600" />
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <Button size="sm" variant="outline" onClick={addGuide} className="w-full border-dashed">+ Add Guide</Button>
        </div>
    );
}

// --- Sub-components (ImageGridEditor) ---
function ImageGridEditor({ images, onChange }: any) {
    const addImage = () => {
        onChange([...(images || []), ""]);
    };

    const updateImage = (index: number, val: string) => {
        const newImages = [...(images || [])];
        newImages[index] = val;
        onChange(newImages);
    };

    const removeImage = (index: number) => {
        const newImages = [...(images || [])];
        newImages.splice(index, 1);
        onChange(newImages);
    };

    return (
        <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
                {(images || []).map((img: string, idx: number) => (
                    <div key={idx} className="relative group border rounded p-2 bg-gray-50 flex flex-col gap-2">
                        <button onClick={() => removeImage(idx)} className="absolute top-1 right-1 bg-white rounded-full p-1 shadow hover:text-red-500 z-10"><h3 className="text-xs">✖</h3></button>
                        <div className="h-24 bg-gray-200 rounded overflow-hidden relative">
                            {img ? <img src={img} className="w-full h-full object-cover" /> : <div className="flex items-center justify-center h-full text-xs text-gray-400">No Image</div>}
                        </div>
                        <div className="flex gap-1">
                            <input className="text-xs border rounded p-1 w-full" value={img} onChange={(e) => updateImage(idx, e.target.value)} placeholder="URL..." />
                            <ImageUpload value={img} onChange={(url) => updateImage(idx, url)} className="w-6 h-6 shrink-0" />
                        </div>
                    </div>
                ))}
            </div>
            <Button size="sm" variant="outline" onClick={addImage} className="w-full border-dashed">+ Add Photo</Button>
        </div>
    );
}

function CMSBlockRenderer({ block, index, onMove, onDelete, onUpdate, onGenerate }: any) {
    return (
        <div className="bg-white rounded-lg border shadow-sm group relative overflow-hidden ring-1 ring-black/5">
            <div className="absolute right-2 top-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 p-1 rounded border shadow-sm z-10">
                <button onClick={() => onMove(index, 'up')} disabled={index === 0} className="p-1 hover:bg-gray-100 rounded disabled:opacity-30">⬆</button>
                <button onClick={() => onMove(index, 'down')} className="p-1 hover:bg-gray-100 rounded">⬇</button>
                <button onClick={() => onDelete(block.id)} className="p-1 hover:bg-red-50 text-red-500 rounded">✖</button>
            </div>

            <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold uppercase text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{block.type.replace('_', ' ')}</span>
                </div>

                {block.type === 'hero' && (
                    <div className="space-y-4">
                        <div className="relative">
                            <label className="text-xs text-gray-500 font-semibold uppercase">Headline</label>
                            <div className="flex gap-2">
                                <input value={block.content.title} onChange={(e) => onUpdate(block.id, { title: e.target.value })} className="text-xl font-bold w-full border rounded p-2" />
                                <Button size="icon" variant="outline" onClick={() => onGenerate(block.id, 'title', 'improve')} title="Improve with AI">
                                    <Sparkles className="w-4 h-4 text-purple-600" />
                                </Button>
                            </div>
                        </div>
                        <div className="relative">
                            <label className="text-xs text-gray-500 font-semibold uppercase">Subtitle</label>
                            <div className="flex gap-2">
                                <input value={block.content.subtitle} onChange={(e) => onUpdate(block.id, { subtitle: e.target.value })} className="text-gray-500 w-full border rounded p-2" />
                                <Button size="icon" variant="outline" onClick={() => onGenerate(block.id, 'subtitle', 'improve')} title="Improve with AI">
                                    <Sparkles className="w-4 h-4 text-purple-600" />
                                </Button>
                            </div>
                        </div>
                        <div className="relative">
                            <label className="text-xs text-gray-500 font-semibold uppercase">Background Image</label>
                            <div className="flex gap-2">
                                <input value={block.content.background} onChange={(e) => onUpdate(block.id, { background: e.target.value })} className="text-gray-400 text-sm font-mono w-full border rounded p-2" placeholder="Image URL" />
                                <ImageUpload value={block.content.background} onChange={(url) => onUpdate(block.id, { background: url })} className="w-10 h-10 rounded shrink-0" />
                            </div>
                        </div>
                    </div>
                )}

                {block.type === 'tour_showcase' && (
                    <div className="space-y-4">
                        <div className="h-12 bg-purple-50 border border-purple-100 rounded flex items-center justify-center text-purple-600 text-sm mb-2">
                            <Star className="w-4 h-4 mr-2" /> Auto-populates with your active tours
                        </div>
                        <div className="relative">
                            <label className="text-xs text-gray-500 font-semibold uppercase">Section Title</label>
                            <div className="flex gap-2">
                                <input value={block.content.title || 'Featured Adventures'} onChange={(e) => onUpdate(block.id, { title: e.target.value })} className="font-bold w-full border rounded p-2" />
                            </div>
                        </div>
                    </div>
                )}

                {block.type === 'image_grid' && (
                    <ImageGridEditor
                        images={block.content.images}
                        onChange={(newImages: string[]) => onUpdate(block.id, { images: newImages })}
                    />
                )}
                {block.type === 'guide_profile' && (
                    <div className="space-y-4">
                        <div className="relative">
                            <label className="text-xs text-gray-500 font-semibold uppercase">Section Title</label>
                            <input value={block.content.title || 'Meet Your Guides'} onChange={(e) => onUpdate(block.id, { title: e.target.value })} className="font-bold w-full border rounded p-2" />
                        </div>
                        <GuideEditor
                            guides={block.content.guides}
                            onChange={(newGuides: any) => onUpdate(block.id, { guides: newGuides })}
                            onGenerate={async (_: any, type: any, __: any, ctx: string) => {
                                const res = await fetch('/api/ai/generate', {
                                    method: 'POST', body: JSON.stringify({ prompt: ctx, type: 'improve', currentText: ctx })
                                });
                                const d = await res.json();
                                if (d.result) { console.log(d.result); alert('AI Suggestion: ' + d.result); }
                            }}
                        />
                    </div>
                )}
                {block.type === 'text' && (
                    <div className="relative">
                        <textarea value={block.content.text} onChange={(e) => onUpdate(block.id, { text: e.target.value })} className="w-full border rounded p-2 min-h-[100px]" />
                        <Button size="sm" variant="ghost" className="absolute bottom-2 right-2 text-purple-600" onClick={() => onGenerate(block.id, 'text', 'improve')}>
                            <Sparkles className="w-3 h-3 mr-1" /> Rewrite
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
