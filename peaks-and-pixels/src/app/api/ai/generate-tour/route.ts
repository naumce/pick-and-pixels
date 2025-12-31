import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || '',
});

export async function POST(request: Request) {
    try {
        const { tourName, tourType, difficulty, location } = await request.json();

        if (!process.env.OPENAI_API_KEY) {
            // Fallback template if no API key
            return NextResponse.json({
                success: true,
                content: generateTemplateContent(tourName, tourType, difficulty, location)
            });
        }

        const prompt = `You are a professional tour content writer for a premium mountain photography tourism company called "Peaks & Pixels" in North Macedonia.

Generate compelling tour content for:
- Tour Name: ${tourName}
- Type: ${tourType}
- Difficulty: ${difficulty}
- Location: ${location}

Return a JSON object with:
1. description: A detailed, inspiring 2-3 paragraph description (200-300 words) that emphasizes the photography opportunities, stunning landscapes, and unique experience
2. shortDescription: A compelling 1-sentence tagline (20-30 words)
3. highlights: Array of 5-6 key tour highlights (each 5-10 words)
4. included: Array of 6-8 items included in the tour price
5. whatToBring: Array of 8-10 essential items participants should bring

Make it sound premium, adventurous, and photography-focused. Use vivid imagery and sensory details.`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
            temperature: 0.8,
        });

        const content = JSON.parse(completion.choices[0].message.content || '{}');

        return NextResponse.json({ success: true, content });
    } catch (error) {
        console.error('AI generation error:', error);
        
        // Fallback to template
        const { tourName, tourType, difficulty, location } = await request.json();
        return NextResponse.json({
            success: true,
            content: generateTemplateContent(tourName, tourType, difficulty, location)
        });
    }
}

function generateTemplateContent(tourName: string, tourType: string, difficulty: string, location: string) {
    return {
        description: `Experience the breathtaking beauty of ${location} on this ${difficulty.toLowerCase()} ${tourType.toLowerCase()} photography adventure. ${tourName} offers an unforgettable journey through pristine mountain landscapes where every turn reveals a new photographic opportunity.\n\nOur expert guides will lead you to the most spectacular viewpoints, teaching professional photography techniques along the way. Whether you're a seasoned photographer or just starting out, you'll capture stunning images while immersing yourself in the natural beauty of the region.\n\nThis ${tourType.toLowerCase()} is carefully designed to maximize both your adventure and photography experience, with ample time for composition, lighting adjustments, and creative exploration. Join us for an experience that combines the thrill of mountain exploration with the art of photography.`,
        
        shortDescription: `Capture the magic of ${location} on this ${difficulty.toLowerCase()} photography ${tourType.toLowerCase()} with expert guidance`,
        
        highlights: [
            `Stunning ${location} mountain vistas and landscapes`,
            'Professional photography instruction from expert guides',
            'Perfect lighting conditions for exceptional photos',
            'Small group size for personalized attention',
            'Access to exclusive photographic locations',
            'All skill levels welcome, from beginner to advanced'
        ],
        
        included: [
            'Expert mountain guide and photography instructor',
            'All safety equipment and gear',
            'Photography tips and technique guidance',
            'Local snacks and refreshments',
            'Emergency support and communication',
            'Pre-tour photography preparation guide',
            'Post-tour photo review session',
            'Digital map of photo spots'
        ],
        
        whatToBring: [
            'Camera with fully charged batteries',
            'Extra memory cards (16GB+ recommended)',
            'Tripod (if available)',
            'Weather-appropriate clothing layers',
            'Sturdy hiking boots or shoes',
            'Water bottle (1-2 liters)',
            'Sun protection (hat, sunglasses, sunscreen)',
            'Personal medications if needed',
            'Backpack for gear',
            'Snacks for energy'
        ]
    };
}

