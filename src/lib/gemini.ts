import { GoogleGenAI } from "@google/genai";

// Initialize the API client using the environment variable.
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn("GEMINI_API_KEY environment variable is missing.");
}
const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export async function generateMovieScript(prompt: string) {
  const model = "gemini-3.1-flash-lite-preview";
  const systemInstruction = `Você é um roteirista premiado de Hollywood. 
O usuário apresentará uma ideia de filme.
Você deve gerar o esqueleto completo de um filme de 90 minutos.
O formato DEVE ser um objeto JSON válido com a seguinte estrutura:

{
  "title": "Título sugerido",
  "logline": "Uma frase de impacto resumindo a história",
  "genres": ["Gênero 1", "Gênero 2"],
  "characters": [
    {
      "name": "Nome",
      "description": "Breve descrição",
      "role": "Protagonista/Antagonista/etc"
    }
  ],
  "acts": [
    {
      "actNumber": 1,
      "title": "Introdução",
      "duration": "30 minutos",
      "summary": "Resumo detalhado deste ato."
    },
    {
      "actNumber": 2,
      "title": "Confronto",
      "duration": "45 minutos",
      "summary": "Resumo detalhado."
    },
    {
      "actNumber": 3,
      "title": "Resolução",
      "duration": "15 minutos",
      "summary": "O clímax e conclusão."
    }
  ],
  "imagePrompts": [
    "Prompt de imagem em inglês para o pôster do filme",
    "Prompt de imagem em inglês para uma cena de ação"
  ]
}`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text?.trim() || "{}");
  } catch (err) {
    console.error("Error generating movie script:", err);
    throw err;
  }
}

export async function generateImage(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: "1K"
        }
      }
    });
    
    // Find image part
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/jpeg;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (err) {
    console.error("Error generating image:", err);
    return null;
  }
}

export async function generateMusicLyrics(prompt: string) {
  const model = "gemini-3.1-flash-lite-preview";
  const systemInstruction = `Você é um compositor e produtor musical excepcional.
O usuário apresentará um tema ou clima.
Gere uma música completa (formato JSON) baseada nisso.
O formato DEVE ser um objeto JSON com a seguinte estrutura:

{
  "title": "Título sugerido para a música",
  "genre": "Estilo musical",
  "mood": "Clima da música",
  "lyrics": [
    {
      "section": "Verse 1",
      "text": "Linha 1 da letra\\nLinha 2 da letra\\n..."
    },
    {
      "section": "Chorus",
      "text": "Refrão marcante..."
    }
  ],
  "imagePrompt": "Prompt de imagem em inglês para a capa do álbum/single."
}`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text?.trim() || "{}");
  } catch (err) {
    console.error("Error generating music:", err);
    throw err;
  }
}
