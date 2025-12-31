
interface TextBlockProps {
    content: {
        text: string;
    };
}

export function TextBlock({ content }: TextBlockProps) {
    return (
        <div className="py-20 bg-gray-50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="prose prose-lg md:prose-xl mx-auto text-gray-600">
                    <p>{content.text}</p>
                </div>
            </div>
        </div>
    );
}
