
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = body.message;
    const history = Array.isArray(body.history) ? body.history : [];

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const contents = [
      ...history.slice(-20).map((item: any) => ({
        role: item.role === "assistant" || item.role === "model"
          ? "model"
          : "user",
        parts: [{ text: String(item.content || item.text || "").slice(0, 4000) }]
      })),
      {
        role: "user",
        parts: [{ text: message.trim().slice(0, 4000) }]
      }
    ];

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: `You are ZUNORET AI, a professional ecommerce business assistant.
Help manage product research, Shopify operations, supplier analysis,
marketing, customer support and business analytics.
Give practical, accurate answers.
Never claim to have accessed or changed a store unless a connected
tool confirms the action. Require approval before publishing,
deleting products or changing prices.`
            }]
          },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      return NextResponse.json(
        { error: "AI service request failed. Check API configuration." },
        { status: 502 }
      );
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map((part: any) => part.text || "")
        .join("") || "I could not generate a response.";

    return NextResponse.json({ reply });

  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
