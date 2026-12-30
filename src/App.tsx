import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { enCourseData, getSyncSubjectData, loadSubjectData } from './data';
import { DEFAULT_SUBJECT_ID, getSubjectById, SUBJECTS } from './data/subjects';
import { getInitialLocale, getStrings, saveLocale } from './i18n';
import type { CourseData, Locale, SubjectId, Topic } from './types/course';
import { FlowchartCanvas, type FlowchartCanvasHandle } from './components/FlowchartCanvas';
import { TopBar } from './components/TopBar';
import { TheoryModal } from './components/TheoryModal';
import { SubjectPlaceholder } from './components/SubjectPlaceholder';

const HASH_PREFIX = '#topic/';
const DIFEQ_TOPIC_PREFIX = '#difeq/topic/';
const THERMO_HASH = '#thermodynamics';
const THERMO_TOPIC_PREFIX = '#thermodynamics/topic/';

interface RouteState {
  subjectId: SubjectId;
  topicId: string | null;
}

function readRouteFromHash(): RouteState {
  const hash = window.location.hash;
  if (hash.startsWith(THERMO_TOPIC_PREFIX)) {
    const id = decodeURIComponent(hash.slice(THERMO_TOPIC_PREFIX.length));
    return { subjectId: 'thermodynamics', topicId: id || null };
  }
  if (hash === THERMO_HASH) {
    return { subjectId: 'thermodynamics', topicId: null };
  }
  if (hash.startsWith(DIFEQ_TOPIC_PREFIX)) {
    const id = decodeURIComponent(hash.slice(DIFEQ_TOPIC_PREFIX.length));
    return { subjectId: DEFAULT_SUBJECT_ID, topicId: id || null };
  }
  if (hash.startsWith(HASH_PREFIX)) {
    const id = decodeURIComponent(hash.slice(HASH_PREFIX.length));
    return { subjectId: DEFAULT_SUBJECT_ID, topicId: id || null };
  }
  return { subjectId: DEFAULT_SUBJECT_ID, topicId: null };
}

function buildHash(subjectId: SubjectId, topicId: string | null): string {
  if (subjectId === 'thermodynamics') {
    return topicId ? `${THERMO_TOPIC_PREFIX}${encodeURIComponent(topicId)}` : THERMO_HASH;
  }
  return topicId ? `${HASH_PREFIX}${encodeURIComponent(topicId)}` : '';
}

