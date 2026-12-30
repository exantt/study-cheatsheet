import type { WorkedExample } from '../../../../../../types/course';

export const pureSubstancePhasesExamples: WorkedExample[] = [
  {
    id: 'td-2-2',
    source: 'Раздел 2, пример 2.2 (стр. 46)',
    problem: 'Определите фазовое состояние воды при $P = 150\\text{ kPa}$ и $T = 120^\\circ\\text{C}$.',
    problemMath: 'P = 150\\text{ kPa} = 0.15\\text{ MPa}, \\qquad T = 120^\\circ\\text{C}',
    steps: [
      {
        title: 'Найдите температуру насыщения при заданном давлении',
        explanation: 'По таблице насыщенной воды (по давлению) при $P = 0.15\\text{ MPa}$ ($150\\text{ kPa}$) считайте $T_d$.',
        math: 'T_d = 111.37^\\circ\\text{C}',
      },
      {
        title: 'Сравните $T$ с $T_d$',
        explanation: 'Если фактическая температура выше температуры кипения (насыщения) при данном давлении, вещество находится в области перегретого пара.',
        math: 'T = 120^\\circ\\text{C} > T_d = 111.37^\\circ\\text{C}',
      },
    ],
    answerMath: '\\text{Superheated vapor region}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['140 kPa', '160 kPa'], caption: 'Интервал для 150 kPa' },
    ],
  },
  {
    id: 'td-2-3',
    source: 'Раздел 2, пример 2.3 (стр. 47)',
    problem: 'Определите фазовое состояние воды при $P = 200\\text{ kPa}$ и $T = 100^\\circ\\text{C}$.',
    problemMath: 'P = 200\\text{ kPa} = 0.2\\text{ MPa}, \\qquad T = 100^\\circ\\text{C}',
    steps: [
      {
        title: 'Найдите температуру насыщения при $0.2\\text{ MPa}$',
        explanation: 'Считайте температуру кипения, соответствующую $P = 200\\text{ kPa}$, из таблицы насыщенной воды по давлению.',
        math: 'T_d = 120.23^\\circ\\text{C}',
      },
      {
        title: 'Сравните $T$ с $T_d$',
        explanation: 'Поскольку вода холоднее температуры кипения при $200\\text{ kPa}$, кипение еще не началось.',
        math: 'T = 100^\\circ\\text{C} < T_d = 120.23^\\circ\\text{C}',
      },
    ],
    answerMath: '\\text{Compressed (subcooled) liquid region}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'], caption: 'P = 200 kPa' },
    ],
  },
];

