import type { WorkedExample } from '../../../../../../types/course';

export const firstLawClosedExamples: WorkedExample[] = [
  {
    id: 'td-4-1',
    source: 'Part 4, Ex. 4.1 (pp. 114–115)',
    problem: 'During a closed-system process, $100\\text{ kJ}$ of work is done **on** the system while its internal energy increases by $20\\text{ kJ}$. Find the heat transfer and state its direction.',
    problemMath: 'W_{12} = -100\\text{ kJ}, \\qquad U_2 - U_1 = +20\\text{ kJ}, \\qquad Q_{12} = ?',
    steps: [
      {
        title: 'Write the First Law for a stationary closed system',
        explanation: 'Work done on the system carries a negative sign ($W_{12} = -100\\text{ kJ}$).',
        math: 'Q_{12} - W_{12} = U_2 - U_1',
      },
      {
        title: 'Substitute signs carefully and solve for $Q_{12}$',
        explanation: 'Subtracting a negative value adds $100\\text{ kJ}$ to the left side.',
        math: 'Q_{12} - (-100) = 20 \\implies Q_{12} = 20 - 100 = -80\\text{ kJ}',
      },
    ],
    answerMath: 'Q_{12} = -80\\text{ kJ}\\;(\\text{80 kJ leaves the system})',
  },
];

