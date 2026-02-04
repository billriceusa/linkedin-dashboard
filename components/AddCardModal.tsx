'use client';

import { useState } from 'react';
import { Card as CardType, DAY_THEMES } from '@/lib/types';

interface AddCardModalProps {
  onAdd: (card: Omit<CardType, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onClose: () => void;
}

export default function AddCardModal({ onAdd, onClose }: AddCardModalProps) {
  const [title, setTitle] = useState('');
  const [dayTheme, setDayTheme] = useState('Monday');
  const [source, setSource] = useState('');
  const [myAngle, setMyAngle] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      stage: 'spark',
      dayTheme,
      source: source.trim(),
      myAngle: myAngle.trim(),
      interviewNotes: '',
      draftContent: '',
      feedback: '',
      feedbackStatus: null,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-4">New Spark</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title/Topic</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="What's the idea?"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Day Theme</label>
            <select
              value={dayTheme}
              onChange={(e) => setDayTheme(e.target.value)}
              className="w-full border rounded p-2"
            >
              {DAY_THEMES.map(d => (
                <option key={d.day} value={d.day}>{d.day} - {d.theme}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
            <input
              type="text"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="Client call, article, daily work..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">My Angle (optional)</label>
            <textarea
              value={myAngle}
              onChange={(e) => setMyAngle(e.target.value)}
              className="w-full border rounded p-2"
              rows={2}
              placeholder="What's YOUR take on this?"
            />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button onClick={onClose} className="px-4 py-2 text-gray-600 hover:text-gray-800">Cancel</button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            Add Spark
          </button>
        </div>
      </div>
    </div>
  );
}
