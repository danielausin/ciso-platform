// FIX: Removed deprecated `Schema` type from `@google/genai` import to align with current API guidelines.
import { GoogleGenAI } from "@google/genai";
import { SERVICE_COSTS } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("API_KEY environment variable not set. AI features will not work.");
}

// FIX: Replaced deprecated `Schema` type with `any` for the schema parameter.
export const callGeminiAI = async (prompt: string, schema?: any): Promise<string> => {
    if (!API_KEY) {
        throw new Error("API_KEY is not configured.");
    }
    // Se crea aquí y no al cargar el módulo: sin clave, el resto de la app debe seguir funcionando.
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    const costsString = JSON.stringify(SERVICE_COSTS, null, 2);
    const fullPrompt = `
        Contexto de Costes de Servicios de Seguridad (Anual, a menos que se indique lo contrario):
        ${costsString}

        ---

        Petición del Usuario:
        ${prompt}
    `;

    try {
        const generationConfig = schema ? {
            responseMimeType: "application/json",
            responseSchema: schema,
        } : {};

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: fullPrompt,
            config: generationConfig,
        });

        const text = response.text;
        if (!text) {
          throw new Error("No text response from Gemini API.");
        }

        return text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get a response from the AI model.");
    }
};