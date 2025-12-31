'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, CheckCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function UploadPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [uploading, setUploading] = useState(false);
    const [uploaded, setUploaded] = useState(0);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        setFiles(prev => [...prev, ...acceptedFiles]);
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.webp'],
        },
    });

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleUpload = async () => {
        setUploading(true);
        setUploaded(0);

        // Simulate upload progress
        for (let i = 0; i <= files.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 500));
            setUploaded(i);
        }

        setUploading(false);
        setTimeout(() => {
            setFiles([]);
            setUploaded(0);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-background">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    {/* Header */}
                    <div className="mb-8">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="text-4xl">⛰️</span>
                        <h1 className="text-4xl font-bold gradient-text">
                            Upload Your Adventure
                        </h1>
                    </div>
                    <p className="text-lg text-foreground-secondary mb-2">
                        Share moments fresh from the mountain. AI analyzes every summit, sunrise, and smile.
                    </p>
                    <p className="text-sm text-foreground-tertiary">
                        📸 Auto-tags • ⚡ Quality scores • 🏔️ Elevation data • 🧗 Face detection
                    </p>
                    </div>

                    {/* Dropzone */}
                    <div
                        {...getRootProps()}
                        className={`
                            glass-card rounded-2xl p-12 border-2 border-dashed transition-all cursor-pointer
                            ${isDragActive 
                                ? 'border-primary bg-primary/10 scale-105' 
                                : 'border-border hover:border-primary/50'
                            }
                        `}
                    >
                        <input {...getInputProps()} />
                        <div className="text-center">
                            {isDragActive ? (
                                <>
                                    <div className="text-6xl mb-4 animate-bounce">🏔️</div>
                                    <p className="text-2xl font-bold text-primary">Drop your adventure here!</p>
                                </>
                            ) : (
                                <>
                                    <Upload className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
                                    <p className="text-lg font-semibold text-foreground mb-2">
                                        📸 Drag & drop your mountain photos
                                    </p>
                                    <p className="text-sm text-foreground-secondary mb-4">
                                        or click to browse your adventure gallery
                                    </p>
                                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-background-elevated rounded-lg text-sm text-foreground-secondary">
                                        <span>✨</span>
                                        <span>AI will analyze elevation, weather, and quality automatically</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Files List */}
                    {files.length > 0 && (
                        <div className="mt-8">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-foreground">
                                    Selected Files ({files.length})
                                </h3>
                                {!uploading && (
                                    <button
                                        onClick={handleUpload}
                                        className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                                    >
                                        <Sparkles className="w-5 h-5" />
                                        Upload & Auto-Tag
                                    </button>
                                )}
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <AnimatePresence>
                                    {files.map((file, index) => (
                                        <motion.div
                                            key={`${file.name}-${index}`}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            className="glass-card rounded-xl overflow-hidden relative group"
                                        >
                                            <div className="aspect-square relative bg-background-elevated">
                                                <Image
                                                    src={URL.createObjectURL(file)}
                                                    alt={file.name}
                                                    fill
                                                    className="object-cover"
                                                />

                                                {/* Upload Status Overlay */}
                                                {uploading && (
                                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                                        {index < uploaded ? (
                                                            <CheckCircle className="w-12 h-12 text-success" />
                                                        ) : index === uploaded ? (
                                                            <Sparkles className="w-12 h-12 text-primary animate-spin" />
                                                        ) : (
                                                            <div className="text-white text-sm">Waiting...</div>
                                                        )}
                                                    </div>
                                                )}

                                                {/* Remove Button */}
                                                {!uploading && (
                                                    <button
                                                        onClick={() => removeFile(index)}
                                                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <X className="w-4 h-4 text-white" />
                                                    </button>
                                                )}
                                            </div>

                                            <div className="p-2">
                                                <p className="text-xs text-foreground truncate">{file.name}</p>
                                                <p className="text-xs text-foreground-tertiary">
                                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            {/* Upload Progress */}
                            {uploading && (
                                <div className="mt-6 glass-card rounded-xl p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-semibold text-foreground">Uploading & Analyzing...</span>
                                        <span className="text-sm text-foreground-secondary">
                                            {uploaded} / {files.length}
                                        </span>
                                    </div>
                                    <div className="h-2 bg-background-overlay rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-primary to-accent"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(uploaded / files.length) * 100}%` }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Info */}
                    <div className="mt-8 glass-card rounded-xl p-6 bg-accent/5">
                        <h4 className="font-semibold text-foreground mb-3">🤖 AI Auto-Tagging</h4>
                        <ul className="space-y-2 text-sm text-foreground-secondary">
                            <li>• Photos are analyzed for content, quality, and composition</li>
                            <li>• Automatic tags are generated (mountain, people, sunrise, etc.)</li>
                            <li>• AI creates suggested captions for each photo</li>
                            <li>• Quality scores help you pick the best photos for reels</li>
                            <li>• Face detection identifies group photos automatically</li>
                        </ul>
                    </div>
                </div>
        </div>
    );
}

