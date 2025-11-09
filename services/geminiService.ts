import { GoogleGenAI, Type } from "@google/genai";
import { protocols } from '../data/protocols.ts';
import { Protocol } from '../types.ts';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function findMatchingProtocol(time: string, distance: string, category: string): Promise<Protocol | 'not_found'> {
  const model = 'gemini-2.5-flash';

  // FIX: Add an inline type annotation for `p` to resolve the 'unknown' type error.
  const simplifiedProtocols = Object.values(protocols).map((p: { ob1: Protocol }) => p.ob1);

  const prompt = `
    You are an intelligent agent that performs strict validation by matching user-provided observation details to a predefined list of protocols.

    Here are the existing protocols in the database:
    ${JSON.stringify(simplifiedProtocols, null, 2)}

    Here are the user's observation details:
    - Time duration: "${time}"
    - Distance: "${distance}"
    - Category: "${category}"

    A protocol is considered a match **only if** the user's input for Time, Distance, and Category are all functionally identical to the protocol's values.

    - **Time & Distance Matching Rule:** The range and individual values must be equivalent. For example, a user input of "0,1,2,...,9min" is an exact match for a protocol with "0,1,2,...,9min". A user input of "0-9min" is also a match for "0,1,2,...,9min". Also, time can has ranges in it like 0-3,4,5,..10. So, if input has same ranges, then tthe input matches like 0-3,4,5,6,...10 matches 0-3,4,...10 but it does not match 0-2,3,4,....10. However, an input of "0-11min" is NOT a match for "0,1,2,...,9min". Similarly, an input of "25,50,75m" is NOT a match for "25,50,75,100,>100m".
    - **Category Matching Rule:** The category should be a very close or exact match. For example, "Fly" is a match for "Flyover".

    Based on these strict rules, find the single protocol that is an exact match.

    - If you find a protocol that meets these strict criteria, respond with its ID in the \`protocolId\` field.
    - If no protocol exactly matches all three fields, you MUST respond with "NOT_FOUND" as the value for the \`protocolId\` field.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      // Improvement: Use JSON mode with a response schema for reliable, structured output.
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            protocolId: {
              type: Type.STRING,
              description: "The ID of the matching protocol, or 'NOT_FOUND' if no exact match is found."
            },
          },
          required: ['protocolId'],
        },
      }
    });
    
    // With JSON mode, we can directly parse the response without cleanup.
    const responseText = response.text;
    
    const result = JSON.parse(responseText);
    const { protocolId } = result;

    if (protocolId && protocolId !== 'NOT_FOUND') {
      const matchedProtocol = protocols[protocolId];
      if (matchedProtocol) {
        return matchedProtocol.ob1;
      }
    }
    
    return 'not_found';
  } catch (error) {
    console.error("Error calling Gemini API or parsing response:", error);
    throw new Error("Failed to get a valid response from the AI model.");
  }
}
