import type { WorkedExample } from '../../../../../../types/course';

export const pureSubstancePhasesExamples: WorkedExample[] = [
  {
    id: 'td-2-2',
    source: 'Part 2, Ex. 2.2 (p. 46)',
    problem: 'Determine the phase of water at $P = 150\\text{ kPa}$ and $T = 120^\\circ\\text{C}$.',
    problemMath: 'P = 150\\text{ kPa} = 0.15\\text{ MPa}, \\qquad T = 120^\\circ\\text{C}',
    steps: [
      {
        title: 'Look up saturation temperature at the given pressure',
        explanation: 'From the saturated water pressure table at $P = 0.15\\text{ MPa}$ ($150\\text{ kPa}$), read $T_d$.',
        math: 'T_d = 111.37^\\circ\\text{C}',
      },
      {
        title: 'Compare $T$ with $T_d$',
        explanation: 'When the actual temperature exceeds the boiling (saturation) temperature at that pressure, the substance is in the superheated vapor region.',
        math: 'T = 120^\\circ\\text{C} > T_d = 111.37^\\circ\\text{C}',
      },
    ],
    answerMath: '\\text{Superheated vapor region}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['140 kPa', '160 kPa'], caption: 'Bracket 150 kPa' },
    ],
  },
  {
    id: 'td-2-3',
    source: 'Part 2, Ex. 2.3 (p. 47)',
    problem: 'Determine the phase of water at $P = 200\\text{ kPa}$ and $T = 100^\\circ\\text{C}$.',
    problemMath: 'P = 200\\text{ kPa} = 0.2\\text{ MPa}, \\qquad T = 100^\\circ\\text{C}',
    steps: [
      {
        title: 'Look up saturation temperature at $0.2\\text{ MPa}$',
        explanation: 'Read the boiling temperature corresponding to $P = 200\\text{ kPa}$ from the saturated water pressure table.',
        math: 'T_d = 120.23^\\circ\\text{C}',
      },
      {
        title: 'Compare $T$ with $T_d$',
        explanation: 'Because the water is cooler than its boiling temperature at $200\\text{ kPa}$, it has not begun to boil.',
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
    source: 'Part 2, Ex. 2.1 (p. 46)',
    problem: 'Find the total volume of $10\\text{ kg}$ of wet steam at $T = 100^\\circ\\text{C}$ with a quality of $x = 0.3$.',
    problemMath: 'm = 10\\text{ kg}, \\qquad T = 100^\\circ\\text{C}, \\qquad x = 0.3, \\qquad V = ?',
    steps: [
      {
        title: 'Read saturated liquid and vapor specific volumes',
        explanation: 'From the saturated water temperature table at $100^\\circ\\text{C}$:',
        math: 'v_s = 0.001044\\text{ m}^3/\\text{kg}, \\qquad v_b = 1.673\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Compute mixture specific volume',
        explanation: 'Apply the wet vapor quality relation $v = v_s + x(v_b - v_s)$.',
        math: 'v = 0.001044 + 0.3(1.673 - 0.001044) = 0.50263\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Multiply by total mass',
        explanation: 'Convert specific volume to total volume using $V = m v$.',
        math: 'V = 10 \\times 0.50263 = 5.0263\\text{ m}^3',
      },
    ],
    answerMath: 'V = 5.0263\\text{ m}^3',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['100'], caption: 'Saturated water at 100 °C' },
    ],
  },
  {
    id: 'td-2-4',
    source: 'Part 2, Ex. 2.4 (p. 49)',
    problem: 'Find the specific volume of water at $P = 1\\text{ MPa}$ and (a) $T = 200^\\circ\\text{C}$, (b) $T = 270^\\circ\\text{C}$.',
    problemMath: 'P = 1\\text{ MPa}, \\qquad (a)\\;T = 200^\\circ\\text{C}, \\qquad (b)\\;T = 270^\\circ\\text{C}',
    steps: [
      {
        title: 'Verify the phase region at $1\\text{ MPa}$',
        explanation: 'From the saturated water pressure table, $T_d = 179.88^\\circ\\text{C}$ at $1\\text{ MPa}$. Both temperatures exceed $T_d$, so both states are superheated vapor.',
        math: '200^\\circ\\text{C} > 179.88^\\circ\\text{C}, \\qquad 270^\\circ\\text{C} > 179.88^\\circ\\text{C}',
      },
      {
        title: 'Part (a): Direct lookup at $1\\text{ MPa}, 200^\\circ\\text{C}$',
        explanation: 'Read $v$ directly from the superheated water vapor table.',
        math: 'v = 0.2060\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Part (b): Linear interpolation at $1\\text{ MPa}, 270^\\circ\\text{C}$',
        explanation: 'Interpolate between $T_1 = 250^\\circ\\text{C}$ ($v_1 = 0.2327\\text{ m}^3/\\text{kg}$) and $T_2 = 300^\\circ\\text{C}$ ($v_2 = 0.2580\\text{ m}^3/\\text{kg}$).',
        math: '\\frac{270 - 250}{300 - 250} = \\frac{v - 0.2327}{0.2580 - 0.2327} \\implies v = 0.2327 + 0.4(0.0253) = 0.2428\\text{ m}^3/\\text{kg}',
      },
    ],
    answerMath: '(a)\\;v = 0.2060\\text{ m}^3/\\text{kg}, \\qquad (b)\\;v = 0.2428\\text{ m}^3/\\text{kg}',
    note: 'The textbook briefly misprints $T_d = 189.88^\\circ\\text{C}$ once before writing the correct $179.88^\\circ\\text{C}$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.0 MPa'], caption: 'Td at 1.0 MPa' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['200', '260', '280'], caption: '1.0 MPa superheated block' },
    ],
  },
  {
    id: 'td-2-5',
    source: 'Part 2, Ex. 2.5 (p. 50)',
    problem: 'Find the specific volume of water at $P = 1.6\\text{ MPa}$ and $T = 300^\\circ\\text{C}$.',
    problemMath: 'P = 1.6\\text{ MPa}, \\qquad T = 300^\\circ\\text{C}, \\qquad v = ?',
    steps: [
      {
        title: 'Check the phase region',
        explanation: 'At $P = 1.6\\text{ MPa}$, saturation temperature is $T_d = 201.37^\\circ\\text{C}$. Since $300^\\circ\\text{C} > 201.37^\\circ\\text{C}$, water is superheated vapor.',
        math: 'T = 300^\\circ\\text{C} > T_d = 201.37^\\circ\\text{C}',
      },
      {
        title: 'Interpolate with respect to pressure at $300^\\circ\\text{C}$',
        explanation: 'Read the bracketing pressure blocks in the superheated vapor table: at $P_1 = 1\\text{ MPa}$, $v_1 = 0.2580\\text{ m}^3/\\text{kg}$; at $P_2 = 2\\text{ MPa}$, $v_2 = 0.1255\\text{ m}^3/\\text{kg}$.',
        math: '\\frac{1.6 - 1}{2 - 1} = \\frac{v - 0.2580}{0.1255 - 0.2580} \\implies v = 0.2580 - 0.6(0.1325) = 0.1785\\text{ m}^3/\\text{kg}',
      },
    ],
    answerMath: 'v = 0.1785\\text{ m}^3/\\text{kg}',
    note: 'Because $v$ varies roughly as $1/P$, linear interpolation in pressure is a standard textbook approximation when finer pressure blocks are not tabulated.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.6 MPa'], caption: 'Td at 1.6 MPa' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['300'], caption: '1.0 MPa at 300 °C' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['300'], caption: '2.0 MPa at 300 °C' },
    ],
  },
  {
    id: 'td-2-6',
    source: 'Part 2, Ex. 2.6 (pp. 51–52)',
    problem: 'A frictionless piston-cylinder with stops contains $2\\text{ kg}$ of superheated steam at $200\\text{ kPa}$ and $300^\\circ\\text{C}$. Heat is slowly removed: the piston descends until hitting the stops at $T_2 = 200^\\circ\\text{C}$, then cooling continues at constant volume to $P_3 = 100\\text{ kPa}$. Find (b) the volume at the stops, (c) final quality $x_3$, and (d) final temperature $T_3$.',
    problemMath: 'm = 2\\text{ kg}, \\quad (200\\text{ kPa}, 300^\\circ\\text{C}) \\xrightarrow{P=C} 200^\\circ\\text{C} \\xrightarrow{V=C} 100\\text{ kPa}',
    steps: [
      {
        title: 'State 1 and State 2 (constant-pressure cooling)',
        explanation: 'At $P_1 = P_2 = 200\\text{ kPa}$, $T_d = 120.23^\\circ\\text{C}$. Both $300^\\circ\\text{C}$ and $200^\\circ\\text{C}$ are in the superheated vapor region. Read $v_1$ and $v_2$ from the superheated steam table.',
        math: 'v_1 = 1.3162\\text{ m}^3/\\text{kg}, \\qquad v_2 = 1.0804\\text{ m}^3/\\text{kg}, \\qquad V_2 = m v_2 = 2(1.0804) = 2.1608\\text{ m}^3',
      },
      {
        title: 'State 3 (constant-volume cooling on the stops)',
        explanation: 'Because the piston rests on the stops, $v_3 = v_2 = 1.0804\\text{ m}^3/\\text{kg}$. Compare against saturated values at $P_3 = 100\\text{ kPa}$ ($v_s = 0.0010434$, $v_b = 1.694\\text{ m}^3/\\text{kg}$).',
        math: 'v_s < v_3 < v_b \\implies \\text{Wet vapor region}',
      },
      {
        title: 'Calculate final quality $x_3$ and temperature $T_3$',
        explanation: 'Apply the lever rule for quality. In the wet vapor region, $T_3$ equals the saturation temperature at $100\\text{ kPa}$.',
        math: 'x_3 = \\frac{1.0804 - 0.0010434}{1.694 - 0.0010434} = 0.6375 \\approx 0.64, \\qquad T_3 = T_{d@100\\text{ kPa}} = 99.63^\\circ\\text{C} \\approx 100^\\circ\\text{C}',
      },
    ],
    answerMath: 'v_2 = 1.0804\\text{ m}^3/\\text{kg}\\;(V_2 = 2.1608\\text{ m}^3), \\qquad x_3 = 0.64, \\qquad T_3 = 99.63^\\circ\\text{C}\\;(\\approx 100^\\circ\\text{C})',
    note: 'The textbook stops at specific volume $v_2 = 1.0804\\text{ m}^3/\\text{kg}$ without multiplying by $m = 2\\text{ kg}$, and rounds $T_{d@100\\text{ kPa}} = 99.63^\\circ\\text{C}$ to $100^\\circ\\text{C}$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '0.20 MPa'], caption: 'Saturation at 100 kPa & 200 kPa' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['200', '300'], caption: 'States 1 & 2 at 200 kPa' },
    ],
  },
];

