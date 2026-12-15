import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.COHERE_API_KEY,
    baseURL: "https://api.cohere.ai/compatibility/v1",
});

let messages = [
    { role: "system", content: "Eres un asistente muy útil y amable" },
    { role: "user", content: "¿Cuál es la capital de Argentina?" },
];

const res1 = await client.chat.completions.create({
    model: "command-a-plus-05-2026",
    messages,
});

console.log(res1.choices[0].message.content);

messages = messages.concat([res1.choices[0].message]);
messages.push({ role: "user", content: "¿Y su población?" });

const res2 = await client.chat.completions.create({
    model: "command-a-plus-05-2026",
    messages,
});

console.log(res2.choices[0].message.content);
