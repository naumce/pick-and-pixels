/**
 * AI Auto-Tagging Service
 * Automatically tags uploaded media using OpenAI Vision
 */

export async function autoTagMedia(mediaId: string, imageUrl: string) {
    try {
        // Call AI analysis API
        const response = await fetch('/api/ai/analyze-photo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ imageUrl }),
        });

        if (!response.ok) {
            throw new Error('AI analysis failed');
        }

        const { analysis } = await response.json();

        // Update media asset with AI analysis
        const updateResponse = await fetch(`/api/media/${mediaId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ai_tags: analysis.tags,
                ai_caption: analysis.caption,
                ai_score: analysis.qualityScore,
                has_faces: analysis.hasFaces,
                face_count: analysis.faceCount,
                dominant_colors: analysis.dominantColors,
                mood: analysis.mood,
            }),
        });

        if (!updateResponse.ok) {
            throw new Error('Failed to update media');
        }

        return analysis;

    } catch (error) {
        console.error('Auto-tagging failed:', error);
        return null;
    }
}

/**
 * Batch tag multiple photos
 */
export async function batchTagMedia(mediaItems: { id: string; url: string }[]) {
    const results = await Promise.all(
        mediaItems.map(item => autoTagMedia(item.id, item.url))
    );

    const successful = results.filter(r => r !== null).length;
    const failed = results.length - successful;

    return {
        total: results.length,
        successful,
        failed,
        results,
    };
}

/**
 * Rank photos by AI quality score
 */
export async function rankPhotosByQuality(photoUrls: string[]) {
    try {
        const response = await fetch('/api/ai/analyze-photo', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ photoUrls }),
        });

        if (!response.ok) {
            throw new Error('Ranking failed');
        }

        const { ranked } = await response.json();
        return ranked;

    } catch (error) {
        console.error('Photo ranking failed:', error);
        return photoUrls.map((url, i) => ({ url, score: 5 }));
    }
}

