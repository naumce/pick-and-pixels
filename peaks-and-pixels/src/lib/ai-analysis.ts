/**
 * AI Photo Analysis Service
 * Uses OpenAI GPT-4 Vision for comprehensive photo analysis
 */

import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export interface PhotoAnalysis {
    tags: string[];
    caption: string;
    qualityScore: number;
    mood: string;
    hasFaces: boolean;
    faceCount: number;
    dominantColors: string[];
    compositionNotes: string;
    isLandscape: boolean;
    timeOfDay?: 'sunrise' | 'morning' | 'midday' | 'afternoon' | 'sunset' | 'night';
    weather?: 'clear' | 'cloudy' | 'rainy' | 'snowy';
    difficulty?: 'easy' | 'moderate' | 'challenging' | 'expert';
}

/**
 * Analyze photo using GPT-4 Vision
 */
export async function analyzePhoto(imageUrl: string): Promise<PhotoAnalysis> {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: "user",
                    content: [
                        {
                            type: "text",
                            text: `Analyze this mountain/adventure tour photo. Provide detailed analysis as JSON with this exact structure:
{
  "tags": ["tag1", "tag2", ...], (5-10 descriptive keywords)
  "caption": "...", (compelling 1-2 sentence caption)
  "qualityScore": 8.5, (0-10 based on composition, lighting, visual appeal)
  "mood": "epic", (epic, peaceful, energetic, inspiring, etc.)
  "hasFaces": true,
  "faceCount": 3,
  "dominantColors": ["#FF5733", "#3498DB"],
  "compositionNotes": "...",
  "isLandscape": true, (true if no faces, landscape shot)
  "timeOfDay": "sunrise", (sunrise, morning, midday, afternoon, sunset, night)
  "weather": "clear", (clear, cloudy, rainy, snowy)
  "difficulty": "challenging" (easy, moderate, challenging, expert - based on terrain shown)
}

Focus on mountain/adventure context. Identify: summits, trails, climbers, equipment, weather conditions, elevation indicators.`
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

        const content = response.choices[0].message.content || '{}';
        const analysis: PhotoAnalysis = JSON.parse(content);

        return analysis;

    } catch (error) {
        console.error('Error analyzing photo:', error);
        throw error;
    }
}

/**
 * Batch analyze multiple photos
 */
export async function batchAnalyzePhotos(imageUrls: string[]): Promise<PhotoAnalysis[]> {
    const results = await Promise.allSettled(
        imageUrls.map(url => analyzePhoto(url))
    );

    return results
        .filter(r => r.status === 'fulfilled')
        .map(r => (r as PromiseFulfilledResult<PhotoAnalysis>).value);
}

/**
 * Rank photos by quality score
 */
export async function rankPhotosByQuality(imageUrls: string[]): Promise<{ url: string; score: number }[]> {
    try {
        const analyses = await batchAnalyzePhotos(imageUrls);
        
        return imageUrls.map((url, index) => ({
            url,
            score: analyses[index]?.qualityScore || 5,
        })).sort((a, b) => b.score - a.score);

    } catch (error) {
        console.error('Error ranking photos:', error);
        return imageUrls.map(url => ({ url, score: 5 }));
    }
}

/**
 * Generate optimized caption for social media
 */
export async function generateSocialCaption(
    analysis: PhotoAnalysis,
    platform: 'instagram' | 'tiktok' | 'facebook' = 'instagram'
): Promise<string> {
    try {
        const maxLength = platform === 'instagram' ? 2200 : platform === 'tiktok' ? 150 : 500;

        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: "user",
                    content: `Create an engaging ${platform} caption for a mountain adventure photo with these details:
- Tags: ${analysis.tags.join(', ')}
- Mood: ${analysis.mood}
- Time: ${analysis.timeOfDay}
- Weather: ${analysis.weather}
- Difficulty: ${analysis.difficulty}

Make it:
- Authentic and inspiring
- Include relevant emojis
- Add 3-5 hashtags at the end
- Maximum ${maxLength} characters
- Focus on the adventure and achievement

Return just the caption text.`
                },
            ],
            max_tokens: 200,
        });

        return response.choices[0].message.content || analysis.caption;

    } catch (error) {
        console.error('Error generating caption:', error);
        return analysis.caption;
    }
}