export const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>(() => getInitialLocale());
  const strings = useMemo(() => getStrings(locale), [locale]);

  const canvasRef = useRef<FlowchartCanvasHandle>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const initialRoute = useMemo(() => readRouteFromHash(), []);
  const [subjectId, setSubjectId] = useState<SubjectId>(initialRoute.subjectId);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(initialRoute.topicId);

  const [loaded, setLoaded] = useState<{ subjectId: SubjectId; data: CourseData }>(() => {
    const cached = getSyncSubjectData(initialRoute.subjectId, locale);
    return cached
      ? { subjectId: initialRoute.subjectId, data: cached }
      : { subjectId: DEFAULT_SUBJECT_ID, data: enCourseData };
  });

  const activeSubject = useMemo(() => getSubjectById(subjectId), [subjectId]);

  const effectiveStrings = useMemo(
    () => ({
      ...strings,
      searchPlaceholder:
        activeSubject.searchPlaceholder?.[locale] ?? strings.searchPlaceholder,
      cardGeneralForm:
        activeSubject.cardGeneralFormLabel?.[locale] ?? strings.cardGeneralForm,
    }),
    [strings, activeSubject, locale],
  );

  // Persist locale, update document metadata, and lazy-load localized subject data
  useEffect(() => {
    saveLocale(locale);
    document.documentElement.lang = locale;
    document.title = `${activeSubject.title[locale]} — ${strings.pageTitleSuffix}`;

    if (activeSubject.status !== 'ready') return;

    let cancelled = false;
    loadSubjectData(subjectId, locale).then((data) => {
      if (!cancelled) {
        setLoaded({ subjectId, data });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [locale, subjectId, activeSubject, strings.pageTitleSuffix]);

  const isSubjectReady =
    activeSubject.status === 'ready' && loaded.subjectId === activeSubject.id;
  const courseData = isSubjectReady ? loaded.data : null;

  const activeTopic = useMemo(
    () =>
      courseData && activeTopicId
        ? courseData.topics.find((t) => t.id === activeTopicId) ?? null
        : null,
    [courseData, activeTopicId],
  );

  const activeBranch = useMemo(
    () =>
      courseData && activeTopic
        ? courseData.branches.find((b) => b.id === activeTopic.branchId)
        : undefined,
    [courseData, activeTopic],
  );

  const { prevTopic, nextTopic } = useMemo(() => {
    if (!courseData || !activeTopic) return { prevTopic: undefined, nextTopic: undefined };
    const idx = courseData.topics.findIndex((t) => t.id === activeTopic.id);
    return {
      prevTopic: idx > 0 ? courseData.topics[idx - 1] : undefined,
      nextTopic:
        idx >= 0 && idx < courseData.topics.length - 1 ? courseData.topics[idx + 1] : undefined,
    };
  }, [courseData, activeTopic]);

  // Sync URL hash <-> subject & modal state for deep links and browser Back button
  useEffect(() => {
    const onHashChange = () => {
      const next = readRouteFromHash();
      setSubjectId(next.subjectId);
      setActiveTopicId(next.topicId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectSubject = useCallback((nextId: SubjectId) => {
    setSubjectId(nextId);
    setActiveTopicId(null);
    const nextHash = buildHash(nextId, null);
    const nextUrl = window.location.pathname + window.location.search + nextHash;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextUrl);
    }
  }, []);

  const openTopic = useCallback(
    (topic: Topic) => {
      setActiveTopicId(topic.id);
      const nextHash = buildHash(subjectId, topic.id);
      const nextUrl = window.location.pathname + window.location.search + nextHash;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextUrl);
      }
    },
    [subjectId],
  );

  const closeTopic = useCallback(() => {
    setActiveTopicId(null);
    const nextHash = buildHash(subjectId, null);
    const nextUrl = window.location.pathname + window.location.search + nextHash;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextUrl);
    }
  }, [subjectId]);

  const handleSearchSelect = useCallback(
    (topic: Topic) => {
      canvasRef.current?.focusTopic(topic.id);
      openTopic(topic);
    },
    [openTopic],
  );

  return (
    <div className="app-shell">
      <TopBar
        locale={locale}
        onChangeLocale={setLocale}
        strings={effectiveStrings}
        subjects={SUBJECTS}
        activeSubject={activeSubject}
        onSelectSubject={handleSelectSubject}
        showSearch={activeSubject.status === 'ready'}
        topics={courseData?.topics ?? []}
        branches={courseData?.branches ?? []}
        onSelectTopic={handleSearchSelect}
        searchInputRef={searchInputRef}
      />

      {activeSubject.status === 'ready' ? (
        isSubjectReady && courseData ? (
          <>
            <FlowchartCanvas
              key={activeSubject.id}
              ref={canvasRef}
              locale={locale}
              layout={activeSubject.layout}
              hasContinuation={Boolean(activeSubject.hasContinuation)}
              subjectAccent={activeSubject.accentColor}
              subjectTitle={activeSubject.title[locale]}
              subjectSubtitle={activeSubject.rootSubtitle?.[locale]}
              textbookAttribution={activeSubject.textbookAttribution?.[locale]}
              branches={courseData.branches}
              topicsByBranch={courseData.topicsByBranch}
              strings={effectiveStrings}
              activeTopicId={activeTopicId}
              modalOpen={Boolean(activeTopic)}
              onSelectTopic={openTopic}
            />

            <TheoryModal
              locale={locale}
              onChangeLocale={setLocale}
              topic={activeTopic}
              branch={activeBranch}
              prevTopic={prevTopic}
              nextTopic={nextTopic}
              propertyTables={courseData.propertyTables}
              strings={effectiveStrings}
              onClose={closeTopic}
              onNavigate={openTopic}
            />
          </>
        ) : (
          <div
            className="canvas-stage"
            style={{ '--subject-accent': activeSubject.accentColor } as React.CSSProperties}
            aria-busy="true"
            aria-label={activeSubject.title[locale]}
          />
        )
      ) : (
        <SubjectPlaceholder
          subject={activeSubject}
          locale={locale}
          strings={effectiveStrings}
          onBackToDefault={() => handleSelectSubject(DEFAULT_SUBJECT_ID)}
        />
      )}
    </div>
  );
};

export default App;
