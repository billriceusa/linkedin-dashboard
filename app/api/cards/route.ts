import { NextRequest, NextResponse } from 'next/server';
import { getCards, saveCards, addCard } from '@/lib/kv';

export async function GET() {
  try {
    const cards = await getCards();
    return NextResponse.json(cards);
  } catch (error) {
    console.error('Error fetching cards:', error);
    return NextResponse.json({ error: 'Failed to fetch cards' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newCard = await addCard(body);
    return NextResponse.json(newCard);
  } catch (error) {
    console.error('Error creating card:', error);
    return NextResponse.json({ error: 'Failed to create card' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const cards = await request.json();
    await saveCards(cards);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving cards:', error);
    return NextResponse.json({ error: 'Failed to save cards' }, { status: 500 });
  }
}
