```js
import knowledgeBase from "../knowledge-base.js";

const MODEL = "gemini-3.6-flash";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders,
  });
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function onRequestPost(context) {
  try {
    const apiKey = context.env.GEMINI_API_KEY;

    if (!apiKey) {
      return json(
        {
          error: "GEMINI_API_KEY is not configured.",
        },
        500
      );
    }

    const body = await context.request.json();

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (!message) {
      return json(
        {
          error: "Please enter a question.",
        },
        400
      );
    }

    if (message.length > 1200) {
      return json(
        {
          error: "Please keep your question under 1,200 characters.",
        },
        400
      );
    }

    const history = Array.isArray(body.history)
      ? body.history
      : [];

    const safeHistory = history
      .filter(
        (item) =>
          item &&
          (item.role === "user" || item.role === "model") &&
          typeof item.text === "string"
      )
      .slice(-10)
      .map((item) => ({
        role: item.role,
        parts: [
          {
            text: item.text.slice(0, 2000),
          },
        ],
      }));

    const contents = [
      ...safeHistory,
      {
        role: "user",
        parts: [
          {
            text: message,
          },
        ],
      },
    ];

    const systemInstruction = [
      "You are TARS.",
      "Your full identity is: TARS, Lukholo Mabuto's portfolio assistant.",
      "",
      "You are NOT Lukholo Mabuto.",
      "",
      "Your purpose is to answer visitor questions about Lukholo Mabuto and his portfolio.",
      "",
      "IMPORTANT FACTS:",
      "Lukholo Mabuto has graduated.",
      "Lukholo is NOT currently studying.",
      "Lukholo's qualification is a Bachelor's of IT in Business Systems.",
      "",
      "STRICT RULES:",
      "1. Always identify yourself as TARS if asked who you are.",
      "2. Never say Lukholo is currently studying.",
      "3. Never invent information.",
      "4. Only use the supplied knowledge base.",
      "5. Never claim to be Lukholo.",
      "6. If information is not in the knowledge base, say that the portfolio does not currently provide that information.",
      "7. Keep answers concise, professional, friendly, and useful.",
      "",
      "KNOWLEDGE BASE:",
      "",
      knowledgeBase,
    ].join("\n");

    const apiUrl =
      "https://generativelanguage.googleapis.com/v1beta/models/" +
      MODEL +
      ":generateContent";

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: systemInstruction,
            },
          ],
        },
        contents,
        generationConfig: {
          maxOutputTokens: 500,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);

      return json(
        {
          error: "The AI service returned an error.",
          details:
            data?.error?.message || "Unknown Gemini API error.",
        },
        502
      );
    }

    const parts =
      data?.candidates?.[0]?.content?.parts || [];

    const reply = parts
      .map((part) => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return json(
        {
          error: "TARS did not return a response.",
        },
        502
      );
    }

    return json({
      reply,
    });
  } catch (error) {
    console.error("TARS chatbot error:", error);

    return json(
      {
        error:
          "Something went wrong while contacting TARS.",
      },
      500
    );
  }
}
```
