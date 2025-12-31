import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
    try {
        const { prompt, type, currentText } = await request.json();

        let systemPrompt = "You are an expert travel copywriter dedicated to promoting tourism in the Jablanica Mountain region (Macedonia/Albania border). Your tone is adventurous, premium, and welcoming. Highlight untouched nature, glacial lakes, and local culture.";
        let userPrompt = prompt;

        if (type === 'improve') {
            userPrompt = `Rewrite this text to be more captivating and focused on Jablanica Mountain adventures. Output ONLY the rewritten text. Input: "${currentText}"`;
        } else if (type === 'title') {
            systemPrompt += " STRICT RULE: Output ONLY the title. Maximum 6 words. No quotes. No intro text.";
            userPrompt = `Write a premium, short, punchy title about: ${prompt}`;
        } else if (type === 'subtitle') {
            systemPrompt += " STRICT RULE: Output ONLY the subtitle. Maximum 15 words. No quotes.";
            userPrompt = `Write a clear, inviting 1-sentence subtitle about: ${prompt}`;
        }

        const completion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ],
            model: "gpt-4o",
        });

        const generatedText = completion.choices[0].message.content?.replace(/^"|"$/g, '');

        return NextResponse.json({ result: generatedText });
    } catch (error) {
        console.error('AI Error:', error);
        return NextResponse.json(
            { error: 'Failed to generate content' },
            { status: 500 }
        );
    }
}
