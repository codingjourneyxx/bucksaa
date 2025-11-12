import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Using Hugging Face Inference API with a free model
    const HF_API_URL = 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2';
    
    const response = await fetch(HF_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: `You are SharkBot, a friendly and helpful AI assistant with a professional demeanor. You help users with their questions in a concise and elegant manner. Keep responses brief and to the point.\n\nUser: ${message}\nAssistant:`,
        parameters: {
          max_new_tokens: 250,
          temperature: 0.7,
          top_p: 0.95,
          return_full_text: false,
        },
      }),
    });

    if (!response.ok) {
      // If the model is loading, return a friendly message
      if (response.status === 503) {
        return NextResponse.json({
          reply: "I'm warming up my fins! 🦈 The AI model is loading. Please try again in a moment.",
        });
      }
      
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    
    // Extract the generated text
    let reply = '';
    if (Array.isArray(data) && data.length > 0) {
      reply = data[0].generated_text || "I'm having trouble understanding. Could you rephrase that?";
    } else if (data.generated_text) {
      reply = data.generated_text;
    } else {
      reply = "I'm having trouble understanding. Could you rephrase that?";
    }

    // Clean up the reply
    reply = reply.trim();

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to process message',
        reply: "Oops! I encountered rough waters. 🌊 Please try again in a moment."
      },
      { status: 500 }
    );
  }
}