export const propertyTablesQualityExamples: WorkedExample[] = [
  {
    id: 'td-2-1',
    source: 'Раздел 2, пример 2.1 (стр. 46)',
    problem: 'Найдите полный объем $10\\text{ kg}$ влажного пара при $T = 100^\\circ\\text{C}$ и степени сухости $x = 0.3$.',
    problemMath: 'm = 10\\text{ kg}, \\qquad T = 100^\\circ\\text{C}, \\qquad x = 0.3, \\qquad V = ?',
    steps: [
      {
        title: 'Считайте удельные объемы насыщенной жидкости и пара',
        explanation: 'Из таблицы насыщенной воды по температуре при $100^\\circ\\text{C}$:',
        math: 'v_s = 0.001044\\text{ m}^3/\\text{kg}, \\qquad v_b = 1.673\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Вычислите удельный объем смеси',
        explanation: 'Примените формулу для влажного пара $v = v_s + x(v_b - v_s)$.',
        math: 'v = 0.001044 + 0.3(1.673 - 0.001044) = 0.50263\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Умножьте на полную массу',
        explanation: 'Перейдите от удельного объема к полному по формуле $V = m v$.',
        math: 'V = 10 \\times 0.50263 = 5.0263\\text{ m}^3',
      },
    ],
    answerMath: 'V = 5.0263\\text{ m}^3',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['100'], caption: 'Насыщенная вода при 100 °C' },
    ],
  },
  {
    id: 'td-2-4',
    source: 'Раздел 2, пример 2.4 (стр. 49)',
    problem: 'Найдите удельный объем воды при $P = 1\\text{ MPa}$ и (a) $T = 200^\\circ\\text{C}$, (b) $T = 270^\\circ\\text{C}$.',
    problemMath: 'P = 1\\text{ MPa}, \\qquad (a)\\;T = 200^\\circ\\text{C}, \\qquad (b)\\;T = 270^\\circ\\text{C}',
    steps: [
      {
        title: 'Определите фазовую область при $1\\text{ MPa}$',
        explanation: 'По таблице насыщенной воды по давлению при $1\\text{ MPa}$ имеем $T_d = 179.88^\\circ\\text{C}$. Обе температуры выше $T_d$, поэтому оба состояния — перегретый пар.',
        math: '200^\\circ\\text{C} > 179.88^\\circ\\text{C}, \\qquad 270^\\circ\\text{C} > 179.88^\\circ\\text{C}',
      },
      {
        title: 'Пункт (a): прямое чтение при $1\\text{ MPa}, 200^\\circ\\text{C}$',
        explanation: 'Считайте $v$ напрямую из таблицы перегретого водяного пара.',
        math: 'v = 0.2060\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Пункт (b): линейная интерполяция при $1\\text{ MPa}, 270^\\circ\\text{C}$',
        explanation: 'Проинтерполируйте между $T_1 = 250^\\circ\\text{C}$ ($v_1 = 0.2327\\text{ m}^3/\\text{kg}$) и $T_2 = 300^\\circ\\text{C}$ ($v_2 = 0.2580\\text{ m}^3/\\text{kg}$).',
        math: '\\frac{270 - 250}{300 - 250} = \\frac{v - 0.2327}{0.2580 - 0.2327} \\implies v = 0.2327 + 0.4(0.0253) = 0.2428\\text{ m}^3/\\text{kg}',
      },
    ],
    answerMath: '(a)\\;v = 0.2060\\text{ m}^3/\\text{kg}, \\qquad (b)\\;v = 0.2428\\text{ m}^3/\\text{kg}',
    note: 'В учебнике один раз встречается опечатка $T_d = 189.88^\\circ\\text{C}$, после чего указывается верное значение $179.88^\\circ\\text{C}$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.0 MPa'], caption: 'Td при 1.0 MPa' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['200', '260', '280'], caption: 'Блок перегретого пара 1.0 MPa' },
    ],
  },
  {
    id: 'td-2-5',
    source: 'Раздел 2, пример 2.5 (стр. 50)',
    problem: 'Найдите удельный объем воды при $P = 1.6\\text{ MPa}$ и $T = 300^\\circ\\text{C}$.',
    problemMath: 'P = 1.6\\text{ MPa}, \\qquad T = 300^\\circ\\text{C}, \\qquad v = ?',
    steps: [
      {
        title: 'Проверьте фазовую область',
        explanation: 'При $P = 1.6\\text{ MPa}$ температура насыщения равна $T_d = 201.37^\\circ\\text{C}$. Так как $300^\\circ\\text{C} > 201.37^\\circ\\text{C}$, вода является перегретым паром.',
        math: 'T = 300^\\circ\\text{C} > T_d = 201.37^\\circ\\text{C}',
      },
      {
        title: 'Проинтерполируйте по давлению при $300^\\circ\\text{C}$',
        explanation: 'Возьмите соседние блоки давлений в таблице перегретого пара: при $P_1 = 1\\text{ MPa}$ имеем $v_1 = 0.2580\\text{ m}^3/\\text{kg}$; при $P_2 = 2\\text{ MPa}$ — $v_2 = 0.1255\\text{ m}^3/\\text{kg}$.',
        math: '\\frac{1.6 - 1}{2 - 1} = \\frac{v - 0.2580}{0.1255 - 0.2580} \\implies v = 0.2580 - 0.6(0.1325) = 0.1785\\text{ m}^3/\\text{kg}',
      },
    ],
    answerMath: 'v = 0.1785\\text{ m}^3/\\text{kg}',
    note: 'Хотя $v$ меняется примерно как $1/P$, линейная интерполяция по давлению является стандартным учебным приближением при отсутствии более мелкого шага в таблицах.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.6 MPa'], caption: 'Td при 1.6 MPa' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['300'], caption: '1.0 MPa при 300 °C' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['300'], caption: '2.0 MPa при 300 °C' },
    ],
  },
  {
    id: 'td-2-6',
    source: 'Раздел 2, пример 2.6 (стр. 51–52)',
    problem: 'Поршневой цилиндр без трения со стопорами содержит $2\\text{ kg}$ перегретого пара при $200\\text{ kPa}$ и $300^\\circ\\text{C}$. Теплота медленно отводится: поршень опускается до упора в стопоры при $T_2 = 200^\\circ\\text{C}$, затем охлаждение продолжается при постоянном объеме до $P_3 = 100\\text{ kPa}$. Найдите (b) объем на стопорах, (c) конечную степень сухости $x_3$ и (d) конечную температуру $T_3$.',
    problemMath: 'm = 2\\text{ kg}, \\quad (200\\text{ kPa}, 300^\\circ\\text{C}) \\xrightarrow{P=C} 200^\\circ\\text{C} \\xrightarrow{V=C} 100\\text{ kPa}',
    steps: [
      {
        title: 'Состояния 1 и 2 (изобарное охлаждение)',
        explanation: 'При $P_1 = P_2 = 200\\text{ kPa}$ имеем $T_d = 120.23^\\circ\\text{C}$. Обе температуры $300^\\circ\\text{C}$ и $200^\\circ\\text{C}$ находятся в области перегретого пара. Считайте $v_1$ и $v_2$ из таблицы перегретого пара.',
        math: 'v_1 = 1.3162\\text{ m}^3/\\text{kg}, \\qquad v_2 = 1.0804\\text{ m}^3/\\text{kg}, \\qquad V_2 = m v_2 = 2(1.0804) = 2.1608\\text{ m}^3',
      },
      {
        title: 'Состояние 3 (изохорное охлаждение на стопорах)',
        explanation: 'Так как поршень лежит на стопорах, $v_3 = v_2 = 1.0804\\text{ m}^3/\\text{kg}$. Сравните с табличными значениями насыщения при $P_3 = 100\\text{ kPa}$ ($v_s = 0.0010434$, $v_b = 1.694\\text{ m}^3/\\text{kg}$).',
        math: 'v_s < v_3 < v_b \\implies \\text{Wet vapor region}',
      },
      {
        title: 'Вычислите конечную степень сухости $x_3$ и температуру $T_3$',
        explanation: 'Примените правило рычага для степени сухости. В области влажного пара $T_3$ равна температуре насыщения при $100\\text{ kPa}$.',
        math: 'x_3 = \\frac{1.0804 - 0.0010434}{1.694 - 0.0010434} = 0.6375 \\approx 0.64, \\qquad T_3 = T_{d@100\\text{ kPa}} = 99.63^\\circ\\text{C} \\approx 100^\\circ\\text{C}',
      },
    ],
    answerMath: 'v_2 = 1.0804\\text{ m}^3/\\text{kg}\\;(V_2 = 2.1608\\text{ m}^3), \\qquad x_3 = 0.64, \\qquad T_3 = 99.63^\\circ\\text{C}\\;(\\approx 100^\\circ\\text{C})',
    note: 'Учебник останавливается на удельном объеме $v_2 = 1.0804\\text{ m}^3/\\text{kg}$, не умножая его на $m = 2\\text{ kg}$, и округляет $T_{d@100\\text{ kPa}} = 99.63^\\circ\\text{C}$ до $100^\\circ\\text{C}$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '0.20 MPa'], caption: 'Насыщение при 100 kPa и 200 kPa' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['200', '300'], caption: 'Состояния 1 и 2 при 200 kPa' },
    ],
  },
];