export const firstLawIdealGasExamples: WorkedExample[] = [
  {
    id: 'td-4-2',
    source: 'Part 4, Ex. 4.2 (pp. 123–124)',
    problem: 'A rigid tank ($V = 0.05\\text{ m}^3$) holds air at $100\\text{ kPa}$ and $25^\\circ\\text{C}$. It is heated until its temperature reaches $50^\\circ\\text{C}$. Find $P_2$, $W_{12}$, and $Q_{12}$. ($R = 0.287$, $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$.)',
    problemMath: 'V = C = 0.05\\text{ m}^3, \\quad P_1 = 100\\text{ kPa}, \\quad T_1 = 298.15\\text{ K} \\to T_2 = 323.15\\text{ K}',
    steps: [
      {
        title: 'Find mass of air',
        explanation: 'Apply $PV = mRT$ at state 1.',
        math: 'm = \\frac{100 \\times 0.05}{0.287 \\times 298.15} = 0.05843\\text{ kg}',
      },
      {
        title: 'Find final pressure ($V = \\text{const}$)',
        explanation: 'Use $P_2/P_1 = T_2/T_1$ with Kelvin temperatures.',
        math: 'P_2 = 100 \\times \\frac{323.15}{298.15} = 108.39\\text{ kPa}',
      },
      {
        title: 'Compute work and heat transfer',
        explanation: 'Volume is constant, so $W_{12} = 0$ and $Q_{12} = m c_{vo}(T_2 - T_1)$.',
        math: 'W_{12} = 0, \\qquad Q_{12} = 0.05843 \\times 0.7165 \\times (50 - 25) = 1.047\\text{ kJ} \\approx 1.05\\text{ kJ}',
      },
    ],
    answerMath: 'P_2 = 108.39\\text{ kPa}, \\qquad W_{12} = 0, \\qquad Q_{12} = 1.05\\text{ kJ}',
    note: 'The printed textbook contains an arithmetic typo reporting $P_2 = 111.76\\text{ kPa}$; the exact ratio $323.15/298.15 \\times 100$ gives $108.39\\text{ kPa}$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_vo, c_po, k)' },
    ],
  },
  {
    id: 'td-4-3',
    source: 'Part 4, Ex. 4.3 (pp. 125–127)',
    problem: 'An adiabatic cylinder with stops ($V_2 = 1.1\\text{ m}^3$) holds $1\\text{ m}^3$ of air at $50^\\circ\\text{C}$. A paddle wheel stirs the air until $T_3 = 150^\\circ\\text{C}$. Given $m_p = 10\\text{ kg}$, $A_p = 100\\text{ cm}^2$, $P_{\\text{atm}} = 100\\text{ kPa}$, $g = 10\\text{ m/s}^2$, $R = 0.287$, and $c_{vo} = 0.72\\text{ kJ/(kg}\\cdot\\text{K)}$, find (a) $P_3$, (b) boundary work split, and (c) paddle-wheel work.',
    problemMath: 'V_1 = 1\\text{ m}^3 \\to V_2 = V_3 = 1.1\\text{ m}^3, \\quad T_1 = 323.15\\text{ K} \\to T_3 = 423.15\\text{ K}, \\quad Q = 0',
    steps: [
      {
        title: 'Initial equilibrium (1–2: $P = C$) and mass',
        explanation: 'Find lift pressure $P_1 = P_2$ and air mass.',
        math: 'P_1 = 100 + \\frac{10 \\times 10}{0.01 \\times 10^3} = 110\\text{ kPa}, \\qquad m = \\frac{110 \\times 1}{0.287 \\times 323.15} = 1.18\\text{ kg}',
      },
      {
        title: 'State 2 at stops and final pressure $P_3$ (2–3: $V = C$)',
        explanation: 'Find $T_2$ at the stops, then apply $P_3/P_2 = T_3/T_2$.',
        math: 'T_2 = 323.15 \\times \\frac{1.1}{1} = 355.46\\text{ K}, \\qquad P_3 = 110 \\times \\frac{423.15}{355.46} = 130.95\\text{ kPa}',
      },
      {
        title: 'Moving boundary work',
        explanation: 'Only process 1–2 has volume change; $W_{23,hs} = 0$.',
        math: 'W_{13,hs} = 110(1.1 - 1) = 11\\text{ kJ}\\;(W_{\\text{atm}} = 10\\text{ kJ},\\;W_{\\text{piston}} = 1\\text{ kJ})',
      },
      {
        title: 'First Law for paddle-wheel work',
        explanation: 'With $Q_{13} = 0$ and $W_{13} = W_{hs} + W_{\\text{paddle}}$, solve for $W_{\\text{paddle}}$.',
        math: '0 - (11 + W_{\\text{paddle}}) = 1.18 \\times 0.72(423.15 - 323.15) \\implies W_{\\text{paddle}} = -95.96\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;P_3 = 130.95\\text{ kPa}, \\quad (b)\\;W_{hs} = 11\\text{ kJ}, \\quad (c)\\;W_{\\text{paddle}} = -95.96\\text{ kJ}',
    note: 'The textbook prints $c_{vo} = 0.72$ but reports $-94.8\\text{ kJ}$, which corresponds to using $c_{vo} = 0.71\\text{ kJ/(kg}\\cdot\\text{K)}$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_vo)' },
    ],
  },
  {
    id: 'td-4-4',
    source: 'Part 4, Ex. 4.4 (pp. 128–129)',
    problem: 'A piston-cylinder holds $0.1\\text{ kg}$ of air at $300\\text{ kPa}$ and $30^\\circ\\text{C}$. It expands at constant pressure until volume doubles (1–2), then expands isothermally to $100\\text{ kPa}$ (2–3). Find $W$ and $Q$ for each process ($R = 0.287$, $c_{po} = 1.0035\\text{ kJ/(kg}\\cdot\\text{K)}$).',
    problemMath: 'm = 0.1\\text{ kg}, \\quad (300\\text{ kPa}, 303.15\\text{ K}) \\xrightarrow{P=C} 2V_1 \\xrightarrow{T=C} 100\\text{ kPa}',
    steps: [
      {
        title: 'Process 1–2 ($P = \\text{const}$): state 2 and work',
        explanation: 'Double volume doubles absolute temperature at constant pressure.',
        math: 'V_1 = \\frac{0.1(0.287)(303.15)}{300} = 0.029\\text{ m}^3, \\quad V_2 = 0.058\\text{ m}^3, \\quad T_2 = 606.3\\text{ K}',
      },
      {
        title: 'Compute $W_{12}$ and $Q_{12}$',
        explanation: 'For isobaric ideal-gas heating, $Q_{12} = m c_{po}(T_2 - T_1)$.',
        math: 'W_{12} = 300(0.058 - 0.029) = 8.70\\text{ kJ}, \\qquad Q_{12} = 0.1(1.0035)(606.3 - 303.15) = 30.42\\text{ kJ}',
      },
      {
        title: 'Process 2–3 ($T = \\text{const}$): $W_{23}$ and $Q_{23}$',
        explanation: 'Use $V_3/V_2 = P_2/P_3 = 3$. Since $\\Delta U_{23} = 0$, $Q_{23} = W_{23}$.',
        math: 'W_{23} = Q_{23} = P_2 V_2 \\ln\\frac{P_2}{P_3} = 300(0.058)\\ln 3 = 19.12\\text{ kJ}',
      },
    ],
    answerMath: 'W_{12} = 8.70\\text{ kJ}, \\quad Q_{12} = 30.42\\text{ kJ}, \\quad W_{23} = Q_{23} = 19.12\\text{ kJ}',
    note: 'Critical textbook erratum: the printed solution accidentally copies $8.7\\text{ kJ}$ into $Q_{12}$ right after writing $0.1 \\times 1.0035 \\times (606 - 303.15)$, whose true value is $30.42\\text{ kJ}$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_po)' },
    ],
  },
  {
    id: 'td-4-5',
    source: 'Part 4, Ex. 4.5 (p. 131)',
    problem: '$2\\text{ kg}$ of an unknown ideal gas expands polytropically ($PV^n = C$) to $3$ times its initial volume while temperature drops from $300^\\circ\\text{C}$ to $60^\\circ\\text{C}$. Heat lost is $20\\text{ kJ}$ and work done is $100\\text{ kJ}$. Find $n$, $c_{vo}$, and $c_{po}$.',
    problemMath: 'm = 2\\text{ kg}, \\quad V_2 = 3V_1, \\quad T_1 = 573.15\\text{ K} \\to T_2 = 333.15\\text{ K}, \\quad Q = -20\\text{ kJ}, \\quad W = 100\\text{ kJ}',
    steps: [
      {
        title: 'Find polytropic exponent $n$',
        explanation: 'Take natural logs of $T_2/T_1 = (V_1/V_2)^{n-1}$.',
        math: 'n - 1 = \\frac{\\ln(333.15/573.15)}{\\ln(1/3)} = 0.4939 \\implies n \\approx 1.49',
      },
      {
        title: 'Find $c_{vo}$ from the First Law',
        explanation: 'Apply $Q_{12} - W_{12} = m c_{vo}(T_2 - T_1)$.',
        math: '-20 - 100 = 2 c_{vo}(60 - 300) \\implies c_{vo} = 0.25\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Find $R$ and $c_{po}$ via Mayer\'s relation',
        explanation: 'Use polytropic work for $R$, then add $c_{vo}$.',
        math: '100 = \\frac{2 R(60 - 300)}{1 - 1.49} \\implies R = 0.1021\\text{ kJ/(kg}\\cdot\\text{K)}, \\qquad c_{po} = c_{vo} + R = 0.3521\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
    ],
    answerMath: 'n = 1.49, \\qquad c_{vo} = 0.25\\text{ kJ/(kg}\\cdot\\text{K)}, \\qquad c_{po} = 0.3521\\text{ kJ/(kg}\\cdot\\text{K)}',
    note: 'The printed solution inserts an extra zero and writes $c_{po} = 0.35021$; exact addition $0.1021 + 0.25$ equals $0.3521\\text{ kJ/(kg}\\cdot\\text{K)}$.',
  },
  {
    id: 'td-4-6',
    source: 'Part 4, Ex. 4.6 (pp. 132–134)',
    problem: 'A rigid cylinder split by a frictionless adiabatic piston holds air in A ($160\\text{ kPa}, 30^\\circ\\text{C}, 0.5\\text{ m}^3$) and wet steam in B ($m_B = 3\\text{ kg}, 160\\text{ kPa}, x_{B1} = 0.5$). A paddle wheel delivers $3000\\text{ kJ}$ to B and heat raises both sides to $600\\text{ kPa}$ while air undergoes $PV^{1.5} = C$. Find (a) $W_{A12}, Q_{A12}$ and (b) $Q_{B12}$.',
    problemMath: 'P_1 = 160\\text{ kPa} \\to P_2 = 600\\text{ kPa}, \\quad W_{\\text{paddle},B} = -3000\\text{ kJ}, \\quad PV^{1.5} = C\\;(\\text{A})',
    steps: [
      {
        title: 'Part (a): Air compartment A (polytropic)',
        explanation: 'Find $m_A$, $V_{A2}$, $T_{A2}$, work, and heat transfer (matching textbook rounded $V_{A2} = 0.21\\text{ m}^3$).',
        math: 'm_A = 0.92\\text{ kg}, \\quad V_{A2} = 0.21\\text{ m}^3, \\quad T_{A2} = 477.20\\text{ K}\\;(204.05^\\circ\\text{C})',
      },
      {
        title: 'Compute $W_{A12}$ and $Q_{A12}$',
        explanation: 'Use polytropic work and the First Law ($c_{vo} = 0.7165$).',
        math: 'W_{A12} = \\frac{600(0.21) - 160(0.5)}{1 - 1.5} = -92\\text{ kJ}, \\qquad Q_{A12} = 0.92(0.7165)(204.05 - 30) - 92 = 22.73\\text{ kJ}',
      },
      {
        title: 'Part (b): Steam compartment B states',
        explanation: 'At $160\\text{ kPa}, x=0.5$: $v_{B1} = 0.546\\text{ m}^3/\\text{kg}$, $h_{B1} = 1585.79\\text{ kJ/kg}$, so $u_{B1} = 1498.43\\text{ kJ/kg}$. Total volume fixes $v_{B2} = 0.6427\\text{ m}^3/\\text{kg}$ (closest table entry at $600\\text{ kPa}, 560^\\circ\\text{C}$: $v_{B2} = 0.6386$, $h_{B2} = 3612.7$, $u_{B2} = 3229.54\\text{ kJ/kg}$).',
        math: 'V_{B2} = (0.5 + 1.638) - 0.21 = 1.928\\text{ m}^3 \\implies v_{B2} = 0.6427 \\approx 0.6386\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'First Law for steam compartment B',
        explanation: 'Include both moving boundary work $W_{B12,hs} = -W_{A12} = +92\\text{ kJ}$ and paddle-wheel work $W_p = -3000\\text{ kJ}$.',
        math: 'Q_{B12} = 3(3229.54 - 1498.43) + 92 - 3000 = 2285.33\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;W_{A12} = -92\\text{ kJ},\\;Q_{A12} = 22.73\\text{ kJ}, \\qquad (b)\\;Q_{B12} = 2285.33\\text{ kJ}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Compartment A: air constants' },
      { tableId: 'E8.2', highlightKeys: ['160 kPa', '0.6 MPa'], caption: 'Compartment B: 160 kPa & 600 kPa saturation' },
      { tableId: 'E8.3-600kPa', highlightKeys: ['560'], caption: 'Compartment B final: 600 kPa, 560 °C' },
    ],
  },
  {
    id: 'td-4-7',
    source: 'Part 4, Ex. 4.7 (pp. 134–137)',
    problem: 'Air ($100\\text{ kPa}, 20^\\circ\\text{C}, V_1 = 0.1\\text{ m}^3$) sits under a piston on stops ($P_{\\text{lift}} = 150\\text{ kPa}$). Distance to an upper linear spring ($k = 5000\\text{ N/m}$, $A_p = 0.1\\text{ m}^2$) corresponds to $V_3 = 0.18\\text{ m}^3$. Heated slowly to $T_4 = 800^\\circ\\text{C}$, find (a) $P_4, V_4$ and (b) total $W_{14}, Q_{14}$ ($c_{vo} = 0.71\\text{ kJ/(kg}\\cdot\\text{K)}$).',
    problemMath: 'V_1 = 0.1 \\to V_3 = 0.18\\text{ m}^3, \\quad P_1 = 100\\text{ kPa}, \\quad P_2 = P_3 = 150\\text{ kPa}, \\quad T_4 = 1073.15\\text{ K}',
    steps: [
      {
        title: 'Stages 1–2 ($V = C$) and 2–3 ($P = C$)',
        explanation: 'Find mass $m$, lift temperature $T_2$, spring-contact temperature $T_3$, and work $W_{23}$.',
        math: 'm = 0.118\\text{ kg}, \\quad T_2 = 439.72\\text{ K}, \\quad T_3 = 791.5\\text{ K}, \\quad W_{12} = 0, \\quad W_{23} = 150(0.18 - 0.1) = 12\\text{ kJ}',
      },
      {
        title: 'Stage 3–4 (linear spring): solve for $P_4$ and $V_4$',
        explanation: 'Combine $P_4 = 150 + 500(V_4 - 0.18)$ with $P_4 V_4 = m R T_4 = 36.34$.',
        math: 'P_4^2 - 60 P_4 - 18170 = 0 \\implies P_4 = 168.1\\text{ kPa}, \\qquad V_4 = \\frac{36.34}{168.1} = 0.216\\text{ m}^3',
      },
      {
        title: 'Total work and First Law heat transfer',
        explanation: 'Sum all three work segments, then add $\\Delta U_{14} = m c_{vo}(T_4 - T_1)$.',
        math: 'W_{34} = \\frac{168.1 + 150}{2}(0.216 - 0.18) = 5.73\\text{ kJ}, \\quad W_{14} = 17.73\\text{ kJ}, \\quad Q_{14} = 0.118(0.71)(800 - 20) + 17.73 = 83.1\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;P_4 = 168.1\\text{ kPa},\\;V_4 = 0.216\\text{ m}^3, \\qquad (b)\\;W_{14} = 17.75\\text{ kJ},\\;Q_{14} = 83.1\\text{ kJ}',
    note: 'The printed scan transposes $V_4 = 0.216$ to $0.261\\text{ m}^3$ on one line while correctly substituting $0.216$ into $W_{34}$ (rounded to $5.75\\text{ kJ}$ in the book).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_vo)' },
    ],
  },
];

