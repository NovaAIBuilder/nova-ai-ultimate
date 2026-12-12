
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3.2:3b',
        messages: [{ role: 'user', content: message }],
        stream: false,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Could not contact the AI model.' },
        { status: 500 }
      );
    }

    const data = await response.json();

    return NextResponse.json({ reply: data.message.content });
  } catch {
    return NextResponse.json(
      { error: 'Could not connect to Ollama. Is it running?' },
      { status: 500 }
    );
  }
}
