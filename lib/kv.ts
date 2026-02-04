import { kv } from '@vercel/kv';

export interface Card {
  id: number;
  title: string;
  stage: 'spark' | 'interview' | 'ready' | 'draft' | 'published';
  dayTheme: string;
  source: string;
  myAngle: string;
  interviewNotes: string;
  draftContent: string;
  feedback: string;
  feedbackStatus: 'needs-review' | 'approved' | 'needs-revision' | null;
  createdAt: string;
  updatedAt: string;
}

const CARDS_KEY = 'linkedin:cards';

export async function getCards(): Promise<Card[]> {
  const cards = await kv.get<Card[]>(CARDS_KEY);
  return cards || [];
}

export async function saveCards(cards: Card[]): Promise<void> {
  await kv.set(CARDS_KEY, cards);
}

export async function addCard(card: Omit<Card, 'id' | 'createdAt' | 'updatedAt'>): Promise<Card> {
  const cards = await getCards();
  const newCard: Card = {
    ...card,
    id: Date.now(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  cards.push(newCard);
  await saveCards(cards);
  return newCard;
}

export async function updateCard(id: number, updates: Partial<Card>): Promise<Card | null> {
  const cards = await getCards();
  const index = cards.findIndex(c => c.id === id);
  if (index === -1) return null;

  cards[index] = {
    ...cards[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await saveCards(cards);
  return cards[index];
}

export async function deleteCard(id: number): Promise<boolean> {
  const cards = await getCards();
  const filtered = cards.filter(c => c.id !== id);
  if (filtered.length === cards.length) return false;
  await saveCards(filtered);
  return true;
}
