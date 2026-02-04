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
  createdAt?: string;
  updatedAt?: string;
}

export const STAGES = [
  { id: 'spark' as const, label: 'Raw Sparks', color: 'amber' },
  { id: 'interview' as const, label: 'Needs Interview', color: 'purple' },
  { id: 'ready' as const, label: 'Ready to Write', color: 'blue' },
  { id: 'draft' as const, label: 'Draft', color: 'orange' },
  { id: 'published' as const, label: 'Published', color: 'green' }
];

export const DAY_THEMES = [
  { day: 'Monday', theme: 'Industry Trend', color: 'bg-blue-100 text-blue-800' },
  { day: 'Tuesday', theme: 'Tactical Tip', color: 'bg-green-100 text-green-800' },
  { day: 'Wednesday', theme: 'Story/Case Study', color: 'bg-yellow-100 text-yellow-800' },
  { day: 'Thursday', theme: 'Contrarian Take', color: 'bg-red-100 text-red-800' },
  { day: 'Friday', theme: 'Reflection/Lesson', color: 'bg-purple-100 text-purple-800' }
];
