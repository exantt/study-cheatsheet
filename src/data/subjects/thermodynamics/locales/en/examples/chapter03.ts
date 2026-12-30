import type { WorkedExample } from '../../../../../../types/course';

export const boundaryWorkExamples: WorkedExample[] = [
  {
    id: 'td-3-1',
    source: 'Part 3, Ex. 3.1 (p. 78)',
    problem: 'Using the piston-cylinder with stops from Ex. 2.8 ($P_1 = 200\\text{ kPa}$, $V_1 = 2.6324\\text{ m}^3$, cooled at constant pressure to stops $V_2 = 2.1608\\text{ m}^3$, then cooled at constant volume to state 3), find the work transfer for each process and the total work.',
    problemMath: 'P_1 = 200\\text{ kPa}, \\qquad V_1 = 2.6324\\text{ m}^3, \\qquad V_2 = V_3 = 2.1608\\text{ m}^3',
    steps: [
      {
        title: 'Process 1–2 (quasi-equilibrium $P = \\text{const}$)',
        explanation: 'Apply $W_{12} = P_1(V_2 - V_1)$. Volume decreases, so work is negative (done on the system).',
        math: 'W_{12} = 200(2.1608 - 2.6324) = -94.32\\text{ kJ}',
      },
      {
        title: 'Process 2–3 (quasi-equilibrium $V = \\text{const}$)',
        explanation: 'No boundary motion occurs while the piston sits on the stops.',
        math: 'W_{23} = 0',
      },
      {
        title: 'Total work',
        explanation: 'Sum the work transfers of both steps.',
        math: 'W_T = W_{12} + W_{23} = -94.32 + 0 = -94.32\\text{ kJ}',
      },
    ],
    answerMath: 'W_{12} = -94.32\\text{ kJ}, \\qquad W_{23} = 0, \\qquad W_T = -94.32\\text{ kJ}',
  },
  {
    id: 'td-3-2',
    source: 'Part 3, Ex. 3.2 (p. 79)',
    problem: 'A piston-cylinder contains air at $P_1 = 100\\text{ kPa}$, $T_1 = 25^\\circ\\text{C}$, and $V_1 = 0.05\\text{ m}^3$. It expands quasi-equilibrated at constant pressure to $V_2 = 0.1\\text{ m}^3$. Find (a) the final temperature and (b) the work done.',
    problemMath: 'P = 100\\text{ kPa}, \\quad T_1 = 298.15\\text{ K}, \\quad V_1 = 0.05\\text{ m}^3 \\to V_2 = 0.1\\text{ m}^3',
    steps: [
      {
        title: 'Part (a): Find final temperature',
        explanation: 'At constant pressure for an ideal gas, $T_2/T_1 = V_2/V_1$.',
        math: 'T_2 = 298.15 \\times \\frac{0.1}{0.05} = 596.3\\text{ K}\\;(323.15^\\circ\\text{C})',
      },
      {
        title: 'Part (b): Compute isobaric boundary work',
        explanation: 'Use $W_{12} = P(V_2 - V_1)$. Positive sign confirms work is done by the air.',
        math: 'W_{12} = 100(0.1 - 0.05) = 5\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;T_2 = 596.3\\text{ K}, \\qquad (b)\\;W_{12} = 5\\text{ kJ}',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
  {
    id: 'td-3-3',
    source: 'Part 3, Ex. 3.3 (pp. 80–81)',
    problem: 'A piston-cylinder contains air at $P_1 = 100\\text{ kPa}$, $T_1 = 25^\\circ\\text{C}$, and $V_1 = 0.05\\text{ m}^3$. Through a quasi-equilibrium isothermal process, pressure drops to $P_2 = 75\\text{ kPa}$. Find the final volume and work transfer.',
    problemMath: 'P_1 = 100\\text{ kPa}, \\quad V_1 = 0.05\\text{ m}^3, \\quad T = C, \\quad P_2 = 75\\text{ kPa}',
    steps: [
      {
        title: 'Calculate final volume',
        explanation: 'For an ideal gas at constant temperature, $P_1 V_1 = P_2 V_2$.',
        math: 'V_2 = \\frac{100 \\times 0.05}{75} = 0.0667\\text{ m}^3',
      },
      {
        title: 'Calculate isothermal work',
        explanation: 'Apply $W_{12} = P_1 V_1 \\ln(V_2/V_1) = P_1 V_1 \\ln(P_1/P_2)$.',
        math: 'W_{12} = 100 \\times 0.05 \\times \\ln\\frac{0.0667}{0.05} = 1.44\\text{ kJ}',
      },
    ],
    answerMath: 'V_2 = 0.0667\\text{ m}^3, \\qquad W_{12} = 1.44\\text{ kJ}',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
  {
    id: 'td-3-4',
    source: 'Part 3, Ex. 3.4 (p. 82)',
    problem: 'A frictionless piston-cylinder contains air at $P_1 = 160\\text{ kPa}$, $T_1 = 30^\\circ\\text{C}$, and $V_1 = 0.5\\text{ m}^3$. It undergoes a quasi-equilibrium polytropic compression $PV^{1.5} = \\text{const}$ to $P_2 = 600\\text{ kPa}$. Find (a) final volume and temperature, and (b) work transfer.',
    problemMath: 'P_1 = 160\\text{ kPa}, \\quad T_1 = 303.15\\text{ K}, \\quad V_1 = 0.5\\text{ m}^3, \\quad n = 1.5, \\quad P_2 = 600\\text{ kPa}',
    steps: [
      {
        title: 'Find mass and final volume',
        explanation: 'Use $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ and $P_1 V_1^{1.5} = P_2 V_2^{1.5}$.',
        math: 'm = \\frac{160 \\times 0.5}{0.287 \\times 303.15} = 0.9195\\text{ kg}, \\qquad V_2 = 0.5\\left(\\frac{160}{600}\\right)^{1/1.5} = 0.2075\\text{ m}^3\\;(\\approx 0.21\\text{ m}^3)',
      },
      {
        title: 'Find final temperature',
        explanation: 'Use the polytropic relation $T_2/T_1 = (P_2/P_1)^{(n-1)/n}$.',
        math: 'T_2 = 303.15\\left(\\frac{600}{160}\\right)^{\\frac{0.5}{1.5}} = 470.98\\text{ K}',
      },
      {
        title: 'Compute polytropic work',
        explanation: 'Apply $W_{12} = (P_2 V_2 - P_1 V_1)/(1 - n)$.',
        math: 'W_{12} = \\frac{600(0.2075) - 160(0.5)}{1 - 1.5} = -88.95\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;V_2 = 0.2075\\text{ m}^3,\\;T_2 = 471.0\\text{ K}, \\qquad (b)\\;W_{12} = -88.95\\text{ kJ}',
    note: 'The textbook rounds $V_2$ up to $0.21\\text{ m}^3$ and $m$ to $0.92\\text{ kg}$, which shifts $T_2$ to $477.2\\text{ K}$ (misprinted as $4,77,2$) and $W_{12}$ to $-92\\text{ kJ}$.',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
];

export const springCoupledWorkExamples: WorkedExample[] = [
  {
    id: 'td-3-5',
    source: 'Part 3, Ex. 3.5 (pp. 85–86)',
    problem: 'A $1\\text{ m}^3$ rigid tank is attached to an elastic balloon ($V_{\\text{bal},1} = 0.5\\text{ m}^3$). Together they hold air at $T_1 = 0^\\circ\\text{C}$ and $P_1 = 100\\text{ kPa}$ ($P_{\\text{atm}} = 100\\text{ kPa}$). Air is heated to $T_2 = 100^\\circ\\text{C}$ while pressure varies proportionally with volume ($P = cV$). Find (a) $P_2$ and total work $W_{12}$, and (b) work against the surroundings and balloon.',
    problemMath: 'V_1 = 1.5\\text{ m}^3, \\quad P_1 = 100\\text{ kPa}, \\quad T_1 = 273.15\\text{ K} \\to T_2 = 373.15\\text{ K}, \\quad P = cV',
    steps: [
      {
        title: 'Find mass and $P_2 V_2$ product',
        explanation: 'Use $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ at the initial state.',
        math: 'm = \\frac{100 \\times 1.5}{0.287 \\times 273.15} = 1.9134\\text{ kg}, \\qquad P_2 V_2 = m R T_2 = 204.91\\text{ kJ}',
      },
      {
        title: 'Solve for $P_2$ and $V_2$',
        explanation: 'Since $P_1/V_1 = P_2/V_2$ and $V_2 = 204.91/P_2$:',
        math: '\\frac{100}{1.5} = \\frac{P_2^2}{204.91} \\implies P_2 = 116.88\\text{ kPa}, \\qquad V_2 = \\frac{204.91}{116.88} = 1.753\\text{ m}^3',
      },
      {
        title: 'Compute total, surroundings, and balloon work',
        explanation: 'The area under the straight line $P = cV$ is a trapezoid.',
        math: 'W_{12} = \\frac{100 + 116.88}{2}(1.753 - 1.5) = 27.44\\text{ kJ}',
      },
      {
        title: 'Split between atmosphere and elastic balloon',
        explanation: 'Atmosphere absorbs $P_{\\text{atm}}(V_2 - V_1)$; the balloon stores the remainder.',
        math: 'W_{\\text{env}} = 100(1.753 - 1.5) = 25.30\\text{ kJ}, \\qquad W_{\\text{bal}} = 27.44 - 25.30 = 2.14\\text{ kJ}',
      },
    ],
    answerMath: 'P_2 = 116.88\\text{ kPa}, \\quad W_{12} = 27.44\\text{ kJ}, \\quad W_{\\text{env}} = 25.30\\text{ kJ}, \\quad W_{\\text{bal}} = 2.14\\text{ kJ}',
    note: 'Critical textbook erratum: the printed solution forgot parentheses in $(100 + 116.88)/2$, computing $100 + 116.88/2 = 158.44$ and reporting $W_{12} = 40.08\\text{ kJ}$ ($W_{\\text{bal}} = 14.78\\text{ kJ}$). Cross-checking via $(P_2 V_2 - P_1 V_1)/2 = (204.91 - 150)/2 = 27.46\\text{ kJ}$ confirms $27.44\\text{ kJ}$ is right.',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
  {
    id: 'td-3-6',
    source: 'Part 3, Ex. 3.6 (pp. 89–91)',
    problem: 'A spring-loaded piston-cylinder holds air at $T_1 = 30^\\circ\\text{C}$ and $V_1 = 0.1\\text{ m}^3$ (spring initially unstressed). It expands to $V_2 = 0.4\\text{ m}^3$. Given $k = 800\\text{ N/m}$, $A_p = 0.1\\text{ m}^2$, $m_p = 100\\text{ kg}$, $P_{\\text{atm}} = 100\\text{ kPa}$, and $g = 9.8\\text{ m/s}^2$, find (a) $P_1, m$, (b) $P_2, T_2$, and (c) total, atmosphere+piston, and spring work.',
    problemMath: 'V_1 = 0.1\\text{ m}^3 \\to V_2 = 0.4\\text{ m}^3, \\quad k = 800\\text{ N/m}, \\quad A_p = 0.1\\text{ m}^2, \\quad m_p = 100\\text{ kg}',
    steps: [
      {
        title: 'Part (a): Initial pressure and mass',
        explanation: 'Spring force is zero initially; add piston weight pressure to $P_{\\text{atm}}$.',
        math: 'P_1 = 100 + \\frac{100 \\times 9.8}{0.1}\\times 10^{-3} = 109.8\\text{ kPa}, \\qquad m = \\frac{109.8 \\times 0.1}{0.287 \\times 303.15} = 0.126\\text{ kg}',
      },
      {
        title: 'Part (b): Final pressure and temperature',
        explanation: 'Add the linear spring pressure rise $k(V_2 - V_1)/A_p^2$ and solve $T_2 = P_2 V_2/(mR)$.',
        math: 'P_2 = 109.8 + \\frac{800(0.4 - 0.1)}{0.1^2}\\times 10^{-3} = 133.8\\text{ kPa}, \\qquad T_2 = \\frac{133.8 \\times 0.4}{0.126 \\times 0.287} = 1480\\text{ K}',
      },
      {
        title: 'Part (c): Work breakdown (trapezoid = rectangle + triangle)',
        explanation: 'Total work is the trapezoid area; rectangle goes to atmosphere + piston, triangle goes to the spring.',
        math: 'W_{12} = \\frac{109.8 + 133.8}{2}(0.3) = 36.54\\text{ kJ}, \\qquad W_{\\text{atm+p}} = 109.8(0.3) = 32.94\\text{ kJ}, \\qquad W_y = \\frac{133.8 - 109.8}{2}(0.3) = 3.60\\text{ kJ}',
      },
    ],
    answerMath: 'P_1 = 109.8\\text{ kPa},\\;P_2 = 133.8\\text{ kPa},\\;T_2 = 1480\\text{ K},\\;W_{12} = 36.54\\text{ kJ}\\;(32.94 + 3.60)',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
  {
    id: 'td-3-7',
    source: 'Part 3, Ex. 3.7 (pp. 92–94)',
    problem: 'An insulated rigid cylinder is split by a frictionless adiabatic piston into side A (nitrogen, $V_{A1} = 0.1\\text{ m}^3$, $T_{A1} = 25^\\circ\\text{C}$) and side B (wet steam, $V_{B1} = 0.1\\text{ m}^3$, $T_{B1} = 120^\\circ\\text{C}$, $x_{B1} = 0.2$). Steam is slowly heated, compressing $\\text{N}_2$ isothermally to $V_{A2} = 0.05\\text{ m}^3$. Find $P_2$, $W_{A12}$, $W_{B12}$, and $x_{B2}$.',
    problemMath: 'V_{A1} = V_{B1} = 0.1\\text{ m}^3, \\qquad V_{A2} = 0.05\\text{ m}^3, \\qquad T_{A1} = T_{A2} = 25^\\circ\\text{C}',
    steps: [
      {
        title: 'Initial state of steam (B) at $120^\\circ\\text{C}$',
        explanation: 'From saturated water table at $120^\\circ\\text{C}$: $P_d = 198.54\\text{ kPa}$, $v_s = 0.0010606$, $v_b = 0.8915\\text{ m}^3/\\text{kg}$.',
        math: 'v_{B1} = 0.0010606 + 0.2(0.8915 - 0.0010606) = 0.17915\\text{ m}^3/\\text{kg}, \\qquad m_B = \\frac{0.1}{0.17915} = 0.5582\\text{ kg}',
      },
      {
        title: 'Final pressure and work via isothermal $\\text{N}_2$ (A)',
        explanation: 'Force balance gives $P_{A1} = P_{B1} = 198.54\\text{ kPa}$ and $P_{A2} = P_{B2}$.',
        math: 'P_2 = \\frac{0.1 \\times 198.54}{0.05} = 397.08\\text{ kPa} \\approx 400\\text{ kPa}',
      },
      {
        title: 'Work transfers in both compartments',
        explanation: 'By action-reaction across the frictionless piston, $W_{B12} = -W_{A12}$.',
        math: 'W_{A12} = 198.54(0.1)\\ln\\frac{0.05}{0.1} = -13.76\\text{ kJ}, \\qquad W_{B12} = +13.76\\text{ kJ}',
      },
      {
        title: 'Final quality of steam (B) at $P_2 \\approx 400\\text{ kPa}$',
        explanation: 'Use $V_{B2} = (0.1 + 0.1) - 0.05 = 0.15\\text{ m}^3$ and table values at $400\\text{ kPa}$ ($v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$).',
        math: 'v_{B2} = \\frac{0.15}{0.5582} = 0.2687\\text{ m}^3/\\text{kg} \\implies x_{B2} = \\frac{0.2687 - 0.0010839}{0.4622 - 0.0010839} = 0.58',
      },
    ],
    answerMath: 'P_2 \\approx 397.1\\text{ kPa}\\;(\\approx 400), \\quad W_{A12} = -13.76\\text{ kJ}, \\quad W_{B12} = +13.76\\text{ kJ}, \\quad x_{B2} = 0.58',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: 'State 1: 120 °C' },
      { tableId: 'E8.2', highlightKeys: ['0.40 MPa'], caption: 'State 2: ≈0.40 MPa' },
    ],
  },
];

export const nonequilibriumWorkHeatExamples: WorkedExample[] = [
  {
    id: 'td-3-8',
    source: 'Part 3, Ex. 3.8 (pp. 96–97)',
    problem: 'A pinned piston-cylinder holds saturated liquid Freon-12 (R-12) at $T_1 = 40^\\circ\\text{C}$ ($x_1 = 0$) at initial height $h = 5\\text{ cm}$. Given $m_p = 10.2\\text{ kg}$, $A_p = 20\\text{ cm}^2$, $g = 9.81\\text{ m/s}^2$, and $P_{\\text{atm}} = 100\\text{ kPa}$, the pin is pulled and R-12 settles at $x_2 = 0.8$. Find (a) $m, P_2, V_2$ and (b) work done.',
    problemMath: 'h = 5\\text{ cm}, \\quad A_p = 20\\text{ cm}^2, \\quad T_1 = 40^\\circ\\text{C}\\;(x_1=0), \\quad x_2 = 0.8',
    steps: [
      {
        title: 'Initial volume and mass of R-12',
        explanation: 'At $40^\\circ\\text{C}$ saturated liquid, $v_1 = v_s = 0.799\\times 10^{-3}\\text{ m}^3/\\text{kg}$.',
        math: 'V_1 = (20 \\times 10^{-4})(5 \\times 10^{-2}) = 10^{-4}\\text{ m}^3, \\qquad m = \\frac{10^{-4}}{0.799 \\times 10^{-3}} = 0.12512\\text{ kg}',
      },
      {
        title: 'Constant opposing pressure $P_k = P_2$',
        explanation: 'Once the pin is pulled, the piston opposes only the atmosphere plus piston weight.',
        math: 'P_2 = P_k = 100 + \\frac{10.2 \\times 9.81}{20 \\times 10^{-4}} \\times 10^{-3} = 150\\text{ kPa}',
      },
      {
        title: 'Final specific and total volume',
        explanation: 'From the R-12 table at $150\\text{ kPa}$: $v_s = 0.000685$, $v_b = 0.11004\\text{ m}^3/\\text{kg}$.',
        math: 'v_2 = 0.000685 + 0.8(0.11004 - 0.000685) = 0.08816\\text{ m}^3/\\text{kg}, \\qquad V_2 = m v_2 = 0.011034\\text{ m}^3',
      },
      {
        title: 'Non-equilibrium moving boundary work',
        explanation: 'Use the opposing pressure $P_k$, not the internal pressure.',
        math: 'W_{12} = P_k(V_2 - V_1) = 150(0.011034 - 0.0001) = 1.6402\\text{ kJ}',
      },
    ],
    answerMath: 'm = 0.12512\\text{ kg}, \\quad P_2 = 150\\text{ kPa}, \\quad V_2 = 0.011034\\text{ m}^3, \\quad W_{12} = 1.6402\\text{ kJ}',
    note: 'The printed solution contains minor typos ($0.779$ and $0.00685$), though its calculations use the correct values $0.799\\times 10^{-3}$ and $0.000685$.',
    tableRefs: [
      { tableId: 'E9', highlightKeys: ['-20', '40'], caption: 'State 1 (40 °C) & State 2 (≈150 kPa at −20 °C)' },
    ],
  },
  {
    id: 'td-3-9',
    source: 'Part 3, Ex. 3.9 (pp. 98–99)',
    problem: 'Rigid tank A ($V_1 = 0.4\\text{ m}^3$) holds CO gas ($R = 0.29693\\text{ kJ/(kg}\\cdot\\text{K)}$) at $250\\text{ kPa}$ and $30^\\circ\\text{C}$. It is connected via a valve to an initially empty frictionless piston-cylinder B ($V_{B1} = 0$). The valve opens until equilibrium is reached at $T_2 = 30^\\circ\\text{C}$ and $P_2 = 125\\text{ kPa}$. Find the work done by the system.',
    problemMath: 'V_1 = 0.4\\text{ m}^3, \\quad P_1 = 250\\text{ kPa} \\to P_2 = P_k = 125\\text{ kPa}, \\quad T_1 = T_2 = 30^\\circ\\text{C}',
    steps: [
      {
        title: 'Find final total volume',
        explanation: 'Because $T_1 = T_2$ and mass is conserved for the ideal gas CO, $P_1 V_1 = P_2 V_2$.',
        math: 'V_2 = \\frac{P_1 V_1}{P_2} = \\frac{250 \\times 0.4}{125} = 0.8\\text{ m}^3',
      },
      {
        title: 'Compute work against constant opposing pressure',
        explanation: 'The tank is rigid ($\\Delta V_A = 0$), so all expansion happens against the constant piston pressure $P_k = 125\\text{ kPa}$.',
        math: 'W_{12} = P_k(V_2 - V_1) = 125(0.8 - 0.4) = 50\\text{ kJ}',
      },
    ],
    answerMath: 'V_2 = 0.8\\text{ m}^3, \\qquad W_{12} = 50\\text{ kJ}',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Karbonmonoksit'], contextRows: 1 }],
  },
];
