import React from 'react';

export default function ActivityTopics({ topics }) {
  if (!topics?.length) return null;

  return (
    <ul className="mt-2 pl-5 list-disc space-y-1.5 text-sm leading-relaxed text-trace-copy marker:text-trace-iris">
      {topics.map((topic) => <li key={topic}>{topic}</li>)}
    </ul>
  );
}
