'use client';

import { useState, useEffect } from 'react';
import { Lightbulb, Mic, PenTool, FileText, CheckCircle, Plus } from 'lucide-react';
import { Card as CardType, STAGES, DAY_THEMES } from '@/lib/types';
import CardComponent from '@/components/Card';
import AddCardModal from '@/components/AddCardModal';

const STAGE_ICONS = {
  spark: Lightbulb,
  interview: Mic,
  ready: PenTool,
  draft: FileText,
  published: CheckCircle
};

export default function Dashboard() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    try {
      const res = await fetch('/api/cards');
      const data = await res.json();
      setCards(data);
    } catch (error) {
      console.error('Error fetching cards:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateCard = async (id: number, updates: Partial<CardType>) => {
    // Optimistic update
    setCards(cards.map(c => c.id === id ? { ...c, ...updates } : c));

    try {
      await fetch(`/api/cards/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
    } catch (error) {
      console.error('Error updating card:', error);
      fetchCards(); // Revert on error
    }
  };

  const moveCard = async (id: number, newStage: CardType['stage']) => {
    await updateCard(id, { stage: newStage });
  };

  const deleteCard = async (id: number) => {
    setCards(cards.filter(c => c.id !== id));

    try {
      await fetch(`/api/cards/${id}`, { method: 'DELETE' });
    } catch (error) {
      console.error('Error deleting card:', error);
      fetchCards();
    }
  };

  const addCard = async (cardData: Omit<CardType, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cardData),
      });
      const newCard = await res.json();
      setCards([...cards, newCard]);
      setShowAddModal(false);
    } catch (error) {
      console.error('Error adding card:', error);
    }
  };

  const colorClasses: Record<string, string> = {
    amber: 'bg-amber-50 border-amber-200',
    purple: 'bg-purple-50 border-purple-200',
    blue: 'bg-blue-50 border-blue-200',
    orange: 'bg-orange-50 border-orange-200',
    green: 'bg-green-50 border-green-200'
  };

  // Stats
  const needsInterview = cards.filter(c => c.stage === 'interview' || (c.stage === 'spark' && !c.myAngle)).length;
  const readyToWrite = cards.filter(c => c.stage === 'ready').length;
  const needsRevision = cards.filter(c => c.feedbackStatus === 'needs-revision').length;
  const approved = cards.filter(c => c.feedbackStatus === 'approved').length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">LinkedIn Content Dashboard</h1>
          <p className="text-gray-600">Manage your content pipeline</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-purple-600">{needsInterview}</div>
            <div className="text-sm text-gray-600">Need Interview</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{readyToWrite}</div>
            <div className="text-sm text-gray-600">Ready to Write</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-red-600">{needsRevision}</div>
            <div className="text-sm text-gray-600">Needs Revision</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-green-600">{approved}</div>
            <div className="text-sm text-gray-600">Approved</div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STAGES.map(stage => {
            const StageIcon = STAGE_ICONS[stage.id];
            const stageCards = cards.filter(c => c.stage === stage.id);

            return (
              <div
                key={stage.id}
                className={`flex-1 min-w-72 rounded-lg border ${colorClasses[stage.color]} p-3`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <StageIcon size={16} className="text-gray-600" />
                    <h3 className="font-semibold text-gray-800 text-sm">{stage.label}</h3>
                    <span className="text-xs bg-white px-2 py-0.5 rounded-full text-gray-500">
                      {stageCards.length}
                    </span>
                  </div>
                  {stage.id === 'spark' && (
                    <button
                      onClick={() => setShowAddModal(true)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <Plus size={16} />
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  {stageCards.map(card => (
                    <CardComponent
                      key={card.id}
                      card={card}
                      onUpdate={updateCard}
                      onMove={moveCard}
                      onDelete={deleteCard}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Workflow Guide */}
        <div className="mt-6 bg-white rounded-lg p-4 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-2">Workflow</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p><strong>1. Raw Sparks:</strong> Capture ideas from daily work. Add your unique angle before moving forward.</p>
            <p><strong>2. Needs Interview:</strong> Topics that need discussion to uncover your specific take.</p>
            <p><strong>3. Ready to Write:</strong> Has angle + notes. Claude can draft these.</p>
            <p><strong>4. Draft:</strong> Review, add feedback, mark approved or needs revision.</p>
            <p><strong>5. Published:</strong> Posted and archived.</p>
          </div>
        </div>
      </div>

      {showAddModal && (
        <AddCardModal
          onAdd={addCard}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}
