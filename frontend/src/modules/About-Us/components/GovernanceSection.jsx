import React from 'react';
import { Linkedin } from 'lucide-react';
import { GOVERNANCE_GROUPS } from '../data/aboutData';
import { MemberAvatar } from './Visuals';

function MemberCard({ member, onSelectMember }) {
  return (
    <div
      onClick={() => onSelectMember(member)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectMember(member);
        }
      }}
      className="group bg-white rounded-xl border border-trace-line shadow-sm p-4 text-center transition-all duration-200 hover:shadow-md hover:border-trace-iris-light hover:-translate-y-0.5 cursor-pointer flex flex-col items-center justify-between"
    >
      <div className="w-full">
        <MemberAvatar
          name={member.name}
          image={member.image}
          initials={member.initials}
        />
        <h4 className="text-[13px] font-bold text-trace-ink mb-1">{member.name}</h4>
        {member.role && (
          <p className="text-[11px] text-trace-muted leading-relaxed max-w-[220px] mx-auto">
            {member.role}
          </p>
        )}
      </div>

      {member.hasLinkedIn && (
        <div className="mt-3">
          {member.linkedinUrl ? (
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${member.name} LinkedIn profile`}
              className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-trace-iris-tint text-trace-iris-hover hover:bg-trace-iris-hover hover:text-white transition-colors"
            >
              <Linkedin className="w-3 h-3" />
            </a>
          ) : (
            <span
              aria-label={`${member.name} LinkedIn profile`}
              className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-trace-iris-tint text-trace-iris-hover hover:bg-trace-iris-hover hover:text-white transition-colors"
            >
              <Linkedin className="w-3 h-3" />
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default function GovernanceSection({ onSelectMember }) {
  return (
    <section id="governance" className="bg-trace-surface py-16 sm:py-24 border-t border-trace-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-trace-royal mb-2">
            04 / LEADERSHIP &amp; PEOPLE
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-trace-ink tracking-tight">
            Our core team
          </h2>
        </div>

        {/* 4 Leadership & Team Groups */}
        <div className="space-y-11">
          {GOVERNANCE_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="text-base sm:text-lg font-bold text-trace-ink mb-5">
                {group.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {group.members.map((member) => (
                  <MemberCard
                    key={`${group.id}-${member.name}`}
                    member={{ ...member, groupTitle: group.title }}
                    onSelectMember={onSelectMember}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

