import React from 'react';
import { ArrowLeft, Clock } from 'lucide-react';
import type { Locale, SubjectMeta, UIStrings } from '../types/course';

interface SubjectPlaceholderProps {
  subject: SubjectMeta;
  locale: Locale;
  strings: UIStrings;
  onBackToDefault: () => void;
}

export const SubjectPlaceholder: React.FC<SubjectPlaceholderProps> = ({
  subject,
  locale,
  strings,
  onBackToDefault,
}) => {
  const modules = subject.plannedModules?.[locale] ?? [];

  return (
    <main
      className="placeholder-stage"
      aria-labelledby="placeholder-subject-title"
      style={{ '--subject-accent': subject.accentColor } as React.CSSProperties}
    >
      <section className="placeholder-card">
        <div className="placeholder-card__top">
          <div className="placeholder-card__mark" aria-hidden="true">
            {subject.mark}
          </div>
          <span className="placeholder-status">
            <Clock size={13} aria-hidden="true" />
            {strings.placeholderStatusBadge}
          </span>
        </div>

        <h1 id="placeholder-subject-title" className="placeholder-card__title">
          {subject.title[locale]}
        </h1>

        <p className="placeholder-card__desc">{subject.description[locale]}</p>

        {modules.length > 0 && (
          <div className="placeholder-modules">
            <h2 className="placeholder-modules__heading">{strings.placeholderPlannedHeading}</h2>
            <ol className="placeholder-modules__list">
              {modules.map((name, idx) => (
                <li key={idx} className="placeholder-modules__item">
                  <span className="placeholder-modules__num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="placeholder-modules__name">{name}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="placeholder-card__actions">
          <button
            type="button"
            className="placeholder-back-btn"
            onClick={onBackToDefault}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{strings.placeholderBackToSubject}</span>
          </button>
        </div>
      </section>
    </main>
  );
};
