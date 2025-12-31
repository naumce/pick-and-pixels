import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

/**
 * POST /api/ai/analyze-photo
 * Analyze a photo using GPT-4 Vision
 * Returns: tags, caption, quality score, composition analysis
 */
export async function POST(request: Request) {
    try {
        const { imageUrl } = await request.json();

        if (!imageUrl) {
            return NextResponse.json(
                { error: 'Image URL required' },
                { status: 400 }
            );
        }

        // Use GPT-4 Vision to analyze the photo
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: "user",
                    content: [
                        {
                            type: "text",
                            text: `Analyze this mountain/adventure tour photo and provide:
1. Tags (5-10 descriptive keywords like 'sunrise', 'mountain_peak', 'smiling_people', 'golden_hour', etc.)
2. A compelling caption (1-2 sentences)
3. Quality score (0-10) based on composition, lighting, and visual appeal
4. Mood (epic, peaceful, energetic, inspiring, etc.)
5. Whether it has people/faces
6. Dominant colors (hex codes)
7. Composition notes (what makes it special)

Return as JSON with this structure:
{
  "tags": ["tag1", "tag2", ...],
  "caption": "...",
  "qualityScore": 8.5,
  "mood": "epic",
  "hasFaces": true,
  "faceCount": 3,
  "dominantColors": ["#FF5733", "#3498DB"],
  "compositionNotes": "..."
}`
                        },
                        {
                            type: "image_url",
                            image_url: {
                                url: imageUrl,
                            },
                        },
                    ],
                },
            ],
            max_tokens: 500,
        });

        const analysis = JSON.parse(response.choices[0].message.content || '{}');

        return NextResponse.json({
            success: true,
            analysis,
        });

    } catch (error: any) {
        console.error('Error analyzing photo:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to analyze photo' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/ai/rank-photos
 * Rank multiple photos by quality for video creation
 */
export async function PUT(request: Request) {
    try {
        const { photoUrls } = await request.json();

        if (!photoUrls || !Array.isArray(photoUrls)) {
            return NextResponse.json(
                { error: 'Photo URLs array required' },
                { status: 400 }
            );
        }

        // Batch analyze photos
        const analyses = await Promise.all(
            photoUrls.map(async (url) => {
                try {
                    const response = await openai.chat.completions.create({
                        model: "gpt-4o",
                        messages: [
                            {
                                role: "user",
                                content: [
                                    {
                                        type: "text",
                                        text: `Rate this photo from 0-10 for use in a promotional video. Consider: composition, lighting, emotional impact, clarity. Return just the number.`
                                    },
                                    {
                                        type: "image_url",
                                        image_url: { url },
                                    },
                                ],
                            },
                        ],
                        max_tokens: 10,
                    });

                    const score = parseFloat(response.choices[0].message.content || '5');
                    return { url, score };
                } catch (error) {
                    return { url, score: 5 };
                }
            })
        );

        // Sort by score
        const ranked = analyses.sort((a, b) => b.score - a.score);

        return NextResponse.json({
            success: true,
            ranked,
        });

    } catch (error: any) {
        console.error('Error ranking photos:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to rank photos' },
            { status: 500 }
        );
    }
}

