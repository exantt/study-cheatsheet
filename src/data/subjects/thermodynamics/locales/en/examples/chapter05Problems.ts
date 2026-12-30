import type { WorkedExample } from '../../../../../../types/course';

export const ch5ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-5-p1',
    source: 'Part 5, Problem 1 (p. 184)',
    problem: 'A refrigerator placed in a room at $25^\\circ\\text{C}$ keeps its refrigerated space at $2^\\circ\\text{C}$. The manufacturer claims a cooling coefficient of performance of $\\text{STK} = 13.5$. Is this refrigerator thermodynamically possible?',
    problemMath: 'T_H = 25^\\circ\\text{C} = 298.15\\text{ K}, \\quad T_L = 2^\\circ\\text{C} = 275.15\\text{ K}, \\quad \\text{STK}_{\\text{claim}} = 13.5',
    steps: [
      {
        title: 'Convert reservoir temperatures to Kelvin',
        explanation: 'Always use absolute temperatures in Carnot performance formulas.',
        math: 'T_H = 25 + 273.15 = 298.15\\text{ K}, \\qquad T_L = 2 + 273.15 = 275.15\\text{ K}',
      },
      {
        title: 'Compute the maximum reversible (Carnot) cooling COP',
        explanation: 'Apply $\\text{STK}_C = T_L / (T_H - T_L)$ between the same two reservoirs.',
        math: '\\text{STK}_C = \\frac{275.15}{298.15 - 275.15} = \\frac{275.15}{23} = 11.963 \\approx 11.96',
      },
      {
        title: 'Compare claimed COP against the Carnot limit',
        explanation: 'No refrigerator can exceed the reversible COP operating between the same thermal reservoirs.',
        math: '\\text{STK}_{\\text{claim}} = 13.5 > \\text{STK}_C = 11.96 \\implies \\text{Impossible}',
      },
    ],
    answerMath: '\\text{Impossible}\\;(\\text{STK}_C = 11.96 < 13.5)',
    note: 'The claim violates the Second Law of Thermodynamics (Clausius/Carnot limit).',
  },
  {
    id: 'td-5-p2',
    source: 'Part 5, Problem 2 (p. 184)',
    problem: 'A heat pump maintains a house at $24^\\circ\\text{C}$ when the outdoor temperature is $-5^\\circ\\text{C}$. If the house loses heat at a rate of $140{,}000\\text{ kJ/h}$, determine the minimum power input required ($W_{\\min}$ in $\\text{kJ/h}$ and $\\text{kW}$).',
    problemMath: 'T_H = 24^\\circ\\text{C}, \\quad T_L = -5^\\circ\\text{C}, \\quad \\dot{Q}_H = 140{,}000\\text{ kJ/h}',
    steps: [
      {
        title: 'Convert reservoir temperatures to Kelvin',
        explanation: 'Find both absolute temperatures and the temperature lift $\\Delta T$.',
        math: 'T_H = 24 + 273.15 = 297.15\\text{ K}, \\quad T_L = -5 + 273.15 = 268.15\\text{ K}, \\quad T_H - T_L = 29\\text{ K}',
      },
      {
        title: 'Compute the Carnot heating COP',
        explanation: 'Minimum power corresponds to a reversible (Carnot) heat pump with $\\text{ITK}_C = T_H / (T_H - T_L)$.',
        math: '\\text{ITK}_C = \\frac{297.15}{29} = 10.2466 \\approx 10.25',
      },
      {
        title: 'Solve for minimum power in $\\text{kJ/h}$ and $\\text{kW}$',
        explanation: 'Use $\\dot{W}_{\\min} = \\dot{Q}_H / \\text{ITK}_C$ without intermediate rounding, then divide by $3600\\text{ s/h}$.',
        math: '\\dot{W}_{\\min} = 140{,}000 \\times \\frac{29}{297.15} = 13{,}663.1\\text{ kJ/h} = \\frac{13{,}663.1}{3600} = 3.80\\text{ kW}',
      },
    ],
    answerMath: 'W_{\\min} = 13{,}663.1\\text{ kJ/h} = 3.80\\text{ kW}',
  },
  {
    id: 'td-5-p3',
    source: 'Part 5, Problem 3 (p. 184)',
    problem: 'A gasoline engine operates between reservoirs at $800^\\circ\\text{C}$ and $20^\\circ\\text{C}$. It is claimed to receive $Q_H = 250\\text{ kJ}$ of heat and deliver $W = 200\\text{ kJ}$ of work. (a) Find the claimed thermal efficiency $\\eta$. (b) Determine whether such an engine is possible.',
    problemMath: 'T_H = 800^\\circ\\text{C}, \\quad T_L = 20^\\circ\\text{C}, \\quad Q_H = 250\\text{ kJ}, \\quad W = 200\\text{ kJ}',
    steps: [
      {
        title: 'Part (a): Calculate claimed thermal efficiency',
        explanation: 'Apply the definition $\\eta = W / Q_H$.',
        math: '\\eta = \\frac{W}{Q_H} = \\frac{200}{250} = 0.80 = 80\\%',
      },
      {
        title: 'Convert reservoir temperatures to Kelvin',
        explanation: 'Prepare absolute temperatures for the Carnot upper bound.',
        math: 'T_H = 800 + 273.15 = 1073.15\\text{ K}, \\qquad T_L = 20 + 273.15 = 293.15\\text{ K}',
      },
      {
        title: 'Part (b): Compute Carnot efficiency and compare',
        explanation: 'Evaluate $\\eta_C = 1 - T_L / T_H$ and check against the claimed $80\\%$.',
        math: '\\eta_C = 1 - \\frac{293.15}{1073.15} = 0.7268 = 72.68\\% < 80\\% \\implies \\text{Impossible}',
      },
    ],
    answerMath: '(a)\\;\\eta = 80\\%, \\qquad (b)\\;\\text{Impossible}\\;(\\eta_C = 72.68\\% < 80\\%)',
  },
  {
    id: 'td-5-p4',
    source: 'Part 5, Problem 4 (p. 185)',
    problem: 'A Carnot heat engine absorbs $620\\text{ kJ}$ of heat from a high-temperature reservoir and rejects $270\\text{ kJ}$ to a cold reservoir at $20^\\circ\\text{C}$. Find (a) the Carnot efficiency $\\eta_C$, and (b) the hot reservoir temperature $T_H$ (in $\\text{K}$ and $^\\circ\\text{C}$).',
    problemMath: 'Q_H = 620\\text{ kJ}, \\qquad Q_L = 270\\text{ kJ}, \\qquad T_L = 20^\\circ\\text{C} = 293.15\\text{ K}',
    steps: [
      {
        title: 'Part (a): Find Carnot thermal efficiency',
        explanation: 'Use $\\eta_C = 1 - Q_L / Q_H$ (equivalently $W_C = 620 - 270 = 350\\text{ kJ}$ and $\\eta_C = 350/620$).',
        math: '\\eta_C = 1 - \\frac{270}{620} = \\frac{350}{620} = 0.5645 = 56.45\\%',
      },
      {
        title: 'Part (b): Compute hot reservoir temperature $T_H$',
        explanation: 'For a reversible Carnot engine, $T_H / T_L = Q_H / Q_L$. Substitute $T_L = 293.15\\text{ K}$.',
        math: 'T_H = T_L \\frac{Q_H}{Q_L} = 293.15 \\times \\frac{620}{270} = 673.16\\text{ K}',
      },
      {
        title: 'Convert $T_H$ to Celsius',
        explanation: 'Subtract $273.15$ to express the result in $^\\circ\\text{C}$.',
        math: 'T_H = 673.16 - 273.15 = 400.01^\\circ\\text{C} \\approx 400^\\circ\\text{C}',
      },
    ],
    answerMath: '(a)\\;\\eta_C = 56.45\\%, \\qquad (b)\\;T_H = 673.16\\text{ K}\\;(400.01^\\circ\\text{C})',
  },
  {
    id: 'td-5-p5',
    source: 'Part 5, Problem 5 (p. 185)',
    problem: 'A Carnot heat pump operates between $T_H = 50^\\circ\\text{C}$ and $T_L = -10^\\circ\\text{C}$ and receives a work input of $W_C = 1000\\text{ kJ}$. Find the heating coefficient of performance ($\\text{ITK}_C$) and the heat delivered $Q_H$.',
    problemMath: 'T_H = 50^\\circ\\text{C}, \\qquad T_L = -10^\\circ\\text{C}, \\qquad W_C = 1000\\text{ kJ}',
    steps: [
      {
        title: 'Convert reservoir temperatures to Kelvin',
        explanation: 'Compute $T_H$, $T_L$, and the temperature difference.',
        math: 'T_H = 50 + 273.15 = 323.15\\text{ K}, \\quad T_L = -10 + 273.15 = 263.15\\text{ K}, \\quad T_H - T_L = 60\\text{ K}',
      },
      {
        title: 'Calculate the Carnot heating COP',
        explanation: 'Apply $\\text{ITK}_C = T_H / (T_H - T_L)$.',
        math: '\\text{ITK}_C = \\frac{323.15}{60} = 5.3858 \\approx 5.39',
      },
      {
        title: 'Determine the heat delivered $Q_H$',
        explanation: 'Multiply the unrounded $\\text{ITK}_C$ by the work input $W_C$.',
        math: 'Q_H = \\text{ITK}_C \\cdot W_C = \\frac{323.15}{60} \\times 1000 = 5385.8\\text{ kJ} \\approx 5386\\text{ kJ}',
      },
    ],
    answerMath: '\\text{ITK}_C = 5.39, \\qquad Q_H = 5385.8\\text{ kJ}',
    note: 'Same operating parameters as Part 5, Example 5.4; using rounded $\\text{ITK}_C = 5.39$ gives $Q_H = 5390\\text{ kJ}$.',
  },
  {
    id: 'td-5-p6',
    source: 'Part 5, Problem 6 (p. 185)',
    problem: 'The same Carnot device from Problem 5 ($T_H = 50^\\circ\\text{C}$, $T_L = -10^\\circ\\text{C}$, $W_C = 1000\\text{ kJ}$) is operated as a refrigerator. Find the cooling coefficient of performance ($\\text{STK}_C$) and the heat absorbed $Q_L$, and verify that $\\text{ITK}_C - \\text{STK}_C = 1$.',
    problemMath: 'T_H = 323.15\\text{ K}, \\qquad T_L = 263.15\\text{ K}, \\qquad W_C = 1000\\text{ kJ}',
    steps: [
      {
        title: 'Calculate the Carnot cooling COP',
        explanation: 'Apply $\\text{STK}_C = T_L / (T_H - T_L)$ with $T_H - T_L = 60\\text{ K}$.',
        math: '\\text{STK}_C = \\frac{263.15}{60} = 4.3858 \\approx 4.39',
      },
      {
        title: 'Determine the heat absorbed $Q_L$',
        explanation: 'Use $Q_L = \\text{STK}_C \\cdot W_C$ (also consistent with $Q_L = Q_H - W_C$).',
        math: 'Q_L = \\text{STK}_C \\cdot W_C = \\frac{263.15}{60} \\times 1000 = 4385.8\\text{ kJ} \\approx 4386\\text{ kJ}',
      },
      {
        title: 'Verify the universal COP identity',
        explanation: 'Subtract $\\text{STK}_C$ from $\\text{ITK}_C$ obtained in Problem 5.',
        math: '\\text{ITK}_C - \\text{STK}_C = \\frac{323.15}{60} - \\frac{263.15}{60} = \\frac{60}{60} = 1',
      },
    ],
    answerMath: '\\text{STK}_C = 4.39, \\qquad Q_L = 4385.8\\text{ kJ}, \\qquad \\text{ITK}_C - \\text{STK}_C = 1',
  },
  {
    id: 'td-5-p7',
    source: 'Part 5, Problem 7 (p. 185)',
    problem: 'An inventor claims to have developed a heat engine operating between $T_H = 800^\\circ\\text{C}$ and $T_L = 25^\\circ\\text{C}$ with a thermal efficiency of $80\\%$. Show thermodynamically whether this claim is possible.',
    problemMath: 'T_H = 800^\\circ\\text{C}, \\qquad T_L = 25^\\circ\\text{C}, \\qquad \\eta_{\\text{claim}} = 80\\%',
    steps: [
      {
        title: 'Convert reservoir temperatures to Kelvin',
        explanation: 'Express both temperatures on the absolute Kelvin scale.',
        math: 'T_H = 800 + 273.15 = 1073.15\\text{ K}, \\qquad T_L = 25 + 273.15 = 298.15\\text{ K}',
      },
      {
        title: 'Calculate the reversible (Carnot) upper limit',
        explanation: 'Apply $\\eta_C = 1 - T_L / T_H$ for the given reservoirs.',
        math: '\\eta_C = 1 - \\frac{298.15}{1073.15} = 0.7222 = 72.22\\%',
      },
      {
        title: 'Evaluate feasibility via the Carnot principle',
        explanation: 'The claimed efficiency exceeds the maximum efficiency of any reversible engine between the same reservoirs.',
        math: '\\eta_{\\text{claim}} = 80\\% > \\eta_C = 72.22\\% \\implies \\text{Impossible}',
      },
    ],
    answerMath: '\\text{Impossible}\\;(\\eta_C = 72.22\\% < 80\\%)',
    note: 'Compare with Problem 3: raising the sink temperature from $20^\\circ\\text{C}$ to $25^\\circ\\text{C}$ drops the maximum efficiency from $72.68\\%$ to $72.22\\%$.',
  },
];
