import type { WorkedExample } from '../../../../../../types/course';

export const secondLawStatementsExamples: WorkedExample[] = [
  {
    id: 'td-5-3',
    source: 'Part 5, Ex. 5.3 (pp. 177–178)',
    problem: 'A heat engine operates between $T_H = 400^\\circ\\text{C}$ and $T_L = 10^\\circ\\text{C}$. It is claimed to absorb $Q_H = 2000\\text{ kJ}$ and reject $Q_L = 400\\text{ kJ}$. Explain whether such an engine is possible.',
    problemMath: 'T_H = 673.15\\text{ K}, \\quad T_L = 283.15\\text{ K}, \\quad Q_H = 2000\\text{ kJ}, \\quad Q_L = 400\\text{ kJ}',
    steps: [
      {
        title: 'Calculate claimed engine efficiency',
        explanation: 'First Law gives $W_m = Q_H - Q_L$.',
        math: 'W_m = 2000 - 400 = 1600\\text{ kJ}, \\qquad \\eta = \\frac{1600}{2000} = 0.80\\;(80\\%)',
      },
      {
        title: 'Calculate reversible (Carnot) upper limit',
        explanation: 'Use Kelvin temperatures in $\\eta_C = 1 - T_L/T_H$.',
        math: '\\eta_C = 1 - \\frac{283.15}{673.15} = 0.5794 \\approx 0.58\\;(58\\%)',
      },
      {
        title: 'Compare against the Carnot limit',
        explanation: 'No heat engine can exceed the reversible efficiency between the same two reservoirs.',
        math: '\\eta = 0.80 > \\eta_C = 0.58 \\implies \\text{Impossible}',
      },
    ],
    answerMath: '\\text{Impossible}\\;(\\eta = 80\\% > \\eta_C = 57.9\\%)',
  },
  {
    id: 'td-5-6',
    source: 'Part 5, Ex. 5.6 (p. 180)',
    problem: 'A manufacturer claims a heat pump drawing heat from $T_L = 0^\\circ\\text{C}$ to keep a room at $T_H = 25^\\circ\\text{C}$ achieves a heating COP of $15$. Is this claim valid?',
    problemMath: 'T_L = 273.15\\text{ K}, \\qquad T_H = 298.15\\text{ K}, \\qquad \\text{COP}_{HP,\\text{claim}} = 15',
    steps: [
      {
        title: 'Compute maximum theoretical (Carnot) heating COP',
        explanation: 'Apply $\\text{COP}_{HP,C} = T_H/(T_H - T_L)$ in Kelvin.',
        math: '\\text{COP}_{HP,\\max} = \\frac{298.15}{298.15 - 273.15} = 11.93\\;(\\text{book: }11.9)',
      },
      {
        title: 'Compare claimed COP with maximum limit',
        explanation: 'The claim exceeds the reversible limit and violates the Second Law.',
        math: '15 > 11.93 \\implies \\text{Impossible}',
      },
    ],
    answerMath: '\\text{Invalid / impossible}\\;(\\text{COP}_{HP,\\max} = 11.93 < 15)',
  },
];

