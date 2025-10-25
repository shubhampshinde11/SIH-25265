
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we assume the key is provided.
  console.warn("Gemini API key not found in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateMilletRecipe = async (ingredients: string): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("API Key not configured. Please set up your environment.");
  }

  const prompt = `
    You are a culinary expert specializing in millet-based cuisine ("Shree Anna").
    Generate a simple, healthy, and delicious recipe using the following ingredients: ${ingredients}.
    The user is likely a home cook, so keep the instructions clear and concise.

    Structure your response as follows:
    1.  **Recipe Title:** A catchy name for the dish.
    2.  **Description:** A brief, appealing description of the dish.
    3.  **Ingredients:** A bulleted list of all ingredients with quantities.
    4.  **Instructions:** A numbered list of step-by-step cooking instructions.
    5.  **Tip:** An optional pro-tip for the recipe.

    Ensure the output is formatted as plain text, using markdown-style headings (e.g., **Recipe Title:**) and lists.
    Do not include any preamble before the recipe itself.
    If the ingredients are nonsensical, politely state that you cannot create a recipe.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating recipe with Gemini:", error);
    return "Sorry, I couldn't generate a recipe at this time. Please try again later.";
  }
};
