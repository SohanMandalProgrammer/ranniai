import { GoogleGenAI, Type } from "@google/genai";
import type { BilingualRecipe } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const bilingualRecipeSchema = {
  type: Type.OBJECT,
  properties: {
    dishNameEnglish: { type: Type.STRING, description: "The English name of the dish." },
    dishNameBengali: { type: Type.STRING, description: "The Bengali name of the dish (in Bengali script)." },
    descriptionEnglish: { type: Type.STRING, description: "A short, enticing description of the dish in English." },
    descriptionBengali: { type: Type.STRING, description: "A short, enticing description of the dish in Bengali (in Bengali script)." },
    ingredientsEnglish: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of ingredients with approximate quantities for two servings, in English."
    },
    ingredientsBengali: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of ingredients with approximate quantities for two servings, in Bengali (in Bengali script)."
    },
    instructionsEnglish: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Step-by-step cooking instructions in simple, beginner-friendly English."
    },
    instructionsBengali: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Step-by-step cooking instructions in natural, authentic Bengali (in Bengali script)."
    },
    tipsEnglish: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Optional tips or variations in English."
    },
    tipsBengali: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Optional tips or variations in Bengali (in Bengali script)."
    },
  },
  required: [
    "dishNameEnglish", "dishNameBengali", "descriptionEnglish", "descriptionBengali",
    "ingredientsEnglish", "ingredientsBengali", "instructionsEnglish", "instructionsBengali",
    "tipsEnglish", "tipsBengali"
  ],
};


export async function generateRecipe(ingredients: string[]): Promise<BilingualRecipe> {
  const prompt = `You are a professional chef specializing in Indian and Bengali cuisines. A home cook has these ingredients: ${ingredients.join(', ')}.
  Your task is to:
  1. Identify a complete, delicious, and authentic dish that can be made primarily from these ingredients. You can assume common pantry staples like oil, salt, sugar, and basic spices are available.
  2. Create a full recipe for this dish.
  3. Write the entire recipe in two languages: first in simple, clear, beginner-friendly English, and then in natural, culturally authentic Bengali (using Bengali script).
  
  For both languages, you MUST provide:
  - The Dish Name.
  - A short, enticing description.
  - A list of ingredients with approximate quantities for two servings.
  - Step-by-step cooking instructions.
  - A few optional tips or variations.
  
  Ensure the Bengali version sounds like it's from a Bengali home cook. Format the response according to the provided JSON schema.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: bilingualRecipeSchema
      },
    });

    const responseText = response.text.trim();
    const recipe = JSON.parse(responseText);
    return recipe as BilingualRecipe;

  } catch (error) {
    console.error("Error generating recipe:", error);
    throw new Error("Failed to generate a recipe. The model may have returned an unexpected format.");
  }
}
