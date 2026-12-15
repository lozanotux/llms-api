<div align="center">
  <img src="./public/logo.png" width="120" alt="TuxMind logo">

  # TuxMind

  **Asistente multimodal con chat, generación de imágenes y voz.**

  [![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19-149ECA?logo=react)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
</div>

TuxMind reúne varios servicios de IA en una interfaz sencilla y responsiva. Permite conversar con Cohere o Gemini, generar imágenes, dictar mensajes y convertir texto en audio.

## Funciones

- 💬 Chat conversacional con Cohere o Google Gemini
- 🖼️ Generación de imágenes con Pollinations
- 🎙️ Dictado por voz con Groq Whisper
- 🔊 Conversión de texto a audio con Groq
- 📥 Descarga de imágenes y audios generados
- 🌙 Interfaz adaptable y responsive

## Requisitos

- Node.js 20 o superior
- npm
- API keys de los proveedores que quieras utilizar:
  - Cohere
  - Google Gemini
  - Pollinations
  - Groq

## Instalación

```bash
git clone https://github.com/lozanotux/llms-api.git
cd llms-api
npm install
```

Crea un archivo `.env` en la raíz del proyecto:

```env
COHERE_API_KEY=tu_api_key
POLLINATIONS_API_KEY=tu_api_key
GROQ_API_KEY=tu_api_key
GOOGLE_GENERATIVE_AI_API_KEY=tu_api_key
```

Inicia el servidor:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Uso

1. Selecciona el proveedor para el chat.
2. Escribe un mensaje o usa el botón de micrófono para dictarlo.
3. Cambia a **Imagen** para generar una imagen desde un prompt.
4. Cambia a **Texto a Audio** para crear y descargar el audio.

> El modo Google Gemini solo ofrece chat. Las funciones de imagen, audio y dictado están disponibles con el proveedor gratuito.

## Tecnologías

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Cohere API
- Google Gemini API
- Pollinations API
- Groq API

---

<div align="center">
  Creado por Juan Pablo Lozano
</div>
