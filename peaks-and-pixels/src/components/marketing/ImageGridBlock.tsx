
interface ImageGridBlockProps {
    content: {
        images?: string[];
    };
}

export function ImageGridBlock({ content }: ImageGridBlockProps) {
    // Fallback images if none provided
    const displayImages = content.images && content.images.length > 0
        ? content.images
        : [
            '/placeholder-1.jpg',
            '/placeholder-2.jpg',
            '/placeholder-3.jpg',
            '/placeholder-4.jpg'
        ];

    return (
        <div className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
                    {displayImages.map((img, idx) => {
                        // Create a bento-style layout pattern
                        // Item 0: Large (2x2)
                        // Items 1, 6: Horizontal (2x1)
                        // Others: Standard (1x1)
                        const isLarge = idx === 0;
                        const isHorizontal = idx === 1 || idx === 6;

                        return (
                            <div
                                key={idx}
                                className={`relative rounded-2xl overflow-hidden group cursor-pointer 
                                    ${isLarge ? 'md:col-span-2 md:row-span-2' : ''} 
                                    ${isHorizontal ? 'md:col-span-2' : ''}
                                `}
                            >
                                <img
                                    src={img}
                                    alt={`Gallery image ${idx + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                                <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                                    <div className="bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
