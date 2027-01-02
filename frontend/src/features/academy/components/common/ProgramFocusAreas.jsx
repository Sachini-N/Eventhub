import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { getProgramFocusAreas } from '../../data/defaultPrograms';
import ActivityTopics from './ActivityTopics';

export default function ProgramFocusAreas({ program }) {
  const focusAreas = getProgramFocusAreas(program);
  if (!focusAreas.length) return null;

  return (
    <div className="space-y-2">
      <p className="text-xs uppercase font-extrabold tracking-wider text-trace-royal mb-2">
        Core Focus Areas:
      </p>
      <ul className="space-y-3 text-sm text-trace-ink">
        {focusAreas.map(({ title, topics }, index) => (
          <li key={`${index}-${title}`} className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-trace-royal shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0 break-words">
              <span className="font-semibold leading-snug">{title}</span>
              <ActivityTopics topics={topics} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