export const idealGasProcessesExamples: WorkedExample[] = [
  {
    id: 'td-2-7',
    source: 'Раздел 2, пример 2.7 (стр. 54–55)',
    problem: 'Комната объемом $120\\text{ m}^3$ находится при $100\\text{ kPa}$ и $25^\\circ\\text{C}$. Найдите массу воздуха в комнате ($R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$).',
    problemMath: 'V = 120\\text{ m}^3, \\qquad P = 100\\text{ kPa}, \\qquad T = 25^\\circ\\text{C}',
    steps: [
      {
        title: 'Переведите температуру в кельвины',
        explanation: 'Уравнение состояния идеального газа всегда требует абсолютной температуры.',
        math: 'T = 25 + 273.15 = 298.15\\text{ K}',
      },
      {
        title: 'Выразите массу из $PV = mRT$',
        explanation: 'Поскольку $1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ}$, единицы точно сокращаются до килограммов.',
        math: 'm = \\frac{PV}{RT} = \\frac{100 \\times 120}{0.287 \\times 298.15} = 140.24\\text{ kg} \\approx 140.3\\text{ kg}',
      },
    ],
    answerMath: 'm \\approx 140.24\\text{ kg}\\;(\\text{book: }140.3\\text{ kg})',
    note: 'При использовании $T = 298\\text{ K}$ получается $140.31\\text{ kg}$, что совпадает с округлением в учебнике ($140.3\\text{ kg}$).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Газовая постоянная воздуха' },
    ],
  },
  {
    id: 'td-2-8',
    source: 'Раздел 2, пример 2.8 (стр. 56–57)',
    problem: 'Вертикальный поршневой цилиндр без трения со стопорами содержит $0.05\\text{ kg}$ воздуха при $600^\\circ\\text{C}$ и $0.2\\text{ MPa}$. Воздух медленно охлаждается, пока поршень не ляжет на стопоры при половине начального объема. Охлаждение продолжается до падения давления до $150\\text{ kPa}$. Найдите (a) температуру на стопорах и (b) конечную температуру.',
    problemMath: 'm = 0.05\\text{ kg}, \\quad P_1 = 200\\text{ kPa}, \\quad T_1 = 600^\\circ\\text{C}, \\quad V_2 = V_1/2, \\quad P_3 = 150\\text{ kPa}',
    steps: [
      {
        title: 'Переведите $T_1$ и найдите начальный объем',
        explanation: 'Используйте $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ и абсолютную температуру.',
        math: 'T_1 = 600 + 273.15 = 873.15\\text{ K}, \\qquad V_1 = \\frac{0.05 \\times 0.287 \\times 873.15}{200} = 0.0626\\text{ m}^3',
      },
      {
        title: 'Процесс 1–2 ($P = \\text{const}$): найдите $T_2$',
        explanation: 'До касания стопоров давление постоянно, поэтому $T_2/T_1 = V_2/V_1$.',
        math: 'T_2 = T_1 \\frac{V_2}{V_1} = 873.15 \\times \\frac{1}{2} = 436.58\\text{ K}\\;(163.43^\\circ\\text{C})',
      },
      {
        title: 'Процесс 2–3 ($V = \\text{const}$): найдите $T_3$',
        explanation: 'На стопорах объем фиксирован, поэтому $T_3/T_2 = P_3/P_2$ при $P_2 = P_1 = 200\\text{ kPa}$.',
        math: 'T_3 = T_2 \\frac{P_3}{P_2} = 436.58 \\times \\frac{150}{200} = 327.44\\text{ K} \\approx 327\\text{ K}\\;(54.3^\\circ\\text{C})',
      },
    ],
    answerMath: '(a)\\;T_2 = 436.58\\text{ K}, \\qquad (b)\\;T_3 = 327.4\\text{ K}\\;(\\approx 327\\text{ K})',
    note: 'В пункте (a) в скане опечатано $426.58\\text{ K}$, а в пункте (b) далее используется правильное значение $436.58\\text{ K}$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Газовая постоянная воздуха' },
    ],
  },
  {
    id: 'td-2-9',
    source: 'Раздел 2, пример 2.9 (стр. 58–59)',
    problem: 'Поршневой цилиндр содержит $0.05\\text{ m}^3$ воздуха при $100\\text{ kPa}$ и $25^\\circ\\text{C}$. После квазиравновесного процесса $PV = \\text{const}$ давление падает до $50\\text{ kPa}$. Найдите массу воздуха, конечный объем и конечную температуру.',
    problemMath: 'V_1 = 0.05\\text{ m}^3, \\quad P_1 = 100\\text{ kPa}, \\quad T_1 = 25^\\circ\\text{C}, \\quad PV = C, \\quad P_2 = 50\\text{ kPa}',
    steps: [
      {
        title: 'Вычислите массу воздуха',
        explanation: 'Используйте $T_1 = 298.15\\text{ K}$ и $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'm = \\frac{P_1 V_1}{R T_1} = \\frac{100 \\times 0.05}{0.287 \\times 298.15} = 0.0584\\text{ kg} \\approx 0.058\\text{ kg}',
      },
      {
        title: 'Найдите конечный объем',
        explanation: 'Примените закон Бойля $P_1 V_1 = P_2 V_2$.',
        math: 'V_2 = \\frac{P_1 V_1}{P_2} = \\frac{100 \\times 0.05}{50} = 0.1\\text{ m}^3',
      },
      {
        title: 'Найдите конечную температуру',
        explanation: 'Для идеального газа условие $PV = mRT = \\text{const}$ означает постоянство температуры.',
        math: 'T_2 = T_1 = 25^\\circ\\text{C}\\;(298.15\\text{ K})',
      },
    ],
    answerMath: 'm = 0.058\\text{ kg}, \\qquad V_2 = 0.1\\text{ m}^3, \\qquad T_2 = 25^\\circ\\text{C}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Газовая постоянная воздуха' },
    ],
  },
  {
    id: 'td-2-10',
    source: 'Раздел 2, пример 2.10 (стр. 60)',
    problem: 'Поршневой цилиндр без трения содержит азот ($\\text{N}_2$, $R = 0.2968\\text{ kJ/(kg}\\cdot\\text{K)}$) при $150\\text{ kPa}$, $15^\\circ\\text{C}$ и $0.2\\text{ m}^3$. Газ подвергается квазиравновесному политропическому сжатию $PV^{1.25} = \\text{const}$ до $600\\text{ kPa}$. Найдите конечный объем и температуру.',
    problemMath: 'P_1 = 150\\text{ kPa}, \\quad T_1 = 15^\\circ\\text{C}, \\quad V_1 = 0.2\\text{ m}^3, \\quad n = 1.25, \\quad P_2 = 600\\text{ kPa}',
    steps: [
      {
        title: 'Найдите массу азота',
        explanation: 'Переведите $T_1 = 15 + 273.15 = 288.15\\text{ K}$ и примените уравнение идеального газа.',
        math: 'm = \\frac{150 \\times 0.2}{0.2968 \\times 288.15} = 0.3508\\text{ kg} \\approx 0.35\\text{ kg}',
      },
      {
        title: 'Найдите конечный объем из $PV^{1.25} = \\text{const}$',
        explanation: 'Возведите отношение давлений в степень $1/n = 1/1.25 = 0.8$.',
        math: 'V_2 = V_1 \\left(\\frac{P_1}{P_2}\\right)^{1/n} = 0.2 \\left(\\frac{150}{600}\\right)^{0.8} = 0.0660\\text{ m}^3',
      },
      {
        title: 'Найдите конечную температуру',
        explanation: 'Примените политропическую связь температуры и давления.',
        math: 'T_2 = T_1 \\left(\\frac{P_2}{P_1}\\right)^{\\frac{n-1}{n}} = 288.15 \\left(\\frac{600}{150}\\right)^{0.2} = 380.22\\text{ K}',
      },
    ],
    answerMath: 'V_2 = 0.066\\text{ m}^3, \\qquad T_2 = 380.2\\text{ K}\\;(\\text{book: }381\\text{ K})',
    note: 'В учебнике в знаменателе формулы для $m$ по ошибке напечатано $R = 0.287$, однако числовой ответ вычислен с верным значением $R_{\\text{N}_2} = 0.2968\\text{ kJ/(kg}\\cdot\\text{K)}$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'], caption: 'Газовая постоянная азота' },
    ],
  },
];