export const carnotHeatEnginesExamples: WorkedExample[] = [
  {
    id: 'td-5-1',
    source: 'Part 5, Ex. 5.1 (pp. 175–176)',
    problem: 'A Carnot heat engine absorbs $Q_H = 500\\text{ kJ}$ from a reservoir at $T_H = 652^\\circ\\text{C}$ and rejects heat to $T_L = 30^\\circ\\text{C}$. Find (a) $\\eta_C$, (b) $Q_L$, and (c) $W_C$.',
    problemMath: 'Q_H = 500\\text{ kJ}, \\qquad T_H = 925.15\\text{ K}, \\qquad T_L = 303.15\\text{ K}',
    steps: [
      {
        title: 'Part (a): Carnot thermal efficiency',
        explanation: 'Convert both temperatures to Kelvin and apply $\\eta_C = 1 - T_L/T_H$.',
        math: '\\eta_C = 1 - \\frac{303.15}{925.15} = 0.6723 \\approx 67.2\\%\\;(\\text{book: }0.67)',
      },
      {
        title: 'Part (b): Heat rejected to cold reservoir',
        explanation: 'For a reversible cycle, $Q_H/Q_L = T_H/T_L$.',
        math: 'Q_L = Q_H \\frac{T_L}{T_H} = 500 \\times \\frac{303.15}{925.15} = 163.8\\text{ kJ}',
      },
      {
        title: 'Part (c): Work output',
        explanation: 'Subtract rejected heat from absorbed heat (equivalently $Q_H \\eta_C$ using unrounded $\\eta_C$).',
        math: 'W_C = Q_H - Q_L = 500 - 163.8 = 336.2\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;\\eta_C = 0.672, \\qquad (b)\\;Q_L = 163.8\\text{ kJ}, \\qquad (c)\\;W_C = 336.2\\text{ kJ}',
  },
  {
    id: 'td-5-2',
    source: 'Part 5, Ex. 5.2 (pp. 176–177)',
    problem: 'A reversible heat engine has efficiency $\\eta_C = 0.60$, absorbs $Q_H = 1000\\text{ kJ}$ from $T_H = 600^\\circ\\text{C}$. Find (a) cold reservoir temperature $T_L$ and (b) $W_C$ and $Q_L$.',
    problemMath: '\\eta_C = 0.60, \\qquad Q_H = 1000\\text{ kJ}, \\qquad T_H = 873.15\\text{ K}',
    steps: [
      {
        title: 'Part (a): Solve for $T_L$',
        explanation: 'Substitute $\\eta_C = 0.60$ and $T_H = 873.15\\text{ K}$ into $\\eta_C = 1 - T_L/T_H$.',
        math: '0.60 = 1 - \\frac{T_L}{873.15} \\implies T_L = 0.40 \\times 873.15 = 349.26\\text{ K} = 76.11^\\circ\\text{C}',
      },
      {
        title: 'Part (b): Find $Q_L$ and $W_C$',
        explanation: 'Apply $Q_L/Q_H = T_L/T_H$ and energy balance $W_C = Q_H - Q_L$.',
        math: 'Q_L = 1000 \\times \\frac{349.26}{873.15} = 400\\text{ kJ}, \\qquad W_C = 1000 - 400 = 600\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;T_L = 349.26\\text{ K}\\;(76.11^\\circ\\text{C}), \\qquad (b)\\;Q_L = 400\\text{ kJ},\\;W_C = 600\\text{ kJ}',
  },
];

export const carnotRefrigeratorsHpExamples: WorkedExample[] = [
  {
    id: 'td-5-4',
    source: 'Part 5, Ex. 5.4 (pp. 178–179)',
    problem: 'A Carnot heat pump receives work $W_C = 1000\\text{ kJ}$ and operates between $T_L = -10^\\circ\\text{C}$ and $T_H = 50^\\circ\\text{C}$. Find (a) heating COP ($\\text{ITK}_C$) and (b) $Q_H$ and $Q_L$.',
    problemMath: 'W_C = 1000\\text{ kJ}, \\qquad T_H = 323.15\\text{ K}, \\qquad T_L = 263.15\\text{ K}',
    steps: [
      {
        title: 'Part (a): Carnot heating COP',
        explanation: 'Apply $\\text{ITK}_C = T_H/(T_H - T_L)$.',
        math: '\\text{ITK}_C = \\frac{323.15}{323.15 - 263.15} = \\frac{323.15}{60} = 5.386 \\approx 5.39\\;(\\text{book: }5.38)',
      },
      {
        title: 'Part (b): Heat delivered and heat absorbed',
        explanation: 'Use $Q_H = \\text{ITK}_C \\cdot W_C$ and $Q_L = Q_H - W_C$.',
        math: 'Q_H = 5.386 \\times 1000 = 5386\\text{ kJ}, \\qquad Q_L = 5386 - 1000 = 4386\\text{ kJ}',
      },
    ],
    answerMath: '\\text{ITK}_C = 5.39, \\qquad Q_H = 5386\\text{ kJ}, \\qquad Q_L = 4386\\text{ kJ}',
    note: 'The textbook truncates $5.3858$ to $5.38$, giving $Q_H = 5380\\text{ kJ}$ and $Q_L = 4380\\text{ kJ}$.',
  },
  {
    id: 'td-5-5',
    source: 'Part 5, Ex. 5.5 (pp. 179–180)',
    problem: 'A reversible refrigerator has cooling COP $\\text{STK}_C = 5$, absorbs $Q_L = 500\\text{ kJ}$ from the cold space, and rejects heat to $T_H = 40^\\circ\\text{C}$. Find (a) $T_L$ and (b) $W_C$ and $Q_H$.',
    problemMath: '\\text{STK}_C = 5, \\qquad Q_L = 500\\text{ kJ}, \\qquad T_H = 313.15\\text{ K}',
    steps: [
      {
        title: 'Part (a): Find cold reservoir temperature $T_L$',
        explanation: 'Solve $T_L/(T_H - T_L) = 5$.',
        math: '\\frac{T_L}{313.15 - T_L} = 5 \\implies 6 T_L = 5(313.15) \\implies T_L = 260.96\\text{ K} = -12.19^\\circ\\text{C}',
      },
      {
        title: 'Part (b): Work input and heat rejected',
        explanation: 'Use $W_C = Q_L/\\text{STK}_C$ and $Q_H = Q_L + W_C$.',
        math: 'W_C = \\frac{500}{5} = 100\\text{ kJ}, \\qquad Q_H = 500 + 100 = 600\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;T_L = 260.96\\text{ K}\\;(-12.19^\\circ\\text{C}), \\qquad (b)\\;W_C = 100\\text{ kJ},\\;Q_H = 600\\text{ kJ}',
  },
  {
    id: 'td-5-7',
    source: 'Part 5, Ex. 5.7 (pp. 180–181)',
    problem: 'Examine how the heating COP ($\\text{ITK}_C$) of a Carnot heat pump changes with $T_L$ when the hot reservoir temperature $T_H$ is held constant, and interpret the physical meaning.',
    problemMath: '\\text{ITK}_C(T_L) = \\frac{T_H}{T_H - T_L}, \\qquad T_H = \\text{const}, \\quad T_L < T_H',
    steps: [
      {
        title: 'Evaluate the behavior as $T_L$ increases toward $T_H$',
        explanation: 'The denominator $T_H - T_L$ shrinks toward zero, so $\\text{ITK}_C$ increases monotonically and hyperbolically (diverging as $T_L \\to T_H^-$).',
        math: '\\frac{d(\\text{ITK}_C)}{dT_L} = \\frac{T_H}{(T_H - T_L)^2} > 0',
      },
      {
        title: 'Physical interpretation',
        explanation: 'The smaller the temperature lift $T_H - T_L$, the less work is needed per unit of heat delivered — so heat pumps are far more efficient in mild climates or with warmer sources (e.g. geothermal).',
      },
    ],
    answerMath: '\\text{ITK}_C \\text{ rises hyperbolically as } T_L \\to T_H',
    note: 'The textbook sketch accidentally draws a straight line for $\\text{ITK}_C$ vs. $T_L$; mathematically it is a convex hyperbola.',
  },
  {
    id: 'td-5-8',
    source: 'Part 5, Ex. 5.8 (pp. 181–182)',
    problem: 'A reversible heat engine between $T_1 = 200^\\circ\\text{C}$ and $T_2 = 50^\\circ\\text{C}$ drives a reversible heat pump that heats a room at $T_3$ using a reservoir at $T_4 = 5^\\circ\\text{C}$. If $Q_4 = Q_1$, find the maximum room temperature $T_3$.',
    problemMath: 'T_1 = 473.15\\text{ K}, \\quad T_2 = 323.15\\text{ K}, \\quad T_4 = 278.15\\text{ K}, \\quad Q_4 = Q_1',
    steps: [
      {
        title: 'Work from the Carnot engine',
        explanation: 'Express $W$ in terms of $Q_1$.',
        math: '\\eta_C = 1 - \\frac{323.15}{473.15} = 0.3170 \\implies W = 0.3170\\,Q_1',
      },
      {
        title: 'Work required by the Carnot heat pump',
        explanation: 'Use $Q_3/Q_4 = T_3/T_4$ together with $Q_4 = Q_1$.',
        math: 'W = Q_3 - Q_4 = Q_4\\left(\\frac{T_3}{T_4} - 1\\right) = Q_1\\left(\\frac{T_3}{T_4} - 1\\right)',
      },
      {
        title: 'Equate work and solve for $T_3$',
        explanation: 'Cancel $Q_1$ from both sides.',
        math: '0.3170 = \\frac{T_3}{278.15} - 1 \\implies T_3 = 1.3170 \\times 278.15 = 366.32\\text{ K} = 93.17^\\circ\\text{C}',
      },
    ],
    answerMath: 'T_3 = 366.32\\text{ K} = 93.17^\\circ\\text{C}',
    note: 'Critical textbook typo: p. 182 prints $336.32\\text{ K} = 93.17^\\circ\\text{C}$; the true Kelvin value is $366.32\\text{ K}$ ($366.32 - 273.15 = 93.17^\\circ\\text{C}$).',
  },
  {
    id: 'td-5-9',
    source: 'Part 5, Ex. 5.9 (pp. 182–184)',
    problem: 'A reversible heat pump keeps a house at $T_1 = 20^\\circ\\text{C}$ in winter and cools it in summer. Heat leakage through walls is $q = 1800\\text{ kJ/h}$ per $1^\\circ\\text{C}$ difference. (a) When winter outdoor temperature is $0^\\circ\\text{C}$, find minimum power input. (b) Using the same power in summer, find the maximum outdoor temperature $T_{\\text{out}}$.',
    problemMath: 'T_1 = 293.15\\text{ K}, \\qquad q = 1800\\text{ kJ/(h}\\cdot^\\circ\\text{C)}',
    steps: [
      {
        title: 'Part (a): Winter heat loss and minimum power',
        explanation: 'Calculate $Q_1$ for $\\Delta T = 20^\\circ\\text{C}$, then divide by Carnot heating COP.',
        math: 'Q_1 = 1800(20 - 0) = 36000\\text{ kJ/h} = 10\\text{ kW}',
      },
      {
        title: 'Compute minimum winter power $W$',
        explanation: 'Use $\\text{ITK}_C = T_1/(T_1 - T_2) = 293.15/20$.',
        math: 'W = \\frac{36000 \\times 20}{293.15} = 2456.1\\text{ kJ/h} = 0.6822\\text{ kW}',
      },
      {
        title: 'Part (b): Summer maximum outdoor temperature',
        explanation: 'In cooling mode, $Q_1 = 1800\\Delta T$ and $\\text{STK}_C = T_1/\\Delta T = Q_1/W$.',
        math: '\\frac{293.15}{\\Delta T} = \\frac{1800\\,\\Delta T}{2456.1} \\implies \\Delta T^2 = 400 \\implies \\Delta T = 20^\\circ\\text{C} \\implies T_{\\text{out}} = 20 + 20 = 40^\\circ\\text{C}',
      },
    ],
    answerMath: '(a)\\;W_{\\min} = 2456\\text{ kJ/h} = 0.6822\\text{ kW}, \\qquad (b)\\;T_{\\text{out},\\max} = 40^\\circ\\text{C}',
    note: 'The textbook briefly misprints $1080$ and $3600$ on one line while computing the correct $W = 2456\\text{ kJ/h}$ from $36000\\text{ kJ/h}$.',
  },
];
