'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, X, Edit3 } from 'lucide-react';
import { Card as CardType, STAGES, DAY_THEMES } from '@/lib/types';

interface CardProps {
  card: CardType;
  onUpdate: (id: number, updates: Partial<CardType>) => void;
  onMove: (id: number, newStage: CardType['stage']) => void;
  onDelete: (id: number) => void;
}

export default function Card({ card, onUpdate, onMove, onDelete }: CardProps) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const dayTheme = DAY_THEMES.find(d => d.day === card.dayTheme);
  const currentStageIndex = STAGES.findIndex(s => s.id === card.stage);

  const startEdit = (field: string) => {
    setEditing(field);
    setEditValue((card as any)[field] || '');
  };

  const saveEdit = () => {
    if (editing) {
      onUpdate(card.id, { [editing]: editValue });
      setEditing(null);
    }
  };

  const getFeedbackColor = () => {
    if (card.feedbackStatus === 'approved') return 'border-l-4 border-l-green-500';
    if (card.feedbackStatus === 'needs-revision') return 'border-l-4 border-l-red-500';
    if (card.feedbackStatus === 'needs-review') return 'border-l-4 border-l-amber-500';
    return '';
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm p-3 ${getFeedbackColor()}`}>
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-gray-900 text-sm flex-1">{card.title}</h4>
        <button onClick={() => setExpanded(!expanded)} className="text-gray-400 hover:text-gray-600 ml-2">
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      <div className="flex gap-1 mb-2 flex-wrap">
        {dayTheme && (
          <span className={`text-xs px-2 py-0.5 rounded-full ${dayTheme.color}`}>
            {dayTheme.day}
          </span>
        )}
        {card.source && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
            {card.source}
          </span>
        )}
      </div>

      {/* My Angle - Always visible if exists */}
      {card.myAngle && !expanded && (
        <p className="text-xs text-purple-700 bg-purple-50 p-2 rounded mt-2 italic">
          &ldquo;{card.myAngle}&rdquo;
        </p>
      )}

      {expanded && (
        <div className="mt-3 space-y-3 border-t pt-3">
          {/* My Angle */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-purple-700 uppercase tracking-wide">My Unique Angle</label>
              <button onClick={() => startEdit('myAngle')} className="text-gray-400 hover:text-purple-600">
                <Edit3 size={12} />
              </button>
            </div>
            {editing === 'myAngle' ? (
              <div>
                <textarea
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="w-full text-sm border rounded p-2 bg-purple-50"
                  rows={3}
                  placeholder="What's YOUR take? What makes this different from generic advice?"
                />
                <div className="flex gap-2 mt-1">
                  <button onClick={saveEdit} className="text-xs bg-purple-600 text-white px-2 py-1 rounded">Save</button>
                  <button onClick={() => setEditing(null)} className="text-xs text-gray-500">Cancel</button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-700 bg-purple-50 p-2 rounded">
                {card.myAngle || <span className="text-gray-400 italic">Click edit to add your unique perspective...</span>}
              </p>
            )}
          </div>

          {/* Interview Notes */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-blue-700 uppercase tracking-wide">Interview Notes</label>
              <button onClick={() => startEdit('interviewNotes')} className="text-gray-400 hover:text-blue-600">
                <Edit3 size={12} />
              </button>
            </div>
            {editing === 'interviewNotes' ? (
              <div>
                <textarea
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="w-full text-sm border rounded p-2 bg-blue-50"
                  rows={3}
                  placeholder="Key insights from discussion, specific examples, memorable phrases..."
                />
                <div className="flex gap-2 mt-1">
                  <button onClick={saveEdit} className="text-xs bg-blue-600 text-white px-2 py-1 rounded">Save</button>
                  <button onClick={() => setEditing(null)} className="text-xs text-gray-500">Cancel</button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-700 bg-blue-50 p-2 rounded">
                {card.interviewNotes || <span className="text-gray-400 italic">Notes from our discussion...</span>}
              </p>
            )}
          </div>

          {/* Draft Content (if in draft stage) */}
          {(card.stage === 'draft' || card.stage === 'published') && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-orange-700 uppercase tracking-wide">Draft</label>
                <button onClick={() => startEdit('draftContent')} className="text-gray-400 hover:text-orange-600">
                  <Edit3 size={12} />
                </button>
              </div>
              {editing === 'draftContent' ? (
                <div>
                  <textarea
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="w-full text-sm border rounded p-2 bg-orange-50 font-mono"
                    rows={8}
                  />
                  <div className="flex gap-2 mt-1">
                    <button onClick={saveEdit} className="text-xs bg-orange-600 text-white px-2 py-1 rounded">Save</button>
                    <button onClick={() => setEditing(null)} className="text-xs text-gray-500">Cancel</button>
                  </div>
                </div>
              ) : (
                <pre className="text-sm text-gray-700 bg-orange-50 p-2 rounded whitespace-pre-wrap font-sans">
                  {card.draftContent || 'No draft yet'}
                </pre>
              )}
            </div>
          )}

          {/* Feedback Section (for drafts) */}
          {card.stage === 'draft' && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-red-700 uppercase tracking-wide">Your Feedback</label>
                <button onClick={() => startEdit('feedback')} className="text-gray-400 hover:text-red-600">
                  <Edit3 size={12} />
                </button>
              </div>
              {editing === 'feedback' ? (
                <div>
                  <textarea
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="w-full text-sm border rounded p-2 bg-red-50"
                    rows={3}
                    placeholder="What's wrong? What's missing? How would YOU say this differently?"
                  />
                  <div className="flex gap-2 mt-1">
                    <button onClick={saveEdit} className="text-xs bg-red-600 text-white px-2 py-1 rounded">Save</button>
                    <button onClick={() => setEditing(null)} className="text-xs text-gray-500">Cancel</button>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-700 bg-red-50 p-2 rounded">
                  {card.feedback || <span className="text-gray-400 italic">Add your feedback on this draft...</span>}
                </p>
              )}

              {/* Feedback Status Buttons */}
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => onUpdate(card.id, { feedbackStatus: 'approved' })}
                  className={`text-xs px-3 py-1 rounded ${card.feedbackStatus === 'approved' ? 'bg-green-600 text-white' : 'bg-green-100 text-green-700'}`}
                >
                  ✓ Approved
                </button>
                <button
                  onClick={() => onUpdate(card.id, { feedbackStatus: 'needs-revision' })}
                  className={`text-xs px-3 py-1 rounded ${card.feedbackStatus === 'needs-revision' ? 'bg-red-600 text-white' : 'bg-red-100 text-red-700'}`}
                >
                  ✗ Needs Revision
                </button>
              </div>
            </div>
          )}

          {/* Move Actions */}
          <div className="flex gap-2 pt-2 border-t flex-wrap">
            {currentStageIndex > 0 && (
              <button
                onClick={() => onMove(card.id, STAGES[currentStageIndex - 1].id)}
                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded hover:bg-gray-200"
              >
                ← {STAGES[currentStageIndex - 1].label}
              </button>
            )}
            {currentStageIndex < STAGES.length - 1 && (
              <button
                onClick={() => onMove(card.id, STAGES[currentStageIndex + 1].id)}
                className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
              >
                {STAGES[currentStageIndex + 1].label} →
              </button>
            )}
            <button
              onClick={() => onDelete(card.id)}
              className="text-xs text-red-500 hover:text-red-700 ml-auto"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
