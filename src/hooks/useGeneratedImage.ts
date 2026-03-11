import { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

export function useGeneratedImage(prompt: string, id: string) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cached = localStorage.getItem(`generated_image_${id}`);
    if (cached) {
      setImageUrl(cached);
      setLoading(false);
      return;
    }

    async function generate() {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [{ text: prompt }],
          }
        });

        const parts = response.candidates?.[0]?.content?.parts || [];
        for (const part of parts) {
          if (part.inlineData) {
            const base64Data = part.inlineData.data;
            const url = `data:image/png;base64,${base64Data}`;
            try {
              localStorage.setItem(`generated_image_${id}`, url);
            } catch (e) {
              console.warn("Could not save image to localStorage (might be too large)", e);
            }
            setImageUrl(url);
            break;
          }
        }
      } catch (error) {
        console.error("Failed to generate image:", error);
      } finally {
        setLoading(false);
      }
    }

    generate();
  }, [prompt, id]);

  return { imageUrl, loading };
}
