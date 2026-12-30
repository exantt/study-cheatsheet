import type { UIStrings } from '../types/course';

function pluralExamples(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} пример`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${count} примера`;
  return `${count} примеров`;
}

export const ru: UIStrings = {
  pageTitleSuffix: 'интерактивная шпаргалка',
  appSubtitle: 'Лекции 1–15 · 29 тем',
  subjectSwitcherAria: 'Выбрать предмет',
  subjectDropdownLabel: 'Предметы',
  subjectComingSoonBadge: 'Скоро',
  placeholderStatusBadge: 'В разработке',
  placeholderPlannedHeading: 'Планируемые разделы',
  placeholderBackToSubject: 'Перейти к дифференциальным уравнениям',
  navHint: 'Колёсико / два пальца — зум · перетаскивание — навигация',
  rootNodeTitle: 'Дифференциальные уравнения',
  rootNodeSubtitle: 'Курс ДУ · 5 разделов · 29 тем · Лекции 1–15',
  searchPlaceholder: 'Поиск типа уравнения...',
  searchEmpty: 'Ничего не найдено',
  searchClearAria: 'Очистить поиск',
  cardGeneralForm: 'Общий вид',
  cardExample: 'Пример',
  cardOpenHint: 'Открыть теорию',
  zoomIn: 'Приблизить (+)',
  zoomOut: 'Отдалить (−)',
  zoomReset: 'Сбросить масштаб до 100%',
  fitToView: 'Вся схема',
  zoomControlsAria: 'Управление масштабом',
  languageLabel: 'Язык',
  modalClose: 'Закрыть',
  modalBackToMap: 'Вернуться к схеме',
  modalTocAria: 'Разделы темы',
  modalAlgorithmTitle: 'Краткий алгоритм решения',
  modalTheoryTitle: 'Полная теория',
  modalExamplesTitle: 'Разбор примеров из лекции',
  modalExamplesQuickJump: (count) => `Примеры (${count})`,
  modalExampleLabel: 'Пример',
  modalExampleOf: (shown, total) =>
    shown >= total
      ? `Все ${pluralExamples(shown)} лекции`
      : `Показан ${shown} из ${total} примеров лекции — остальные добавим позже`,
  modalMoreExamplesNote: (remaining) =>
    remaining > 0
      ? `В конспекте лекции по этой теме есть ещё примерно ${remaining} примеров — они будут добавлены в следующих обновлениях.`
      : 'Все примеры и упражнения из лекции по этой теме разобраны выше.',
  modalAnswerLabel: 'Ответ',
  modalSourceLabel: 'Источник',
  modalCollapseAll: 'Свернуть решения',
  modalExpandAll: 'Развернуть все',
  modalShowSolution: 'Показать решение',
  modalHideSolution: 'Скрыть решение',
  modalShowTables: (count) => `Таблицы (${count})`,
  modalHideTables: 'Скрыть таблицы',
  modalTablesHeading: 'Таблицы свойств из учебника',
  modalTablesHighlightNote: 'Выделены строки, используемые в задаче (показаны с ±2 смежными строками).',
  modalPrevTopic: 'Предыдущая тема',
  modalNextTopic: 'Следующая тема',
  modalTipLabel: 'Совет',
  modalWarningLabel: 'Внимание',
  branchTopicsCount: (count) => {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return `${count} тема`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${count} темы`;
    return `${count} тем`;
  },
};
