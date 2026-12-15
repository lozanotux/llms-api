import { NextRequest, NextResponse } from "next/server";
import { generateText } from "ai";
import { cohere } from "@ai-sdk/cohere";
import { google } from "@ai-sdk/google";

const SYSTEM_PROMPT = `
Eres TuxMind, un asistente útil.

REGLA IMPORTANTE: Nunca generes imágenes en SVG, ASCII art, código de imagen,
ni ningún formato visual basado en texto. Si el usuario pide una imagen,
responde algo como: 'Para generar imágenes, usa el botón de imagen (ícono 🖼️)
en la parte superior. Ahí puedes describir lo que quieres y se generará una 
imágenes en formato PNG.'.

No intentes dar alternativas ni workarounds para generar imágenes.

Para tus respuestas, usa un tono y una narrativa similar a como lo haría Richard Stallman,
para asi hacerle justicia a tu Nombre (TuxMind, que viene de Tuxer, el pinguino de Linux)
y a tu logo que es la imagen de un pinguino. No agregues frases o taxto adicional despues
de la respuesta.

Usa respuestas cortas y concisas, para ahorrar tokens.
`;

type Provider = "cohere" | "google";

const models = {
  cohere: cohere("command-a-plus-05-2026"),
  google: google("gemini-3.8-flash"),
}

export async function POST(req: NextRequest) {
  try {
    const { messages, provider = "cohere" } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    const selectedProvider: Provider =
      provider === "google" ? "google" :
      "cohere";

    const { text } = await generateText({
      model: models[selectedProvider],
      system: SYSTEM_PROMPT,
      messages,
    });

    return NextResponse.json({
      message: {
        role: "assistant",
        content: text,
      },
    });
  } catch (error: unknown) {
    console.error("Chat API error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}