export const idealGasProcessesExamples: WorkedExample[] = [
  {
    id: 'td-2-7',
    source: 'Part 2, Ex. 2.7 (pp. 54–55)',
    problem: 'A room with a volume of $120\\text{ m}^3$ is at $100\\text{ kPa}$ and $25^\\circ\\text{C}$. Find the mass of air in the room ($R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$).',
    problemMath: 'V = 120\\text{ m}^3, \\qquad P = 100\\text{ kPa}, \\qquad T = 25^\\circ\\text{C}',
    steps: [
      {
        title: 'Convert temperature to Kelvin',
        explanation: 'The ideal gas law always requires absolute temperature.',
        math: 'T = 25 + 273.15 = 298.15\\text{ K}',
      },
      {
        title: 'Solve $PV = mRT$ for mass',
        explanation: 'Since $1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ}$, the units cancel cleanly to kilograms.',
        math: 'm = \\frac{PV}{RT} = \\frac{100 \\times 120}{0.287 \\times 298.15} = 140.24\\text{ kg} \\approx 140.3\\text{ kg}',
      },
    ],
    answerMath: 'm \\approx 140.24\\text{ kg}\\;(\\text{book: }140.3\\text{ kg})',
    note: 'Using $T = 298\\text{ K}$ gives $140.31\\text{ kg}$, matching the textbook rounding of $140.3\\text{ kg}$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air gas constant' },
    ],
  },
  {
    id: 'td-2-8',
    source: 'Part 2, Ex. 2.8 (pp. 56–57)',
    problem: 'A vertical frictionless piston-cylinder with stops contains $0.05\\text{ kg}$ of air at $600^\\circ\\text{C}$ and $0.2\\text{ MPa}$. Air cools slowly until the piston hits the stops at half the initial volume. Cooling continues until pressure drops to $150\\text{ kPa}$. Find (a) temperature at the stops and (b) final temperature.',
    problemMath: 'm = 0.05\\text{ kg}, \\quad P_1 = 200\\text{ kPa}, \\quad T_1 = 600^\\circ\\text{C}, \\quad V_2 = V_1/2, \\quad P_3 = 150\\text{ kPa}',
    steps: [
      {
        title: 'Convert $T_1$ and find initial volume',
        explanation: 'Use $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ and absolute temperature.',
        math: 'T_1 = 600 + 273.15 = 873.15\\text{ K}, \\qquad V_1 = \\frac{0.05 \\times 0.287 \\times 873.15}{200} = 0.0626\\text{ m}^3',
      },
      {
        title: 'Process 1–2 ($P = \\text{const}$): find $T_2$',
        explanation: 'Before hitting the stops, pressure stays constant so $T_2/T_1 = V_2/V_1$.',
        math: 'T_2 = T_1 \\frac{V_2}{V_1} = 873.15 \\times \\frac{1}{2} = 436.58\\text{ K}\\;(163.43^\\circ\\text{C})',
      },
      {
        title: 'Process 2–3 ($V = \\text{const}$): find $T_3$',
        explanation: 'Once on the stops, volume is fixed so $T_3/T_2 = P_3/P_2$ with $P_2 = P_1 = 200\\text{ kPa}$.',
        math: 'T_3 = T_2 \\frac{P_3}{P_2} = 436.58 \\times \\frac{150}{200} = 327.44\\text{ K} \\approx 327\\text{ K}\\;(54.3^\\circ\\text{C})',
      },
    ],
    answerMath: '(a)\\;T_2 = 436.58\\text{ K}, \\qquad (b)\\;T_3 = 327.4\\text{ K}\\;(\\approx 327\\text{ K})',
    note: 'In part (a), the scan misprints $426.58\\text{ K}$, then uses the correct $436.58\\text{ K}$ in part (b).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air gas constant' },
    ],
  },
  {
    id: 'td-2-9',
    source: 'Part 2, Ex. 2.9 (pp. 58–59)',
    problem: 'A piston-cylinder contains $0.05\\text{ m}^3$ of air at $100\\text{ kPa}$ and $25^\\circ\\text{C}$. After a quasi-equilibrium $PV = \\text{const}$ process, pressure drops to $50\\text{ kPa}$. Find the mass of air, final volume, and final temperature.',
    problemMath: 'V_1 = 0.05\\text{ m}^3, \\quad P_1 = 100\\text{ kPa}, \\quad T_1 = 25^\\circ\\text{C}, \\quad PV = C, \\quad P_2 = 50\\text{ kPa}',
    steps: [
      {
        title: 'Calculate mass of air',
        explanation: 'Use $T_1 = 298.15\\text{ K}$ and $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'm = \\frac{P_1 V_1}{R T_1} = \\frac{100 \\times 0.05}{0.287 \\times 298.15} = 0.0584\\text{ kg} \\approx 0.058\\text{ kg}',
      },
      {
        title: 'Find final volume',
        explanation: 'Apply $P_1 V_1 = P_2 V_2$.',
        math: 'V_2 = \\frac{P_1 V_1}{P_2} = \\frac{100 \\times 0.05}{50} = 0.1\\text{ m}^3',
      },
      {
        title: 'Find final temperature',
        explanation: 'For an ideal gas, $PV = mRT = \\text{const}$ implies constant temperature.',
        math: 'T_2 = T_1 = 25^\\circ\\text{C}\\;(298.15\\text{ K})',
      },
    ],
    answerMath: 'm = 0.058\\text{ kg}, \\qquad V_2 = 0.1\\text{ m}^3, \\qquad T_2 = 25^\\circ\\text{C}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air gas constant' },
    ],
  },
  {
    id: 'td-2-10',
    source: 'Part 2, Ex. 2.10 (p. 60)',
    problem: 'A frictionless piston-cylinder contains nitrogen ($\\text{N}_2$, $R = 0.2968\\text{ kJ/(kg}\\cdot\\text{K)}$) at $150\\text{ kPa}$, $15^\\circ\\text{C}$, and $0.2\\text{ m}^3$. It undergoes a quasi-equilibrium polytropic compression $PV^{1.25} = \\text{const}$ to $600\\text{ kPa}$. Find the final volume and temperature.',
    problemMath: 'P_1 = 150\\text{ kPa}, \\quad T_1 = 15^\\circ\\text{C}, \\quad V_1 = 0.2\\text{ m}^3, \\quad n = 1.25, \\quad P_2 = 600\\text{ kPa}',
    steps: [
      {
        title: 'Find mass of nitrogen',
        explanation: 'Convert $T_1 = 15 + 273.15 = 288.15\\text{ K}$ and apply the ideal gas law.',
        math: 'm = \\frac{150 \\times 0.2}{0.2968 \\times 288.15} = 0.3508\\text{ kg} \\approx 0.35\\text{ kg}',
      },
      {
        title: 'Find final volume from $PV^{1.25} = \\text{const}$',
        explanation: 'Raise the pressure ratio to the power $1/n = 1/1.25 = 0.8$.',
        math: 'V_2 = V_1 \\left(\\frac{P_1}{P_2}\\right)^{1/n} = 0.2 \\left(\\frac{150}{600}\\right)^{0.8} = 0.0660\\text{ m}^3',
      },
      {
        title: 'Find final temperature',
        explanation: 'Apply the polytropic temperature-pressure relation.',
        math: 'T_2 = T_1 \\left(\\frac{P_2}{P_1}\\right)^{\\frac{n-1}{n}} = 288.15 \\left(\\frac{600}{150}\\right)^{0.2} = 380.22\\text{ K}',
      },
    ],
    answerMath: 'V_2 = 0.066\\text{ m}^3, \\qquad T_2 = 380.2\\text{ K}\\;(\\text{book: }381\\text{ K})',
    note: 'The textbook prints $R = 0.287$ in the denominator of $m$ by mistake while computing the answer with $R_{\\text{N}_2} = 0.2968\\text{ kJ/(kg}\\cdot\\text{K)}$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'], caption: 'Nitrogen gas constant' },
    ],
  },
];

