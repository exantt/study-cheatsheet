import type { WorkedExample } from '../../../../../../types/course';

export const ch2ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-2-p1',
    source: 'Part 2, Problem 2.1 (p. 67)',
    problem:
      'Complete the missing properties for five states across different substances: (1) Water at $0.3\\text{ MPa}, 200^\\circ\\text{C}$; (2) Saturated water vapor at $10^\\circ\\text{C}$; (3) Ammonia at $x = 1, -32^\\circ\\text{C}$; (4) R-12 at $0.1\\text{ MPa}, v = 0.13\\text{ m}^3/\\text{kg}$; (5) R-134a at $0.5\\text{ MPa}, 10^\\circ\\text{C}$.',
    problemMath:
      '(1)\\;\\text{H}_2\\text{O}: (0.3\\text{ MPa}, 200^\\circ\\text{C}), \\quad (2)\\;\\text{H}_2\\text{O}: (x=1, 10^\\circ\\text{C}), \\quad (3)\\;\\text{NH}_3: (x=1, -32^\\circ\\text{C})',
    steps: [
      {
        title: 'Row 1: Water at $0.3\\text{ MPa}$ and $200^\\circ\\text{C}$',
        explanation:
          'At $0.30\\text{ MPa}$, Table E8.2 gives $T_d = 133.54^\\circ\\text{C} < 200^\\circ\\text{C}$, so water is **superheated vapor**. Linearly interpolate between the $200\\text{ kPa}$ and $400\\text{ kPa}$ blocks at $200^\\circ\\text{C}$ (exact midpoint):',
        math:
          'v = \\frac{1.0804 + 0.5343}{2} = 0.8074\\text{ m}^3/\\text{kg}, \\quad h = \\frac{2870.5 + 2860.4}{2} = 2865.5\\text{ kJ/kg}, \\quad u = 2650.6\\text{ kJ/kg}, \\quad s = 7.3390\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Row 2: Saturated water vapor at $10^\\circ\\text{C}$ ($x = 1$)',
        explanation:
          'Read directly from the saturated water temperature table (E8.1) at $T = 10^\\circ\\text{C}$.',
        math:
          'P_d = 1.227\\text{ kPa}, \\quad v_b = 106.4\\text{ m}^3/\\text{kg}, \\quad h_b = 2519.9\\text{ kJ/kg}, \\quad u_b = 2389.3\\text{ kJ/kg}, \\quad s_b = 8.9020\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Row 3: Saturated ammonia vapor at $-32^\\circ\\text{C}$ ($x = 1$)',
        explanation:
          'In Table E10.1, $-32^\\circ\\text{C}$ sits midway between $-34^\\circ\\text{C}$ and $-30^\\circ\\text{C}$. Average the two rows.',
        math:
          'P_d = 108.80\\text{ kPa}, \\quad v_b = 1.0616\\text{ m}^3/\\text{kg}, \\quad h_b = 1401.6\\text{ kJ/kg}, \\quad u_b = 1287.1\\text{ kJ/kg}, \\quad s_b = 5.8160\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Row 4: R-12 at $0.1\\text{ MPa}$ ($100\\text{ kPa}$) and $v = 0.13\\text{ m}^3/\\text{kg}$',
        explanation:
          'Interpolating Table E9 between $-35^\\circ\\text{C}$ ($80.60\\text{ kPa}$) and $-30^\\circ\\text{C}$ ($100.30\\text{ kPa}$) to $P_d = 100\\text{ kPa}$ gives $T_d = -30.08^\\circ\\text{C}$, $v_s = 0.000672$, $v_b = 0.16008\\text{ m}^3/\\text{kg}$, $h_s = 172.73$, $h_b = 338.17\\text{ kJ/kg}$. Since $v_s < 0.13 < v_b$, this is a **wet mixture**.',
        math:
          'x = \\frac{0.13 - 0.000672}{0.16008 - 0.000672} = 0.8113, \\quad h = 306.95\\text{ kJ/kg}, \\quad u = h - Pv = 293.95\\text{ kJ/kg}, \\quad s = 1.4467\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Row 5: R-134a at $0.5\\text{ MPa}$ ($500\\text{ kPa}$) and $10^\\circ\\text{C}$',
        explanation:
          'Interpolating Table E11.1 between $14^\\circ\\text{C}$ ($472.3\\text{ kPa}$) and $16^\\circ\\text{C}$ ($503.7\\text{ kPa}$) gives $T_d = 15.76^\\circ\\text{C} > 10^\\circ\\text{C}$, so R-134a is a **compressed liquid**. Approximate with saturated liquid at $10^\\circ\\text{C}$ ($P_d = 414.1\\text{ kPa}$).',
        math:
          'v \\approx v_s = 0.000794\\text{ m}^3/\\text{kg}, \\quad h \\approx h_s + v_s(P - P_d) = 213.30 + 0.000794(500 - 414.1) = 213.37\\text{ kJ/kg}',
      },
    ],
    answerMath:
      '(1)\\;0.8074\\text{ m}^3/\\text{kg}\\;(\\text{sup}),\\;(2)\\;1.227\\text{ kPa},\\;106.4\\text{ m}^3/\\text{kg},\\;(3)\\;108.80\\text{ kPa},\\;1.0616\\text{ m}^3/\\text{kg},\\;(4)\\;-30.08^\\circ\\text{C},\\;x=0.811,\\;(5)\\;\\text{comp. liq},\\;v\\approx 0.000794\\text{ m}^3/\\text{kg}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.30 MPa'], caption: 'Water Td at 0.30 MPa' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['200'], caption: 'Water at 200 kPa, 200 °C' },
      { tableId: 'E8.3-400kPa', highlightKeys: ['200'], caption: 'Water at 400 kPa, 200 °C' },
      { tableId: 'E8.1', highlightKeys: ['10'], caption: 'Saturated water at 10 °C' },
      { tableId: 'E10.1', highlightKeys: ['-34', '-30'], caption: 'Ammonia bracket -32 °C' },
      { tableId: 'E9', highlightKeys: ['-35', '-30'], caption: 'R-12 bracket 100 kPa' },
      { tableId: 'E11.1', highlightKeys: ['10.00', '14.00', '16.00'], caption: 'R-134a at 10 °C & 500 kPa' },
    ],
  },
  {
    id: 'td-2-p2',
    source: 'Part 2, Problem 2.2 (p. 67)',
    problem:
      'Find the requested property for water: (a) $T$ at $P = 1.0\\text{ MPa}$ and $v = 0.0010335\\text{ m}^3/\\text{kg}$; (b) $v$ at $T = 220^\\circ\\text{C}$ and $P = 1.5\\text{ MPa}$; (c) $T$ at $P = 1.4\\text{ MPa}$ and $v = 0.2390\\text{ m}^3/\\text{kg}$.',
    problemMath:
      '(a)\\;(1.0\\text{ MPa}, 0.0010335) \\to T, \\quad (b)\\;(220^\\circ\\text{C}, 1.5\\text{ MPa}) \\to v, \\quad (c)\\;(1.4\\text{ MPa}, 0.2390) \\to T',
    steps: [
      {
        title: 'Part (a): $P = 1.0\\text{ MPa}$, $v = 0.0010335\\text{ m}^3/\\text{kg}$',
        explanation:
          'At $1.0\\text{ MPa}$, Table E8.2 lists $v_s = 0.0011274\\text{ m}^3/\\text{kg} > 0.0010335$, so water is a **compressed liquid**. Interpolate the compressed-liquid rows of Table E8.3-1MPa between $80^\\circ\\text{C}$ ($0.001029$) and $100^\\circ\\text{C}$ ($0.001043$).',
        math:
          'T = 80 + \\frac{0.0010335 - 0.001029}{0.001043 - 0.001029}(100 - 80) = 86.43^\\circ\\text{C}',
      },
      {
        title: 'Part (b): $T = 220^\\circ\\text{C}$, $P = 1.5\\text{ MPa}$',
        explanation:
          'At $220^\\circ\\text{C}$, Table E8.1 gives $P_d = 2319.8\\text{ kPa} > 1500\\text{ kPa}$, so water is **superheated vapor**. Linearly interpolate between $1.0\\text{ MPa}$ ($v = 0.2169$) and $2.0\\text{ MPa}$ ($v = 0.1021$) at $220^\\circ\\text{C}$.',
        math:
          'v = \\frac{0.2169 + 0.1021}{2} = 0.1595\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Part (c): $P = 1.4\\text{ MPa}$, $v = 0.2390\\text{ m}^3/\\text{kg}$',
        explanation:
          'At $1.4\\text{ MPa}$, Table E8.2 lists $v_b = 0.1407\\text{ m}^3/\\text{kg} < 0.2390$, so water is **superheated vapor**. Interpolating in pressure between $1.0\\text{ MPa}$ and $2.0\\text{ MPa}$ ($f = 0.4$): at $380^\\circ\\text{C}$, $v = 0.2969 + 0.4(0.1461 - 0.2969) = 0.23658$; at $400^\\circ\\text{C}$, $v = 0.3065 + 0.4(0.1511 - 0.3065) = 0.24434$.',
        math:
          'T = 380 + \\frac{0.2390 - 0.23658}{0.24434 - 0.23658}(400 - 380) = 386.24^\\circ\\text{C}',
      },
    ],
    answerMath:
      '(a)\\;T = 86.43^\\circ\\text{C}, \\qquad (b)\\;v = 0.1595\\text{ m}^3/\\text{kg}, \\qquad (c)\\;T = 386.24^\\circ\\text{C}',
    note: 'In part (a), approximating with saturated liquid $v_s(T)$ in Table E8.1 between $86^\\circ\\text{C}$ ($0.0010333$) and $88^\\circ\\text{C}$ ($0.0010347$) gives $T = 86.29^\\circ\\text{C}$, virtually identical.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.0 MPa', '1.4 MPa'], caption: 'Saturation at 1.0 & 1.4 MPa' },
      { tableId: 'E8.1', highlightKeys: ['220'], caption: 'Pd at 220 °C' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['80', '100', '220', '380', '400'], caption: '1.0 MPa table' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['220', '380', '400'], caption: '2.0 MPa table' },
    ],
  },
  {
    id: 'td-2-p3',
    source: 'Part 2, Problem 2.3 (p. 67)',
    problem:
      'For water, find the missing data or phase region: (a) $6\\text{ kPa}, v = 20\\text{ m}^3/\\text{kg} \\to T, x$; (b) $150^\\circ\\text{C}, 1\\text{ MPa} \\to v$; (c) $300^\\circ\\text{C}, x = 0.1 \\to P, v$; (d) $5\\text{ bar}, 200^\\circ\\text{C} \\to$ phase; (e) $v = 0.8\\text{ m}^3/\\text{kg}, x = 0.9 \\to P, T$.',
    problemMath:
      '\\text{Five independent water states (Tables E8.1, E8.2, E8.3)}',
    steps: [
      {
        title: 'Part (a): $P = 6\\text{ kPa}$, $v = 20\\text{ m}^3/\\text{kg}$',
        explanation:
          'From Table E8.2 at $6\\text{ kPa}$, $T_d = 36.18^\\circ\\text{C}$, $v_s = 0.0010064$, $v_b = 23.74\\text{ m}^3/\\text{kg}$. Since $v_s < 20 < v_b$, water is a **wet mixture**.',
        math:
          'T = 36.18^\\circ\\text{C}, \\qquad x = \\frac{20 - 0.0010064}{23.74 - 0.0010064} = 0.8425',
      },
      {
        title: 'Part (b): $T = 150^\\circ\\text{C}$, $P = 1\\text{ MPa}$',
        explanation:
          'At $1.0\\text{ MPa}$, $T_d = 179.88^\\circ\\text{C} > 150^\\circ\\text{C}$ (**compressed liquid**). Midpoint between $140^\\circ\\text{C}$ ($0.001080$) and $160^\\circ\\text{C}$ ($0.001102$) in Table E8.3-1MPa:',
        math: 'v = \\frac{0.001080 + 0.001102}{2} = 0.001091\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Part (c): $T = 300^\\circ\\text{C}$, $x = 0.1$',
        explanation:
          'From Table E8.1 at $300^\\circ\\text{C}$: $P_d = 8592.7\\text{ kPa}$, $v_s = 0.0014041$, $v_b = 0.02165\\text{ m}^3/\\text{kg}$.',
        math: 'P = 8592.7\\text{ kPa}, \\qquad v = 0.0014041 + 0.1(0.02165 - 0.0014041) = 0.003429\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Part (d): $P = 5\\text{ bar} = 0.5\\text{ MPa}$, $T = 200^\\circ\\text{C}$',
        explanation:
          'Table E8.2 at $0.5\\text{ MPa}$ gives $T_d = 151.84^\\circ\\text{C}$. Since $200^\\circ\\text{C} > 151.84^\\circ\\text{C}$, water is **superheated vapor** (Table E8.3-500kPa gives $v = 0.4250\\text{ m}^3/\\text{kg}$).',
        math: 'T = 200^\\circ\\text{C} > T_d = 151.84^\\circ\\text{C} \\implies \\text{Superheated vapor}',
      },
      {
        title: 'Part (e): $v = 0.8\\text{ m}^3/\\text{kg}$, $x = 0.9$',
        explanation:
          'Compute $v(x = 0.9) = v_s + 0.9(v_b - v_s)$ in Table E8.2: at $180\\text{ kPa}$, $v = 0.87959$; at $0.20\\text{ MPa}$ ($200\\text{ kPa}$), $v = 0.79697$. Linearly interpolate to $v = 0.8$.',
        math: 'P = 199.27\\text{ kPa}, \\qquad T = 120.11^\\circ\\text{C}',
      },
    ],
    answerMath:
      '(a)\\;36.18^\\circ\\text{C},\\;x=0.8425,\\;(b)\\;0.001091\\text{ m}^3/\\text{kg},\\;(c)\\;8592.7\\text{ kPa},\\;0.003429,\\;(d)\\;\\text{sup. vapor},\\;(e)\\;199.27\\text{ kPa},\\;120.11^\\circ\\text{C}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['6 kPa', '180 kPa', '0.20 MPa', '0.5 MPa'], caption: 'Saturated water pressure rows' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['140', '160'], caption: 'Compressed liquid at 1 MPa' },
      { tableId: 'E8.1', highlightKeys: ['300'], caption: 'Saturated water at 300 °C' },
      { tableId: 'E8.3-500kPa', highlightKeys: ['200'], caption: 'Superheated check at 5 bar' },
    ],
  },
  {
    id: 'td-2-p4',
    source: 'Part 2, Problem 2.4 (p. 68)',
    problem:
      'Complete the 6-row property table: (1) Water ($160^\\circ\\text{C}, h = 1682\\text{ kJ/kg}$); (2) Water ($110^\\circ\\text{C}, 600\\text{ kPa}$); (3) R-12 ($320\\text{ kPa}, x = 1$); (4) R-12 ($4^\\circ\\text{C}, x = 0.27$); (5) Ammonia ($30^\\circ\\text{C}, v = 0.30\\text{ m}^3/\\text{kg}$); (6) R-134a ($5^\\circ\\text{C}, 2000\\text{ kPa}$).',
    problemMath: '\\text{Six states across H}_2\\text{O, R-12, NH}_3,\\text{ and R-134a}',
    steps: [
      {
        title: 'Row 1: Water at $160^\\circ\\text{C}$ and $h = 1682\\text{ kJ/kg}$',
        explanation:
          'Table E8.1 at $160^\\circ\\text{C}$ gives $P_d = 618.1\\text{ kPa}$, $h_s = 675.47$, $h_b = 2756.7\\text{ kJ/kg}$, $v_s = 0.0011022$, $v_b = 0.3068\\text{ m}^3/\\text{kg}$. Wet mixture:',
        math: 'x = \\frac{1682 - 675.47}{2756.7 - 675.47} = 0.4836, \\qquad v = 0.0011022 + 0.4836(0.3068 - 0.0011022) = 0.1489\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Row 2: Water at $110^\\circ\\text{C}$ and $600\\text{ kPa}$',
        explanation:
          'At $0.6\\text{ MPa}$, $T_d = 158.84^\\circ\\text{C} > 110^\\circ\\text{C}$ (**compressed liquid**). Interpolating Table E8.3-600kPa between $100^\\circ\\text{C}$ and $120^\\circ\\text{C}$ gives:',
        math: 'v = 0.001053\\text{ m}^3/\\text{kg}, \\qquad h = 461.70\\text{ kJ/kg}',
      },
      {
        title: 'Row 3: R-12 at $320\\text{ kPa}$ and $x = 1$',
        explanation:
          'Interpolate Table E9 between $0^\\circ\\text{C}$ ($308.40\\text{ kPa}$) and $2^\\circ\\text{C}$ ($329.20\\text{ kPa}$):',
        math: 'T = 1.12^\\circ\\text{C}, \\qquad v_b = 0.05357\\text{ m}^3/\\text{kg}, \\qquad h_b = 352.00\\text{ kJ/kg}',
      },
      {
        title: 'Row 4: R-12 at $4^\\circ\\text{C}$ and $x = 0.27$',
        explanation:
          'Read Table E9 directly at $4^\\circ\\text{C}$ ($P_d = 351.10\\text{ kPa}$, $v_s = 0.000723$, $v_b = 0.04899$, $h_s = 203.70$, $h_b = 353.20$).',
        math: 'P = 351.10\\text{ kPa}, \\qquad v = 0.01376\\text{ m}^3/\\text{kg}, \\qquad h = 244.06\\text{ kJ/kg}',
      },
      {
        title: 'Row 5: Ammonia at $30^\\circ\\text{C}$ and $v = 0.30\\text{ m}^3/\\text{kg}$',
        explanation:
          'Table E10.1 at $30^\\circ\\text{C}$ gives $v_b = 0.1106\\text{ m}^3/\\text{kg} < 0.30$, so $\\text{NH}_3$ is **superheated vapor**. Interpolate between Table E10.2-400kPa ($v = 0.3556, h = 1521.3$) and E10.2-500kPa ($v = 0.2813, h = 1515.0$) at $30^\\circ\\text{C}$.',
        math: 'P = 474.83\\text{ kPa}, \\qquad h = 1516.59\\text{ kJ/kg}',
      },
      {
        title: 'Row 6: R-134a at $5^\\circ\\text{C}$ and $2000\\text{ kPa}$',
        explanation:
          'Interpolating Table E11.1 between $4^\\circ\\text{C}$ and $6^\\circ\\text{C}$ gives $P_d = 349.40\\text{ kPa} < 2000\\text{ kPa}$ (**compressed liquid**). Approximate with saturated liquid at $5^\\circ\\text{C}$ ($v_s = 0.000783$, $h_s = 206.65\\text{ kJ/kg}$).',
        math: 'v \\approx 0.000783\\text{ m}^3/\\text{kg}, \\qquad h \\approx 206.65 + 0.000783(2000 - 349.40) = 207.94\\text{ kJ/kg}',
      },
    ],
    answerMath:
      '(1)\\;x=0.484,\\;v=0.1489,\\;(2)\\;v=0.001053,\\;h=461.70,\\;(3)\\;1.12^\\circ\\text{C},\\;0.05357,\\;(4)\\;351.1\\text{ kPa},\\;0.01376,\\;(5)\\;474.83\\text{ kPa},\\;1516.59,\\;(6)\\;\\text{comp. liq},\\;h\\approx 207.94',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['160', '110'], caption: 'Water at 110 & 160 °C' },
      { tableId: 'E8.3-600kPa', highlightKeys: ['100', '120'], caption: 'Water compressed liquid 600 kPa' },
      { tableId: 'E9', highlightKeys: ['0', '2', '4'], caption: 'Saturated R-12 rows' },
      { tableId: 'E10.1', highlightKeys: ['30'], caption: 'Saturated NH3 at 30 °C' },
      { tableId: 'E10.2-400kPa', highlightKeys: ['30'], caption: 'Superheated NH3 at 400 kPa' },
      { tableId: 'E10.2-500kPa', highlightKeys: ['30'], caption: 'Superheated NH3 at 500 kPa' },
      { tableId: 'E11.1', highlightKeys: ['4.00', '6.00'], caption: 'R-134a bracket 5 °C' },
    ],
  },
  {
    id: 'td-2-p5',
    source: 'Part 2, Problem 2.5 (p. 68)',
    problem:
      'Complete the 4-row water property table: (1) $400\\text{ kPa}, u = 1450\\text{ kJ/kg}$; (2) $220^\\circ\\text{C}, x = 1.0$; (3) $950\\text{ kPa}$, saturated liquid; (4) $500^\\circ\\text{C}, v = 0.130\\text{ m}^3/\\text{kg}$.',
    problemMath: '\\text{Water states: } u = h - Pv \\text{ verification included}',
    steps: [
      {
        title: 'Row 1: $P = 400\\text{ kPa}$, $u = 1450\\text{ kJ/kg}$',
        explanation:
          'Table E8.2 at $0.40\\text{ MPa}$ gives $T_d = 143.62^\\circ\\text{C}$, $v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$, $h_s = 604.67$, $h_b = 2737.6\\text{ kJ/kg}$. Verify $u_s = h_s - Pv_s = 604.24$ and $u_b = h_b - Pv_b = 2552.72\\text{ kJ/kg}$ (matching the table). Since $u_s < 1450 < u_b$, wet mixture:',
        math: 'x = \\frac{1450 - 604.24}{2552.72 - 604.24} = 0.4341, \\qquad v = 0.2012\\text{ m}^3/\\text{kg}, \\qquad h = 1530.49\\text{ kJ/kg}',
      },
      {
        title: 'Row 2: $T = 220^\\circ\\text{C}$, $x = 1.0$',
        explanation: 'Read directly from Table E8.1 at $220^\\circ\\text{C}$:',
        math: 'P_d = 2319.8\\text{ kPa}, \\quad v_b = 0.08604\\text{ m}^3/\\text{kg}, \\quad h_b = 2799.9\\text{ kJ/kg}, \\quad u_b = 2600.3\\text{ kJ/kg}, \\quad s_b = 6.2817\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Row 3: $P = 950\\text{ kPa}$, saturated liquid ($x = 0$)',
        explanation:
          'Average Table E8.2 rows at $0.9\\text{ MPa}$ and $1.0\\text{ MPa}$:',
        math: 'T_d = 177.62^\\circ\\text{C}, \\quad v_s = 0.0011243\\text{ m}^3/\\text{kg}, \\quad h_s = 752.62\\text{ kJ/kg}, \\quad u_s = h_s - Pv_s = 751.56\\text{ kJ/kg}',
      },
      {
        title: 'Row 4: $T = 500^\\circ\\text{C}$, $v = 0.130\\text{ m}^3/\\text{kg}$',
        explanation:
          'At $500^\\circ\\text{C}$ (superheated vapor), $v = 0.130$ sits between $2.0\\text{ MPa}$ ($v = 0.1756, u = 3116.10, h = 3467.3$) and $4.0\\text{ MPa}$ ($v = 0.08634, u = 3099.64, h = 3445.0$). Linearly interpolate:',
        math: 'P = 3.022\\text{ MPa}, \\qquad u = 3107.69\\text{ kJ/kg}, \\qquad h = 3455.91\\text{ kJ/kg}',
      },
    ],
    answerMath:
      '(1)\\;143.62^\\circ\\text{C},\\;x=0.434,\\;h=1530.5,\\;(2)\\;2319.8\\text{ kPa},\\;0.08604,\\;(3)\\;177.62^\\circ\\text{C},\\;752.62,\\;(4)\\;3.022\\text{ MPa},\\;3455.9',
    note: 'Always verify $u_s = h_s - P v_s$ when using Table E8.2: a few low-pressure rows carry a typo in the tabulated $u_s$ column, whereas $0.40\\text{ MPa}$, $0.9\\text{ MPa}$, and $1.0\\text{ MPa}$ are accurate.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.40 MPa', '0.9 MPa', '1.0 MPa'], caption: 'Water at 0.4, 0.9, 1.0 MPa' },
      { tableId: 'E8.1', highlightKeys: ['220'], caption: 'Water at 220 °C' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['500'], caption: 'Water at 2 MPa, 500 °C' },
      { tableId: 'E8.3-4MPa', highlightKeys: ['500'], caption: 'Water at 4 MPa, 500 °C' },
    ],
  },
  {
    id: 'td-2-p6',
    source: 'Part 2, Problem 2.6 (p. 68)',
    problem:
      'Determine the phase and key properties for five states: (1) Water ($0.6\\text{ MPa}, 400^\\circ\\text{C}$); (2) Water (saturated vapor, $40^\\circ\\text{C}$); (3) Ammonia ($-22^\\circ\\text{C}, v = 0.8\\text{ m}^3/\\text{kg}$); (4) R-12 ($0.4\\text{ MPa}, v = 0.2\\text{ m}^3/\\text{kg}$); (5) R-134a (saturated liquid, $2\\text{ MPa}$).',
    problemMath: '\\text{Five states across H}_2\\text{O, NH}_3,\\text{ R-12, and R-134a}',
    steps: [
      {
        title: 'Row 1: Water at $0.6\\text{ MPa}$ and $400^\\circ\\text{C}$',
        explanation:
          'Since $T_d = 158.84^\\circ\\text{C} < 400^\\circ\\text{C}$, water is **superheated vapor**. Read Table E8.3-600kPa at $400^\\circ\\text{C}$:',
        math: 'v = 0.5136\\text{ m}^3/\\text{kg}, \\quad h = 3270.6\\text{ kJ/kg}, \\quad u = 2962.44\\text{ kJ/kg}, \\quad s = 7.7090\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Row 2: Saturated water vapor at $40^\\circ\\text{C}$',
        explanation: 'Read Table E8.1 at $40^\\circ\\text{C}$ ($x = 1$):',
        math: 'P_d = 7.375\\text{ kPa}, \\quad v_b = 19.55\\text{ m}^3/\\text{kg}, \\quad h_b = 2574.4\\text{ kJ/kg}, \\quad u_b = 2430.2\\text{ kJ/kg}, \\quad s_b = 8.2583\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Row 3: Ammonia at $-22^\\circ\\text{C}$ and $v = 0.8\\text{ m}^3/\\text{kg}$',
        explanation:
          'Table E10.1 at $-22^\\circ\\text{C}$ gives $P_d = 173.93\\text{ kPa}$ and $v_b = 0.6783\\text{ m}^3/\\text{kg}$. Because $0.8 > v_b$, $\\text{NH}_3$ is **superheated vapor** (below the lowest tabulated E10.2 pressure of $300\\text{ kPa}$). Ideal-gas estimate using $R = 0.48819\\text{ kJ/(kg}\\cdot\\text{K)}$:',
        math: 'P \\approx \\frac{RT}{v} = \\frac{0.48819 \\times 251.15}{0.8} = 153.3\\text{ kPa} < P_d = 173.93\\text{ kPa}',
      },
      {
        title: 'Row 4: R-12 at $0.4\\text{ MPa}$ ($400\\text{ kPa}$) and $v = 0.2\\text{ m}^3/\\text{kg}$',
        explanation:
          'Table E9 near $400\\text{ kPa}$ ($8^\\circ\\text{C}$: $398.0\\text{ kPa}$) shows $v_b = 0.04344\\text{ m}^3/\\text{kg} \\ll 0.2$. This state is far into the **superheated vapor** region beyond the tabulated upper temperature ($140^\\circ\\text{C}$, $v = 0.0653$ at $423.1\\text{ kPa}$). Ideal-gas estimate ($R = 0.06876$):',
        math: 'T \\approx \\frac{Pv}{R} = \\frac{400 \\times 0.2}{0.06876} = 1163\\text{ K}\\;(890^\\circ\\text{C})',
      },
      {
        title: 'Row 5: Saturated liquid R-134a at $2\\text{ MPa}$ ($2000\\text{ kPa}$)',
        explanation:
          'Interpolate Table E11.1 between $66^\\circ\\text{C}$ ($1934.3\\text{ kPa}$) and $68^\\circ\\text{C}$ ($2024.4\\text{ kPa}$):',
        math: 'T = 67.46^\\circ\\text{C}, \\quad v_s = 0.000989\\text{ m}^3/\\text{kg}, \\quad h_s = 298.95\\text{ kJ/kg}, \\quad u_s = 296.97\\text{ kJ/kg}, \\quad s_s = 1.3173\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
    ],
    answerMath:
      '(1)\\;\\text{sup.},\\;0.5136,\\;(2)\\;7.375\\text{ kPa},\\;19.55,\\;(3)\\;\\text{sup.}\\;(P\\approx 153\\text{ kPa}),\\;(4)\\;\\text{sup.}\\;(T\\approx 890^\\circ\\text{C}),\\;(5)\\;67.46^\\circ\\text{C},\\;v_s=0.000989',
    tableRefs: [
      { tableId: 'E8.3-600kPa', highlightKeys: ['400'], caption: 'Water at 600 kPa, 400 °C' },
      { tableId: 'E8.1', highlightKeys: ['40'], caption: 'Saturated water at 40 °C' },
      { tableId: 'E10.1', highlightKeys: ['-22'], caption: 'Saturated NH3 at -22 °C' },
      { tableId: 'E9', highlightKeys: ['8', '10'], caption: 'Saturated R-12 near 400 kPa' },
      { tableId: 'E10-308.4kPa', highlightKeys: ['130'], caption: 'R-12 max row at 308.4 kPa' },
      { tableId: 'E10-423.1kPa', highlightKeys: ['140'], caption: 'R-12 max row at 423.1 kPa' },
      { tableId: 'E11.1', highlightKeys: ['66.00', '68.00'], caption: 'R-134a bracket 2000 kPa' },
      { tableId: 'E5', highlightKeys: ['Amonyak', 'Freon-12'], caption: 'Gas constants R' },
    ],
  },
  {
    id: 'td-2-p7',
    source: 'Part 2, Problem 2.7 (p. 69)',
    problem:
      'Find the unknown property for each substance: (a) Water ($v = 0.8\\text{ m}^3/\\text{kg}, x = 1.0 \\to P, T$); (b) Nitrogen ($2\\text{ MPa}, 150\\text{ K} \\to v$); (c) $\\text{CO}_2$ ($1\\text{ MPa}, v = 0.1\\text{ m}^3/\\text{kg} \\to T$); (d) Ammonia ($50^\\circ\\text{C}, v = 0.06\\text{ m}^3/\\text{kg} \\to P$); (e) R-12 ($v = 0.06\\text{ m}^3/\\text{kg}, x = 0.9 \\to P, T$); (f) R-134a ($50^\\circ\\text{C}, v = 0.022\\text{ m}^3/\\text{kg} \\to P$).',
    problemMath: '\\text{Six-part multi-substance table lookup}',
    steps: [
      {
        title: '(a) Water: $v = 0.8\\text{ m}^3/\\text{kg}$, $x = 1.0$',
        explanation: 'In Table E8.2, $v_b = 0.8$ lies between $0.20\\text{ MPa}$ ($0.8854$) and $0.25\\text{ MPa}$ ($0.7184$).',
        math: 'P = 225.57\\text{ kPa}, \\qquad T = 123.91^\\circ\\text{C}',
      },
      {
        title: '(b) Nitrogen ($\\text{N}_2$): $P = 2\\text{ MPa}$, $T = 150\\text{ K}$',
        explanation: 'Direct lookup in superheated nitrogen Table E12.2-2MPa at $150\\text{ K}$:',
        math: 'v = 0.019546\\text{ m}^3/\\text{kg}',
      },
      {
        title: '(c) Carbon dioxide ($\\text{CO}_2$): $P = 1\\text{ MPa}$, $v = 0.1\\text{ m}^3/\\text{kg}$',
        explanation: 'Interpolate Table E13.2-1MPa between $240^\\circ\\text{C}$ ($0.09634$) and $260^\\circ\\text{C}$ ($0.10021$):',
        math: 'T = 240 + \\frac{0.1 - 0.09634}{0.10021 - 0.09634}(260 - 240) = 258.91^\\circ\\text{C}',
      },
      {
        title: '(d) Ammonia ($\\text{NH}_3$): $T = 50^\\circ\\text{C}$, $v = 0.06\\text{ m}^3/\\text{kg}$',
        explanation: 'Table E10.1 at $50^\\circ\\text{C}$ gives $v_s = 0.001777$, $v_b = 0.0635\\text{ m}^3/\\text{kg}$. Since $v_s < 0.06 < v_b$, it is a wet mixture ($x = 0.9433$):',
        math: 'P = P_{d@50^\\circ\\text{C}} = 2032.62\\text{ kPa}',
      },
      {
        title: '(e) R-12: $v = 0.06\\text{ m}^3/\\text{kg}$, $x = 0.9$',
        explanation: 'Compute $v(x = 0.9)$ in Table E9: at $-6^\\circ\\text{C}$, $0.060524$; at $-4^\\circ\\text{C}$, $0.056726$. Interpolate to $0.06$:',
        math: 'T = -5.72^\\circ\\text{C}, \\qquad P = 254.47\\text{ kPa}',
      },
      {
        title: '(f) R-134a: $T = 50^\\circ\\text{C}$, $v = 0.022\\text{ m}^3/\\text{kg}$',
        explanation: 'Superheated vapor ($v > v_b = 0.01503$ at $50^\\circ\\text{C}$). Interpolate between E11.2-769.5kPa ($v = 0.02980$) and E11.2-1015.9kPa ($v = 0.02129$) at $50.00^\\circ\\text{C}$:',
        math: 'P = 769.5 + \\frac{0.022 - 0.02980}{0.02129 - 0.02980}(1015.9 - 769.5) = 995.34\\text{ kPa}',
      },
    ],
    answerMath:
      '(a)\\;225.6\\text{ kPa},\\;123.9^\\circ\\text{C},\\;(b)\\;0.01955,\\;(c)\\;258.9^\\circ\\text{C},\\;(d)\\;2032.6\\text{ kPa},\\;(e)\\;-5.72^\\circ\\text{C},\\;254.5\\text{ kPa},\\;(f)\\;995.3\\text{ kPa}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.25 MPa'], caption: 'Water bracket vb = 0.8' },
      { tableId: 'E12.2-2MPa', highlightKeys: ['150'], caption: 'N2 at 2 MPa, 150 K' },
      { tableId: 'E13.2-1MPa', highlightKeys: ['240', '260'], caption: 'CO2 at 1 MPa bracket v = 0.1' },
      { tableId: 'E10.1', highlightKeys: ['50'], caption: 'NH3 at 50 °C' },
      { tableId: 'E9', highlightKeys: ['-6', '-4'], caption: 'R-12 bracket v(0.9) = 0.06' },
      { tableId: 'E11.2-769.5kPa', highlightKeys: ['50.00'], caption: 'R-134a at 769.5 kPa, 50 °C' },
      { tableId: 'E11.2-1015.9kPa', highlightKeys: ['50.00'], caption: 'R-134a at 1015.9 kPa, 50 °C' },
    ],
  },
  {
    id: 'td-2-p8',
    source: 'Part 2, Problem 2.8 (p. 69)',
    problem:
      'Find the total volume $V$ and total internal energy $U$ of $10\\text{ kg}$ of water at $T = 120^\\circ\\text{C}$ with quality $x = 0.6$.',
    problemMath: 'm = 10\\text{ kg}, \\qquad T = 120^\\circ\\text{C}, \\qquad x = 0.6, \\qquad V = ?, \\quad U = ?',
    steps: [
      {
        title: 'Read saturated liquid and vapor values at $120^\\circ\\text{C}$',
        explanation: 'From Table E8.1 at $120^\\circ\\text{C}$ ($P_d = 198.54\\text{ kPa}$):',
        math: 'v_s = 0.0010606, \\quad v_b = 0.8915\\text{ m}^3/\\text{kg}, \\quad u_s = 503.5, \\quad u_b = 2529.0\\text{ kJ/kg}',
      },
      {
        title: 'Calculate specific and total volume',
        explanation: 'Apply $v = v_s + x(v_b - v_s)$ and multiply by $m = 10\\text{ kg}$.',
        math: 'v = 0.0010606 + 0.6(0.8915 - 0.0010606) = 0.53532\\text{ m}^3/\\text{kg}, \\qquad V = 10v = 5.353\\text{ m}^3',
      },
      {
        title: 'Calculate specific and total internal energy',
        explanation: 'Apply $u = u_s + x(u_b - u_s)$ and multiply by $m = 10\\text{ kg}$.',
        math: 'u = 503.5 + 0.6(2529.0 - 503.5) = 1718.8\\text{ kJ/kg}, \\qquad U = 10u = 17188\\text{ kJ}',
      },
    ],
    answerMath: 'V = 5.353\\text{ m}^3, \\qquad U = 17188\\text{ kJ}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: 'Saturated water at 120 °C' },
    ],
  },
  {
    id: 'td-2-p9',
    source: 'Part 2, Problem 2.9 (p. 69)',
    problem:
      'Using the $P$-$T$ phase diagram of water, determine the phase of: (a) water at $120^\\circ\\text{C}$ and $5\\text{ bar}$; (b) water at $120^\\circ\\text{C}$ and $1\\text{ bar}$; (c) ice compressed isothermally at $-5^\\circ\\text{C}$.',
    problemMath: 'T_d = 120^\\circ\\text{C} \\iff P_d = 198.54\\text{ kPa} = 1.985\\text{ bar}',
    steps: [
      {
        title: 'Look up saturation pressure at $120^\\circ\\text{C}$',
        explanation: 'From Table E8.1, water boils at $P_d = 198.54\\text{ kPa} \\approx 1.99\\text{ bar}$ when $T = 120^\\circ\\text{C}$.',
        math: 'P_{d@120^\\circ\\text{C}} = 1.985\\text{ bar}',
      },
      {
        title: 'Parts (a) and (b): compare $P$ against $P_d$',
        explanation: 'At $5\\text{ bar} > 1.985\\text{ bar}$, the state sits above the vaporization curve (**compressed liquid**). At $1\\text{ bar} < 1.985\\text{ bar}$, it sits below the vaporization curve (**superheated vapor**).',
        math: '(a)\\;5\\text{ bar} > 1.985\\text{ bar} \\implies \\text{Liquid}, \\qquad (b)\\;1\\text{ bar} < 1.985\\text{ bar} \\implies \\text{Superheated vapor}',
      },
      {
        title: 'Part (c): isothermal compression of ice at $-5^\\circ\\text{C}$',
        explanation:
          'Unlike most substances, water expands upon freezing, so its **solid-liquid (fusion) curve has a negative slope** ($dP/dT < 0$). Raising pressure at constant $T = -5^\\circ\\text{C}$ moves vertically across the fusion line from solid ice into **liquid water** (the ice melts!).',
        math: '\\left(\\frac{dP}{dT}\\right)_{\\text{fusion}} < 0 \\implies \\text{Ice} \\xrightarrow{P\\uparrow,\\;T=-5^\\circ\\text{C}} \\text{Liquid water}',
      },
    ],
    answerMath: '(a)\\;\\text{Compressed liquid}, \\qquad (b)\\;\\text{Superheated vapor}, \\qquad (c)\\;\\text{Melts to liquid water}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: 'Saturation pressure at 120 °C' },
    ],
  },
  {
    id: 'td-2-p10',
    source: 'Part 2, Problem 2.10 (p. 69)',
    problem:
      'Find the percentage error if $5\\text{ kg}$ of saturated steam at $80^\\circ\\text{C}$ is treated as an ideal gas instead of using the steam tables.',
    problemMath: 'm = 5\\text{ kg}, \\qquad T = 80^\\circ\\text{C} = 353.15\\text{ K}, \\qquad x = 1',
    steps: [
      {
        title: 'Read real properties from Table E8.1',
        explanation: 'At $80^\\circ\\text{C}$ saturated vapor:',
        math: 'P_d = 47.36\\text{ kPa}, \\qquad v_{\\text{real}} = v_b = 3.409\\text{ m}^3/\\text{kg}\\;(V_{\\text{real}} = 17.045\\text{ m}^3)',
      },
      {
        title: 'Compute ideal-gas specific volume',
        explanation: 'Use $R_{\\text{H}_2\\text{O}} = 0.46152\\text{ kJ/(kg}\\cdot\\text{K)}$ from Table E5.',
        math: 'v_{\\text{ideal}} = \\frac{RT}{P_d} = \\frac{0.46152 \\times 353.15}{47.36} = 3.4414\\text{ m}^3/\\text{kg}\\;(V_{\\text{ideal}} = 17.207\\text{ m}^3)',
      },
      {
        title: 'Calculate percentage error',
        explanation: 'Compare ideal volume to real tabulated volume.',
        math: '\\text{Error} = \\frac{3.4414 - 3.409}{3.409} \\times 100\\% = 0.95\\%',
      },
    ],
    answerMath: '\\text{Error} = 0.95\\% \\quad (v_{\\text{ideal}} = 3.4414\\text{ vs. }v_{\\text{real}} = 3.409\\text{ m}^3/\\text{kg})',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['80'], caption: 'Saturated steam at 80 °C' },
      { tableId: 'E5', highlightKeys: ['Su buharı'], caption: 'Gas constant of water vapor' },
    ],
  },
  {
    id: 'td-2-p11',
    source: 'Part 2, Problem 2.11 (p. 69)',
    problem:
      'A $100\\text{ L}$ rigid tank contains $5\\text{ kg}$ of water at $80^\\circ\\text{C}$. Find the pressure $P$ and specific enthalpy $h$.',
    problemMath: 'V = 0.1\\text{ m}^3, \\qquad m = 5\\text{ kg}, \\qquad T = 80^\\circ\\text{C}',
    steps: [
      {
        title: 'Calculate specific volume and identify phase',
        explanation: 'Divide tank volume by mass and compare with Table E8.1 at $80^\\circ\\text{C}$ ($v_s = 0.0010292$, $v_b = 3.409\\text{ m}^3/\\text{kg}$).',
        math: 'v = \\frac{0.1}{5} = 0.02\\text{ m}^3/\\text{kg} \\implies v_s < v < v_b \\;(\\text{Wet mixture})',
      },
      {
        title: 'Read pressure and compute quality $x$',
        explanation: 'Inside the vapor dome, $P$ equals $P_d$ at $80^\\circ\\text{C}$.',
        math: 'P = 47.36\\text{ kPa}, \\qquad x = \\frac{0.02 - 0.0010292}{3.409 - 0.0010292} = 0.005567',
      },
      {
        title: 'Compute specific enthalpy $h$',
        explanation: 'Use $h_s = 334.92$ and $h_b = 2643.8\\text{ kJ/kg}$.',
        math: 'h = 334.92 + 0.005567(2643.8 - 334.92) = 347.77\\text{ kJ/kg}',
      },
    ],
    answerMath: 'P = 47.36\\text{ kPa}, \\qquad h = 347.77\\text{ kJ/kg}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['80'], caption: 'Saturated water at 80 °C' },
    ],
  },
  {
    id: 'td-2-p12',
    source: 'Part 2, Problem 2.12 (p. 69)',
    problem:
      'A $200\\text{ L}$ rigid tank contains $15\\text{ kg}$ of water at $120^\\circ\\text{C}$. Find the pressure $P$ and specific enthalpy $h$.',
    problemMath: 'V = 0.2\\text{ m}^3, \\qquad m = 15\\text{ kg}, \\qquad T = 120^\\circ\\text{C}',
    steps: [
      {
        title: 'Compute specific volume and compare at $120^\\circ\\text{C}$',
        explanation: 'Table E8.1 gives $P_d = 198.54\\text{ kPa}$, $v_s = 0.0010606$, $v_b = 0.8915\\text{ m}^3/\\text{kg}$.',
        math: 'v = \\frac{0.2}{15} = 0.013333\\text{ m}^3/\\text{kg} \\implies v_s < v < v_b \\;(\\text{Wet mixture})',
      },
      {
        title: 'Compute quality $x$ and enthalpy $h$',
        explanation: 'Apply $h = h_s + x(h_b - h_s)$ with $h_s = 503.72$ and $h_b = 2706.0\\text{ kJ/kg}$.',
        math: 'x = \\frac{0.013333 - 0.0010606}{0.8915 - 0.0010606} = 0.013783, \\qquad h = 503.72 + 0.013783(2706.0 - 503.72) = 534.07\\text{ kJ/kg}',
      },
    ],
    answerMath: 'P = 198.54\\text{ kPa}, \\qquad h = 534.07\\text{ kJ/kg}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: 'Saturated water at 120 °C' },
    ],
  },
  {
    id: 'td-2-p13',
    source: 'Part 2, Problem 2.13 (p. 70)',
    problem:
      'A cooking pot has an inner diameter of $50\\text{ cm}$ and a lid of mass $10\\text{ kg}$. If atmospheric pressure is $P_{\\text{atm}} = 101\\text{ kPa}$, determine the boiling temperature of water inside the pot ($g = 9.81\\text{ m/s}^2$).',
    problemMath: 'D = 0.50\\text{ m}, \\qquad m_{\\text{lid}} = 10\\text{ kg}, \\qquad P_{\\text{atm}} = 101\\text{ kPa}',
    steps: [
      {
        title: 'Calculate lid cross-sectional area and weight pressure',
        explanation: 'Find $A = \\pi D^2/4$ and add the lid pressure $mg/A$ to atmospheric pressure.',
        math: 'A = \\frac{\\pi (0.50)^2}{4} = 0.19635\\text{ m}^2, \\qquad P_{\\text{lid}} = \\frac{10 \\times 9.81}{0.19635} = 499.6\\text{ Pa} = 0.500\\text{ kPa}',
      },
      {
        title: 'Find total absolute pressure inside the pot',
        explanation: 'Water boils when vapor pressure reaches the force-balanced pressure under the lid.',
        math: 'P = 101 + 0.500 = 101.50\\text{ kPa}',
      },
      {
        title: 'Interpolate boiling temperature',
        explanation: 'Using Table E8.1 between $100^\\circ\\text{C}$ ($101.33\\text{ kPa}$) and $102^\\circ\\text{C}$ ($108.78\\text{ kPa}$):',
        math: 'T_d = 100 + \\frac{101.50 - 101.33}{108.78 - 101.33}(102 - 100) = 100.05^\\circ\\text{C}',
      },
    ],
    answerMath: 'P = 101.50\\text{ kPa}, \\qquad T_{\\text{boil}} \\approx 100.05^\\circ\\text{C}',
    note: 'Interpolating Table E8.2 between $100\\text{ kPa}$ ($99.632^\\circ\\text{C}$) and $120\\text{ kPa}$ ($104.81^\\circ\\text{C}$) gives $100.02^\\circ\\text{C}$; using $g = 10\\text{ m/s}^2$ shifts $P$ only slightly to $101.51\\text{ kPa}$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '120 kPa'], caption: 'Saturation bracket 101.5 kPa' },
      { tableId: 'E8.1', highlightKeys: ['100', '102'], caption: 'Finer bracket at 100–102 °C' },
    ],
  },
  {
    id: 'td-2-p14',
    source: 'Part 2, Problem 2.14 (p. 70)',
    problem:
      'Wet steam at $P = 100\\text{ kPa}$ has a quality of $x = 10\\%$ ($0.10$). Find the volume fraction occupied by vapor and by liquid.',
    problemMath: 'P = 100\\text{ kPa}, \\qquad x = 0.10',
    steps: [
      {
        title: 'Read specific volumes from Table E8.2',
        explanation: 'At $100\\text{ kPa}$:',
        math: 'v_s = 0.0010434\\text{ m}^3/\\text{kg}, \\qquad v_b = 1.694\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Compute vapor and liquid volumes per kg of mixture',
        explanation: 'Vapor mass is $x = 0.10$ and liquid mass is $1 - x = 0.90$.',
        math: 'v_{\\text{vap}} = x v_b = 0.10(1.694) = 0.1694\\text{ m}^3/\\text{kg}, \\qquad v_{\\text{liq}} = (1-x)v_s = 0.90(0.0010434) = 0.000939\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Compute volume percentages',
        explanation: 'Total specific volume is $v = 0.1694 + 0.000939 = 0.17034\\text{ m}^3/\\text{kg}$.',
        math: '\\%V_{\\text{vap}} = \\frac{0.1694}{0.17034} = 99.45\\%, \\qquad \\%V_{\\text{liq}} = \\frac{0.000939}{0.17034} = 0.55\\%',
      },
    ],
    answerMath: '\\%V_{\\text{vap}} = 99.45\\%, \\qquad \\%V_{\\text{liq}} = 0.55\\%',
    note: 'Even though vapor is only $10\\%$ by mass, its huge specific volume makes it occupy over $99\\%$ of the container volume!',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa'], caption: 'Saturated water at 100 kPa' },
    ],
  },
  {
    id: 'td-2-p15',
    source: 'Part 2, Problem 2.15 (p. 70)',
    problem:
      'A $4\\text{ L}$ rigid tank contains $2\\text{ kg}$ of wet steam at $50^\\circ\\text{C}$. It is heated until only a single phase remains. (a) Which phase remains? (b) If the tank volume were $400\\text{ L}$ instead, which phase would remain?',
    problemMath: 'm = 2\\text{ kg}, \\quad T_1 = 50^\\circ\\text{C}, \\quad (a)\\;V = 0.004\\text{ m}^3, \\quad (b)\\;V = 0.4\\text{ m}^3',
    steps: [
      {
        title: 'Look up water critical specific volume',
        explanation: 'In a rigid tank, heating occurs at constant specific volume $v = V/m$. Compare $v$ against the critical specific volume $v_k = 0.003170\\text{ m}^3/\\text{kg}$ (Table E4).',
        math: 'v_k = 0.003170\\text{ m}^3/\\text{kg} \\quad (T_k = 647.3\\text{ K},\\;P_k = 22.119\\text{ MPa})',
      },
      {
        title: 'Part (a): $4\\text{ L}$ rigid tank',
        explanation: 'Since $v < v_k$, the vertical constant-$v$ line on the $T$-$v$ diagram hits the **saturated liquid line** ($x = 0$) first (near $365^\\circ\\text{C}$ where $v_s = 0.002016$). All vapor condenses into **liquid**.',
        math: 'v_a = \\frac{0.004}{2} = 0.002\\text{ m}^3/\\text{kg} < v_k = 0.003170 \\implies \\text{Liquid phase}',
      },
      {
        title: 'Part (b): $400\\text{ L}$ rigid tank',
        explanation: 'Since $v > v_k$, the constant-$v$ line hits the **saturated vapor line** ($x = 1$) first (between $175^\\circ\\text{C}$ and $180^\\circ\\text{C}$). All liquid evaporates into **vapor**.',
        math: 'v_b = \\frac{0.4}{2} = 0.2\\text{ m}^3/\\text{kg} > v_k = 0.003170 \\implies \\text{Vapor phase}',
      },
    ],
    answerMath: '(a)\\;\\text{Liquid phase }(v = 0.002 < v_k), \\qquad (b)\\;\\text{Vapor phase }(v = 0.2 > v_k)',
    tableRefs: [
      { tableId: 'E4', highlightKeys: ['Su'], caption: 'Critical point of water' },
      { tableId: 'E8.1', highlightKeys: ['50', '175', '180', '365'], caption: 'Saturation checks' },
    ],
  },
  {
    id: 'td-2-p16',
    source: 'Part 2, Problem 2.16 (p. 70)',
    problem:
      'A $0.1\\text{ m}^3$ rigid tank contains Freon-12 (R-12) at $0.8\\text{ MPa}$ and $60^\\circ\\text{C}$. It is cooled to $-5^\\circ\\text{C}$. Find (a) the mass of R-12 and (b) the final pressure.',
    problemMath: 'V = 0.1\\text{ m}^3, \\quad (800\\text{ kPa}, 60^\\circ\\text{C}) \\xrightarrow{V=C} -5^\\circ\\text{C}',
    steps: [
      {
        title: 'Part (a): Interpolate initial specific volume at $800\\text{ kPa}, 60^\\circ\\text{C}$',
        explanation: 'From superheated R-12 tables at $60^\\circ\\text{C}$, bracket $800\\text{ kPa}$ between $744.6\\text{ kPa}$ ($v = 0.02741$) and $960.3\\text{ kPa}$ ($v = 0.02040$).',
        math: 'v_1 = 0.02741 + \\frac{800 - 744.6}{960.3 - 744.6}(0.02040 - 0.02741) = 0.02561\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Calculate mass of R-12',
        explanation: 'Divide rigid tank volume by $v_1$.',
        math: 'm = \\frac{V}{v_1} = \\frac{0.1}{0.02561} = 3.905\\text{ kg}',
      },
      {
        title: 'Part (b): Check state at $-5^\\circ\\text{C}$ ($v_2 = v_1$)',
        explanation: 'Average Table E9 rows at $-6^\\circ\\text{C}$ and $-4^\\circ\\text{C}$ to obtain properties at $-5^\\circ\\text{C}$: $P_d = 260.95\\text{ kPa}$, $v_s = 0.0007075$, $v_b = 0.06506\\text{ m}^3/\\text{kg}$. Since $v_s < 0.02561 < v_b$, R-12 is a **wet mixture** ($x_2 = 0.387$).',
        math: 'P_2 = P_{d@-5^\\circ\\text{C}} = 260.95\\text{ kPa}',
      },
    ],
    answerMath: '(a)\\;m = 3.905\\text{ kg}, \\qquad (b)\\;P_2 = 260.95\\text{ kPa}\\;(x_2 = 0.387)',
    tableRefs: [
      { tableId: 'E10-744.6kPa', highlightKeys: ['60'], caption: 'R-12 at 744.6 kPa, 60 °C' },
      { tableId: 'E10-960.3kPa', highlightKeys: ['60'], caption: 'R-12 at 960.3 kPa, 60 °C' },
      { tableId: 'E9', highlightKeys: ['-6', '-4'], caption: 'Saturated R-12 bracket -5 °C' },
    ],
  },
  {
    id: 'td-2-p17',
    source: 'Part 2, Problem 2.17 (p. 70)',
    problem:
      'A piston-cylinder device contains $0.5\\text{ kg}$ of air at $300^\\circ\\text{C}$ and $100\\text{ kPa}$. The air is cooled at constant pressure until its volume is halved ($V_2 = V_1/2$). Find $V_1$ and $T_2$.',
    problemMath: 'm = 0.5\\text{ kg}, \\quad T_1 = 300^\\circ\\text{C}, \\quad P = 100\\text{ kPa}, \\quad V_2 = V_1/2',
    steps: [
      {
        title: 'Convert temperature and find initial volume',
        explanation: 'Use $T_1 = 300 + 273.15 = 573.15\\text{ K}$ and $R_{\\text{air}} = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ from Table E5.',
        math: 'V_1 = \\frac{m R T_1}{P_1} = \\frac{0.5 \\times 0.287 \\times 573.15}{100} = 0.8225\\text{ m}^3',
      },
      {
        title: 'Apply constant-pressure ideal gas law',
        explanation: 'With $P_2 = P_1$, $T_2/T_1 = V_2/V_1 = 1/2$.',
        math: 'T_2 = \\frac{573.15}{2} = 286.58\\text{ K} = 13.43^\\circ\\text{C}',
      },
    ],
    answerMath: 'V_1 = 0.8225\\text{ m}^3, \\qquad T_2 = 286.58\\text{ K}\\;(13.43^\\circ\\text{C})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air gas constant' },
    ],
  },
  {
    id: 'td-2-p18',
    source: 'Part 2, Problem 2.18 (p. 71)',
    problem:
      'A piston-cylinder contains $0.08\\text{ m}^3$ of air at $300\\text{ kPa}$ and $25^\\circ\\text{C}$. The air expands following $PV = \\text{const}$ until pressure drops to $50\\text{ kPa}$. Find $m$, $V_2$, and $T_2$.',
    problemMath: 'V_1 = 0.08\\text{ m}^3, \\quad P_1 = 300\\text{ kPa}, \\quad T_1 = 25^\\circ\\text{C}, \\quad PV = C, \\quad P_2 = 50\\text{ kPa}',
    steps: [
      {
        title: 'Calculate mass of air',
        explanation: 'Convert $T_1 = 25 + 273.15 = 298.15\\text{ K}$ and use $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'm = \\frac{P_1 V_1}{R T_1} = \\frac{300 \\times 0.08}{0.287 \\times 298.15} = 0.2805\\text{ kg}',
      },
      {
        title: 'Find final volume $V_2$',
        explanation: 'Apply $P_1 V_1 = P_2 V_2$.',
        math: 'V_2 = V_1 \\frac{P_1}{P_2} = 0.08 \\times \\frac{300}{50} = 0.48\\text{ m}^3',
      },
      {
        title: 'Find final temperature $T_2$',
        explanation: 'For an ideal gas, $PV = mRT = \\text{const}$ forces constant temperature.',
        math: 'T_2 = T_1 = 298.15\\text{ K}\\;(25^\\circ\\text{C})',
      },
    ],
    answerMath: 'm = 0.2805\\text{ kg}, \\qquad V_2 = 0.48\\text{ m}^3, \\qquad T_2 = 25^\\circ\\text{C}\\;(298.15\\text{ K})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air gas constant' },
    ],
  },
  {
    id: 'td-2-p19',
    source: 'Part 2, Problem 2.19 (p. 71)',
    problem:
      'Air in a piston-cylinder starts at $180\\text{ kPa}$, $30^\\circ\\text{C}$, and $0.6\\text{ m}^3$. It undergoes a polytropic compression $PV^{1.35} = \\text{const}$ to $600\\text{ kPa}$. Find the final volume $V_2$ and final temperature $T_2$.',
    problemMath: 'P_1 = 180\\text{ kPa}, \\quad T_1 = 30^\\circ\\text{C}, \\quad V_1 = 0.6\\text{ m}^3, \\quad n = 1.35, \\quad P_2 = 600\\text{ kPa}',
    steps: [
      {
        title: 'Convert $T_1$ and compute mass',
        explanation: 'Use $T_1 = 30 + 273.15 = 303.15\\text{ K}$ and $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'm = \\frac{180 \\times 0.6}{0.287 \\times 303.15} = 1.2413\\text{ kg}',
      },
      {
        title: 'Find final volume $V_2$',
        explanation: 'Apply $P_1 V_1^n = P_2 V_2^n$ with $n = 1.35$.',
        math: 'V_2 = V_1 \\left(\\frac{P_1}{P_2}\\right)^{1/n} = 0.6 \\left(\\frac{180}{600}\\right)^{1/1.35} = 0.2459\\text{ m}^3',
      },
      {
        title: 'Find final temperature $T_2$',
        explanation: 'Apply the polytropic temperature-pressure relation.',
        math: 'T_2 = T_1 \\left(\\frac{P_2}{P_1}\\right)^{(n-1)/n} = 303.15 \\left(\\frac{600}{180}\\right)^{0.35/1.35} = 414.21\\text{ K} = 141.06^\\circ\\text{C}',
      },
    ],
    answerMath: 'V_2 = 0.2459\\text{ m}^3, \\qquad T_2 = 414.21\\text{ K}\\;(141.06^\\circ\\text{C})',
    note: 'The accompanying textbook diagram misprints the initial volume label as $0.6\\text{ kg}$ instead of $0.6\\text{ m}^3$; the problem statement correctly gives $0.6\\text{ m}^3$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air gas constant' },
    ],
  },
  {
    id: 'td-2-p20',
    source: 'Part 2, Problem 2.20 (p. 71)',
    problem:
      'A piston-cylinder with stops contains $2\\text{ kg}$ of water at $100\\text{ kPa}$ and $25^\\circ\\text{C}$. Heat is added: the piston rises at constant pressure until hitting the stops at $V_2 = 0.4\\text{ m}^3$, then heating continues at constant volume to $T_3 = 300^\\circ\\text{C}$. Find (a) $T_2$ and $x_2$ at the stops, and (b) final pressure $P_3$.',
    problemMath: 'm = 2\\text{ kg}, \\quad (100\\text{ kPa}, 25^\\circ\\text{C}) \\xrightarrow{P=C} V_2 = 0.4\\text{ m}^3 \\xrightarrow{V=C} 300^\\circ\\text{C}',
    steps: [
      {
        title: 'Part (a): State 2 (at the stops, $P_2 = 100\\text{ kPa}$)',
        explanation: 'At the stops, $v_2 = 0.4/2 = 0.2\\text{ m}^3/\\text{kg}$. Compare with Table E8.2 at $100\\text{ kPa}$ ($T_d = 99.63^\\circ\\text{C}$, $v_s = 0.0010434$, $v_b = 1.694\\text{ m}^3/\\text{kg}$). Since $v_s < v_2 < v_b$, water is a **wet mixture**.',
        math: 'T_2 = 99.63^\\circ\\text{C}, \\qquad x_2 = \\frac{0.2 - 0.0010434}{1.694 - 0.0010434} = 0.1175',
      },
      {
        title: 'Part (b): State 3 (constant volume on stops, $T_3 = 300^\\circ\\text{C}$)',
        explanation: 'Because $v_3 = v_2 = 0.2\\text{ m}^3/\\text{kg} > v_{b@300^\\circ\\text{C}} = 0.02165$, State 3 is **superheated vapor**. Bracket $v_3 = 0.2$ at $300^\\circ\\text{C}$ between $1.0\\text{ MPa}$ ($v = 0.2580$) and $2.0\\text{ MPa}$ ($v = 0.1255$).',
        math: 'P_3 = 1.0 + \\frac{0.2 - 0.2580}{0.1255 - 0.2580}(2.0 - 1.0) = 1.438\\text{ MPa}\\;(1438\\text{ kPa})',
      },
    ],
    answerMath: '(a)\\;T_2 = 99.63^\\circ\\text{C},\\;x_2 = 0.1175, \\qquad (b)\\;P_3 \\approx 1.438\\text{ MPa}',
    note: 'Because $v$ varies roughly as $1/P$ in the superheated region, interpolating linearly in $1/P$ gives a slightly lower (and physically closer) pressure $P_3 \\approx 1.28\\text{ MPa}$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa'], caption: 'Saturation at 100 kPa' },
      { tableId: 'E8.1', highlightKeys: ['300'], caption: 'Verify superheated at 300 °C' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['300'], caption: '1.0 MPa at 300 °C' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['300'], caption: '2.0 MPa at 300 °C' },
    ],
  },
  {
    id: 'td-2-p21',
    source: 'Part 2, Problem 2.21 (p. 72)',
    problem:
      'A vertical frictionless piston-cylinder with stops contains $0.04\\text{ kg}$ of air at $400^\\circ\\text{C}$ and $0.4\\text{ MPa}$. Air cools slowly until the piston rests on the stops at half the initial volume ($V_2 = V_1/2$). Cooling continues until pressure drops to $140\\text{ kPa}$. Find (a) $T_2$ at the stops and (b) final temperature $T_3$.',
    problemMath: 'm = 0.04\\text{ kg}, \\quad (400\\text{ kPa}, 400^\\circ\\text{C}) \\xrightarrow{P=C} V_1/2 \\xrightarrow{V=C} 140\\text{ kPa}',
    steps: [
      {
        title: 'Convert $T_1$ and compute initial volume',
        explanation: 'Use $T_1 = 400 + 273.15 = 673.15\\text{ K}$ and $R_{\\text{air}} = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'V_1 = \\frac{0.04 \\times 0.287 \\times 673.15}{400} = 0.01932\\text{ m}^3, \\qquad V_2 = 0.00966\\text{ m}^3',
      },
      {
        title: 'Part (a): Constant-pressure cooling to the stops ($1 \\to 2$)',
        explanation: 'With $P_2 = P_1 = 400\\text{ kPa}$, $T_2/T_1 = V_2/V_1 = 1/2$.',
        math: 'T_2 = \\frac{673.15}{2} = 336.58\\text{ K}\\;(63.43^\\circ\\text{C})',
      },
      {
        title: 'Part (b): Constant-volume cooling on the stops ($2 \\to 3$)',
        explanation: 'With $V_3 = V_2$, $T_3/T_2 = P_3/P_2$.',
        math: 'T_3 = 336.58 \\times \\frac{140}{400} = 117.80\\text{ K}\\;(-155.35^\\circ\\text{C})',
      },
    ],
    answerMath: '(a)\\;T_2 = 336.58\\text{ K}\\;(63.43^\\circ\\text{C}), \\qquad (b)\\;T_3 = 117.80\\text{ K}\\;(-155.35^\\circ\\text{C})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air gas constant' },
    ],
  },
];
