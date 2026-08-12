import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = body.message;

    if (!message) {
      return NextResponse.json(
        { error: "Please write a message." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "API key is missing." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
     model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction:
          "You are Shagufta Batool GPT, a helpful general AI assistant. Answer questions clearly and accurately in Urdu or English, matching the user's language. Help with education, writing, translation, daily life, technology, business ideas, and general knowledge. If you are unsure, say so. For medical, legal, or financial decisions, encourage the user to consult a qualified professional.",
      },
    });

    return NextResponse.json({
      message: response.text || "I could not create a reply.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong while contacting Gemini." },
      { status: 500 }
    );
  }
}