export const firstLawPureSubstanceExamples: WorkedExample[] = [
  {
    id: 'td-4-8',
    source: 'Part 4, Ex. 4.8 (pp. 139–141)',
    problem: 'A $20\\text{ L}$ steam radiator is filled with saturated vapor at $150\\text{ kPa}$ and sealed. Find the heat transferred to the room as the pressure drops to $50\\text{ kPa}$.',
    problemMath: 'V = C = 0.020\\text{ m}^3, \\qquad P_1 = 150\\text{ kPa}\\;(x_1 = 1) \\to P_2 = 50\\text{ kPa}',
    steps: [
      {
        title: 'State 1 and mass',
        explanation: 'Read saturated vapor properties at $150\\text{ kPa}$: $v_1 = 1.159\\text{ m}^3/\\text{kg}$, $h_1 = 2693.4\\text{ kJ/kg}$.',
        math: 'u_1 = 2693.4 - 150(1.159) = 2519.55\\text{ kJ/kg}, \\qquad m = \\frac{0.020}{1.159} = 0.0173\\text{ kg}',
      },
      {
        title: 'State 2 ($v_2 = v_1 = 1.159\\text{ m}^3/\\text{kg}$ at $50\\text{ kPa}$)',
        explanation: 'At $50\\text{ kPa}$, $v_s = 0.0010301$ and $v_b = 3.240\\text{ m}^3/\\text{kg}$. Find $x_2$, $h_2 = 1164.8\\text{ kJ/kg}$, and $u_2$.',
        math: 'x_2 = \\frac{1.159 - 0.0010301}{3.240 - 0.0010301} = 0.36, \\qquad u_2 = 1164.8 - 50(1.159) = 1106.8\\text{ kJ/kg}',
      },
      {
        title: 'First Law ($W_{12} = 0$)',
        explanation: 'Heat leaves the radiator into the room ($Q_{12} < 0$).',
        math: 'Q_{12} = 0.0173(1106.8 - 2519.55) = -24.4\\text{ kJ} \\implies Q_{\\text{room}} = 24.4\\text{ kJ}',
      },
    ],
    answerMath: 'Q_{\\text{room}} = 24.4\\text{ kJ}\\;(Q_{12} = -24.4\\text{ kJ})',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['140 kPa', '160 kPa', '50 kPa'], caption: 'State 1 bracket (150 kPa) & State 2 (50 kPa)' },
    ],
  },
  {
    id: 'td-4-9',
    source: 'Part 4, Ex. 4.9 (pp. 141–143)',
    problem: 'An insulated piston-cylinder holds $m = 0.1\\text{ kg}$ wet steam at $0.5\\text{ MPa}$ and $x_1 = 0.01$. A paddle wheel stirs it until it reaches stops at $V_2 = 0.002\\text{ m}^3$, and continues stirring until saturated vapor ($x_3 = 1$). Find (a) $x_2, P_3, T_3$, (b) boundary work, and (c) paddle-wheel work.',
    problemMath: 'm = 0.1\\text{ kg}, \\quad P_1 = 0.5\\text{ MPa}\\;(x_1=0.01), \\quad V_2 = V_3 = 0.002\\text{ m}^3, \\quad x_3 = 1, \\quad Q = 0',
    steps: [
      {
        title: 'State 1 and State 2 (at $0.5\\text{ MPa}$)',
        explanation: 'State 1 gives $v_1 = 0.00483\\text{ m}^3/\\text{kg}$, $u_1 = 658.8\\text{ kJ/kg}$. At stops, $v_2 = 0.002/0.1 = 0.02\\text{ m}^3/\\text{kg}$.',
        math: 'x_2 = \\frac{0.02 - 0.0010928}{0.3747 - 0.0010928} = 0.0506, \\qquad h_2 = 746.75\\text{ kJ/kg}, \\qquad u_2 = 746.75 - 500(0.02) = 736.75\\text{ kJ/kg}',
      },
      {
        title: 'State 3 ($v_3 = 0.02\\text{ m}^3/\\text{kg}$, $x_3 = 1$)',
        explanation: 'Closest saturated vapor table entry ($v_b = 0.02050\\text{ m}^3/\\text{kg}$) gives $P_3 = 9\\text{ MPa}$, $T_3 = 303.15^\\circ\\text{C}$, $h_3 = 2744.6\\text{ kJ/kg}$.',
        math: 'u_3 = 2744.6 - 9000(0.02) = 2564.6\\text{ kJ/kg}',
      },
      {
        title: 'Boundary work and paddle-wheel work',
        explanation: 'Process 1–2 is isobaric; process 2–3 is constant volume ($W_{23,hs} = 0$). Apply First Law with $Q_{13} = 0$.',
        math: 'W_{12,hs} = 500(0.1)(0.02 - 0.00483) = 0.76\\text{ kJ}, \\qquad 0 - (0.76 + W_{\\text{pad}}) = 0.1(2564.6 - 658.8) \\implies W_{\\text{pad}} = -191.3\\text{ kJ}',
      },
    ],
    answerMath: 'x_2 = 0.0506, \\quad P_3 = 9\\text{ MPa}, \\quad T_3 = 303.15^\\circ\\text{C}, \\quad W_{12,hs} = 0.76\\text{ kJ}, \\quad W_{\\text{pad}} = -191.3\\text{ kJ}',
    note: 'The printed solution shows $+$ instead of $-$ in the symbolic lines for $u_2$ and $u_3$, though the numbers $736.75$ and $2564.6$ use the correct formula $u = h - Pv$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.5 MPa', '9 MPa'], caption: 'States 1–2 (0.5 MPa) & State 3 (9 MPa)' },
    ],
  },
  {
    id: 'td-4-11',
    source: 'Part 4, Ex. 4.11 (pp. 145–147)',
    problem: 'A piston-cylinder holds $0.01\\text{ m}^3$ of saturated vapor R-12 at $50^\\circ\\text{C}$ ($x_1 = 1$). It expands polytropically ($PV^{1.3} = C$) to $V_2 = 0.02\\text{ m}^3$. Find $P_2, T_2, W_{12}$, and $Q_{12}$.',
    problemMath: 'V_1 = 0.01\\text{ m}^3 \\to V_2 = 0.02\\text{ m}^3, \\quad T_1 = 50^\\circ\\text{C}\\;(x_1=1), \\quad PV^{1.3} = C',
    steps: [
      {
        title: 'State 1 and mass',
        explanation: 'At $50^\\circ\\text{C}$, $P_1 = 1221.2\\text{ kPa}$, $v_1 = 0.01428\\text{ m}^3/\\text{kg}$, $u_1 = 190.5\\text{ kJ/kg}$.',
        math: 'm = \\frac{0.01}{0.01428} = 0.7\\text{ kg}',
      },
      {
        title: 'State 2 ($P_2$ and wet-vapor properties)',
        explanation: 'Compute $P_2$ from $PV^{1.3} = C$ and check $v_2 = V_2/m$. At $495.96\\text{ kPa}$, $T_d = 15.30^\\circ\\text{C}$, $v_s = 0.000744$, $v_b = 0.03536\\text{ m}^3/\\text{kg}$.',
        math: 'P_2 = 1221.2\\left(\\frac{0.01}{0.02}\\right)^{1.3} = 495.96\\text{ kPa}, \\quad v_2 = 0.02856\\text{ m}^3/\\text{kg}, \\quad x_2 = 0.80, \\quad u_2 = 151.8\\text{ kJ/kg}',
      },
      {
        title: 'Polytropic work and First Law heat transfer',
        explanation: 'Use the polytropic work formula and $Q_{12} = W_{12} + m(u_2 - u_1)$.',
        math: 'W_{12} = \\frac{495.96(0.02) - 1221.2(0.01)}{1 - 1.3} = 7.64\\text{ kJ}, \\qquad Q_{12} = 7.64 + 0.7(151.8 - 190.5) = -19.45\\text{ kJ}',
      },
    ],
    answerMath: 'P_2 = 495.96\\text{ kPa}, \\quad T_2 = 15.30^\\circ\\text{C}, \\quad W_{12} = 7.64\\text{ kJ}, \\quad Q_{12} = -19.45\\text{ kJ}',
    note: 'The textbook skips Example 4.10 in its numbering sequence.',
    tableRefs: [
      { tableId: 'E9', highlightKeys: ['50', '14', '16'], caption: 'R-12 saturation: 50 °C & 14–16 °C bracket' },
    ],
  },
];