export const realGasesCompressibilityExamples: WorkedExample[] = [
  {
    id: 'td-2-11',
    source: 'Part 2, Ex. 2.11 (pp. 65–66)',
    problem: 'Find the specific volume of Freon-12 (R-12) at $P = 1\\text{ MPa}$ and $T = 50^\\circ\\text{C}$ using: (a) R-12 property tables, (b) ideal gas equation, and (c) generalized compressibility chart. Given $R = 0.06876\\text{ kJ/(kg}\\cdot\\text{K)}$, $P_k = 4.158\\text{ MPa}$, $T_k = 385.15\\text{ K}$.',
    problemMath: 'P = 1\\text{ MPa}, \\qquad T = 50^\\circ\\text{C} = 323.15\\text{ K}, \\qquad v = ?',
    steps: [
      {
        title: 'Part (a): Property table (exact reference)',
        explanation: 'At $1\\text{ MPa}$, $T_d = 41.64^\\circ\\text{C} < 50^\\circ\\text{C}$, so R-12 is superheated vapor. Read directly from the R-12 superheated table.',
        math: 'v_{\\text{table}} = 0.018366\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Part (b): Ideal gas approximation and error',
        explanation: 'Compute $v = RT/P$ and compare with the table value.',
        math: 'v_{\\text{ideal}} = \\frac{0.06876 \\times 323.15}{1000} = 0.02222\\text{ m}^3/\\text{kg}, \\qquad \\text{Error} = \\frac{0.02222 - 0.018366}{0.018366} \\times 100 = 21\\%',
      },
      {
        title: 'Part (c): Generalized compressibility chart',
        explanation: 'Calculate reduced pressure and reduced temperature, then read $z = 0.83$ from the Nelson-Obert chart.',
        math: 'P_i = \\frac{1}{4.158} = 0.24, \\qquad T_i = \\frac{323.15}{385.15} = 0.84 \\implies z = 0.83',
      },
      {
        title: 'Compute corrected specific volume and error',
        explanation: 'Multiply the ideal-gas specific volume by $z$.',
        math: 'v = z\\,\\frac{RT}{P} = 0.83 \\times 0.02222 = 0.01844\\text{ m}^3/\\text{kg}, \\qquad \\text{Error} = \\frac{0.01844 - 0.018366}{0.018366} \\times 100 = 0.4\\%',
      },
    ],
    answerMath: '(a)\\;0.018366\\text{ m}^3/\\text{kg}, \\qquad (b)\\;0.02222\\;(21\\%\\text{ err}), \\qquad (c)\\;0.01844\\;(0.4\\%\\text{ err})',
    note: 'The exact textbook R-12 superheated value at $1\\text{ MPa}, 50^\\circ\\text{C}$ is $0.018366\\text{ m}^3/\\text{kg}$. The nearest tabulated superheated block in the reference tables is $P = 960.3\\text{ kPa}$, which lists $v = 0.0193\\text{ m}^3/\\text{kg}$ at $50^\\circ\\text{C}$.',
    tableRefs: [
      { tableId: 'E4', highlightKeys: ['Freon-12'], caption: 'Critical constants of R-12' },
      { tableId: 'E5', highlightKeys: ['Freon-12'], caption: 'Gas constant of R-12' },
      { tableId: 'E9', highlightKeys: ['50'], caption: 'Saturated R-12 at 50 °C' },
      { tableId: 'E10-960.3kPa', highlightKeys: ['50'], caption: 'Nearest superheated block (960.3 kPa)' },
    ],
  },
];
