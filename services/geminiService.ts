
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from "../types";

const API_KEY = process.env.API_KEY || '';

export const generateRecipeFromIngredients = async (ingredients: string): Promise<Recipe> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a creative recipe based on these ingredients: ${ingredients}. Provide a title, description, ingredients (with amounts), instructions, difficulty, cooking time, servings, and a category.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          ingredients: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING },
                amount: { type: Type.STRING }
              },
              required: ["item", "amount"]
            }
          },
          instructions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          difficulty: { type: Type.STRING },
          cookingTime: { type: Type.STRING },
          servings: { type: Type.NUMBER },
          category: { type: Type.STRING }
        },
        required: ["title", "description", "ingredients", "instructions", "difficulty", "cookingTime", "servings", "category"]
      }
    }
  });

  const recipeData = JSON.parse(response.text);
  
  // Now generate an image for this recipe
  const imageResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `A professional food photography shot of ${recipeData.title}. High-end lighting, appetizing, rustic table setting, shallow depth of field.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "4:3"
      }
    }
  });

  let imageUrl = `https://picsum.photos/seed/${encodeURIComponent(recipeData.title)}/800/600`;
  
  for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  return {
    ...recipeData,
    id: Math.random().toString(36).substr(2, 9),
    imageUrl,
    isAiGenerated: true
  };
};

export const searchRecipesWithAI = async (query: string): Promise<string[]> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on the search query "${query}", return a list of 5-8 related food dish names or keywords that a user might be looking for. Return as a simple JSON array of strings.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    }
  });
  return JSON.parse(response.text);
};
