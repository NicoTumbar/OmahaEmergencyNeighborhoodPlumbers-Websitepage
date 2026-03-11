import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generate() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-image-preview',
      contents: {
        parts: [
          {
            text: 'A highly realistic, unedited, candid photograph of a professional plumber working on copper pipes under a sink. Natural lighting, authentic work clothes, dirty hands, shot on a DSLR camera, 35mm lens, photorealistic, indistinguishable from a real photograph.',
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "4:3",
          imageSize: "1K"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const base64Data = part.inlineData.data;
        const publicDir = path.join(process.cwd(), 'public');
        if (!fs.existsSync(publicDir)) {
          fs.mkdirSync(publicDir, { recursive: true });
        }
        fs.writeFileSync(path.join(publicDir, 'plumber.png'), Buffer.from(base64Data, 'base64'));
        console.log('Image successfully saved to public/plumber.png');
        break;
      } else if (part.text) {
        console.log('Text part:', part.text);
      }
    }
  } catch (error) {
    console.error('Error generating image:', error);
  }
}

generate();