export const cyclesEfficiencyExamples: WorkedExample[] = [
  {
    id: 'td-4-12',
    source: 'Part 4, Ex. 4.12 (pp. 148–151)',
    problem: '$0.1\\text{ kg}$ of Argon ($R = 0.20813$, $c_{vo} = 0.3122$, $c_{po} = 0.5203\\text{ kJ/(kg}\\cdot\\text{K)}$) starts at $0.5\\text{ MPa}$ and $280^\\circ\\text{C}$ and executes a cycle: (1–2) polytropic $PV^{1.5} = C$ to $1.5V_1$; (2–3) isobaric compression back to $V_1$; (3–1) isochoric heating back to state 1. Find $W, Q$ for each step and thermal efficiency $\\eta_{\\text{th}}$.',
    problemMath: 'm = 0.1\\text{ kg}\\;(\\text{Ar}), \\quad P_1 = 500\\text{ kPa}, \\quad T_1 = 553.15\\text{ K}',
    steps: [
      {
        title: 'Process 1–2 ($PV^{1.5} = C$)',
        explanation: 'Find $V_1, V_2, P_2, T_2$, then work and heat.',
        math: 'V_1 = 0.023\\text{ m}^3, \\; V_2 = 0.0345\\text{ m}^3, \\; P_2 = 272.16\\text{ kPa}, \\; T_2 = 451\\text{ K}, \\; W_{12} = 4.22\\text{ kJ}, \\; Q_{12} = 1.03\\text{ kJ}',
      },
      {
        title: 'Process 2–3 ($P = C$)',
        explanation: 'Compress at $272.16\\text{ kPa}$ back to $V_3 = 0.023\\text{ m}^3$ ($T_3 = 300.76\\text{ K}$).',
        math: 'W_{23} = 272.16(0.023 - 0.0345) = -3.13\\text{ kJ}, \\qquad Q_{23} = 0.1(0.5203)(27.61 - 177.85) = -7.82\\text{ kJ}',
      },
      {
        title: 'Process 3–1 ($V = C$)',
        explanation: 'Zero work; heat raises temperature back to $280^\\circ\\text{C}$.',
        math: 'W_{31} = 0, \\qquad Q_{31} = 0.1(0.3122)(280 - 27.61) = 7.88\\text{ kJ}',
      },
      {
        title: 'Net work, heat added, and thermal efficiency',
        explanation: 'Sum only positive heat transfers for $Q_{\\text{in}} = Q_{12} + Q_{31}$.',
        math: 'W_{\\text{net}} = 4.22 - 3.13 = 1.09\\text{ kJ}, \\quad Q_{\\text{in}} = 1.03 + 7.88 = 8.91\\text{ kJ}, \\quad \\eta_{\\text{th}} = \\frac{1.09}{8.91} = 0.122 = 12.2\\%',
      },
    ],
    answerMath: 'W_{\\text{net}} = 1.09\\text{ kJ}, \\qquad Q_{\\text{in}} = 8.91\\text{ kJ}, \\qquad \\eta_{\\text{th}} = 12.2\\%',
    note: 'The printed textbook miscalculates $1.09/8.918$ as $0.11$; exact division yields $0.1222$ ($12.2\\%$).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Argon'], caption: 'Argon ideal-gas constants (R, c_po, c_vo, k)' },
    ],
  },
];
