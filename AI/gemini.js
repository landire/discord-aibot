import { GoogleGenAI } from "@google/genai";
import config from "../config.json" with { type: "json" };

const ai = new GoogleGenAI({ apiKey: config.aiApiToken });

export async function getAIResponse(question) {
  try {
    const interaction = await ai.interactions.create({
      model: config.aiModel,
      input: question,
    });

    return interaction.output_text;
  } catch (error) {
    console.error(error.message);
    return error.message;
  }
}
