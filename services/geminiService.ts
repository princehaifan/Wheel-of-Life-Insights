import { GoogleGenAI } from "@google/genai";
import { Category, CategoryKey } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getLifeWheelInsights = async (scores: Record<CategoryKey, number>, categories: Category[]): Promise<string> => {
    const scoredCategories = categories.map(cat => ({ ...cat, score: scores[cat.key] }));

    const lowestScored = scoredCategories
        .sort((a, b) => a.score - b.score)
        .slice(0, 3);

    const scoresText = scoredCategories.map(c => `- ${c.label}: ${c.score}/10`).join('\n');
    const lowestAreasText = lowestScored.map(c => c.label).join(', ');

    const prompt = `
You are a compassionate and insightful life coach. A user has just completed the 'Wheel of Life' exercise, rating their satisfaction in key life areas on a scale of 1 to 10. Their scores are as follows:

${scoresText}

Based on their scores, focus on their 2 or 3 lowest-rated areas: ${lowestAreasText}.

For each of these specific areas, provide the following in a structured, easy-to-read format:
1.  Start with a heading for the category (e.g., "### Friends").
2.  Offer one insightful, open-ended question to help the user reflect on why their score might be low.
3.  Provide two concrete, actionable, and small steps they could consider taking in the next week to start improving this area.

Keep your tone encouraging, non-judgmental, and positive. The goal is to empower the user, not overwhelm them. Format your response using markdown. Do not include a preamble or conclusion, just the advice for the lowest-scored categories.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        return response.text;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate insights from the AI model.");
    }
};