export const realGasesCompressibilityExamples: WorkedExample[] = [
  {
    id: 'td-2-11',
    source: 'Раздел 2, пример 2.11 (стр. 65–66)',
    problem: 'Найдите удельный объем фреона-12 (R-12) при $P = 1\\text{ MPa}$ и $T = 50^\\circ\\text{C}$ с помощью: (a) таблиц свойств R-12, (b) уравнения идеального газа и (c) обобщенной диаграммы сжимаемости. Даны $R = 0.06876\\text{ kJ/(kg}\\cdot\\text{K)}$, $P_k = 4.158\\text{ MPa}$, $T_k = 385.15\\text{ K}$.',
    problemMath: 'P = 1\\text{ MPa}, \\qquad T = 50^\\circ\\text{C} = 323.15\\text{ K}, \\qquad v = ?',
    steps: [
      {
        title: 'Пункт (a): таблица свойств (точный эталон)',
        explanation: 'При $1\\text{ MPa}$ имеем $T_d = 41.64^\\circ\\text{C} < 50^\\circ\\text{C}$, поэтому R-12 является перегретым паром. Считайте значение прямо из таблицы перегретого R-12.',
        math: 'v_{\\text{table}} = 0.018366\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Пункт (b): приближение идеального газа и погрешность',
        explanation: 'Вычислите $v = RT/P$ и сравните с табличным значением.',
        math: 'v_{\\text{ideal}} = \\frac{0.06876 \\times 323.15}{1000} = 0.02222\\text{ m}^3/\\text{kg}, \\qquad \\text{Error} = \\frac{0.02222 - 0.018366}{0.018366} \\times 100 = 21\\%',
      },
      {
        title: 'Пункт (c): обобщенная диаграмма сжимаемости',
        explanation: 'Вычислите приведенные давление и температуру, затем считайте $z = 0.83$ по диаграмме Нельсона–Оберта.',
        math: 'P_i = \\frac{1}{4.158} = 0.24, \\qquad T_i = \\frac{323.15}{385.15} = 0.84 \\implies z = 0.83',
      },
      {
        title: 'Вычислите уточненный удельный объем и погрешность',
        explanation: 'Умножьте удельный объем идеального газа на коэффициент сжимаемости $z$.',
        math: 'v = z\\,\\frac{RT}{P} = 0.83 \\times 0.02222 = 0.01844\\text{ m}^3/\\text{kg}, \\qquad \\text{Error} = \\frac{0.01844 - 0.018366}{0.018366} \\times 100 = 0.4\\%',
      },
    ],
    answerMath: '(a)\\;0.018366\\text{ m}^3/\\text{kg}, \\qquad (b)\\;0.02222\\;(21\\%\\text{ err}), \\qquad (c)\\;0.01844\\;(0.4\\%\\text{ err})',
    note: 'Точное табличное значение для перегретого R-12 при $1\\text{ MPa}, 50^\\circ\\text{C}$ составляет $0.018366\\text{ m}^3/\\text{kg}$. Ближайший блок в справочных таблицах перегретого пара соответствует $P = 960.3\\text{ kPa}$, где при $50^\\circ\\text{C}$ указано $v = 0.0193\\text{ m}^3/\\text{kg}$.',
    tableRefs: [
      { tableId: 'E4', highlightKeys: ['Freon-12'], caption: 'Критические константы R-12' },
      { tableId: 'E5', highlightKeys: ['Freon-12'], caption: 'Газовая постоянная R-12' },
      { tableId: 'E9', highlightKeys: ['50'], caption: 'Насыщенный R-12 при 50 °C' },
      { tableId: 'E10-960.3kPa', highlightKeys: ['50'], caption: 'Ближайший блок перегретого пара (960.3 kPa)' },
    ],
  },
];
