import type { WorkedExample } from '../../../../../../types/course';

export const entropyClausiusNetExamples: WorkedExample[] = [
  {
    id: 'td-6-1',
    source: 'Part 6, Ex. 6.1 (pp. 204–206)',
    problem: '$0.6\\text{ kg}$ of $\\text{N}_2$ ($R = 0.296$, $c_{vo} = 0.7448$, $c_{po} = 1.0416\\text{ kJ/(kg}\\cdot\\text{K)}$) at $500\\text{ kPa}$ and $400\\text{ K}$ expands to $V_2 = 2V_1$ and $P_2 = 203\\text{ kPa}$. Surroundings are at $T_{\\text{env}} = 200^\\circ\\text{C}$ ($473.15\\text{ K}$). (a) Check feasibility if $Q_{12} = 100\\text{ kJ}$. (b) Check feasibility & reversibility and find $W_{12}$ if $Q_{12} = 10\\text{ kJ}$.',
    problemMath: 'm = 0.6\\text{ kg}, \\quad P_1 = 500\\text{ kPa} \\to P_2 = 203\\text{ kPa}, \\quad V_2 = 2V_1, \\quad T_{\\text{env}} = 473.15\\text{ K}',
    steps: [
      {
        title: 'Find $T_2$ and system entropy change $\\Delta S_{12}$',
        explanation: 'Use $V_1 = 0.142\\text{ m}^3$, $V_2 = 0.284\\text{ m}^3$, so $T_2 = 324.9\\text{ K}$. Then apply the ideal-gas entropy formula.',
        math: '\\Delta S_{12} = 0.6\\left[1.0416\\ln 2 + 0.7448\\ln\\frac{203}{500}\\right] = +0.0305\\text{ kJ/K}',
      },
      {
        title: 'Part (a): $Q_{12} = 100\\text{ kJ}$',
        explanation: 'Compute net entropy change of system + surroundings.',
        math: '\\Delta S_{\\text{net}} = 0.0305 - \\frac{100}{473.15} = -0.1808\\text{ kJ/K} < 0 \\implies \\text{Impossible}',
      },
      {
        title: 'Part (b): $Q_{12} = 10\\text{ kJ}$ — check both necessary and sufficient conditions',
        explanation: 'Compute $\\Delta S_{\\text{net}}$ and external irreversibility entropy $\\Delta S_d$ at $T_1 = 400\\text{ K}$.',
        math: '\\Delta S_{\\text{net}} = 0.0305 - \\frac{10}{473.15} = 0.0094\\text{ kJ/K}, \\qquad \\Delta S_d = 10\\left(\\frac{1}{400} - \\frac{1}{473.15}\\right) = 0.00386\\text{ kJ/K}',
      },
      {
        title: 'Work output in part (b)',
        explanation: 'Since $\\Delta S_{\\text{net}} > \\Delta S_d > 0$, the process is possible and irreversible. Apply the First Law.',
        math: 'W_{12} = Q_{12} - m c_{vo}(T_2 - T_1) = 10 - 0.6(0.7448)(324.9 - 400) = 43.56\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;\\Delta S_{\\text{net}} = -0.181\\text{ kJ/K (impossible)}, \\qquad (b)\\;\\text{possible \\& irrev.},\\;W_{12} = 43.56\\text{ kJ}',
    note: 'The printed solution contains minor arithmetic slips in (b) ($0.0125$ instead of $0.0094\\text{ kJ/K}$ and $c_{vo} = 0.7468$), but the conclusion and work answer ($\\approx 43.6\\text{ kJ}$) are unchanged.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'] },
    ],
  },
  {
    id: 'td-6-2',
    source: 'Part 6, Ex. 6.2 (pp. 206–208)',
    problem: '$0.3\\text{ kg}$ of R-12 at $200\\text{ kPa}$ and $30^\\circ\\text{C}$ is compressed isothermally to saturated vapor ($x_2 = 1$). Measured work input is $15\\text{ kJ}$ ($W_{12} = -15\\text{ kJ}$) and $T_{\\text{env}} = 20^\\circ\\text{C}$ ($293.15\\text{ K}$). Find (a) if the process is possible and (b) the lost work $W_{\\text{ky}}$.',
    problemMath: 'm = 0.3\\text{ kg}\\;(\\text{R-12}), \\quad T = 30^\\circ\\text{C} = 303.15\\text{ K}, \\quad W_{12} = -15\\text{ kJ}',
    steps: [
      {
        title: 'Properties and First Law heat transfer',
        explanation: 'State 1: $u_1 = 188.92\\text{ kJ/kg}, s_1 = 0.7995\\text{ kJ/(kg}\\cdot\\text{K)}$. State 2: $u_2 = 183.34\\text{ kJ/kg}, s_2 = 0.6899\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'Q_{12} = -15 + 0.3(183.34 - 188.92) = -16.674\\text{ kJ}',
      },
      {
        title: 'Part (a): Net and external entropy generation',
        explanation: 'Verify $\\Delta S_{\\text{net}} > \\Delta S_d > 0$.',
        math: '\\Delta S_{\\text{net}} = 0.3(0.6899 - 0.7995) - \\frac{-16.674}{293.15} = +0.0240\\text{ kJ/K}, \\qquad \\Delta S_d = -16.674\\left(\\frac{1}{303.15} - \\frac{1}{293.15}\\right) = 0.00188\\text{ kJ/K}',
      },
      {
        title: 'Part (b): Reversible isothermal work and lost work',
        explanation: 'Find $Q_{12,\\text{tr}} = mT(s_2 - s_1)$, then $W_{12,\\text{tr}}$, then $W_{\\text{ky}} = W_{12,\\text{tr}} - W_{12}$.',
        math: 'Q_{12,\\text{tr}} = -9.97\\text{ kJ} \\implies W_{12,\\text{tr}} = -8.29\\text{ kJ} \\implies W_{\\text{ky}} = -8.29 - (-15) = 6.71\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;\\text{Possible \\& irreversible}\\;(\\Delta S_{\\text{net}} = 0.024\\text{ kJ/K}), \\qquad (b)\\;W_{\\text{ky}} = 6.71\\text{ kJ}',
    tableRefs: [
      { tableId: 'E10-219kPa', highlightKeys: ['30'], caption: 'Nearest superheated R-12 table to 200 kPa (219 kPa)' },
      { tableId: 'E9', highlightKeys: ['30'] },
    ],
  },
];

export const entropyIdealGasExamples: WorkedExample[] = [
  {
    id: 'td-6-3',
    source: 'Part 6, Ex. 6.3 (pp. 212–213)',
    problem: '$1\\text{ kg}$ of air at $200\\text{ kPa}$ and $30^\\circ\\text{C}$ expands reversibly and adiabatically (isentropically) to $100\\text{ kPa}$. Find (b) $V_2, T_2$ and (c) work $W_{12}$. ($R = 0.287, c_{vo} = 0.7165, k = 1.4$.)',
    problemMath: 'm = 1\\text{ kg}, \\quad P_1 = 200\\text{ kPa} \\to P_2 = 100\\text{ kPa}, \\quad T_1 = 303.15\\text{ K}, \\quad s_2 = s_1',
    steps: [
      {
        title: 'Initial volume and isentropic final state',
        explanation: 'Apply $V_2 = V_1(P_1/P_2)^{1/k}$ and $T_2 = T_1(P_2/P_1)^{(k-1)/k}$.',
        math: 'V_1 = 0.435\\text{ m}^3, \\qquad V_2 = 0.435(2)^{1/1.4} = 0.71\\text{ m}^3, \\qquad T_2 = 303.15(0.5)^{0.4/1.4} = 248.6\\text{ K}',
      },
      {
        title: 'Isentropic work output',
        explanation: 'Since $Q = 0$, $W_{12} = -m c_{vo}(T_2 - T_1) = mR(T_2 - T_1)/(1 - k)$.',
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
    source: 'Part 6, Ex. 6.4 (pp. 214–215)',
    problem: 'An insulated rigid tank A ($1\\text{ m}^3$, air at $1\\text{ MPa}, 600\\text{ K}$) feeds a diathermal piston-cylinder B ($0.25\\text{ m}^3$, air at $0.2\\text{ MPa}, 400\\text{ K}$) until $T_{A2} = 500\\text{ K}$ (A isentropic; B at constant $P = 0.2\\text{ MPa}, T = 400\\text{ K}$; $T_{\\text{env}} = 20^\\circ\\text{C}$). Find (a) $P_{A2}, V_{B2}$, (b) $W_{12}, Q_{12}$, and (c) $\\Delta S_T$.',
    problemMath: 'V_A = 1\\text{ m}^3\\;(1\\text{ MPa}, 600\\text{ K}) \\to 500\\text{ K}, \\qquad P_B = 0.2\\text{ MPa},\\;T_B = 400\\text{ K}',
    steps: [
      {
        title: 'Part (a): Masses, $P_{A2}$, and $V_{B2}$',
        explanation: 'Compute initial masses, apply isentropic relation in A, and transfer $\\Delta m = 2.13\\text{ kg}$ to B.',
        math: 'm_{A1} = 5.81\\text{ kg}, \\; m_{B1} = 0.436\\text{ kg}, \\; P_{A2} = 1000\\left(\\frac{500}{600}\\right)^{3.5} = 528.3\\text{ kPa}, \\; m_{A2} = 3.68\\text{ kg}, \\; V_{B2} = 1.473\\text{ m}^3',
      },
      {
        title: 'Part (b): Work and heat transfer of combined system (A+B)',
        explanation: 'Apply $W_{12} = P_B(V_{B2} - V_{B1})$ and First Law.',
        math: 'W_{12} = 200(1.473 - 0.25) = 244.6\\text{ kJ}, \\qquad Q_{12} = 244.6 + \\Delta U_A + \\Delta U_B = -324.3\\text{ kJ}',
      },
      {
        title: 'Part (c): Corrected total entropy change',
        explanation: 'Since $s_{A2} = s_{A1}$ and $s_{B2} = s_{B1}$, only the transferred mass $\\Delta m = 2.13\\text{ kg}$ changes specific entropy.',
        math: '\\Delta S_T = 2.13\\left[1.0035\\ln\\frac{400}{600} - 0.287\\ln\\frac{200}{1000}\\right] - \\frac{-324.3}{293.15} = +0.117 + 1.106 = +1.22\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'P_{A2} = 528.3\\text{ kPa}, \\quad V_{B2} = 1.473\\text{ m}^3, \\quad W_{12} = 244.6\\text{ kJ}, \\quad Q_{12} = -324.3\\text{ kJ}, \\quad \\Delta S_T = +1.22\\text{ kJ/K (possible)}',
    note: 'Critical textbook erratum: the printed solution substitutes total volumes $V$ instead of specific volumes $v$ into $c_{po}\\ln(v_2/v_1)$, erroneously getting $\\Delta S_T = -2.2\\text{ kJ/K}$. Using specific entropy properly shows $\\Delta S_T = +1.22\\text{ kJ/K} > 0$ (possible).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-5',
    source: 'Part 6, Ex. 6.5 (pp. 221–223)',
    problem: '$0.6\\text{ kg}$ of $\\text{N}_2$ ($R = 0.2968, c_{vo} = 0.7448, k = 1.4$) at $500\\text{ kPa}$ and $400\\text{ K}$ expands reversibly along $PV^{1.3} = C$ to $V_2 = 2V_1$. (a) Find $W_{12}, Q_{12}$. (b) Without calculating, compare $W$ and sign of $Q$ if $n = 1.6$.',
    problemMath: 'm = 0.6\\text{ kg}\\;(\\text{N}_2), \\quad P_1 = 500\\text{ kPa}, \\quad T_1 = 400\\text{ K}, \\quad V_2 = 2V_1, \\quad n = 1.3\\text{ vs }1.6',
    steps: [
      {
        title: 'Part (a): $n = 1.3$ expansion',
        explanation: 'Find $P_2 = 203\\text{ kPa}$ and $T_2 = 324.9\\text{ K}$, then compute work and heat.',
        math: 'W_{12} = \\frac{0.6(0.2968)(324.9 - 400)}{1 - 1.3} = 44.58\\text{ kJ}, \\qquad Q_{12} = 44.58 + 0.6(0.7448)(324.9 - 400) = 10.95\\text{ kJ}',
      },
      {
        title: 'Part (b): Visual diagram comparison ($n = 1.6 > k = 1.4$)',
        explanation: 'A steeper curve on $P$-$V$ encloses less area ($W_{n=1.6} < W_{n=1.3}$). Because $n = 1.6 > k$, the curve leans left on $T$-$s$ ($s_2 < s_1$), so heat leaves the gas ($Q_{n=1.6} < 0$).',
      },
    ],
    answerMath: '(a)\\;W_{12} = 44.58\\text{ kJ},\\;Q_{12} = 10.95\\text{ kJ}, \\qquad (b)\\;W_{1.6} < W_{1.3},\\;Q_{1.6} < 0',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'] },
    ],
  },
  {
    id: 'td-6-6',
    source: 'Part 6, Ex. 6.6 (pp. 223–225)',
    problem: '$0.5\\text{ kg}$ of air at $200\\text{ kPa}$ and $300\\text{ K}$ executes a reversible cycle: (1–2) isentropic compression to $V_2 = V_1/4$; (2–3) isothermal expansion to $P_3 = 200\\text{ kPa}$; (3–1) isobaric cooling back to state 1. Find $W, Q, \\Delta S$ for each process and thermal efficiency $\\eta$.',
    problemMath: 'm = 0.5\\text{ kg}, \\quad (200\\text{ kPa}, 300\\text{ K}) \\xrightarrow{s=C} V_1/4 \\xrightarrow{T=C} 200\\text{ kPa} \\xrightarrow{P=C} \\text{state }1',
    steps: [
      {
        title: 'Process 1–2 (isentropic)',
        explanation: '$V_1 = 0.2153\\text{ m}^3$, $V_2 = 0.0538\\text{ m}^3$, $T_2 = 300(4)^{0.4} = 522.33\\text{ K}$, $P_2 = 200(4)^{1.4} = 1392.9\\text{ kPa}$.',
        math: 'Q_{12} = 0, \\qquad W_{12} = \\frac{0.5(0.287)(522.33 - 300)}{1 - 1.4} = -79.76\\text{ kJ}, \\qquad \\Delta S_{12} = 0',
      },
      {
        title: 'Process 2–3 (isothermal, $T_3 = 522.33\\text{ K}$)',
        explanation: '$V_3 = 0.375\\text{ m}^3$; $\\Delta U = 0$ so $Q_{23} = W_{23}$.',
        math: 'W_{23} = Q_{23} = 200(0.375)\\ln\\frac{0.375}{0.0538} = 145.62\\text{ kJ}, \\qquad \\Delta S_{23} = +0.2785\\text{ kJ/K}',
      },
      {
        title: 'Process 3–1 (isobaric) and efficiency',
        explanation: 'Return to state 1 ($T_1 = 300\\text{ K}$). Verify $\\sum \\Delta S = 0$.',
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
    source: 'Part 6, Ex. 6.7 (pp. 226–227)',
    problem: '$0.2\\text{ kg}$ of air at $400\\text{ kPa}$ and $30^\\circ\\text{C}$ is held by a pin inside an adiabatic cylinder. The pin is pulled and air expands irreversibly against $P_k = 120\\text{ kPa}$. Find (a) $T_2, V_2$, (b) $W_{12}$, and (c) $\\Delta S_{\\text{net}}$.',
    problemMath: 'm = 0.2\\text{ kg}, \\quad P_1 = 400\\text{ kPa} \\to P_2 = P_k = 120\\text{ kPa}, \\quad Q = 0',
    steps: [
      {
        title: 'Apply First Law with $W_{12} = P_k(V_2 - V_1)$',
        explanation: 'Find $V_1 = 0.0435\\text{ m}^3$ and substitute $V_2 = mRT_2/P_2$ into $-W_{12} = m c_{vo}(T_2 - T_1)$.',
        math: '-(0.2(0.287)T_2 - 120(0.0435)) = 0.2(0.7165)(T_2 - 303.15) \\implies T_2 = 242.45\\text{ K}, \\quad V_2 = 0.1159\\text{ m}^3',
      },
      {
        title: 'Work and net entropy generation',
        explanation: 'Since the cylinder is adiabatic, $\\Delta S_{\\text{net}} = \\Delta S_{12}$.',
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
    source: 'Part 6, Ex. 6.8 (pp. 230–232)',
    problem: '$5\\text{ kg}$ of saturated liquid water at $200^\\circ\\text{C}$ ($x_1 = 0$) expands reversibly and isothermally to $200\\text{ kPa}$. Surroundings are at $300^\\circ\\text{C}$ ($573.15\\text{ K}$). Find $Q_{12}, W_{12}$, and $\\Delta S_{\\text{net}}$.',
    problemMath: 'm = 5\\text{ kg}\\;(\\text{H}_2\\text{O}), \\quad T = 200^\\circ\\text{C}\\;(473.15\\text{ K}), \\quad x_1 = 0 \\to P_2 = 200\\text{ kPa}',
    steps: [
      {
        title: 'Read properties at states 1 and 2',
        explanation: 'State 1 ($200^\\circ\\text{C}, x=0$): $P_1=1554.9\\text{ kPa}, h_1=852.37, s_1=2.3307, v_1=0.0011565$. State 2 ($200\\text{ kPa}, 200^\\circ\\text{C}$): $h_2=2870.5, s_2=7.5072, v_2=1.0804$.',
        math: 'Q_{12} = m T (s_2 - s_1) = 5(473.15)(7.5072 - 2.3307) = 12246.3\\text{ kJ}',
      },
      {
        title: 'Work via First Law and net entropy',
        explanation: 'For isothermal pure-substance expansion, find $Q$ first from $T\\Delta S$, then solve for $W = Q - \\Delta U$.',
        math: 'W_{12} = 12246.3 - 5[(2870.5 - 852.37) - (200\\times 1.0804 - 1554.9\\times 0.0011565)] = 3227.1\\text{ kJ}',
      },
      {
        title: 'Net entropy change',
        explanation: 'Include heat source at $T_{\\text{env}} = 573.15\\text{ K}$.',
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
    source: 'Part 6, Ex. 6.9 (pp. 232–234)',
    problem: '$10\\text{ kg}$ of saturated liquid water at $400\\text{ kPa}$ ($x_1 = 0$) expands reversibly at constant pressure (1–2), then is compressed isentropically to $8\\text{ MPa}, 320^\\circ\\text{C}$ (2–3). Heat source is $200^\\circ\\text{C}$ ($473\\text{ K}$). Find $x_2$, $W$ and $Q$ for each step, and $\\Delta S_{\\text{net}}$.',
    problemMath: 'm = 10\\text{ kg}, \\quad P_1 = P_2 = 400\\text{ kPa} \\xrightarrow{s=C} (8\\text{ MPa}, 320^\\circ\\text{C})',
    steps: [
      {
        title: 'Work backward from State 3 using $s_2 = s_3$',
        explanation: 'At $8\\text{ MPa}, 320^\\circ\\text{C}$: $h_3 = 2878.7, s_3 = 5.9519, v_3 = 0.02681$. Match $s_2 = 5.9519$ at $400\\text{ kPa}$ to get $x_2 = 0.815$, $h_2 = 2343$, $v_2 = 0.37687$.',
        math: 'W_{12} = 10(400)(0.37687 - 0.001) = 1503.5\\text{ kJ}, \\qquad Q_{12} = 10(2343 - 604.67) = 17383.3\\text{ kJ}',
      },
      {
        title: 'Isentropic compression (2–3) and net entropy',
        explanation: '$Q_{23} = 0$, so $W_{23} = -m(u_3 - u_2)$.',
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
    source: 'Part 6, Ex. 6.10 (pp. 234–236)',
    problem: '$3\\text{ kg}$ of wet steam ($100\\text{ kPa}, x_1 = 0.5$) executes a reversible cycle: (1–2) isentropic compression to $400\\text{ kPa}$; (2–3) isothermal expansion to $100\\text{ kPa}$; (3–1) isobaric rejection back to state 1. Find $W, Q$ for each leg and $\\eta$.',
    problemMath: 'm = 3\\text{ kg}, \\quad (100\\text{ kPa}, x_1=0.5) \\xrightarrow{s=C} 400\\text{ kPa} \\xrightarrow{T=C} 100\\text{ kPa} \\xrightarrow{P=C} \\text{state }1',
    steps: [
      {
        title: 'Processes 1–2 ($s = C$) and 2–3 ($T = C$)',
        explanation: 'At state 1: $u_1 = 1461.71, s_1 = 4.3313$. At state 2 ($400\\text{ kPa}, s_2 = s_1$): $T_2 = 143.62^\\circ\\text{C}, u_2 = 1578.5$. At state 3 ($100\\text{ kPa}$, approx. $140^\\circ\\text{C}$): $u_3 = 2567.5, h_3 = 2756.4, s_3 = 7.5662, v_3 = 1.889$.',
        math: 'W_{12} = -350.37\\text{ kJ}, \\quad Q_{23} = 4044.63\\text{ kJ}, \\quad W_{23} = 1077.63\\text{ kJ}',
      },
      {
        title: 'Process 3–1 ($P = C$) and thermal efficiency',
        explanation: 'Verify cycle closure $\\sum W = \\sum Q = 414.81\\text{ kJ}$.',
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
    source: 'Part 6, Ex. 6.11 (pp. 236–237)',
    problem: '$2\\text{ kg}$ of dry saturated steam ($2\\text{ MPa}, x_1 = 1$) expands adiabatically and irreversibly after a pin is pulled against $P_2 = 0.2\\text{ MPa}$. Find final volume, temperature, work done, and entropy change.',
    problemMath: 'm = 2\\text{ kg}, \\quad P_1 = 2\\text{ MPa}\\;(x_1=1) \\xrightarrow{Q=0,\\;\\text{irrev}} P_2 = 0.2\\text{ MPa}',
    steps: [
      {
        title: 'Derive $h_2$ from First Law with $W_{12} = m P_2(v_2 - v_1)$',
        explanation: 'Since $-mP_2(v_2 - v_1) = m(u_2 - u_1)$, rearrange to isolate $h_2 = u_2 + P_2 v_2$.',
        math: 'h_2 = h_1 - (P_1 - P_2)v_1 = 2797.2 - (2000 - 200)(0.09954) = 2618.03\\text{ kJ/kg}',
      },
      {
        title: 'Find quality, volume, temperature, work, and $\\Delta S_{12}$',
        explanation: 'At $0.2\\text{ MPa}$: $T_d = 120.23^\\circ\\text{C}$, $x_2 = 0.9599$, $v_2 = 0.84994\\text{ m}^3/\\text{kg}$, $s_2 = 6.9024\\text{ kJ/(kg}\\cdot\\text{K)}$.',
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
    source: 'Part 6, Ex. 6.12 (pp. 239–241)',
    problem: 'A reversible heat engine takes heat from a rigid tank B ($0.8\\text{ kg}$ air, $T_{B1} = 800^\\circ\\text{C}$, $c_{vo} = 0.72314$) and supplies heat to cylinder A ($2\\text{ kg}$ steam heated at $0.2\\text{ MPa}$ from $x_1 = 1$ to $160^\\circ\\text{C}$). Find (a) $T_{B2}$, (b) total work $W_T = W_m + W_p$, (c) $\\eta_m$, and (d) overall efficiency $\\eta_s$.',
    problemMath: 'm_A = 2\\text{ kg}\\;(\\text{H}_2\\text{O}), \\qquad m_B = 0.8\\text{ kg}\\;(\\text{air}), \\qquad \\Delta S_A + \\Delta S_B = 0',
    steps: [
      {
        title: 'Part (a): Apply reversibility $\\Delta S_A + \\Delta S_B = 0$',
        explanation: 'Steam goes from $s_{A1} = 7.1268$ to $s_{A2} = 7.3275\\text{ kJ/(kg}\\cdot\\text{K)}$. Solve for $T_{B2}$.',
        math: '2(7.3275 - 7.1268) + 0.8(0.72314)\\ln\\frac{T_{B2}}{1073.15} = 0 \\implies T_{B2} = 536.19\\text{ K}\\;(263.04^\\circ\\text{C})',
      },
      {
        title: 'Part (b): Heat transfers and works',
        explanation: 'Find $Q_H = -Q_B$, $Q_L = Q_A$, engine work $W_m$, and steam piston work $W_p$.',
        math: 'Q_H = 310.6\\text{ kJ}, \\quad Q_L = 166.8\\text{ kJ}, \\quad W_m = 143.8\\text{ kJ}, \\quad W_p = 2(200)(0.984 - 0.8854) = 39.44\\text{ kJ}, \\quad W_T = 183.3\\text{ kJ}',
      },
      {
        title: 'Parts (c) and (d): Engine and overall efficiency',
        explanation: 'Divide work outputs by $Q_H$.',
        math: '\\eta_m = \\frac{143.8}{310.6} = 46.3\\%, \\qquad \\eta_s = \\frac{183.3}{310.6} = 59.0\\%',
      },
    ],
    answerMath: 'T_{B2} = 536.2\\text{ K}, \\quad W_T = 183.3\\text{ kJ}, \\quad \\eta_m = 46.3\\%, \\quad \\eta_s = 59.0\\%',
    note: 'Using the rounded values printed in the book ($Q_H = 311.8$, $Q_L = 165.6$ from $h_{A2} = 2789.1$ instead of $2789.7$) yields $W_T = 185.64\\text{ kJ}$, $\\eta_m = 47\\%$, and $\\eta_s = 60\\%$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'] },
      { tableId: 'E8.3-200kPa', highlightKeys: ['160'] },
    ],
  },
  {
    id: 'td-6-13',
    source: 'Part 6, Ex. 6.13 (pp. 241–242)',
    problem: 'A reversible cyclic machine absorbs $Q_1 = 800\\text{ kJ}$ from $T_1 = 800\\text{ K}$ and $Q_2 = 1600\\text{ kJ}$ from $T_2 = 400\\text{ K}$, and exchanges $Q_3$ with $T_3 = 300\\text{ K}$. Find $Q_3$ (magnitude & direction), $W_m$, and $\\eta_m$.',
    problemMath: 'Q_1 = 800\\text{ kJ}\\;(800\\text{ K}), \\quad Q_2 = 1600\\text{ kJ}\\;(400\\text{ K}), \\quad T_3 = 300\\text{ K}',
    steps: [
      {
        title: 'Apply reversible entropy balance $\\Delta S_{\\text{net}} = 0$',
        explanation: 'Heat leaving the hot reservoirs lowers their entropy (negative sign).',
        math: '-\\frac{800}{800} - \\frac{1600}{400} + \\frac{Q_3}{300} = 0 \\implies Q_3 = 5 \\times 300 = +1500\\text{ kJ}\\;(\\text{rejected to }300\\text{ K})',
      },
      {
        title: 'Work output and thermal efficiency',
        explanation: 'Sum heat inputs for $Q_{\\text{in}} = Q_1 + Q_2 = 2400\\text{ kJ}$.',
        math: 'W_m = 800 + 1600 - 1500 = 900\\text{ kJ}, \\qquad \\eta_m = \\frac{900}{2400} = 0.375 = 37.5\\%',
      },
    ],
    answerMath: 'Q_3 = 1500\\text{ kJ (rejected)}, \\qquad W_m = 900\\text{ kJ}, \\qquad \\eta_m = 37.5\\%',
  },
];
