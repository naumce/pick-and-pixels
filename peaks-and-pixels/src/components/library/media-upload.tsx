'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { X, Upload, Image as ImageIcon, Video, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MediaUploadProps {
    onClose: () => void;
    onUploadComplete: () => void;
}

interface UploadFile {
    id: string;
    file: File;
    preview: string;
    status: 'pending' | 'uploading' | 'processing' | 'complete' | 'error';
    progress: number;
    error?: string;
}

export function MediaUpload({ onClose, onUploadComplete }: MediaUploadProps) {
    const [files, setFiles] = useState<UploadFile[]>([]);
    const [uploading, setUploading] = useState(false);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const newFiles: UploadFile[] = acceptedFiles.map(file => ({
            id: Math.random().toString(36).substring(7),
            file,
            preview: URL.createObjectURL(file),
            status: 'pending',
            progress: 0,
        }));
        setFiles(prev => [...prev, ...newFiles]);
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
            'video/*': ['.mp4', '.mov', '.avi'],
        },
        maxSize: 50 * 1024 * 1024, // 50MB
    });

    const removeFile = (id: string) => {
        setFiles(prev => prev.filter(f => f.id !== id));
    };

    const uploadFiles = async () => {
        setUploading(true);

        for (const uploadFile of files) {
            if (uploadFile.status === 'complete') continue;

            try {
                // Update status to uploading
                setFiles(prev => prev.map(f =>
                    f.id === uploadFile.id ? { ...f, status: 'uploading', progress: 0 } : f
                ));

                // Create form data
                const formData = new FormData();
                formData.append('file', uploadFile.file);
                formData.append('tourId', 'tour-1'); // TODO: Get from context
                
                // Simulate upload progress
                for (let i = 0; i <= 100; i += 10) {
                    await new Promise(resolve => setTimeout(resolve, 200));
                    setFiles(prev => prev.map(f =>
                        f.id === uploadFile.id ? { ...f, progress: i } : f
                    ));
                }

                // Upload to API
                const response = await fetch('/api/content/upload', {
                    method: 'POST',
                    body: formData,
                });

                if (!response.ok) throw new Error('Upload failed');

                // Update to processing (AI analysis)
                setFiles(prev => prev.map(f =>
                    f.id === uploadFile.id ? { ...f, status: 'processing', progress: 100 } : f
                ));

                // Simulate AI processing
                await new Promise(resolve => setTimeout(resolve, 1500));

                // Mark as complete
                setFiles(prev => prev.map(f =>
                    f.id === uploadFile.id ? { ...f, status: 'complete' } : f
                ));

            } catch (error) {
                setFiles(prev => prev.map(f =>
                    f.id === uploadFile.id 
                        ? { ...f, status: 'error', error: 'Upload failed' } 
                        : f
                ));
            }
        }

        setUploading(false);
        
        // Check if all completed
        const allComplete = files.every(f => f.status === 'complete');
        if (allComplete) {
            setTimeout(() => {
                onUploadComplete();
            }, 1000);
        }
    };

    const getStatusIcon = (status: UploadFile['status']) => {
        switch (status) {
            case 'uploading':
            case 'processing':
                return <Loader2 className="w-5 h-5 text-primary animate-spin" />;
            case 'complete':
                return <CheckCircle className="w-5 h-5 text-success" />;
            case 'error':
                return <AlertCircle className="w-5 h-5 text-error" />;
            default:
                return null;
        }
    };

    const getStatusText = (file: UploadFile) => {
        switch (file.status) {
            case 'pending':
                return 'Ready to upload';
            case 'uploading':
                return `Uploading... ${file.progress}%`;
            case 'processing':
                return 'AI analyzing...';
            case 'complete':
                return 'Complete!';
            case 'error':
                return file.error || 'Failed';
            default:
                return '';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="glass-card rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                    <div>
                        <h2 className="text-2xl font-bold text-foreground">Upload Media</h2>
                        <p className="text-sm text-foreground-secondary mt-1">
                            Add photos and videos to your content library
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-background-elevated transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                    {/* Drop Zone */}
                    <div
                        {...getRootProps()}
                        className={`
                            border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all
                            ${isDragActive
                                ? 'border-primary bg-primary/10'
                                : 'border-border hover:border-primary hover:bg-primary/5'
                            }
                        `}
                    >
                        <input {...getInputProps()} />
                        <Upload className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
                        <p className="text-lg font-semibold text-foreground mb-2">
                            {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
                        </p>
                        <p className="text-sm text-foreground-secondary mb-4">
                            or click to browse from your computer
                        </p>
                        <div className="flex items-center justify-center gap-4 text-xs text-foreground-tertiary">
                            <span>Supported: JPG, PNG, GIF, WebP, MP4, MOV</span>
                            <span>•</span>
                            <span>Max size: 50MB</span>
                        </div>
                    </div>

                    {/* File List */}
                    {files.length > 0 && (
                        <div className="mt-6 space-y-3">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-foreground">
                                    Files ({files.length})
                                </h3>
                                {!uploading && files.some(f => f.status === 'pending') && (
                                    <button
                                        onClick={() => setFiles([])}
                                        className="text-sm text-foreground-secondary hover:text-error transition-colors"
                                    >
                                        Clear all
                                    </button>
                                )}
                            </div>

                            {files.map((file) => (
                                <div
                                    key={file.id}
                                    className="flex items-center gap-4 p-4 bg-background-elevated rounded-lg"
                                >
                                    {/* Preview */}
                                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-background flex-shrink-0">
                                        {file.file.type.startsWith('image/') ? (
                                            <img
                                                src={file.preview}
                                                alt={file.file.name}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <Video className="w-8 h-8 text-foreground-tertiary" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-foreground truncate">
                                            {file.file.name}
                                        </p>
                                        <p className="text-sm text-foreground-secondary">
                                            {(file.file.size / 1024 / 1024).toFixed(2)} MB
                                        </p>

                                        {/* Progress Bar */}
                                        {(file.status === 'uploading' || file.status === 'processing') && (
                                            <div className="mt-2">
                                                <div className="h-1.5 bg-background rounded-full overflow-hidden">
                                                    <motion.div
                                                        className="h-full bg-primary"
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${file.progress}%` }}
                                                        transition={{ duration: 0.3 }}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Status */}
                                    <div className="flex items-center gap-3">
                                        <div className="text-sm text-foreground-secondary">
                                            {getStatusText(file)}
                                        </div>
                                        {getStatusIcon(file.status)}
                                        {file.status === 'pending' && !uploading && (
                                            <button
                                                onClick={() => removeFile(file.id)}
                                                className="p-1 rounded hover:bg-background transition-colors"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-4 p-6 border-t border-border">
                    <div className="text-sm text-foreground-secondary">
                        {files.length > 0 && (
                            <>
                                {files.filter(f => f.status === 'complete').length} of {files.length} completed
                            </>
                        )}
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onClose}
                            className="px-6 py-3 rounded-lg font-semibold hover:bg-background-elevated transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={uploadFiles}
                            disabled={files.length === 0 || uploading || files.every(f => f.status === 'complete')}
                            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {uploading ? 'Uploading...' : `Upload ${files.filter(f => f.status === 'pending').length} ${files.filter(f => f.status === 'pending').length === 1 ? 'File' : 'Files'}`}
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

