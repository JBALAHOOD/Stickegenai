
import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable not set");
}
  
const ai = new GoogleGenAI({ apiKey });

export async function generateSticker(prompt: string): Promise<string> {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/png',
              aspectRatio: '1:1',
            },
        });
        
        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return base64ImageBytes;
        } else {
            throw new Error("No image was generated. The response may have been blocked.");
        }

    } catch (error) {
        console.error("Error generating sticker with Gemini API:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate sticker: ${error.message}`);
        }
        throw new Error("An unknown error occurred while generating the sticker.");
    }
}
