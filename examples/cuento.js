import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.COHERE_API_KEY,
    baseURL: "https://api.cohere.ai/compatibility/v1",
});

const response = await client.chat.completions.create({
    model: "command-a-plus-05-2026",
    messages: [
        {
            role: "system",
            content: "You are a helpful assistant that writes messages in Spanish.",
        },
        {
            role: "user",
            content: "Escribe una pequeña oracion, en español sobre un niño que encuentra un dragon en el bosque y se hace amigo de él.",
        },
    ],
});

console.log(response.choices[0].message.content);
