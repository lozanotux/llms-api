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
            role: "user",
            content: "Escribe una pequeña historia de 100 palabras, en español sobre un niño que encuentra un dragon en el bosque y se hace amigo de él.",
        }
    ],
    stream: true,
});

process.stdout.write("thinking ")

for await (const chunk of response) {
    if (chunk.choices[0].delta.content) {
        process.stdout.write(chunk.choices[0].delta.content);
    } else {
        process.stdout.write(".");
    }
}

console.log();