import type { SubjectId, SubjectMeta } from '../types/course';

export const DEFAULT_SUBJECT_ID: SubjectId = 'difeq';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'difeq',
    status: 'ready',
    layout: 'tree',
    accentColor: '#0F766E',
    mark: '∫',
    title: {
      en: 'Differential Equations',
      tr: 'Diferansiyel Denklemler',
      ru: 'Дифференциальные уравнения',
    },
    subtitle: {
      en: 'Lectures 1–15 · 29 topics',
      tr: 'Ders 1–15 · 29 konu',
      ru: 'Лекции 1–15 · 29 тем',
    },
    description: {
      en: 'Interactive flowchart, solving algorithms, full theory, and worked lecture examples for an undergraduate ODE course.',
      tr: 'Lisans düzeyinde adi diferansiyel denklemler dersi için etkileşimli akış şeması, çözüm algoritmaları, detaylı teori ve çözümlü ders örnekleri.',
      ru: 'Интерактивная схема, алгоритмы решения, подробная теория и разбор лекционных примеров по курсу дифференциальных уравнений.',
    },
  },
  {
    id: 'thermodynamics',
    status: 'ready',
    layout: 'sequence',
    hasContinuation: true,
    accentColor: '#B45309',
    mark: 'ΔQ',
    title: {
      en: 'Thermodynamics',
      tr: 'Termodinamik',
      ru: 'Термодинамика',
    },
    subtitle: {
      en: 'Parts 1–6 · 26 topics',
      tr: 'Bölüm 1–6 · 26 konu',
      ru: 'Разделы 1–6 · 26 тем',
    },
    description: {
      en: 'Interactive sequential map, core laws, property relations, solving algorithms, 149 worked examples & problems, and embedded textbook property tables for Thermodynamics (Parts 1–6).',
      tr: 'Termodinamik (Bölüm 1–6) için etkileşimli sıralı şema, temel yasalar, hâl bağıntıları, çözüm algoritmaları, 149 çözümlü örnek ve problem ile kitap özellik tabloları.',
      ru: 'Интерактивная последовательная схема, основные законы, уравнения состояния, алгоритмы решения, 149 разобранных примеров и задач, а также встроенные таблицы свойств из учебника (разделы 1–6).',
    },
    searchPlaceholder: {
      en: 'Search topic, law, or formula...',
      tr: 'Konu, yasa veya formül ara...',
      ru: 'Поиск темы, закона или формулы...',
    },
    cardGeneralFormLabel: {
      en: 'Key Formula',
      tr: 'Temel Formül',
      ru: 'Основная формула',
    },
    rootSubtitle: {
      en: 'Thermodynamics I · 6 parts · 26 topics · 149 examples & problems',
      tr: 'Termodinamik I · 6 bölüm · 26 konu · 149 örnek ve problem',
      ru: 'Термодинамика I · 6 разделов · 26 тем · 149 примеров и задач',
    },
    textbookAttribution: {
      en: 'Based on "Mühendisler İçin Termodinamiğin Esasları, Vol. 1" — R. Yamankaradeniz et al.',
      tr: 'Kaynak: "Mühendisler İçin Termodinamiğin Esasları — Cilt 1", R. Yamankaradeniz ve ark.',
      ru: 'На основе учебника «Mühendisler İçin Termodinamiğin Esasları, Cilt 1» (Р. Яманкарадениз и др.)',
    },
  },
];

export const VALID_SUBJECT_IDS = new Set<SubjectId>(SUBJECTS.map((s) => s.id));

export function getSubjectById(id: SubjectId): SubjectMeta {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}
