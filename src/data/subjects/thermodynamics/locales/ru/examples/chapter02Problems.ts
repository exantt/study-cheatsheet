import type { WorkedExample } from '../../../../../../types/course';

export const ch2ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-2-p1',
    source: 'Раздел 2, задача 1 (стр. 67)',
    problem:
      'Заполните недостающие свойства для пяти состояний разных веществ: (1) Вода при $0.3\\text{ MPa}, 200^\\circ\\text{C}$; (2) Насыщенный водяной пар при $10^\\circ\\text{C}$; (3) Аммиак при $x = 1, -32^\\circ\\text{C}$; (4) R-12 при $0.1\\text{ MPa}, v = 0.13\\text{ m}^3/\\text{kg}$; (5) R-134a при $0.5\\text{ MPa}, 10^\\circ\\text{C}$.',
    problemMath:
      '(1)\\;\\text{H}_2\\text{O}: (0.3\\text{ MPa}, 200^\\circ\\text{C}), \\quad (2)\\;\\text{H}_2\\text{O}: (x=1, 10^\\circ\\text{C}), \\quad (3)\\;\\text{NH}_3: (x=1, -32^\\circ\\text{C})',
    steps: [
      {
        title: 'Строка 1: Вода при $0.3\\text{ MPa}$ и $200^\\circ\\text{C}$',
        explanation:
          'При $0.30\\text{ MPa}$ таблица E8.2 дает $T_d = 133.54^\\circ\\text{C} < 200^\\circ\\text{C}$, поэтому вода — **перегретый пар**. Линейно проинтерполируйте между блоками $200\\text{ kPa}$ и $400\\text{ kPa}$ при $200^\\circ\\text{C}$ (ровно середина):',
        math:
          'v = \\frac{1.0804 + 0.5343}{2} = 0.8074\\text{ m}^3/\\text{kg}, \\quad h = \\frac{2870.5 + 2860.4}{2} = 2865.5\\text{ kJ/kg}, \\quad u = 2650.6\\text{ kJ/kg}, \\quad s = 7.3390\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Строка 2: Насыщенный водяной пар при $10^\\circ\\text{C}$ ($x = 1$)',
        explanation:
          'Считайте значения напрямую из таблицы насыщенной воды по температуре (E8.1) при $T = 10^\\circ\\text{C}$.',
        math:
          'P_d = 1.227\\text{ kPa}, \\quad v_b = 106.4\\text{ m}^3/\\text{kg}, \\quad h_b = 2519.9\\text{ kJ/kg}, \\quad u_b = 2389.3\\text{ kJ/kg}, \\quad s_b = 8.9020\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Строка 3: Насыщенный пар аммиака при $-32^\\circ\\text{C}$ ($x = 1$)',
        explanation:
          'В таблице E10.1 температура $-32^\\circ\\text{C}$ лежит ровно посередине между $-34^\\circ\\text{C}$ и $-30^\\circ\\text{C}$. Усредните две строки.',
        math:
          'P_d = 108.80\\text{ kPa}, \\quad v_b = 1.0616\\text{ m}^3/\\text{kg}, \\quad h_b = 1401.6\\text{ kJ/kg}, \\quad u_b = 1287.1\\text{ kJ/kg}, \\quad s_b = 5.8160\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Строка 4: R-12 при $0.1\\text{ MPa}$ ($100\\text{ kPa}$) и $v = 0.13\\text{ m}^3/\\text{kg}$',
        explanation:
          'Интерполяция таблицы E9 между $-35^\\circ\\text{C}$ ($80.60\\text{ kPa}$) и $-30^\\circ\\text{C}$ ($100.30\\text{ kPa}$) к $P_d = 100\\text{ kPa}$ дает $T_d = -30.08^\\circ\\text{C}$, $v_s = 0.000672$, $v_b = 0.16008\\text{ m}^3/\\text{kg}$, $h_s = 172.73$, $h_b = 338.17\\text{ kJ/kg}$. Так как $v_s < 0.13 < v_b$, это **влажная смесь**.',
        math:
          'x = \\frac{0.13 - 0.000672}{0.16008 - 0.000672} = 0.8113, \\quad h = 306.95\\text{ kJ/kg}, \\quad u = h - Pv = 293.95\\text{ kJ/kg}, \\quad s = 1.4467\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Строка 5: R-134a при $0.5\\text{ MPa}$ ($500\\text{ kPa}$) и $10^\\circ\\text{C}$',
        explanation:
          'Интерполяция таблицы E11.1 между $14^\\circ\\text{C}$ ($472.3\\text{ kPa}$) и $16^\\circ\\text{C}$ ($503.7\\text{ kPa}$) дает $T_d = 15.76^\\circ\\text{C} > 10^\\circ\\text{C}$, поэтому R-134a — **сжатая жидкость**. Аппроксимируйте насыщенной жидкостью при $10^\\circ\\text{C}$ ($P_d = 414.1\\text{ kPa}$).',
        math:
          'v \\approx v_s = 0.000794\\text{ m}^3/\\text{kg}, \\quad h \\approx h_s + v_s(P - P_d) = 213.30 + 0.000794(500 - 414.1) = 213.37\\text{ kJ/kg}',
      },
    ],
    answerMath:
      '(1)\\;0.8074\\text{ m}^3/\\text{kg}\\;(\\text{sup}),\\;(2)\\;1.227\\text{ kPa},\\;106.4\\text{ m}^3/\\text{kg},\\;(3)\\;108.80\\text{ kPa},\\;1.0616\\text{ m}^3/\\text{kg},\\;(4)\\;-30.08^\\circ\\text{C},\\;x=0.811,\\;(5)\\;\\text{comp. liq},\\;v\\approx 0.000794\\text{ m}^3/\\text{kg}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.30 MPa'], caption: 'Вода Td при 0.30 MPa' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['200'], caption: 'Вода при 200 kPa, 200 °C' },
      { tableId: 'E8.3-400kPa', highlightKeys: ['200'], caption: 'Вода при 400 kPa, 200 °C' },
      { tableId: 'E8.1', highlightKeys: ['10'], caption: 'Насыщенная вода при 10 °C' },
      { tableId: 'E10.1', highlightKeys: ['-34', '-30'], caption: 'Интервал аммиака для -32 °C' },
      { tableId: 'E9', highlightKeys: ['-35', '-30'], caption: 'Интервал R-12 для 100 kPa' },
      { tableId: 'E11.1', highlightKeys: ['10.00', '14.00', '16.00'], caption: 'R-134a при 10 °C и 500 kPa' },
    ],
  },
  {
    id: 'td-2-p2',
    source: 'Раздел 2, задача 2 (стр. 67)',
    problem:
      'Найдите требуемое свойство воды: (a) $T$ при $P = 1.0\\text{ MPa}$ и $v = 0.0010335\\text{ m}^3/\\text{kg}$; (b) $v$ при $T = 220^\\circ\\text{C}$ и $P = 1.5\\text{ MPa}$; (c) $T$ при $P = 1.4\\text{ MPa}$ и $v = 0.2390\\text{ m}^3/\\text{kg}$.',
    problemMath:
      '(a)\\;(1.0\\text{ MPa}, 0.0010335) \\to T, \\quad (b)\\;(220^\\circ\\text{C}, 1.5\\text{ MPa}) \\to v, \\quad (c)\\;(1.4\\text{ MPa}, 0.2390) \\to T',
    steps: [
      {
        title: 'Пункт (a): $P = 1.0\\text{ MPa}$, $v = 0.0010335\\text{ m}^3/\\text{kg}$',
        explanation:
          'При $1.0\\text{ MPa}$ таблица E8.2 дает $v_s = 0.0011274\\text{ m}^3/\\text{kg} > 0.0010335$, поэтому вода — **сжатая жидкость**. Проинтерполируйте строки сжатой жидкости в таблице E8.3-1MPa между $80^\\circ\\text{C}$ ($0.001029$) и $100^\\circ\\text{C}$ ($0.001043$).',
        math:
          'T = 80 + \\frac{0.0010335 - 0.001029}{0.001043 - 0.001029}(100 - 80) = 86.43^\\circ\\text{C}',
      },
      {
        title: 'Пункт (b): $T = 220^\\circ\\text{C}$, $P = 1.5\\text{ MPa}$',
        explanation:
          'При $220^\\circ\\text{C}$ таблица E8.1 дает $P_d = 2319.8\\text{ kPa} > 1500\\text{ kPa}$, поэтому вода — **перегретый пар**. Линейно проинтерполируйте между $1.0\\text{ MPa}$ ($v = 0.2169$) и $2.0\\text{ MPa}$ ($v = 0.1021$) при $220^\\circ\\text{C}$.',
        math:
          'v = \\frac{0.2169 + 0.1021}{2} = 0.1595\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Пункт (c): $P = 1.4\\text{ MPa}$, $v = 0.2390\\text{ m}^3/\\text{kg}$',
        explanation:
          'При $1.4\\text{ MPa}$ таблица E8.2 дает $v_b = 0.1407\\text{ m}^3/\\text{kg} < 0.2390$, поэтому вода — **перегретый пар**. Интерполяция по давлению между $1.0\\text{ MPa}$ и $2.0\\text{ MPa}$ ($f = 0.4$): при $380^\\circ\\text{C}$ имеем $v = 0.2969 + 0.4(0.1461 - 0.2969) = 0.23658$; при $400^\\circ\\text{C}$ — $v = 0.3065 + 0.4(0.1511 - 0.3065) = 0.24434$.',
        math:
          'T = 380 + \\frac{0.2390 - 0.23658}{0.24434 - 0.23658}(400 - 380) = 386.24^\\circ\\text{C}',
      },
    ],
    answerMath:
      '(a)\\;T = 86.43^\\circ\\text{C}, \\qquad (b)\\;v = 0.1595\\text{ m}^3/\\text{kg}, \\qquad (c)\\;T = 386.24^\\circ\\text{C}',
    note: 'В пункте (a) приближение по насыщенной жидкости $v_s(T)$ в таблице E8.1 между $86^\\circ\\text{C}$ ($0.0010333$) и $88^\\circ\\text{C}$ ($0.0010347$) дает $T = 86.29^\\circ\\text{C}$ — практически то же самое.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.0 MPa', '1.4 MPa'], caption: 'Насыщение при 1.0 и 1.4 MPa' },
      { tableId: 'E8.1', highlightKeys: ['220'], caption: 'Pd при 220 °C' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['80', '100', '220', '380', '400'], caption: 'Таблица 1.0 MPa' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['220', '380', '400'], caption: 'Таблица 2.0 MPa' },
    ],
  },
  {
    id: 'td-2-p3',
    source: 'Раздел 2, задача 3 (стр. 67)',
    problem:
      'Для воды найдите недостающие данные или фазовую область: (a) $6\\text{ kPa}, v = 20\\text{ m}^3/\\text{kg} \\to T, x$; (b) $150^\\circ\\text{C}, 1\\text{ MPa} \\to v$; (c) $300^\\circ\\text{C}, x = 0.1 \\to P, v$; (d) $5\\text{ bar}, 200^\\circ\\text{C} \\to$ фаза; (e) $v = 0.8\\text{ m}^3/\\text{kg}, x = 0.9 \\to P, T$.',
    problemMath:
      '\\text{Five independent water states (Tables E8.1, E8.2, E8.3)}',
    steps: [
      {
        title: 'Пункт (a): $P = 6\\text{ kPa}$, $v = 20\\text{ m}^3/\\text{kg}$',
        explanation:
          'По таблице E8.2 при $6\\text{ kPa}$: $T_d = 36.18^\\circ\\text{C}$, $v_s = 0.0010064$, $v_b = 23.74\\text{ m}^3/\\text{kg}$. Так как $v_s < 20 < v_b$, вода — **влажная смесь**.',
        math:
          'T = 36.18^\\circ\\text{C}, \\qquad x = \\frac{20 - 0.0010064}{23.74 - 0.0010064} = 0.8425',
      },
      {
        title: 'Пункт (b): $T = 150^\\circ\\text{C}$, $P = 1\\text{ MPa}$',
        explanation:
          'При $1.0\\text{ MPa}$ имеем $T_d = 179.88^\\circ\\text{C} > 150^\\circ\\text{C}$ (**сжатая жидкость**). Середина между $140^\\circ\\text{C}$ ($0.001080$) и $160^\\circ\\text{C}$ ($0.001102$) в таблице E8.3-1MPa:',
        math: 'v = \\frac{0.001080 + 0.001102}{2} = 0.001091\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Пункт (c): $T = 300^\\circ\\text{C}$, $x = 0.1$',
        explanation:
          'По таблице E8.1 при $300^\\circ\\text{C}$: $P_d = 8592.7\\text{ kPa}$, $v_s = 0.0014041$, $v_b = 0.02165\\text{ m}^3/\\text{kg}$.',
        math: 'P = 8592.7\\text{ kPa}, \\qquad v = 0.0014041 + 0.1(0.02165 - 0.0014041) = 0.003429\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Пункт (d): $P = 5\\text{ bar} = 0.5\\text{ MPa}$, $T = 200^\\circ\\text{C}$',
        explanation:
          'Таблица E8.2 при $0.5\\text{ MPa}$ дает $T_d = 151.84^\\circ\\text{C}$. Так как $200^\\circ\\text{C} > 151.84^\\circ\\text{C}$, вода — **перегретый пар** (таблица E8.3-500kPa дает $v = 0.4250\\text{ m}^3/\\text{kg}$).',
        math: 'T = 200^\\circ\\text{C} > T_d = 151.84^\\circ\\text{C} \\implies \\text{Superheated vapor}',
      },
      {
        title: 'Пункт (e): $v = 0.8\\text{ m}^3/\\text{kg}$, $x = 0.9$',
        explanation:
          'Вычислите $v(x = 0.9) = v_s + 0.9(v_b - v_s)$ по таблице E8.2: при $180\\text{ kPa}$ имеем $v = 0.87959$; при $0.20\\text{ MPa}$ ($200\\text{ kPa}$) — $v = 0.79697$. Линейно проинтерполируйте к $v = 0.8$.',
        math: 'P = 199.27\\text{ kPa}, \\qquad T = 120.11^\\circ\\text{C}',
      },
    ],
    answerMath:
      '(a)\\;36.18^\\circ\\text{C},\\;x=0.8425,\\;(b)\\;0.001091\\text{ m}^3/\\text{kg},\\;(c)\\;8592.7\\text{ kPa},\\;0.003429,\\;(d)\\;\\text{sup. vapor},\\;(e)\\;199.27\\text{ kPa},\\;120.11^\\circ\\text{C}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['6 kPa', '180 kPa', '0.20 MPa', '0.5 MPa'], caption: 'Строки насыщенной воды по давлению' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['140', '160'], caption: 'Сжатая жидкость при 1 MPa' },
      { tableId: 'E8.1', highlightKeys: ['300'], caption: 'Насыщенная вода при 300 °C' },
      { tableId: 'E8.3-500kPa', highlightKeys: ['200'], caption: 'Проверка перегрева при 5 bar' },
    ],
  },
  {
    id: 'td-2-p4',
    source: 'Раздел 2, задача 4 (стр. 68)',
    problem:
      'Заполните таблицу из 6 строк: (1) Вода ($160^\\circ\\text{C}, h = 1682\\text{ kJ/kg}$); (2) Вода ($110^\\circ\\text{C}, 600\\text{ kPa}$); (3) R-12 ($320\\text{ kPa}, x = 1$); (4) R-12 ($4^\\circ\\text{C}, x = 0.27$); (5) Аммиак ($30^\\circ\\text{C}, v = 0.30\\text{ m}^3/\\text{kg}$); (6) R-134a ($5^\\circ\\text{C}, 2000\\text{ kPa}$).',
    problemMath: '\\text{Six states across H}_2\\text{O, R-12, NH}_3,\\text{ and R-134a}',
    steps: [
      {
        title: 'Строка 1: Вода при $160^\\circ\\text{C}$ и $h = 1682\\text{ kJ/kg}$',
        explanation:
          'Таблица E8.1 при $160^\\circ\\text{C}$ дает $P_d = 618.1\\text{ kPa}$, $h_s = 675.47$, $h_b = 2756.7\\text{ kJ/kg}$, $v_s = 0.0011022$, $v_b = 0.3068\\text{ m}^3/\\text{kg}$. Влажная смесь:',
        math: 'x = \\frac{1682 - 675.47}{2756.7 - 675.47} = 0.4836, \\qquad v = 0.0011022 + 0.4836(0.3068 - 0.0011022) = 0.1489\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Строка 2: Вода при $110^\\circ\\text{C}$ и $600\\text{ kPa}$',
        explanation:
          'При $0.6\\text{ MPa}$ имеем $T_d = 158.84^\\circ\\text{C} > 110^\\circ\\text{C}$ (**сжатая жидкость**). Интерполяция таблицы E8.3-600kPa между $100^\\circ\\text{C}$ и $120^\\circ\\text{C}$ дает:',
        math: 'v = 0.001053\\text{ m}^3/\\text{kg}, \\qquad h = 461.70\\text{ kJ/kg}',
      },
      {
        title: 'Строка 3: R-12 при $320\\text{ kPa}$ и $x = 1$',
        explanation:
          'Проинтерполируйте таблицу E9 между $0^\\circ\\text{C}$ ($308.40\\text{ kPa}$) и $2^\\circ\\text{C}$ ($329.20\\text{ kPa}$):',
        math: 'T = 1.12^\\circ\\text{C}, \\qquad v_b = 0.05357\\text{ m}^3/\\text{kg}, \\qquad h_b = 352.00\\text{ kJ/kg}',
      },
      {
        title: 'Строка 4: R-12 при $4^\\circ\\text{C}$ и $x = 0.27$',
        explanation:
          'Считайте таблицу E9 напрямую при $4^\\circ\\text{C}$ ($P_d = 351.10\\text{ kPa}$, $v_s = 0.000723$, $v_b = 0.04899$, $h_s = 203.70$, $h_b = 353.20$).',
        math: 'P = 351.10\\text{ kPa}, \\qquad v = 0.01376\\text{ m}^3/\\text{kg}, \\qquad h = 244.06\\text{ kJ/kg}',
      },
      {
        title: 'Строка 5: Аммиак при $30^\\circ\\text{C}$ и $v = 0.30\\text{ m}^3/\\text{kg}$',
        explanation:
          'Таблица E10.1 при $30^\\circ\\text{C}$ дает $v_b = 0.1106\\text{ m}^3/\\text{kg} < 0.30$, поэтому $\\text{NH}_3$ — **перегретый пар**. Проинтерполируйте между таблицами E10.2-400kPa ($v = 0.3556, h = 1521.3$) и E10.2-500kPa ($v = 0.2813, h = 1515.0$) при $30^\\circ\\text{C}$.',
        math: 'P = 474.83\\text{ kPa}, \\qquad h = 1516.59\\text{ kJ/kg}',
      },
      {
        title: 'Строка 6: R-134a при $5^\\circ\\text{C}$ и $2000\\text{ kPa}$',
        explanation:
          'Интерполяция таблицы E11.1 между $4^\\circ\\text{C}$ и $6^\\circ\\text{C}$ дает $P_d = 349.40\\text{ kPa} < 2000\\text{ kPa}$ (**сжатая жидкость**). Аппроксимируйте насыщенной жидкостью при $5^\\circ\\text{C}$ ($v_s = 0.000783$, $h_s = 206.65\\text{ kJ/kg}$).',
        math: 'v \\approx 0.000783\\text{ m}^3/\\text{kg}, \\qquad h \\approx 206.65 + 0.000783(2000 - 349.40) = 207.94\\text{ kJ/kg}',
      },
    ],
    answerMath:
      '(1)\\;x=0.484,\\;v=0.1489,\\;(2)\\;v=0.001053,\\;h=461.70,\\;(3)\\;1.12^\\circ\\text{C},\\;0.05357,\\;(4)\\;351.1\\text{ kPa},\\;0.01376,\\;(5)\\;474.83\\text{ kPa},\\;1516.59,\\;(6)\\;\\text{comp. liq},\\;h\\approx 207.94',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['160', '110'], caption: 'Вода при 110 и 160 °C' },
      { tableId: 'E8.3-600kPa', highlightKeys: ['100', '120'], caption: 'Сжатая жидкость воды при 600 kPa' },
      { tableId: 'E9', highlightKeys: ['0', '2', '4'], caption: 'Строки насыщенного R-12' },
      { tableId: 'E10.1', highlightKeys: ['30'], caption: 'Насыщенный NH3 при 30 °C' },
      { tableId: 'E10.2-400kPa', highlightKeys: ['30'], caption: 'Перегретый NH3 при 400 kPa' },
      { tableId: 'E10.2-500kPa', highlightKeys: ['30'], caption: 'Перегретый NH3 при 500 kPa' },
      { tableId: 'E11.1', highlightKeys: ['4.00', '6.00'], caption: 'Интервал R-134a для 5 °C' },
    ],
  },
  {
    id: 'td-2-p5',
    source: 'Раздел 2, задача 5 (стр. 68)',
    problem:
      'Заполните таблицу из 4 строк для воды: (1) $400\\text{ kPa}, u = 1450\\text{ kJ/kg}$; (2) $220^\\circ\\text{C}, x = 1.0$; (3) $950\\text{ kPa}$, насыщенная жидкость; (4) $500^\\circ\\text{C}, v = 0.130\\text{ m}^3/\\text{kg}$.',
    problemMath: '\\text{Water states: } u = h - Pv \\text{ verification included}',
    steps: [
      {
        title: 'Строка 1: $P = 400\\text{ kPa}$, $u = 1450\\text{ kJ/kg}$',
        explanation:
          'Таблица E8.2 при $0.40\\text{ MPa}$ дает $T_d = 143.62^\\circ\\text{C}$, $v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$, $h_s = 604.67$, $h_b = 2737.6\\text{ kJ/kg}$. Проверка: $u_s = h_s - Pv_s = 604.24$ и $u_b = h_b - Pv_b = 2552.72\\text{ kJ/kg}$ (совпадает с таблицей). Так как $u_s < 1450 < u_b$, это влажная смесь:',
        math: 'x = \\frac{1450 - 604.24}{2552.72 - 604.24} = 0.4341, \\qquad v = 0.2012\\text{ m}^3/\\text{kg}, \\qquad h = 1530.49\\text{ kJ/kg}',
      },
      {
        title: 'Строка 2: $T = 220^\\circ\\text{C}$, $x = 1.0$',
        explanation: 'Считайте значения напрямую из таблицы E8.1 при $220^\\circ\\text{C}$:',
        math: 'P_d = 2319.8\\text{ kPa}, \\quad v_b = 0.08604\\text{ m}^3/\\text{kg}, \\quad h_b = 2799.9\\text{ kJ/kg}, \\quad u_b = 2600.3\\text{ kJ/kg}, \\quad s_b = 6.2817\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Строка 3: $P = 950\\text{ kPa}$, насыщенная жидкость ($x = 0$)',
        explanation:
          'Усредните строки таблицы E8.2 при $0.9\\text{ MPa}$ и $1.0\\text{ MPa}$:',
        math: 'T_d = 177.62^\\circ\\text{C}, \\quad v_s = 0.0011243\\text{ m}^3/\\text{kg}, \\quad h_s = 752.62\\text{ kJ/kg}, \\quad u_s = h_s - Pv_s = 751.56\\text{ kJ/kg}',
      },
      {
        title: 'Строка 4: $T = 500^\\circ\\text{C}$, $v = 0.130\\text{ m}^3/\\text{kg}$',
        explanation:
          'При $500^\\circ\\text{C}$ (перегретый пар) значение $v = 0.130$ лежит между $2.0\\text{ MPa}$ ($v = 0.1756, u = 3116.10, h = 3467.3$) и $4.0\\text{ MPa}$ ($v = 0.08634, u = 3099.64, h = 3445.0$). Линейно проинтерполируйте:',
        math: 'P = 3.022\\text{ MPa}, \\qquad u = 3107.69\\text{ kJ/kg}, \\qquad h = 3455.91\\text{ kJ/kg}',
      },
    ],
    answerMath:
      '(1)\\;143.62^\\circ\\text{C},\\;x=0.434,\\;h=1530.5,\\;(2)\\;2319.8\\text{ kPa},\\;0.08604,\\;(3)\\;177.62^\\circ\\text{C},\\;752.62,\\;(4)\\;3.022\\text{ MPa},\\;3455.9',
    note: 'Всегда проверяйте $u_s = h_s - P v_s$ при работе с таблицей E8.2: в нескольких строках низкого давления есть опечатка в столбце $u_s$, тогда как при $0.40\\text{ MPa}$, $0.9\\text{ MPa}$ и $1.0\\text{ MPa}$ значения точны.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.40 MPa', '0.9 MPa', '1.0 MPa'], caption: 'Вода при 0.4, 0.9, 1.0 MPa' },
      { tableId: 'E8.1', highlightKeys: ['220'], caption: 'Вода при 220 °C' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['500'], caption: 'Вода при 2 MPa, 500 °C' },
      { tableId: 'E8.3-4MPa', highlightKeys: ['500'], caption: 'Вода при 4 MPa, 500 °C' },
    ],
  },
  {
    id: 'td-2-p6',
    source: 'Раздел 2, задача 6 (стр. 68)',
    problem:
      'Определите фазу и ключевые свойства для пяти состояний: (1) Вода ($0.6\\text{ MPa}, 400^\\circ\\text{C}$); (2) Вода (насыщенный пар, $40^\\circ\\text{C}$); (3) Аммиак ($-22^\\circ\\text{C}, v = 0.8\\text{ m}^3/\\text{kg}$); (4) R-12 ($0.4\\text{ MPa}, v = 0.2\\text{ m}^3/\\text{kg}$); (5) R-134a (насыщенная жидкость, $2\\text{ MPa}$).',
    problemMath: '\\text{Five states across H}_2\\text{O, NH}_3,\\text{ R-12, and R-134a}',
    steps: [
      {
        title: 'Строка 1: Вода при $0.6\\text{ MPa}$ и $400^\\circ\\text{C}$',
        explanation:
          'Так как $T_d = 158.84^\\circ\\text{C} < 400^\\circ\\text{C}$, вода — **перегретый пар**. Считайте таблицу E8.3-600kPa при $400^\\circ\\text{C}$:',
        math: 'v = 0.5136\\text{ m}^3/\\text{kg}, \\quad h = 3270.6\\text{ kJ/kg}, \\quad u = 2962.44\\text{ kJ/kg}, \\quad s = 7.7090\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Строка 2: Насыщенный водяной пар при $40^\\circ\\text{C}$',
        explanation: 'Считайте таблицу E8.1 при $40^\\circ\\text{C}$ ($x = 1$):',
        math: 'P_d = 7.375\\text{ kPa}, \\quad v_b = 19.55\\text{ m}^3/\\text{kg}, \\quad h_b = 2574.4\\text{ kJ/kg}, \\quad u_b = 2430.2\\text{ kJ/kg}, \\quad s_b = 8.2583\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Строка 3: Аммиак при $-22^\\circ\\text{C}$ и $v = 0.8\\text{ m}^3/\\text{kg}$',
        explanation:
          'Таблица E10.1 при $-22^\\circ\\text{C}$ дает $P_d = 173.93\\text{ kPa}$ и $v_b = 0.6783\\text{ m}^3/\\text{kg}$. Поскольку $0.8 > v_b$, $\\text{NH}_3$ — **перегретый пар** (ниже минимального давления $300\\text{ kPa}$ в таблице E10.2). Оценка по модели идеального газа ($R = 0.48819\\text{ kJ/(kg}\\cdot\\text{K)}$):',
        math: 'P \\approx \\frac{RT}{v} = \\frac{0.48819 \\times 251.15}{0.8} = 153.3\\text{ kPa} < P_d = 173.93\\text{ kPa}',
      },
      {
        title: 'Строка 4: R-12 при $0.4\\text{ MPa}$ ($400\\text{ kPa}$) и $v = 0.2\\text{ m}^3/\\text{kg}$',
        explanation:
          'Таблица E9 около $400\\text{ kPa}$ ($8^\\circ\\text{C}$: $398.0\\text{ kPa}$) дает $v_b = 0.04344\\text{ m}^3/\\text{kg} \\ll 0.2$. Это состояние находится глубоко в области **перегретого пара** за пределами максимальной температуры таблицы ($140^\\circ\\text{C}$, $v = 0.0653$ при $423.1\\text{ kPa}$). Оценка по модели идеального газа ($R = 0.06876$):',
        math: 'T \\approx \\frac{Pv}{R} = \\frac{400 \\times 0.2}{0.06876} = 1163\\text{ K}\\;(890^\\circ\\text{C})',
      },
      {
        title: 'Строка 5: Насыщенная жидкость R-134a при $2\\text{ MPa}$ ($2000\\text{ kPa}$)',
        explanation:
          'Проинтерполируйте таблицу E11.1 между $66^\\circ\\text{C}$ ($1934.3\\text{ kPa}$) и $68^\\circ\\text{C}$ ($2024.4\\text{ kPa}$):',
        math: 'T = 67.46^\\circ\\text{C}, \\quad v_s = 0.000989\\text{ m}^3/\\text{kg}, \\quad h_s = 298.95\\text{ kJ/kg}, \\quad u_s = 296.97\\text{ kJ/kg}, \\quad s_s = 1.3173\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
    ],
    answerMath:
      '(1)\\;\\text{sup.},\\;0.5136,\\;(2)\\;7.375\\text{ kPa},\\;19.55,\\;(3)\\;\\text{sup.}\\;(P\\approx 153\\text{ kPa}),\\;(4)\\;\\text{sup.}\\;(T\\approx 890^\\circ\\text{C}),\\;(5)\\;67.46^\\circ\\text{C},\\;v_s=0.000989',
    tableRefs: [
      { tableId: 'E8.3-600kPa', highlightKeys: ['400'], caption: 'Вода при 600 kPa, 400 °C' },
      { tableId: 'E8.1', highlightKeys: ['40'], caption: 'Насыщенная вода при 40 °C' },
      { tableId: 'E10.1', highlightKeys: ['-22'], caption: 'Насыщенный NH3 при -22 °C' },
      { tableId: 'E9', highlightKeys: ['8', '10'], caption: 'Насыщенный R-12 около 400 kPa' },
      { tableId: 'E10-308.4kPa', highlightKeys: ['130'], caption: 'Макс. строка R-12 при 308.4 kPa' },
      { tableId: 'E10-423.1kPa', highlightKeys: ['140'], caption: 'Макс. строка R-12 при 423.1 kPa' },
      { tableId: 'E11.1', highlightKeys: ['66.00', '68.00'], caption: 'Интервал R-134a для 2000 kPa' },
      { tableId: 'E5', highlightKeys: ['Amonyak', 'Freon-12'], caption: 'Газовые постоянные R' },
    ],
  },
  {
    id: 'td-2-p7',
    source: 'Раздел 2, задача 7 (стр. 69)',
    problem:
      'Найдите неизвестное свойство для каждого вещества: (a) Вода ($v = 0.8\\text{ m}^3/\\text{kg}, x = 1.0 \\to P, T$); (b) Азот ($2\\text{ MPa}, 150\\text{ K} \\to v$); (c) $\\text{CO}_2$ ($1\\text{ MPa}, v = 0.1\\text{ m}^3/\\text{kg} \\to T$); (d) Аммиак ($50^\\circ\\text{C}, v = 0.06\\text{ m}^3/\\text{kg} \\to P$); (e) R-12 ($v = 0.06\\text{ m}^3/\\text{kg}, x = 0.9 \\to P, T$); (f) R-134a ($50^\\circ\\text{C}, v = 0.022\\text{ m}^3/\\text{kg} \\to P$).',
    problemMath: '\\text{Six-part multi-substance table lookup}',
    steps: [
      {
        title: '(a) Вода: $v = 0.8\\text{ m}^3/\\text{kg}$, $x = 1.0$',
        explanation: 'В таблице E8.2 значение $v_b = 0.8$ лежит между $0.20\\text{ MPa}$ ($0.8854$) и $0.25\\text{ MPa}$ ($0.7184$).',
        math: 'P = 225.57\\text{ kPa}, \\qquad T = 123.91^\\circ\\text{C}',
      },
      {
        title: '(b) Азот ($\\text{N}_2$): $P = 2\\text{ MPa}$, $T = 150\\text{ K}$',
        explanation: 'Прямое чтение из таблицы перегретого азота E12.2-2MPa при $150\\text{ K}$:',
        math: 'v = 0.019546\\text{ m}^3/\\text{kg}',
      },
      {
        title: '(c) Углекислый газ ($\\text{CO}_2$): $P = 1\\text{ MPa}$, $v = 0.1\\text{ m}^3/\\text{kg}$',
        explanation: 'Проинтерполируйте таблицу E13.2-1MPa между $240^\\circ\\text{C}$ ($0.09634$) и $260^\\circ\\text{C}$ ($0.10021$):',
        math: 'T = 240 + \\frac{0.1 - 0.09634}{0.10021 - 0.09634}(260 - 240) = 258.91^\\circ\\text{C}',
      },
      {
        title: '(d) Аммиак ($\\text{NH}_3$): $T = 50^\\circ\\text{C}$, $v = 0.06\\text{ m}^3/\\text{kg}$',
        explanation: 'Таблица E10.1 при $50^\\circ\\text{C}$ дает $v_s = 0.001777$, $v_b = 0.0635\\text{ m}^3/\\text{kg}$. Поскольку $v_s < 0.06 < v_b$, это влажная смесь ($x = 0.9433$):',
        math: 'P = P_{d@50^\\circ\\text{C}} = 2032.62\\text{ kPa}',
      },
      {
        title: '(e) R-12: $v = 0.06\\text{ m}^3/\\text{kg}$, $x = 0.9$',
        explanation: 'Вычислите $v(x = 0.9)$ по таблице E9: при $-6^\\circ\\text{C}$ имеем $0.060524$; при $-4^\\circ\\text{C}$ — $0.056726$. Проинтерполируйте к $0.06$:',
        math: 'T = -5.72^\\circ\\text{C}, \\qquad P = 254.47\\text{ kPa}',
      },
      {
        title: '(f) R-134a: $T = 50^\\circ\\text{C}$, $v = 0.022\\text{ m}^3/\\text{kg}$',
        explanation: 'Перегретый пар ($v > v_b = 0.01503$ при $50^\\circ\\text{C}$). Проинтерполируйте между таблицами E11.2-769.5kPa ($v = 0.02980$) и E11.2-1015.9kPa ($v = 0.02129$) при $50.00^\\circ\\text{C}$:',
        math: 'P = 769.5 + \\frac{0.022 - 0.02980}{0.02129 - 0.02980}(1015.9 - 769.5) = 995.34\\text{ kPa}',
      },
    ],
    answerMath:
      '(a)\\;225.6\\text{ kPa},\\;123.9^\\circ\\text{C},\\;(b)\\;0.01955,\\;(c)\\;258.9^\\circ\\text{C},\\;(d)\\;2032.6\\text{ kPa},\\;(e)\\;-5.72^\\circ\\text{C},\\;254.5\\text{ kPa},\\;(f)\\;995.3\\text{ kPa}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.25 MPa'], caption: 'Интервал воды для vb = 0.8' },
      { tableId: 'E12.2-2MPa', highlightKeys: ['150'], caption: 'N2 при 2 MPa, 150 K' },
      { tableId: 'E13.2-1MPa', highlightKeys: ['240', '260'], caption: 'CO2 при 1 MPa, интервал для v = 0.1' },
      { tableId: 'E10.1', highlightKeys: ['50'], caption: 'NH3 при 50 °C' },
      { tableId: 'E9', highlightKeys: ['-6', '-4'], caption: 'Интервал R-12 для v(0.9) = 0.06' },
      { tableId: 'E11.2-769.5kPa', highlightKeys: ['50.00'], caption: 'R-134a при 769.5 kPa, 50 °C' },
      { tableId: 'E11.2-1015.9kPa', highlightKeys: ['50.00'], caption: 'R-134a при 1015.9 kPa, 50 °C' },
    ],
  },
  {
    id: 'td-2-p8',
    source: 'Раздел 2, задача 8 (стр. 69)',
    problem:
      'Найдите полный объем $V$ и полную внутреннюю энергию $U$ для $10\\text{ kg}$ воды при $T = 120^\\circ\\text{C}$ и степени сухости $x = 0.6$.',
    problemMath: 'm = 10\\text{ kg}, \\qquad T = 120^\\circ\\text{C}, \\qquad x = 0.6, \\qquad V = ?, \\quad U = ?',
    steps: [
      {
        title: 'Считайте значения для насыщенной жидкости и пара при $120^\\circ\\text{C}$',
        explanation: 'Из таблицы E8.1 при $120^\\circ\\text{C}$ ($P_d = 198.54\\text{ kPa}$):',
        math: 'v_s = 0.0010606, \\quad v_b = 0.8915\\text{ m}^3/\\text{kg}, \\quad u_s = 503.5, \\quad u_b = 2529.0\\text{ kJ/kg}',
      },
      {
        title: 'Вычислите удельный и полный объемы',
        explanation: 'Примените $v = v_s + x(v_b - v_s)$ и умножьте на $m = 10\\text{ kg}$.',
        math: 'v = 0.0010606 + 0.6(0.8915 - 0.0010606) = 0.53532\\text{ m}^3/\\text{kg}, \\qquad V = 10v = 5.353\\text{ m}^3',
      },
      {
        title: 'Вычислите удельную и полную внутренние энергии',
        explanation: 'Примените $u = u_s + x(u_b - u_s)$ и умножьте на $m = 10\\text{ kg}$.',
        math: 'u = 503.5 + 0.6(2529.0 - 503.5) = 1718.8\\text{ kJ/kg}, \\qquad U = 10u = 17188\\text{ kJ}',
      },
    ],
    answerMath: 'V = 5.353\\text{ m}^3, \\qquad U = 17188\\text{ kJ}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: 'Насыщенная вода при 120 °C' },
    ],
  },
  {
    id: 'td-2-p9',
    source: 'Раздел 2, задача 9 (стр. 69)',
    problem:
      'С помощью фазовой диаграммы $P$-$T$ воды определите фазу: (a) воды при $120^\\circ\\text{C}$ и $5\\text{ bar}$; (b) воды при $120^\\circ\\text{C}$ и $1\\text{ bar}$; (c) льда, изотермически сжимаемого при $-5^\\circ\\text{C}$.',
    problemMath: 'T_d = 120^\\circ\\text{C} \\iff P_d = 198.54\\text{ kPa} = 1.985\\text{ bar}',
    steps: [
      {
        title: 'Найдите давление насыщения при $120^\\circ\\text{C}$',
        explanation: 'По таблице E8.1 вода кипит при $P_d = 198.54\\text{ kPa} \\approx 1.99\\text{ bar}$, когда $T = 120^\\circ\\text{C}$.',
        math: 'P_{d@120^\\circ\\text{C}} = 1.985\\text{ bar}',
      },
      {
        title: 'Пункты (a) и (b): сравните $P$ с $P_d$',
        explanation: 'При $5\\text{ bar} > 1.985\\text{ bar}$ состояние лежит выше кривой парообразования (**сжатая жидкость**). При $1\\text{ bar} < 1.985\\text{ bar}$ оно лежит ниже кривой парообразования (**перегретый пар**).',
        math: '(a)\\;5\\text{ bar} > 1.985\\text{ bar} \\implies \\text{Liquid}, \\qquad (b)\\;1\\text{ bar} < 1.985\\text{ bar} \\implies \\text{Superheated vapor}',
      },
      {
        title: 'Пункт (c): изотермическое сжатие льда при $-5^\\circ\\text{C}$',
        explanation:
          'В отличие от большинства веществ, вода расширяется при замерзании, поэтому ее **кривая плавления (твердое–жидкость) имеет отрицательный наклон** ($dP/dT < 0$). Повышение давления при постоянной $T = -5^\\circ\\text{C}$ переводит состояние вертикально вверх через линию плавления из твердого льда в **жидкую воду** (лед тает!).',
        math: '\\left(\\frac{dP}{dT}\\right)_{\\text{fusion}} < 0 \\implies \\text{Ice} \\xrightarrow{P\\uparrow,\\;T=-5^\\circ\\text{C}} \\text{Liquid water}',
      },
    ],
    answerMath: '(a)\\;\\text{Compressed liquid}, \\qquad (b)\\;\\text{Superheated vapor}, \\qquad (c)\\;\\text{Melts to liquid water}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: 'Давление насыщения при 120 °C' },
    ],
  },
  {
    id: 'td-2-p10',
    source: 'Раздел 2, задача 10 (стр. 69)',
    problem:
      'Найдите процентную погрешность, если рассматривать $5\\text{ kg}$ насыщенного водяного пара при $80^\\circ\\text{C}$ как идеальный газ вместо использования таблиц пара.',
    problemMath: 'm = 5\\text{ kg}, \\qquad T = 80^\\circ\\text{C} = 353.15\\text{ K}, \\qquad x = 1',
    steps: [
      {
        title: 'Считайте реальные свойства из таблицы E8.1',
        explanation: 'Для насыщенного пара при $80^\\circ\\text{C}$:',
        math: 'P_d = 47.36\\text{ kPa}, \\qquad v_{\\text{real}} = v_b = 3.409\\text{ m}^3/\\text{kg}\\;(V_{\\text{real}} = 17.045\\text{ m}^3)',
      },
      {
        title: 'Вычислите удельный объем идеального газа',
        explanation: 'Используйте $R_{\\text{H}_2\\text{O}} = 0.46152\\text{ kJ/(kg}\\cdot\\text{K)}$ из таблицы E5.',
        math: 'v_{\\text{ideal}} = \\frac{RT}{P_d} = \\frac{0.46152 \\times 353.15}{47.36} = 3.4414\\text{ m}^3/\\text{kg}\\;(V_{\\text{ideal}} = 17.207\\text{ m}^3)',
      },
      {
        title: 'Рассчитайте процентную погрешность',
        explanation: 'Сравните идеальный объем с реальным табличным значением.',
        math: '\\text{Error} = \\frac{3.4414 - 3.409}{3.409} \\times 100\\% = 0.95\\%',
      },
    ],
    answerMath: '\\text{Error} = 0.95\\% \\quad (v_{\\text{ideal}} = 3.4414\\text{ vs. }v_{\\text{real}} = 3.409\\text{ m}^3/\\text{kg})',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['80'], caption: 'Насыщенный пар при 80 °C' },
      { tableId: 'E5', highlightKeys: ['Su buharı'], caption: 'Газовая постоянная водяного пара' },
    ],
  },
  {
    id: 'td-2-p11',
    source: 'Раздел 2, задача 11 (стр. 69)',
    problem:
      'Жесткий резервуар объемом $100\\text{ L}$ содержит $5\\text{ kg}$ воды при $80^\\circ\\text{C}$. Найдите давление $P$ и удельную энтальпию $h$.',
    problemMath: 'V = 0.1\\text{ m}^3, \\qquad m = 5\\text{ kg}, \\qquad T = 80^\\circ\\text{C}',
    steps: [
      {
        title: 'Вычислите удельный объем и определите фазу',
        explanation: 'Разделите объем резервуара на массу и сравните с таблицей E8.1 при $80^\\circ\\text{C}$ ($v_s = 0.0010292$, $v_b = 3.409\\text{ m}^3/\\text{kg}$).',
        math: 'v = \\frac{0.1}{5} = 0.02\\text{ m}^3/\\text{kg} \\implies v_s < v < v_b \\;(\\text{Wet mixture})',
      },
      {
        title: 'Считайте давление и вычислите степень сухости $x$',
        explanation: 'Внутри купола насыщения $P$ равно $P_d$ при $80^\\circ\\text{C}$.',
        math: 'P = 47.36\\text{ kPa}, \\qquad x = \\frac{0.02 - 0.0010292}{3.409 - 0.0010292} = 0.005567',
      },
      {
        title: 'Вычислите удельную энтальпию $h$',
        explanation: 'Используйте $h_s = 334.92$ и $h_b = 2643.8\\text{ kJ/kg}$.',
        math: 'h = 334.92 + 0.005567(2643.8 - 334.92) = 347.77\\text{ kJ/kg}',
      },
    ],
    answerMath: 'P = 47.36\\text{ kPa}, \\qquad h = 347.77\\text{ kJ/kg}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['80'], caption: 'Насыщенная вода при 80 °C' },
    ],
  },
  {
    id: 'td-2-p12',
    source: 'Раздел 2, задача 12 (стр. 69)',
    problem:
      'Жесткий резервуар объемом $200\\text{ L}$ содержит $15\\text{ kg}$ воды при $120^\\circ\\text{C}$. Найдите давление $P$ и удельную энтальпию $h$.',
    problemMath: 'V = 0.2\\text{ m}^3, \\qquad m = 15\\text{ kg}, \\qquad T = 120^\\circ\\text{C}',
    steps: [
      {
        title: 'Вычислите удельный объем и сравните при $120^\\circ\\text{C}$',
        explanation: 'Таблица E8.1 дает $P_d = 198.54\\text{ kPa}$, $v_s = 0.0010606$, $v_b = 0.8915\\text{ m}^3/\\text{kg}$.',
        math: 'v = \\frac{0.2}{15} = 0.013333\\text{ m}^3/\\text{kg} \\implies v_s < v < v_b \\;(\\text{Wet mixture})',
      },
      {
        title: 'Вычислите степень сухости $x$ и энтальпию $h$',
        explanation: 'Примените $h = h_s + x(h_b - h_s)$ при $h_s = 503.72$ и $h_b = 2706.0\\text{ kJ/kg}$.',
        math: 'x = \\frac{0.013333 - 0.0010606}{0.8915 - 0.0010606} = 0.013783, \\qquad h = 503.72 + 0.013783(2706.0 - 503.72) = 534.07\\text{ kJ/kg}',
      },
    ],
    answerMath: 'P = 198.54\\text{ kPa}, \\qquad h = 534.07\\text{ kJ/kg}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: 'Насыщенная вода при 120 °C' },
    ],
  },
  {
    id: 'td-2-p13',
    source: 'Раздел 2, задача 13 (стр. 70)',
    problem:
      'Кастрюля имеет внутренний диаметр $50\\text{ cm}$ и крышку массой $10\\text{ kg}$. Если атмосферное давление равно $P_{\\text{atm}} = 101\\text{ kPa}$, определите температуру кипения воды внутри кастрюли ($g = 9.81\\text{ m/s}^2$).',
    problemMath: 'D = 0.50\\text{ m}, \\qquad m_{\\text{lid}} = 10\\text{ kg}, \\qquad P_{\\text{atm}} = 101\\text{ kPa}',
    steps: [
      {
        title: 'Вычислите площадь крышки и давление от ее веса',
        explanation: 'Найдите $A = \\pi D^2/4$ и прибавьте давление от крышки $mg/A$ к атмосферному.',
        math: 'A = \\frac{\\pi (0.50)^2}{4} = 0.19635\\text{ m}^2, \\qquad P_{\\text{lid}} = \\frac{10 \\times 9.81}{0.19635} = 499.6\\text{ Pa} = 0.500\\text{ kPa}',
      },
      {
        title: 'Найдите полное абсолютное давление внутри кастрюли',
        explanation: 'Вода кипит, когда давление пара достигает уравновешенного давления под крышкой.',
        math: 'P = 101 + 0.500 = 101.50\\text{ kPa}',
      },
      {
        title: 'Проинтерполируйте температуру кипения',
        explanation: 'По таблице E8.1 между $100^\\circ\\text{C}$ ($101.33\\text{ kPa}$) и $102^\\circ\\text{C}$ ($108.78\\text{ kPa}$):',
        math: 'T_d = 100 + \\frac{101.50 - 101.33}{108.78 - 101.33}(102 - 100) = 100.05^\\circ\\text{C}',
      },
    ],
    answerMath: 'P = 101.50\\text{ kPa}, \\qquad T_{\\text{boil}} \\approx 100.05^\\circ\\text{C}',
    note: 'Интерполяция таблицы E8.2 между $100\\text{ kPa}$ ($99.632^\\circ\\text{C}$) и $120\\text{ kPa}$ ($104.81^\\circ\\text{C}$) дает $100.02^\\circ\\text{C}$; при $g = 10\\text{ m/s}^2$ давление слегка сдвигается к $101.51\\text{ kPa}$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '120 kPa'], caption: 'Интервал насыщения для 101.5 kPa' },
      { tableId: 'E8.1', highlightKeys: ['100', '102'], caption: 'Более точный интервал 100–102 °C' },
    ],
  },
  {
    id: 'td-2-p14',
    source: 'Раздел 2, задача 14 (стр. 70)',
    problem:
      'Влажный пар при $P = 100\\text{ kPa}$ имеет степень сухости $x = 10\\%$ ($0.10$). Найдите долю объема, занимаемую паром и жидкостью.',
    problemMath: 'P = 100\\text{ kPa}, \\qquad x = 0.10',
    steps: [
      {
        title: 'Считайте удельные объемы из таблицы E8.2',
        explanation: 'При $100\\text{ kPa}$:',
        math: 'v_s = 0.0010434\\text{ m}^3/\\text{kg}, \\qquad v_b = 1.694\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Вычислите объемы пара и жидкости на 1 кг смеси',
        explanation: 'Масса пара составляет $x = 0.10$, а масса жидкости — $1 - x = 0.90$.',
        math: 'v_{\\text{vap}} = x v_b = 0.10(1.694) = 0.1694\\text{ m}^3/\\text{kg}, \\qquad v_{\\text{liq}} = (1-x)v_s = 0.90(0.0010434) = 0.000939\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Вычислите объемные проценты',
        explanation: 'Полный удельный объем равен $v = 0.1694 + 0.000939 = 0.17034\\text{ m}^3/\\text{kg}$.',
        math: '\\%V_{\\text{vap}} = \\frac{0.1694}{0.17034} = 99.45\\%, \\qquad \\%V_{\\text{liq}} = \\frac{0.000939}{0.17034} = 0.55\\%',
      },
    ],
    answerMath: '\\%V_{\\text{vap}} = 99.45\\%, \\qquad \\%V_{\\text{liq}} = 0.55\\%',
    note: 'Хотя пар составляет всего $10\\%$ по массе, из-за огромного удельного объема он занимает более $99\\%$ объема сосуда!',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa'], caption: 'Насыщенная вода при 100 kPa' },
    ],
  },
  {
    id: 'td-2-p15',
    source: 'Раздел 2, задача 15 (стр. 70)',
    problem:
      'Жесткий сосуд объемом $4\\text{ L}$ содержит $2\\text{ kg}$ влажного пара при $50^\\circ\\text{C}$. Его нагревают до тех пор, пока не останется только одна фаза. (a) Какая фаза останется? (b) Если бы объем сосуда был $400\\text{ L}$, какая фаза осталась бы?',
    problemMath: 'm = 2\\text{ kg}, \\quad T_1 = 50^\\circ\\text{C}, \\quad (a)\\;V = 0.004\\text{ m}^3, \\quad (b)\\;V = 0.4\\text{ m}^3',
    steps: [
      {
        title: 'Найдите критический удельный объем воды',
        explanation: 'В жестком сосуде нагрев идет при постоянном удельном объеме $v = V/m$. Сравните $v$ с критическим удельным объемом $v_k = 0.003170\\text{ m}^3/\\text{kg}$ (таблица E4).',
        math: 'v_k = 0.003170\\text{ m}^3/\\text{kg} \\quad (T_k = 647.3\\text{ K},\\;P_k = 22.119\\text{ MPa})',
      },
      {
        title: 'Пункт (a): жесткий сосуд объемом $4\\text{ L}$',
        explanation: 'Так как $v < v_k$, вертикальная линия $v = \\text{const}$ на диаграмме $T$-$v$ сначала пересекает **линию насыщенной жидкости** ($x = 0$) около $365^\\circ\\text{C}$ ($v_s = 0.002016$). Весь пар конденсируется в **жидкость**.',
        math: 'v_a = \\frac{0.004}{2} = 0.002\\text{ m}^3/\\text{kg} < v_k = 0.003170 \\implies \\text{Liquid phase}',
      },
      {
        title: 'Пункт (b): жесткий сосуд объемом $400\\text{ L}$',
        explanation: 'Так как $v > v_k$, линия $v = \\text{const}$ сначала пересекает **линию насыщенного пара** ($x = 1$) между $175^\\circ\\text{C}$ и $180^\\circ\\text{C}$. Вся жидкость испаряется в **пар**.',
        math: 'v_b = \\frac{0.4}{2} = 0.2\\text{ m}^3/\\text{kg} > v_k = 0.003170 \\implies \\text{Vapor phase}',
      },
    ],
    answerMath: '(a)\\;\\text{Liquid phase }(v = 0.002 < v_k), \\qquad (b)\\;\\text{Vapor phase }(v = 0.2 > v_k)',
    tableRefs: [
      { tableId: 'E4', highlightKeys: ['Su'], caption: 'Критическая точка воды' },
      { tableId: 'E8.1', highlightKeys: ['50', '175', '180', '365'], caption: 'Проверки насыщения' },
    ],
  },
  {
    id: 'td-2-p16',
    source: 'Раздел 2, задача 16 (стр. 70)',
    problem:
      'Жесткий резервуар объемом $0.1\\text{ m}^3$ содержит фреон-12 (R-12) при $0.8\\text{ MPa}$ и $60^\\circ\\text{C}$. Его охлаждают до $-5^\\circ\\text{C}$. Найдите (a) массу R-12 и (b) конечное давление.',
    problemMath: 'V = 0.1\\text{ m}^3, \\quad (800\\text{ kPa}, 60^\\circ\\text{C}) \\xrightarrow{V=C} -5^\\circ\\text{C}',
    steps: [
      {
        title: 'Пункт (a): проинтерполируйте начальный удельный объем при $800\\text{ kPa}, 60^\\circ\\text{C}$',
        explanation: 'По таблицам перегретого R-12 при $60^\\circ\\text{C}$ заключите $800\\text{ kPa}$ между $744.6\\text{ kPa}$ ($v = 0.02741$) и $960.3\\text{ kPa}$ ($v = 0.02040$).',
        math: 'v_1 = 0.02741 + \\frac{800 - 744.6}{960.3 - 744.6}(0.02040 - 0.02741) = 0.02561\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Вычислите массу R-12',
        explanation: 'Разделите объем жесткого резервуара на $v_1$.',
        math: 'm = \\frac{V}{v_1} = \\frac{0.1}{0.02561} = 3.905\\text{ kg}',
      },
      {
        title: 'Пункт (b): проверьте состояние при $-5^\\circ\\text{C}$ ($v_2 = v_1$)',
        explanation: 'Усредните строки таблицы E9 при $-6^\\circ\\text{C}$ и $-4^\\circ\\text{C}$, чтобы получить свойства при $-5^\\circ\\text{C}$: $P_d = 260.95\\text{ kPa}$, $v_s = 0.0007075$, $v_b = 0.06506\\text{ m}^3/\\text{kg}$. Так как $v_s < 0.02561 < v_b$, R-12 — **влажная смесь** ($x_2 = 0.387$).',
        math: 'P_2 = P_{d@-5^\\circ\\text{C}} = 260.95\\text{ kPa}',
      },
    ],
    answerMath: '(a)\\;m = 3.905\\text{ kg}, \\qquad (b)\\;P_2 = 260.95\\text{ kPa}\\;(x_2 = 0.387)',
    tableRefs: [
      { tableId: 'E10-744.6kPa', highlightKeys: ['60'], caption: 'R-12 при 744.6 kPa, 60 °C' },
      { tableId: 'E10-960.3kPa', highlightKeys: ['60'], caption: 'R-12 при 960.3 kPa, 60 °C' },
      { tableId: 'E9', highlightKeys: ['-6', '-4'], caption: 'Интервал насыщенного R-12 для -5 °C' },
    ],
  },
  {
    id: 'td-2-p17',
    source: 'Раздел 2, задача 17 (стр. 70)',
    problem:
      'Поршневой цилиндр содержит $0.5\\text{ kg}$ воздуха при $300^\\circ\\text{C}$ и $100\\text{ kPa}$. Воздух охлаждается при постоянном давлении до уменьшения объема вдвое ($V_2 = V_1/2$). Найдите $V_1$ и $T_2$.',
    problemMath: 'm = 0.5\\text{ kg}, \\quad T_1 = 300^\\circ\\text{C}, \\quad P = 100\\text{ kPa}, \\quad V_2 = V_1/2',
    steps: [
      {
        title: 'Переведите температуру и найдите начальный объем',
        explanation: 'Используйте $T_1 = 300 + 273.15 = 573.15\\text{ K}$ и $R_{\\text{air}} = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ из таблицы E5.',
        math: 'V_1 = \\frac{m R T_1}{P_1} = \\frac{0.5 \\times 0.287 \\times 573.15}{100} = 0.8225\\text{ m}^3',
      },
      {
        title: 'Примените закон идеального газа при постоянном давлении',
        explanation: 'При $P_2 = P_1$ имеем $T_2/T_1 = V_2/V_1 = 1/2$.',
        math: 'T_2 = \\frac{573.15}{2} = 286.58\\text{ K} = 13.43^\\circ\\text{C}',
      },
    ],
    answerMath: 'V_1 = 0.8225\\text{ m}^3, \\qquad T_2 = 286.58\\text{ K}\\;(13.43^\\circ\\text{C})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Газовая постоянная воздуха' },
    ],
  },
  {
    id: 'td-2-p18',
    source: 'Раздел 2, задача 18 (стр. 71)',
    problem:
      'Поршневой цилиндр содержит $0.08\\text{ m}^3$ воздуха при $300\\text{ kPa}$ и $25^\\circ\\text{C}$. Воздух расширяется по закону $PV = \\text{const}$ до падения давления до $50\\text{ kPa}$. Найдите $m$, $V_2$ и $T_2$.',
    problemMath: 'V_1 = 0.08\\text{ m}^3, \\quad P_1 = 300\\text{ kPa}, \\quad T_1 = 25^\\circ\\text{C}, \\quad PV = C, \\quad P_2 = 50\\text{ kPa}',
    steps: [
      {
        title: 'Вычислите массу воздуха',
        explanation: 'Переведите $T_1 = 25 + 273.15 = 298.15\\text{ K}$ и используйте $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'm = \\frac{P_1 V_1}{R T_1} = \\frac{300 \\times 0.08}{0.287 \\times 298.15} = 0.2805\\text{ kg}',
      },
      {
        title: 'Найдите конечный объем $V_2$',
        explanation: 'Примените $P_1 V_1 = P_2 V_2$.',
        math: 'V_2 = V_1 \\frac{P_1}{P_2} = 0.08 \\times \\frac{300}{50} = 0.48\\text{ m}^3',
      },
      {
        title: 'Найдите конечную температуру $T_2$',
        explanation: 'Для идеального газа условие $PV = mRT = \\text{const}$ означает постоянную температуру.',
        math: 'T_2 = T_1 = 298.15\\text{ K}\\;(25^\\circ\\text{C})',
      },
    ],
    answerMath: 'm = 0.2805\\text{ kg}, \\qquad V_2 = 0.48\\text{ m}^3, \\qquad T_2 = 25^\\circ\\text{C}\\;(298.15\\text{ K})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Газовая постоянная воздуха' },
    ],
  },
  {
    id: 'td-2-p19',
    source: 'Раздел 2, задача 19 (стр. 71)',
    problem:
      'Воздух в поршневом цилиндре имеет начальное состояние $180\\text{ kPa}$, $30^\\circ\\text{C}$ и $0.6\\text{ m}^3$. Он подвергается политропическому сжатию $PV^{1.35} = \\text{const}$ до $600\\text{ kPa}$. Найдите конечный объем $V_2$ и конечную температуру $T_2$.',
    problemMath: 'P_1 = 180\\text{ kPa}, \\quad T_1 = 30^\\circ\\text{C}, \\quad V_1 = 0.6\\text{ m}^3, \\quad n = 1.35, \\quad P_2 = 600\\text{ kPa}',
    steps: [
      {
        title: 'Переведите $T_1$ и вычислите массу',
        explanation: 'Используйте $T_1 = 30 + 273.15 = 303.15\\text{ K}$ и $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'm = \\frac{180 \\times 0.6}{0.287 \\times 303.15} = 1.2413\\text{ kg}',
      },
      {
        title: 'Найдите конечный объем $V_2$',
        explanation: 'Примените $P_1 V_1^n = P_2 V_2^n$ при $n = 1.35$.',
        math: 'V_2 = V_1 \\left(\\frac{P_1}{P_2}\\right)^{1/n} = 0.6 \\left(\\frac{180}{600}\\right)^{1/1.35} = 0.2459\\text{ m}^3',
      },
      {
        title: 'Найдите конечную температуру $T_2$',
        explanation: 'Примените политропическую связь температуры и давления.',
        math: 'T_2 = T_1 \\left(\\frac{P_2}{P_1}\\right)^{(n-1)/n} = 303.15 \\left(\\frac{600}{180}\\right)^{0.35/1.35} = 414.21\\text{ K} = 141.06^\\circ\\text{C}',
      },
    ],
    answerMath: 'V_2 = 0.2459\\text{ m}^3, \\qquad T_2 = 414.21\\text{ K}\\;(141.06^\\circ\\text{C})',
    note: 'На сопровождающем рисунке в учебнике начальный объем ошибочно подписан как $0.6\\text{ kg}$ вместо $0.6\\text{ m}^3$; в тексте условия правильно указано $0.6\\text{ m}^3$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Газовая постоянная воздуха' },
    ],
  },
  {
    id: 'td-2-p20',
    source: 'Раздел 2, задача 20 (стр. 71)',
    problem:
      'Поршневой цилиндр со стопорами содержит $2\\text{ kg}$ воды при $100\\text{ kPa}$ и $25^\\circ\\text{C}$. Теплота подводится: поршень поднимается при постоянном давлении до упора в стопоры при $V_2 = 0.4\\text{ m}^3$, затем нагрев продолжается при постоянном объеме до $T_3 = 300^\\circ\\text{C}$. Найдите (a) $T_2$ и $x_2$ на стопорах и (b) конечное давление $P_3$.',
    problemMath: 'm = 2\\text{ kg}, \\quad (100\\text{ kPa}, 25^\\circ\\text{C}) \\xrightarrow{P=C} V_2 = 0.4\\text{ m}^3 \\xrightarrow{V=C} 300^\\circ\\text{C}',
    steps: [
      {
        title: 'Пункт (a): состояние 2 (на стопорах, $P_2 = 100\\text{ kPa}$)',
        explanation: 'На стопорах $v_2 = 0.4/2 = 0.2\\text{ m}^3/\\text{kg}$. Сравните с таблицей E8.2 при $100\\text{ kPa}$ ($T_d = 99.63^\\circ\\text{C}$, $v_s = 0.0010434$, $v_b = 1.694\\text{ m}^3/\\text{kg}$). Поскольку $v_s < v_2 < v_b$, вода — **влажная смесь**.',
        math: 'T_2 = 99.63^\\circ\\text{C}, \\qquad x_2 = \\frac{0.2 - 0.0010434}{1.694 - 0.0010434} = 0.1175',
      },
      {
        title: 'Пункт (b): состояние 3 (постоянный объем на стопорах, $T_3 = 300^\\circ\\text{C}$)',
        explanation: 'Так как $v_3 = v_2 = 0.2\\text{ m}^3/\\text{kg} > v_{b@300^\\circ\\text{C}} = 0.02165$, состояние 3 — **перегретый пар**. Заключите $v_3 = 0.2$ при $300^\\circ\\text{C}$ между $1.0\\text{ MPa}$ ($v = 0.2580$) и $2.0\\text{ MPa}$ ($v = 0.1255$).',
        math: 'P_3 = 1.0 + \\frac{0.2 - 0.2580}{0.1255 - 0.2580}(2.0 - 1.0) = 1.438\\text{ MPa}\\;(1438\\text{ kPa})',
      },
    ],
    answerMath: '(a)\\;T_2 = 99.63^\\circ\\text{C},\\;x_2 = 0.1175, \\qquad (b)\\;P_3 \\approx 1.438\\text{ MPa}',
    note: 'Поскольку в области перегретого пара $v$ изменяется примерно как $1/P$, линейная интерполяция по $1/P$ дает немного меньшее (и физически более точное) давление $P_3 \\approx 1.28\\text{ MPa}$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa'], caption: 'Насыщение при 100 kPa' },
      { tableId: 'E8.1', highlightKeys: ['300'], caption: 'Проверка перегрева при 300 °C' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['300'], caption: '1.0 MPa при 300 °C' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['300'], caption: '2.0 MPa при 300 °C' },
    ],
  },
  {
    id: 'td-2-p21',
    source: 'Раздел 2, задача 21 (стр. 72)',
    problem:
      'Вертикальный поршневой цилиндр без трения со стопорами содержит $0.04\\text{ kg}$ воздуха при $400^\\circ\\text{C}$ и $0.4\\text{ MPa}$. Воздух медленно охлаждается, пока поршень не ляжет на стопоры при половине начального объема ($V_2 = V_1/2$). Охлаждение продолжается до падения давления до $140\\text{ kPa}$. Найдите (a) $T_2$ на стопорах и (b) конечную температуру $T_3$.',
    problemMath: 'm = 0.04\\text{ kg}, \\quad (400\\text{ kPa}, 400^\\circ\\text{C}) \\xrightarrow{P=C} V_1/2 \\xrightarrow{V=C} 140\\text{ kPa}',
    steps: [
      {
        title: 'Переведите $T_1$ и вычислите начальный объем',
        explanation: 'Используйте $T_1 = 400 + 273.15 = 673.15\\text{ K}$ и $R_{\\text{air}} = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'V_1 = \\frac{0.04 \\times 0.287 \\times 673.15}{400} = 0.01932\\text{ m}^3, \\qquad V_2 = 0.00966\\text{ m}^3',
      },
      {
        title: 'Пункт (a): изобарное охлаждение до стопоров ($1 \\to 2$)',
        explanation: 'При $P_2 = P_1 = 400\\text{ kPa}$ имеем $T_2/T_1 = V_2/V_1 = 1/2$.',
        math: 'T_2 = \\frac{673.15}{2} = 336.58\\text{ K}\\;(63.43^\\circ\\text{C})',
      },
      {
        title: 'Пункт (b): изохорное охлаждение на стопорах ($2 \\to 3$)',
        explanation: 'При $V_3 = V_2$ имеем $T_3/T_2 = P_3/P_2$.',
        math: 'T_3 = 336.58 \\times \\frac{140}{400} = 117.80\\text{ K}\\;(-155.35^\\circ\\text{C})',
      },
    ],
    answerMath: '(a)\\;T_2 = 336.58\\text{ K}\\;(63.43^\\circ\\text{C}), \\qquad (b)\\;T_3 = 117.80\\text{ K}\\;(-155.35^\\circ\\text{C})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Газовая постоянная воздуха' },
    ],
  },
];
