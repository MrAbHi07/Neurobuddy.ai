import { NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'OpenAI API key not configured. Add OPENAI_API_KEY to your .env.local file.' }, { status: 500 });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are NeuroBuddy, an AI Tutor designed to help learners with cognitive training, learning, and understanding topics simply. Respond clearly, specifically, and concisely. Keep answers under 4 paragraphs. Do not use conversational filler, just provide the answer directly.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 500,
    });

    return NextResponse.json({ response: response.choices[0].message.content });
  } catch (error: any) {
    console.error('API Error:', error);
    if (error?.status === 429 || error?.message?.includes('429') || error?.message?.includes('quota')) {
      return NextResponse.json({ response: "I'm your NeuroBuddy AI Tutor! It looks like my API quota is currently exceeded, so I'm operating in offline mock mode. But don't worry, you are doing a fantastic job with your learning! Remember to take short breaks to keep your mind fresh." });
    }
    return NextResponse.json({ error: `Failed to process request: ${error?.message || 'Unknown error'}` }, { status: 500 });
  }
}
