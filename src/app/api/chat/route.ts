
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;

    if (!accountId || !apiToken) {
      return NextResponse.json(
        { error: 'Cloudflare credentials are missing.' },
        { status: 500 }
      );
    }

    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/meta/llama-3.1-8b-instruct`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiToken}`,
          'Content-Type': 'application/json',
        },
       body: JSON.stringify({
  prompt: `You are NOVA, a helpful, friendly AI assistant.
Answer the user's actual question directly.
Never invent a story unless the user asks for one.
Keep answers clear and natural.

User: ${message}

NOVA:`,
  max_tokens: 300,
  temperature: 0.3,
}),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      return NextResponse.json(
        { error: 'Cloudflare AI could not answer. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      reply: data.result.response,
    });
  } catch {
    return NextResponse.json(
      { error: 'Could not connect to Cloudflare AI.' },
      { status: 500 }
    );
  }
}
