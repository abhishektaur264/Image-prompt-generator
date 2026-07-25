import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';

export async function generateOptimizedPrompt(productName, description, imagePath = null) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey && apiKey !== 'your_gemini_api_key' && apiKey !== 'your_gemini_api_key_here') {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const promptInstruction = `You are a world-class creative director and AI prompt engineer for e-commerce and product marketing.
Generate a detailed, vivid, photorealistic 8k AI image generation prompt for the following product:

Product Name: "${productName}"
Product Description: "${description}"

Guidelines for the output prompt:
1. Specify lighting (studio lighting, warm sunlight, volumetric glow, neon accents, soft bokeh).
2. Describe environment/background (minimalist marble pedestal, futuristic glass background, lush botanical studio setting, dynamic splash action).
3. Include photography details (shot on 85mm lens, f/1.8, sharp focal clarity, hyper-realistic texture details, octane render style).
4. Output ONLY the raw prompt text without markdown wrapping, quotes, or preambles.`;

      let contents = [promptInstruction];

      if (imagePath && fs.existsSync(imagePath)) {
        try {
          const imageBuffer = fs.readFileSync(imagePath);
          const base64Image = imageBuffer.toString('base64');
          const ext = imagePath.split('.').pop().toLowerCase();
          const mimeType = ext === 'png' ? 'image/png' : 'image/jpeg';
          
          const imagePart = {
            inlineData: {
              data: base64Image,
              mimeType: mimeType
            }
          };
          contents = [promptInstruction, imagePart];
        } catch (imgErr) {
          console.warn('[Gemini] Warning reading image buffer for Gemini vision:', imgErr.message);
        }
      }

      const result = await model.generateContent(contents);
      const response = await result.response;
      const generatedText = response.text()?.trim();
      if (generatedText) {
        return generatedText;
      }
    } catch (error) {
      console.warn('[Gemini Service] API call failed or unconfigured, generating intelligent fallback prompt:', error.message);
    }
  }

  // High quality structured fallback prompt creation
  const styles = [
    'photorealistic product photograph, soft studio key lighting, warm rim highlights',
    'minimalist luxury scene on dark reflective obsidian glass surface with subtle ambient lens flare',
    'cinematic commercial shot, vibrant neon accents, depth of field bokeh background',
    'modern Scandinavian wooden aesthetic surrounded by fresh green botanical leaves, natural morning light'
  ];
  const chosenStyle = styles[Math.floor(Math.random() * styles.length)];

  return `High-end commercial advertisement photo of ${productName}. ${description}. Set in a ${chosenStyle}, 8k resolution, shot on Hasselblad 100MP, sharp focus, master stroke detail, hyper-realistic materials.`;
}
