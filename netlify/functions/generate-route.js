import { GoogleGenAI, Type } from "@google/genai";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateWithRetry(ai, params, maxRetries = 3) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await ai.models.generateContent(params);
    } catch (error) {
      const isOverloaded =
        error.message?.includes("UNAVAILABLE") ||
        error.message?.includes("503") ||
        error.status === 503;

      if (isOverloaded && attempt < maxRetries) {
        const waitTime = 1000 * Math.pow(2, attempt); // 1s, 2s, 4s
        console.log(`Model overloaded, retrying in ${waitTime}ms (attempt ${attempt + 1}/${maxRetries})`);
        await sleep(waitTime);
        continue;
      }
      throw error;
    }
  }
}

export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { userPrompt, landmarksInfo } = await request.json();

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const response = await generateWithRetry(ai, {
      model: "gemini-3.5-flash-lite",
      contents: `Դու Երևանի տուրիստական գիդ ես։ Առկա վայրերն են՝ [${landmarksInfo}]։
      Օգտատիրոջ հարցումը՝ "${userPrompt}"։
      Ընտրիր առավել համապատասխան վայրերի ID-ները ճիշտ հերթականությամբ և գրիր կարճ, հետաքրքիր ուղեցույց հայերենով։`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            routeIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            guideMessage: { type: Type.STRING },
          },
          required: ["routeIds", "guideMessage"],
        },
      },
    });

    return new Response(response.text, {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Generate route error:", error);
    return new Response(
      JSON.stringify({
        error: "AI-ն ներկայումս ծանրաբեռնված է։ Խնդրում ենք փորձել մի քանի վայրկյան հետո։",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};

export const config = {
  path: "/api/generate-route",
};