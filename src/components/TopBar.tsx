import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import type { Branch, Locale, SubjectId, SubjectMeta, Topic, UIStrings } from '../types/course';
import { LOCALES } from '../i18n';
import { RichMathText } from './MathText';

interface TopBarProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  strings: UIStrings;
  subjects: SubjectMeta[];
  activeSubject: SubjectMeta;
  onSelectSubject: (id: SubjectId) => void;
  showSearch: boolean;
  topics: Topic[];
  branches: Branch[];
  onSelectTopic: (topic: Topic) => void;
  searchInputRef: React.RefObject<HTMLInputElement>;
}

export const TopBar: React.FC<TopBarProps> = ({
  locale,
  onChangeLocale,
  strings,
  subjects,
  activeSubject,
  onSelectSubject,
  showSearch,
  topics,
  branches,
  onSelectTopic,
  searchInputRef,
}) => {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [subjectMenuOpen, setSubjectMenuOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const subjectWrapRef = useRef<HTMLDivElement>(null);

  const branchMap = useMemo(
    () => new Map(branches.map((b) => [b.id, b])),
    [branches],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter((t) => {
      const branch = branchMap.get(t.branchId);
      return (
        t.title.toLowerCase().includes(q) ||
        t.titleEn.toLowerCase().includes(q) ||
        t.shortHint.toLowerCase().includes(q) ||
        (branch?.title.toLowerCase().includes(q) ?? false) ||
        (branch?.subtitleEn.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, topics, branchMap]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchWrapRef.current && !searchWrapRef.current.contains(target)) {
        setSearchOpen(false);
      }
      if (subjectWrapRef.current && !subjectWrapRef.current.contains(target)) {
        setSubjectMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubjectMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!showSearch) {
      setSearchOpen(false);
      setQuery('');
    }
  }, [showSearch]);

  const handlePickTopic = (topic: Topic) => {
    onSelectTopic(topic);
    setSearchOpen(false);
    setQuery('');
    searchInputRef.current?.blur();
  };

  const handlePickSubject = (id: SubjectId) => {
    setSubjectMenuOpen(false);
    if (id !== activeSubject.id) {
      onSelectSubject(id);
    }
  };

  return (
    <header
      className={`topbar${showSearch ? '' : ' topbar--no-search'}`}
      role="banner"
    >
      <div className="subject-switcher" ref={subjectWrapRef}>
        <button
          type="button"
          className={`topbar__brand topbar__brand--trigger${
            subjectMenuOpen ? ' topbar__brand--open' : ''
          }`}
          style={{ '--subject-accent': activeSubject.accentColor } as React.CSSProperties}
          aria-haspopup="listbox"
          aria-expanded={subjectMenuOpen}
          aria-label={strings.subjectSwitcherAria}
          onClick={() => {
            setSubjectMenuOpen((prev) => {
              const next = !prev;
              if (next) setSearchOpen(false);
              return next;
            });
          }}
        >
          <span className="topbar__brand-mark" aria-hidden="true">
            {activeSubject.mark}
          </span>
          <span className="topbar__brand-text">
            <span className="topbar__title">{activeSubject.title[locale]}</span>
            {showSearch && <span className="topbar__hint">{strings.navHint}</span>}
          </span>
          <ChevronDown
            size={15}
            className={`topbar__chevron${subjectMenuOpen ? ' topbar__chevron--open' : ''}`}
            aria-hidden="true"
          />
        </button>

        {subjectMenuOpen && (
          <div
            className="subject-dropdown"
            role="listbox"
            aria-label={strings.subjectDropdownLabel}
          >
            <div className="subject-dropdown__label">{strings.subjectDropdownLabel}</div>
            {subjects.map((subject) => {
              const isSelected = subject.id === activeSubject.id;
              return (
                <button
                  key={subject.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`subject-dropdown__item${
                    isSelected ? ' subject-dropdown__item--active' : ''
                  }`}
                  style={{ '--item-accent': subject.accentColor } as React.CSSProperties}
                  onClick={() => handlePickSubject(subject.id)}
                >
                  <span className="subject-dropdown__mark" aria-hidden="true">
                    {subject.mark}
                  </span>
                  <span className="subject-dropdown__text">
                    <span className="subject-dropdown__title">{subject.title[locale]}</span>
                    <span className="subject-dropdown__meta">
                      {subject.status === 'coming-soon' ? (
                        <span className="subject-dropdown__pill">
                          {strings.subjectComingSoonBadge}
                        </span>
                      ) : (
                        subject.subtitle[locale]
                      )}
                    </span>
                  </span>
                  {isSelected && (
                    <Check size={15} className="subject-dropdown__check" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="topbar__actions">
        {showSearch && (
          <div className="search-box" ref={searchWrapRef}>
            <Search size={15} className="search-box__icon" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="text"
              className="search-box__input"
              value={query}
              placeholder={strings.searchPlaceholder}
              aria-label={strings.searchPlaceholder}
              onFocus={() => {
                setSearchOpen(true);
                setSubjectMenuOpen(false);
              }}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
                setSubjectMenuOpen(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setSearchOpen(false);
                  searchInputRef.current?.blur();
                }
                if (e.key === 'Enter' && filtered.length > 0) {
                  handlePickTopic(filtered[0]);
                }
              }}
            />
            {query && (
              <button
                type="button"
                className="search-box__clear"
                aria-label={strings.searchClearAria}
                onClick={() => {
                  setQuery('');
                  searchInputRef.current?.focus();
                }}
              >
                <X size={14} />
              </button>
            )}

            {searchOpen && (
              <div className="search-dropdown" role="listbox" aria-label={strings.searchPlaceholder}>
                {filtered.length === 0 ? (
                  <div className="search-dropdown__empty">{strings.searchEmpty}</div>
                ) : (
                  filtered.slice(0, 10).map((topic) => {
                    const branch = branchMap.get(topic.branchId);
                    const showSubtitle =
                      locale !== 'en' &&
                      topic.titleEn.toLowerCase() !== topic.title.toLowerCase();
                    const meta = showSubtitle
                      ? `${topic.titleEn} · ${branch?.lectureRange ?? ''}`
                      : (branch?.lectureRange ?? '');
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        className="search-dropdown__item"
                        role="option"
                        aria-selected={false}
                        onClick={() => handlePickTopic(topic)}
                      >
                        <span
                          className="search-dropdown__dot"
                          style={{ backgroundColor: branch?.accentColor ?? '#0F766E' }}
                          aria-hidden="true"
                        />
                        <span className="search-dropdown__item-text">
                          <span className="search-dropdown__item-title">
                            <RichMathText text={topic.title} />
                          </span>
                          <span className="search-dropdown__item-meta">{meta}</span>
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}

        <div
          className="lang-segmented"
          role="radiogroup"
          aria-label={strings.languageLabel}
        >
          {LOCALES.map((loc) => {
            const isActive = loc.code === locale;
            return (
              <button
                key={loc.code}
                type="button"
                role="radio"
                aria-checked={isActive}
                aria-label={loc.nativeName}
                title={loc.nativeName}
                className={`lang-segmented__btn${isActive ? ' lang-segmented__btn--active' : ''}`}
                onClick={() => {
                  if (!isActive) onChangeLocale(loc.code);
                }}
              >
                {loc.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
