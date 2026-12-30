import type { WorkedExample } from '../../../../../../types/course';

export const entropyClausiusNetExamples: WorkedExample[] = [
  {
    id: 'td-6-1',
    source: 'Раздел 6, пример 6.1 (стр. 204–206)',
    problem: '$0.6\\text{ kg}$ азота $\\text{N}_2$ ($R = 0.296$, $c_{vo} = 0.7448$, $c_{po} = 1.0416\\text{ kJ/(kg}\\cdot\\text{K)}$) при $500\\text{ kPa}$ и $400\\text{ K}$ расширяется до $V_2 = 2V_1$ и $P_2 = 203\\text{ kPa}$. Окружающая среда находится при $T_{\\text{env}} = 200^\\circ\\text{C}$ ($473.15\\text{ K}$). (а) Проверьте реализуемость при $Q_{12} = 100\\text{ kJ}$. (б) Проверьте реализуемость и обратимость и найдите $W_{12}$ при $Q_{12} = 10\\text{ kJ}$.',
    problemMath: 'm = 0.6\\text{ kg}, \\quad P_1 = 500\\text{ kPa} \\to P_2 = 203\\text{ kPa}, \\quad V_2 = 2V_1, \\quad T_{\\text{env}} = 473.15\\text{ K}',
    steps: [
      {
        title: 'Найдите $T_2$ и изменение энтропии системы $\\Delta S_{12}$',
        explanation: 'Используйте $V_1 = 0.142\\text{ m}^3$, $V_2 = 0.284\\text{ m}^3$, откуда $T_2 = 324.9\\text{ K}$. Затем примените формулу энтропии идеального газа.',
        math: '\\Delta S_{12} = 0.6\\left[1.0416\\ln 2 + 0.7448\\ln\\frac{203}{500}\\right] = +0.0305\\text{ kJ/K}',
      },
      {
        title: 'Пункт (а): $Q_{12} = 100\\text{ kJ}$',
        explanation: 'Вычислите суммарное изменение энтропии системы и окружающей среды.',
        math: '\\Delta S_{\\text{net}} = 0.0305 - \\frac{100}{473.15} = -0.1808\\text{ kJ/K} < 0 \\implies \\text{Impossible}',
      },
      {
        title: 'Пункт (б): $Q_{12} = 10\\text{ kJ}$ — проверьте необходимое и достаточное условия',
        explanation: 'Рассчитайте $\\Delta S_{\\text{net}}$ и внешнюю энтропию необратимости $\\Delta S_d$ при $T_1 = 400\\text{ K}$.',
        math: '\\Delta S_{\\text{net}} = 0.0305 - \\frac{10}{473.15} = 0.0094\\text{ kJ/K}, \\qquad \\Delta S_d = 10\\left(\\frac{1}{400} - \\frac{1}{473.15}\\right) = 0.00386\\text{ kJ/K}',
      },
      {
        title: 'Работа, совершённая в пункте (б)',
        explanation: 'Поскольку $\\Delta S_{\\text{net}} > \\Delta S_d > 0$, процесс возможен и необратим. Примените первый закон.',
        math: 'W_{12} = Q_{12} - m c_{vo}(T_2 - T_1) = 10 - 0.6(0.7448)(324.9 - 400) = 43.56\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;\\Delta S_{\\text{net}} = -0.181\\text{ kJ/K (impossible)}, \\qquad (b)\\;\\text{possible \\& irrev.},\\;W_{12} = 43.56\\text{ kJ}',
    note: 'В печатном решении есть небольшие арифметические неточности в пункте (б) ($0.0125$ вместо $0.0094\\text{ kJ/K}$ и $c_{vo} = 0.7468$), но вывод и значение работы ($\\approx 43.6\\text{ kJ}$) остаются прежними.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'] },
    ],
  },
  {
    id: 'td-6-2',
    source: 'Раздел 6, пример 6.2 (стр. 206–208)',
    problem: '$0.3\\text{ kg}$ хладагента R-12 при $200\\text{ kPa}$ и $30^\\circ\\text{C}$ изотермически сжимается до состояния сухого насыщенного пара ($x_2 = 1$). Измеренная работа сжатия составляет $15\\text{ kJ}$ ($W_{12} = -15\\text{ kJ}$), а $T_{\\text{env}} = 20^\\circ\\text{C}$ ($293.15\\text{ K}$). Определите (а) возможен ли процесс и (б) потерянную работу $W_{\\text{ky}}$.',
    problemMath: 'm = 0.3\\text{ kg}\\;(\\text{R-12}), \\quad T = 30^\\circ\\text{C} = 303.15\\text{ K}, \\quad W_{12} = -15\\text{ kJ}',
    steps: [
      {
        title: 'Параметры состояний и теплообмен по первому закону',
        explanation: 'Состояние 1: $u_1 = 188.92\\text{ kJ/kg}, s_1 = 0.7995\\text{ kJ/(kg}\\cdot\\text{K)}$. Состояние 2: $u_2 = 183.34\\text{ kJ/kg}, s_2 = 0.6899\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'Q_{12} = -15 + 0.3(183.34 - 188.92) = -16.674\\text{ kJ}',
      },
      {
        title: 'Пункт (а): суммарная и внешняя генерация энтропии',
        explanation: 'Проверьте условие $\\Delta S_{\\text{net}} > \\Delta S_d > 0$.',
        math: '\\Delta S_{\\text{net}} = 0.3(0.6899 - 0.7995) - \\frac{-16.674}{293.15} = +0.0240\\text{ kJ/K}, \\qquad \\Delta S_d = -16.674\\left(\\frac{1}{303.15} - \\frac{1}{293.15}\\right) = 0.00188\\text{ kJ/K}',
      },
      {
        title: 'Пункт (б): обратимая изотермическая работа и потерянная работа',
        explanation: 'Найдите $Q_{12,\\text{tr}} = mT(s_2 - s_1)$, затем $W_{12,\\text{tr}}$ и $W_{\\text{ky}} = W_{12,\\text{tr}} - W_{12}$.',
        math: 'Q_{12,\\text{tr}} = -9.97\\text{ kJ} \\implies W_{12,\\text{tr}} = -8.29\\text{ kJ} \\implies W_{\\text{ky}} = -8.29 - (-15) = 6.71\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;\\text{Possible \\& irreversible}\\;(\\Delta S_{\\text{net}} = 0.024\\text{ kJ/K}), \\qquad (b)\\;W_{\\text{ky}} = 6.71\\text{ kJ}',
    tableRefs: [
      { tableId: 'E10-219kPa', highlightKeys: ['30'], caption: 'Ближайшая таблица перегретого R-12 к 200 кПа (219 кПа)' },
      { tableId: 'E9', highlightKeys: ['30'] },
    ],
  },
];

export const entropyIdealGasExamples: WorkedExample[] = [
  {
    id: 'td-6-3',
    source: 'Раздел 6, пример 6.3 (стр. 212–213)',
    problem: '$1\\text{ kg}$ воздуха при $200\\text{ kPa}$ и $30^\\circ\\text{C}$ обратимо и адиабатно (изоэнтропийно) расширяется до $100\\text{ kPa}$. Найдите (б) $V_2, T_2$ и (в) работу $W_{12}$. ($R = 0.287, c_{vo} = 0.7165, k = 1.4$.)',
    problemMath: 'm = 1\\text{ kg}, \\quad P_1 = 200\\text{ kPa} \\to P_2 = 100\\text{ kPa}, \\quad T_1 = 303.15\\text{ K}, \\quad s_2 = s_1',
    steps: [
      {
        title: 'Начальный объём и конечное состояние при изоэнтропийном процессе',
        explanation: 'Примените формулы $V_2 = V_1(P_1/P_2)^{1/k}$ и $T_2 = T_1(P_2/P_1)^{(k-1)/k}$.',
        math: 'V_1 = 0.435\\text{ m}^3, \\qquad V_2 = 0.435(2)^{1/1.4} = 0.71\\text{ m}^3, \\qquad T_2 = 303.15(0.5)^{0.4/1.4} = 248.6\\text{ K}',
      },
      {
        title: 'Работа изоэнтропийного расширения',
        explanation: 'Поскольку $Q = 0$, имеем $W_{12} = -m c_{vo}(T_2 - T_1) = mR(T_2 - T_1)/(1 - k)$.',
        math: 'W_{12} = -1(0.7165)(248.6 - 303.15) = 39.1\\text{ kJ}',
      },
    ],
    answerMath: 'V_2 = 0.71\\text{ m}^3, \\qquad T_2 = 248.6\\text{ K}, \\qquad W_{12} = 39.1\\text{ kJ}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-4',
    source: 'Раздел 6, пример 6.4 (стр. 214–215)',
    problem: 'Теплоизолированный жёсткий резервуар A ($1\\text{ m}^3$, воздух при $1\\text{ MPa}, 600\\text{ K}$) подаёт воздух в диатермический цилиндр с поршнем B ($0.25\\text{ m}^3$, воздух при $0.2\\text{ MPa}, 400\\text{ K}$) до тех пор, пока $T_{A2} = 500\\text{ K}$ (в A процесс изоэнтропийный; в B поддерживаются $P = 0.2\\text{ MPa}, T = 400\\text{ K}$; $T_{\\text{env}} = 20^\\circ\\text{C}$). Найдите (а) $P_{A2}, V_{B2}$, (б) $W_{12}, Q_{12}$ и (в) $\\Delta S_T$.',
    problemMath: 'V_A = 1\\text{ m}^3\\;(1\\text{ MPa}, 600\\text{ K}) \\to 500\\text{ K}, \\qquad P_B = 0.2\\text{ MPa},\\;T_B = 400\\text{ K}',
    steps: [
      {
        title: 'Пункт (а): массы, $P_{A2}$ и $V_{B2}$',
        explanation: 'Вычислите начальные массы, примените соотношение изоэнтропы в A и перенесите $\\Delta m = 2.13\\text{ kg}$ в B.',
        math: 'm_{A1} = 5.81\\text{ kg}, \\; m_{B1} = 0.436\\text{ kg}, \\; P_{A2} = 1000\\left(\\frac{500}{600}\\right)^{3.5} = 528.3\\text{ kPa}, \\; m_{A2} = 3.68\\text{ kg}, \\; V_{B2} = 1.473\\text{ m}^3',
      },
      {
        title: 'Пункт (б): работа и теплообмен объединённой системы (A+B)',
        explanation: 'Примените $W_{12} = P_B(V_{B2} - V_{B1})$ и первый закон термодинамики.',
        math: 'W_{12} = 200(1.473 - 0.25) = 244.6\\text{ kJ}, \\qquad Q_{12} = 244.6 + \\Delta U_A + \\Delta U_B = -324.3\\text{ kJ}',
      },
      {
        title: 'Пункт (в): исправленное суммарное изменение энтропии',
        explanation: 'Поскольку $s_{A2} = s_{A1}$ и $s_{B2} = s_{B1}$, удельная энтропия меняется только у перетекающей массы $\\Delta m = 2.13\\text{ kg}$.',
        math: '\\Delta S_T = 2.13\\left[1.0035\\ln\\frac{400}{600} - 0.287\\ln\\frac{200}{1000}\\right] - \\frac{-324.3}{293.15} = +0.117 + 1.106 = +1.22\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'P_{A2} = 528.3\\text{ kPa}, \\quad V_{B2} = 1.473\\text{ m}^3, \\quad W_{12} = 244.6\\text{ kJ}, \\quad Q_{12} = -324.3\\text{ kJ}, \\quad \\Delta S_T = +1.22\\text{ kJ/K (possible)}',
    note: 'Критическая ошибка в учебнике: в печатном решении в формулу $c_{po}\\ln(v_2/v_1)$ подставлены полные объёмы $V$ вместо удельных $v$, из-за чего ошибочно получено $\\Delta S_T = -2.2\\text{ kJ/K}$. Корректный расчёт через удельную энтропию даёт $\\Delta S_T = +1.22\\text{ kJ/K} > 0$ (процесс возможен).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-5',
    source: 'Раздел 6, пример 6.5 (стр. 221–223)',
    problem: '$0.6\\text{ kg}$ азота $\\text{N}_2$ ($R = 0.2968, c_{vo} = 0.7448, k = 1.4$) при $500\\text{ kPa}$ и $400\\text{ K}$ обратимо расширяется по политропе $PV^{1.3} = C$ до $V_2 = 2V_1$. (а) Найдите $W_{12}, Q_{12}$. (б) Без вычислений сравните $W$ и определите знак $Q$ при $n = 1.6$.',
    problemMath: 'm = 0.6\\text{ kg}\\;(\\text{N}_2), \\quad P_1 = 500\\text{ kPa}, \\quad T_1 = 400\\text{ K}, \\quad V_2 = 2V_1, \\quad n = 1.3\\text{ vs }1.6',
    steps: [
      {
        title: 'Пункт (а): расширение при $n = 1.3$',
        explanation: 'Найдите $P_2 = 203\\text{ kPa}$ и $T_2 = 324.9\\text{ K}$, затем вычислите работу и теплоту.',
        math: 'W_{12} = \\frac{0.6(0.2968)(324.9 - 400)}{1 - 1.3} = 44.58\\text{ kJ}, \\qquad Q_{12} = 44.58 + 0.6(0.7448)(324.9 - 400) = 10.95\\text{ kJ}',
      },
      {
        title: 'Пункт (б): графическое сравнение по диаграммам ($n = 1.6 > k = 1.4$)',
        explanation: 'Более крутая кривая на $P$-$V$-диаграмме ограничивает меньшую площадь ($W_{n=1.6} < W_{n=1.3}$). Так как $n = 1.6 > k$, на $T$-$s$-диаграмме кривая отклоняется влево ($s_2 < s_1$), поэтому теплота отводится от газа ($Q_{n=1.6} < 0$).',
      },
    ],
    answerMath: '(a)\\;W_{12} = 44.58\\text{ kJ},\\;Q_{12} = 10.95\\text{ kJ}, \\qquad (b)\\;W_{1.6} < W_{1.3},\\;Q_{1.6} < 0',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'] },
    ],
  },
  {
    id: 'td-6-6',
    source: 'Раздел 6, пример 6.6 (стр. 223–225)',
    problem: '$0.5\\text{ kg}$ воздуха при $200\\text{ kPa}$ и $300\\text{ K}$ совершает обратимый цикл: (1–2) изоэнтропийное сжатие до $V_2 = V_1/4$; (2–3) изотермическое расширение до $P_3 = 200\\text{ kPa}$; (3–1) изобарное охлаждение обратно в состояние 1. Найдите $W, Q, \\Delta S$ для каждого процесса и термический КПД $\\eta$.',
    problemMath: 'm = 0.5\\text{ kg}, \\quad (200\\text{ kPa}, 300\\text{ K}) \\xrightarrow{s=C} V_1/4 \\xrightarrow{T=C} 200\\text{ kPa} \\xrightarrow{P=C} \\text{state }1',
    steps: [
      {
        title: 'Процесс 1–2 (изоэнтропийный)',
        explanation: '$V_1 = 0.2153\\text{ m}^3$, $V_2 = 0.0538\\text{ m}^3$, $T_2 = 300(4)^{0.4} = 522.33\\text{ K}$, $P_2 = 200(4)^{1.4} = 1392.9\\text{ kPa}$.',
        math: 'Q_{12} = 0, \\qquad W_{12} = \\frac{0.5(0.287)(522.33 - 300)}{1 - 1.4} = -79.76\\text{ kJ}, \\qquad \\Delta S_{12} = 0',
      },
      {
        title: 'Процесс 2–3 (изотермический, $T_3 = 522.33\\text{ K}$)',
        explanation: '$V_3 = 0.375\\text{ m}^3$; $\\Delta U = 0$, поэтому $Q_{23} = W_{23}$.',
        math: 'W_{23} = Q_{23} = 200(0.375)\\ln\\frac{0.375}{0.0538} = 145.62\\text{ kJ}, \\qquad \\Delta S_{23} = +0.2785\\text{ kJ/K}',
      },
      {
        title: 'Процесс 3–1 (изобарный) и КПД',
        explanation: 'Возврат в состояние 1 ($T_1 = 300\\text{ K}$). Проверьте $\\sum \\Delta S = 0$.',
        math: 'W_{31} = -31.94\\text{ kJ}, \\quad Q_{31} = -111.55\\text{ kJ}, \\quad \\Delta S_{31} = -0.2785\\text{ kJ/K}, \\quad \\eta = \\frac{34.0}{145.62} = 23.3\\%',
      },
    ],
    answerMath: 'W_{\\text{net}} \\approx 34.0\\text{ kJ}, \\qquad \\eta = 23.3\\%\\;(\\text{book: }23\\%), \\qquad \\sum \\Delta S = 0',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-7',
    source: 'Раздел 6, пример 6.7 (стр. 226–227)',
    problem: '$0.2\\text{ kg}$ воздуха при $400\\text{ kPa}$ и $30^\\circ\\text{C}$ удерживаются стопорным штифтом в адиабатном цилиндре. Штифт вынимают, и воздух необратимо расширяется против внешнего давления $P_k = 120\\text{ kPa}$. Найдите (а) $T_2, V_2$, (б) $W_{12}$ и (в) $\\Delta S_{\\text{net}}$.',
    problemMath: 'm = 0.2\\text{ kg}, \\quad P_1 = 400\\text{ kPa} \\to P_2 = P_k = 120\\text{ kPa}, \\quad Q = 0',
    steps: [
      {
        title: 'Примените первый закон с $W_{12} = P_k(V_2 - V_1)$',
        explanation: 'Найдите $V_1 = 0.0435\\text{ m}^3$ и подставьте $V_2 = mRT_2/P_2$ в уравнение $-W_{12} = m c_{vo}(T_2 - T_1)$.',
        math: '-(0.2(0.287)T_2 - 120(0.0435)) = 0.2(0.7165)(T_2 - 303.15) \\implies T_2 = 242.45\\text{ K}, \\quad V_2 = 0.1159\\text{ m}^3',
      },
      {
        title: 'Работа и суммарная генерация энтропии',
        explanation: 'Поскольку цилиндр адиабатный, $\\Delta S_{\\text{net}} = \\Delta S_{12}$.',
        math: 'W_{12} = 120(0.1159 - 0.0435) = 8.69\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = 0.2\\left[1.0035\\ln\\frac{242.45}{303.15} - 0.287\\ln\\frac{120}{400}\\right] = 0.024\\text{ kJ/K}',
      },
    ],
    answerMath: 'T_2 = 242.45\\text{ K}, \\qquad V_2 = 0.1159\\text{ m}^3, \\qquad W_{12} = 8.69\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = 0.024\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
];

export const entropyPureReversibleExamples: WorkedExample[] = [
  {
    id: 'td-6-8',
    source: 'Раздел 6, пример 6.8 (стр. 230–232)',
    problem: '$5\\text{ kg}$ насыщенной жидкой воды при $200^\\circ\\text{C}$ ($x_1 = 0$) обратимо и изотермически расширяются до $200\\text{ kPa}$. Окружающая среда имеет температуру $300^\\circ\\text{C}$ ($573.15\\text{ K}$). Найдите $Q_{12}, W_{12}$ и $\\Delta S_{\\text{net}}$.',
    problemMath: 'm = 5\\text{ kg}\\;(\\text{H}_2\\text{O}), \\quad T = 200^\\circ\\text{C}\\;(473.15\\text{ K}), \\quad x_1 = 0 \\to P_2 = 200\\text{ kPa}',
    steps: [
      {
        title: 'Снимите параметры в состояниях 1 и 2',
        explanation: 'Состояние 1 ($200^\\circ\\text{C}, x=0$): $P_1=1554.9\\text{ kPa}, h_1=852.37, s_1=2.3307, v_1=0.0011565$. Состояние 2 ($200\\text{ kPa}, 200^\\circ\\text{C}$): $h_2=2870.5, s_2=7.5072, v_2=1.0804$.',
        math: 'Q_{12} = m T (s_2 - s_1) = 5(473.15)(7.5072 - 2.3307) = 12246.3\\text{ kJ}',
      },
      {
        title: 'Работа по первому закону и суммарная энтропия',
        explanation: 'Для изотермического расширения чистого вещества сначала найдите $Q$ из $T\\Delta S$, затем вычислите $W = Q - \\Delta U$.',
        math: 'W_{12} = 12246.3 - 5[(2870.5 - 852.37) - (200\\times 1.0804 - 1554.9\\times 0.0011565)] = 3227.1\\text{ kJ}',
      },
      {
        title: 'Суммарное изменение энтропии',
        explanation: 'Учтите источник теплоты при $T_{\\text{env}} = 573.15\\text{ K}$.',
        math: '\\Delta S_{\\text{net}} = 5(7.5072 - 2.3307) - \\frac{12246.3}{573.15} = 4.515\\text{ kJ/K}',
      },
    ],
    answerMath: 'Q_{12} = 12246.3\\text{ kJ}, \\qquad W_{12} = 3227.1\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = 4.515\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['200'] },
      { tableId: 'E8.3-200kPa', highlightKeys: ['200'] },
    ],
  },
  {
    id: 'td-6-9',
    source: 'Раздел 6, пример 6.9 (стр. 232–234)',
    problem: '$10\\text{ kg}$ насыщенной жидкой воды при $400\\text{ kPa}$ ($x_1 = 0$) обратимо расширяются при постоянном давлении (1–2), а затем изоэнтропийно сжимаются до $8\\text{ MPa}, 320^\\circ\\text{C}$ (2–3). Температура источника теплоты $200^\\circ\\text{C}$ ($473\\text{ K}$). Найдите $x_2$, $W$ и $Q$ для каждого этапа и $\\Delta S_{\\text{net}}$.',
    problemMath: 'm = 10\\text{ kg}, \\quad P_1 = P_2 = 400\\text{ kPa} \\xrightarrow{s=C} (8\\text{ MPa}, 320^\\circ\\text{C})',
    steps: [
      {
        title: 'Двигайтесь назад от состояния 3 по условию $s_2 = s_3$',
        explanation: 'При $8\\text{ MPa}, 320^\\circ\\text{C}$: $h_3 = 2878.7, s_3 = 5.9519, v_3 = 0.02681$. Сопоставьте $s_2 = 5.9519$ при $400\\text{ kPa}$, чтобы получить $x_2 = 0.815$, $h_2 = 2343$, $v_2 = 0.37687$.',
        math: 'W_{12} = 10(400)(0.37687 - 0.001) = 1503.5\\text{ kJ}, \\qquad Q_{12} = 10(2343 - 604.67) = 17383.3\\text{ kJ}',
      },
      {
        title: 'Изоэнтропийное сжатие (2–3) и суммарная энтропия',
        explanation: '$Q_{23} = 0$, поэтому $W_{23} = -m(u_3 - u_2)$.',
        math: 'W_{23} = 10(2343 - 2878.7) + 10(8000)(0.02681) - 10(400)(0.37687) = -4719.7\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = 10(5.9519 - 1.7764) - \\frac{17383.3}{473} = 5.0\\text{ kJ/K}',
      },
    ],
    answerMath: 'x_2 = 0.815, \\quad W_{12} = 1503.5\\text{ kJ}, \\quad Q_{12} = 17383.3\\text{ kJ}, \\quad W_{23} = -4719.7\\text{ kJ}, \\quad \\Delta S_{\\text{net}} = 5.0\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.40 MPa'] },
      { tableId: 'E8.3-8MPa', highlightKeys: ['320'] },
    ],
  },
  {
    id: 'td-6-10',
    source: 'Раздел 6, пример 6.10 (стр. 234–236)',
    problem: '$3\\text{ kg}$ влажного пара ($100\\text{ kPa}, x_1 = 0.5$) совершают обратимый цикл: (1–2) изоэнтропийное сжатие до $400\\text{ kPa}$; (2–3) изотермическое расширение до $100\\text{ kPa}$; (3–1) изобарный отвод теплоты обратно в состояние 1. Найдите $W, Q$ для каждого участка и $\\eta$.',
    problemMath: 'm = 3\\text{ kg}, \\quad (100\\text{ kPa}, x_1=0.5) \\xrightarrow{s=C} 400\\text{ kPa} \\xrightarrow{T=C} 100\\text{ kPa} \\xrightarrow{P=C} \\text{state }1',
    steps: [
      {
        title: 'Процессы 1–2 ($s = C$) и 2–3 ($T = C$)',
        explanation: 'Состояние 1: $u_1 = 1461.71, s_1 = 4.3313$. Состояние 2 ($400\\text{ kPa}, s_2 = s_1$): $T_2 = 143.62^\\circ\\text{C}, u_2 = 1578.5$. Состояние 3 ($100\\text{ kPa}$, приближ. $140^\\circ\\text{C}$): $u_3 = 2567.5, h_3 = 2756.4, s_3 = 7.5662, v_3 = 1.889$.',
        math: 'W_{12} = -350.37\\text{ kJ}, \\quad Q_{23} = 4044.63\\text{ kJ}, \\quad W_{23} = 1077.63\\text{ kJ}',
      },
      {
        title: 'Процесс 3–1 ($P = C$) и термический КПД',
        explanation: 'Проверьте замыкание цикла $\\sum W = \\sum Q = 414.81\\text{ kJ}$.',
        math: 'W_{31} = -312.45\\text{ kJ}, \\quad Q_{31} = -3629.8\\text{ kJ}, \\quad \\eta = \\frac{414.81}{4044.63} = 10.3\\%',
      },
    ],
    answerMath: 'W_{\\text{net}} = 414.8\\text{ kJ}, \\qquad Q_{\\text{in}} = 4044.6\\text{ kJ}, \\qquad \\eta = 10.3\\%',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '0.40 MPa'] },
      { tableId: 'E8.3-100kPa', highlightKeys: ['140'] },
    ],
  },
  {
    id: 'td-6-11',
    source: 'Раздел 6, пример 6.11 (стр. 236–237)',
    problem: '$2\\text{ kg}$ сухого насыщенного водяного пара ($2\\text{ MPa}, x_1 = 1$) адиабатно и необратимо расширяются после удаления стопорного штифта против давления $P_2 = 0.2\\text{ MPa}$. Найдите конечный объём, температуру, совершённую работу и изменение энтропии.',
    problemMath: 'm = 2\\text{ kg}, \\quad P_1 = 2\\text{ MPa}\\;(x_1=1) \\xrightarrow{Q=0,\\;\\text{irrev}} P_2 = 0.2\\text{ MPa}',
    steps: [
      {
        title: 'Выразите $h_2$ из первого закона при $W_{12} = m P_2(v_2 - v_1)$',
        explanation: 'Из уравнения $-mP_2(v_2 - v_1) = m(u_2 - u_1)$ выделите $h_2 = u_2 + P_2 v_2$.',
        math: 'h_2 = h_1 - (P_1 - P_2)v_1 = 2797.2 - (2000 - 200)(0.09954) = 2618.03\\text{ kJ/kg}',
      },
      {
        title: 'Найдите степень сухости, объём, температуру, работу и $\\Delta S_{12}$',
        explanation: 'При $0.2\\text{ MPa}$: $T_d = 120.23^\\circ\\text{C}$, $x_2 = 0.9599$, $v_2 = 0.84994\\text{ m}^3/\\text{kg}$, $s_2 = 6.9024\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'V_2 = 2(0.84994) = 1.70\\text{ m}^3, \\quad W_{12} = 2(200)(0.84994 - 0.09954) = 300.2\\text{ kJ}, \\quad \\Delta S_{12} = 2(6.9024 - 6.3367) = 1.131\\text{ kJ/K}',
      },
    ],
    answerMath: 'T_2 = 120.23^\\circ\\text{C}, \\quad V_2 = 1.70\\text{ m}^3, \\quad W_{12} = 300.2\\text{ kJ}, \\quad \\Delta S_{12} = 1.131\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['2.0 MPa', '0.20 MPa'] },
    ],
  },
  {
    id: 'td-6-12',
    source: 'Раздел 6, пример 6.12 (стр. 239–241)',
    problem: 'Обратимый тепловой двигатель забирает теплоту у жёсткого резервуара B ($0.8\\text{ kg}$ воздуха, $T_{B1} = 800^\\circ\\text{C}$, $c_{vo} = 0.72314$) и передаёт теплоту цилиндру A ($2\\text{ kg}$ водяного пара, нагреваемого при $0.2\\text{ MPa}$ от $x_1 = 1$ до $160^\\circ\\text{C}$). Найдите (а) $T_{B2}$, (б) полную работу $W_T = W_m + W_p$, (в) $\\eta_m$ и (г) общий КПД $\\eta_s$.',
    problemMath: 'm_A = 2\\text{ kg}\\;(\\text{H}_2\\text{O}), \\qquad m_B = 0.8\\text{ kg}\\;(\\text{air}), \\qquad \\Delta S_A + \\Delta S_B = 0',
    steps: [
      {
        title: 'Пункт (а): примените условие обратимости $\\Delta S_A + \\Delta S_B = 0$',
        explanation: 'Пар переходит из состояния $s_{A1} = 7.1268$ в $s_{A2} = 7.3275\\text{ kJ/(kg}\\cdot\\text{K)}$. Найдите $T_{B2}$.',
        math: '2(7.3275 - 7.1268) + 0.8(0.72314)\\ln\\frac{T_{B2}}{1073.15} = 0 \\implies T_{B2} = 536.19\\text{ K}\\;(263.04^\\circ\\text{C})',
      },
      {
        title: 'Пункт (б): теплота и работы',
        explanation: 'Найдите $Q_H = -Q_B$, $Q_L = Q_A$, работу двигателя $W_m$ и работу поршня с паром $W_p$.',
        math: 'Q_H = 310.6\\text{ kJ}, \\quad Q_L = 166.8\\text{ kJ}, \\quad W_m = 143.8\\text{ kJ}, \\quad W_p = 2(200)(0.984 - 0.8854) = 39.44\\text{ kJ}, \\quad W_T = 183.3\\text{ kJ}',
      },
      {
        title: 'Пункты (в) и (г): КПД двигателя и общий КПД',
        explanation: 'Разделите полученные работы на $Q_H$.',
        math: '\\eta_m = \\frac{143.8}{310.6} = 46.3\\%, \\qquad \\eta_s = \\frac{183.3}{310.6} = 59.0\\%',
      },
    ],
    answerMath: 'T_{B2} = 536.2\\text{ K}, \\quad W_T = 183.3\\text{ kJ}, \\quad \\eta_m = 46.3\\%, \\quad \\eta_s = 59.0\\%',
    note: 'При использовании округлённых значений из учебника ($Q_H = 311.8$, $Q_L = 165.6$ при $h_{A2} = 2789.1$ вместо $2789.7$) получаются $W_T = 185.64\\text{ kJ}$, $\\eta_m = 47\\%$ и $\\eta_s = 60\\%$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'] },
      { tableId: 'E8.3-200kPa', highlightKeys: ['160'] },
    ],
  },
  {
    id: 'td-6-13',
    source: 'Раздел 6, пример 6.13 (стр. 241–242)',
    problem: 'Обратимая циклическая машина поглощает $Q_1 = 800\\text{ kJ}$ при $T_1 = 800\\text{ K}$ и $Q_2 = 1600\\text{ kJ}$ при $T_2 = 400\\text{ K}$, а также обменивается теплотой $Q_3$ с резервуаром при $T_3 = 300\\text{ K}$. Найдите $Q_3$ (величину и направление), $W_m$ и $\\eta_m$.',
    problemMath: 'Q_1 = 800\\text{ kJ}\\;(800\\text{ K}), \\quad Q_2 = 1600\\text{ kJ}\\;(400\\text{ K}), \\quad T_3 = 300\\text{ K}',
    steps: [
      {
        title: 'Запишите баланс энтропии для обратимого цикла $\\Delta S_{\\text{net}} = 0$',
        explanation: 'Теплота, покидающая горячие резервуары, уменьшает их энтропию (знак минус).',
        math: '-\\frac{800}{800} - \\frac{1600}{400} + \\frac{Q_3}{300} = 0 \\implies Q_3 = 5 \\times 300 = +1500\\text{ kJ}\\;(\\text{rejected to }300\\text{ K})',
      },
      {
        title: 'Совершённая работа и термический КПД',
        explanation: 'Просуммируйте подведённую теплоту: $Q_{\\text{in}} = Q_1 + Q_2 = 2400\\text{ kJ}$.',
        math: 'W_m = 800 + 1600 - 1500 = 900\\text{ kJ}, \\qquad \\eta_m = \\frac{900}{2400} = 0.375 = 37.5\\%',
      },
    ],
    answerMath: 'Q_3 = 1500\\text{ kJ (rejected)}, \\qquad W_m = 900\\text{ kJ}, \\qquad \\eta_m = 37.5\\%',
  },
];
