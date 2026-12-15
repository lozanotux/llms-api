import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.COHERE_API_KEY,
    baseURL: "https://api.cohere.ai/compatibility/v1",
    logLevel: "debug",
});

console.log(client);