import type { CourseData, Locale, SubjectId } from '../types/course';
import { enCourseData } from './locales/en';

export { enCourseData };

export const VALID_TOPIC_IDS = new Set(enCourseData.topics.map((t) => t.id));

const subjectDataCache = new Map<string, CourseData>([['difeq:en', enCourseData]]);

function cacheKey(subjectId: SubjectId, locale: Locale): string {
  return `${subjectId}:${locale}`;
}

export function getSyncSubjectData(subjectId: SubjectId, locale: Locale): CourseData | null {
  return subjectDataCache.get(cacheKey(subjectId, locale)) ?? null;
}

export async function loadSubjectData(subjectId: SubjectId, locale: Locale): Promise<CourseData> {
  const key = cacheKey(subjectId, locale);
  const cached = subjectDataCache.get(key);
  if (cached) return cached;

  let loaded: CourseData;
  if (subjectId === 'thermodynamics') {
    if (locale === 'tr') {
      const mod = await import('./subjects/thermodynamics/locales/tr');
      loaded = mod.trThermoData;
    } else if (locale === 'ru') {
      const mod = await import('./subjects/thermodynamics/locales/ru');
      loaded = mod.ruThermoData;
    } else {
      const mod = await import('./subjects/thermodynamics/locales/en');
      loaded = mod.enThermoData;
    }
  } else if (locale === 'tr') {
    const mod = await import('./locales/tr');
    loaded = mod.trCourseData;
  } else if (locale === 'ru') {
    const mod = await import('./locales/ru');
    loaded = mod.ruCourseData;
  } else {
    loaded = enCourseData;
  }

  subjectDataCache.set(key, loaded);
  return loaded;
}

export async function loadCourseData(locale: Locale): Promise<CourseData> {
  return loadSubjectData('difeq', locale);
}
