import type { WorkedExample } from '../../../../../../types/course';

export const ch3ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-3-p1',
    source: 'Part 3, Problem 3.1 (p. 102)',
    problem:
      'A rigid tank contains $0.5\\text{ kg}$ of saturated liquid water ($x_1 = 0$) at $P_1 = 100\\text{ kPa}$. It is heated until the temperature reaches $T_2 = 140^\\circ\\text{C}$. Find the final state, specific volume, total volume, and boundary work done.',
    problemMath:
      'm = 0.5\\text{ kg}, \\quad P_1 = 100\\text{ kPa}\\;(x_1 = 0), \\quad V = C \\implies T_2 = 140^\\circ\\text{C}',
    steps: [
      {
        title: 'Initial state from saturated water table ($100\\text{ kPa}$)',
        explanation:
          'At $P_1 = 100\\text{ kPa}$ and $x_1 = 0$, read $T_1$ and $v_s$ from Table E8.2.',
        math: 'T_1 = 99.632^\\circ\\text{C}, \\qquad v_1 = v_s = 0.0010434\\text{ m}^3/\\text{kg}, \\qquad V = m v_1 = 0.000522\\text{ m}^3',
      },
      {
        title: 'Check phase at $T_2 = 140^\\circ\\text{C}$',
        explanation:
          'In a rigid tank $v_2 = v_1$. Compare $v_2$ with saturated liquid specific volume $v_s$ at $140^\\circ\\text{C}$ (Table E8.1: $P_d = 361.4\\text{ kPa}$, $v_s = 0.0010801\\text{ m}^3/\\text{kg}$, $v_b = 0.5085\\text{ m}^3/\\text{kg}$).',
        math: 'v_2 = 0.0010434 < v_s(140^\\circ\\text{C}) = 0.0010801\\text{ m}^3/\\text{kg} \\implies \\text{compressed liquid}',
      },
      {
        title: 'Boundary work transfer',
        explanation:
          'Because the tank is rigid, the boundary does not move ($dV = 0$).',
        math: 'W_{12} = \\int_1^2 P\\,dV = 0',
      },
    ],
    answerMath:
      'v_2 = 0.0010434\\text{ m}^3/\\text{kg}\\;(\\text{compressed liquid}), \\qquad W_{12} = 0',
    note: 'The textbook sketch conflates $140^\\circ\\text{C}$ with the initial state label; at $P_1 = 100\\text{ kPa}$ saturated liquid begins at $99.632^\\circ\\text{C}$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa'], caption: 'State 1: 100 kPa (x = 0)' },
      { tableId: 'E8.1', highlightKeys: ['140'], caption: 'State 2 check: 140 °C' },
    ],
  },
  {
    id: 'td-3-p2',
    source: 'Part 3, Problem 3.2 (p. 102)',
    problem:
      'A rigid tank holds $2\\text{ kg}$ of saturated water vapor ($x_1 = 1$) at $T_1 = 140^\\circ\\text{C}$. Heat is removed until the temperature drops to $T_2 = 20^\\circ\\text{C}$. Find the final pressure $P_2$, quality $x_2$, total volume $V$, and work done $W_{12}$.',
    problemMath:
      'm = 2\\text{ kg}, \\quad T_1 = 140^\\circ\\text{C}\\;(x_1 = 1), \\quad V = C \\implies T_2 = 20^\\circ\\text{C}',
    steps: [
      {
        title: 'Initial state at $140^\\circ\\text{C}$',
        explanation:
          'Read saturation pressure and vapor specific volume from Table E8.1 at $140^\\circ\\text{C}$.',
        math: 'P_1 = 361.4\\text{ kPa}, \\qquad v_1 = v_b = 0.5085\\text{ m}^3/\\text{kg}, \\qquad V = 2(0.5085) = 1.0170\\text{ m}^3',
      },
      {
        title: 'Final pressure and quality at $20^\\circ\\text{C}$',
        explanation:
          'At constant volume $v_2 = v_1 = 0.5085\\text{ m}^3/\\text{kg}$. From Table E8.1 at $20^\\circ\\text{C}$: $P_d = 2.337\\text{ kPa}$, $v_s = 0.0010017\\text{ m}^3/\\text{kg}$, $v_b = 57.84\\text{ m}^3/\\text{kg}$.',
        math: 'x_2 = \\frac{0.5085 - 0.0010017}{57.84 - 0.0010017} = 0.00877\\;(0.88\\%)',
      },
      {
        title: 'Boundary work transfer',
        explanation:
          'No volume change occurs inside a rigid tank.',
        math: 'W_{12} = 0',
      },
    ],
    answerMath:
      'P_2 = 2.337\\text{ kPa}, \\qquad x_2 = 0.00877, \\qquad V = 1.0170\\text{ m}^3, \\qquad W_{12} = 0',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['20', '140'], caption: 'States 1 (140 °C) and 2 (20 °C)' },
    ],
  },
  {
    id: 'td-3-p3',
    source: 'Part 3, Problem 3.3 (p. 102)',
    problem:
      'Neon ($m = 0.2\\text{ kg}$) initially at $P_1 = 0.6\\text{ MPa}$ and $T_1 = 300^\\circ\\text{C}$ undergoes two quasi-equilibrium processes: (1–2) constant-pressure expansion to $V_2 = 3V_1$, and (2–3) constant-volume cooling to $P_3 = P_1/2$. Find $W_{12}$, $W_{23}$, and the net work $W_{\\text{net}}$.',
    problemMath:
      '\\text{Ne},\\;m = 0.2\\text{ kg}, \\quad P_1 = 600\\text{ kPa}, \\quad T_1 = 573.15\\text{ K}, \\quad V_2 = 3V_1, \\quad P_3 = 300\\text{ kPa}',
    steps: [
      {
        title: 'Ideal-gas constant and initial volume',
        explanation:
          'From Table E5 for Neon, $R = 0.41195\\text{ kJ/(kg}\\cdot\\text{K)}$. Convert $T_1$ to Kelvin.',
        math: 'V_1 = \\frac{m R T_1}{P_1} = \\frac{0.2(0.41195)(573.15)}{600} = 0.07870\\text{ m}^3',
      },
      {
        title: 'Process 1–2 ($P = C$ to $V_2 = 3V_1$)',
        explanation:
          'Volume and Kelvin temperature triple at constant pressure.',
        math: 'V_2 = 3V_1 = 0.23611\\text{ m}^3, \\qquad T_2 = 1719.45\\text{ K}, \\qquad W_{12} = P_1(V_2 - V_1) = 600(0.23611 - 0.07870) = 94.44\\text{ kJ}',
      },
      {
        title: 'Process 2–3 ($V = C$ to $P_3 = P_1/2$) and net work',
        explanation:
          'No boundary motion occurs during the isochoric cooling leg.',
        math: 'T_3 = T_2\\frac{P_3}{P_2} = 859.72\\text{ K}, \\qquad W_{23} = 0, \\qquad W_{\\text{net}} = W_{12} + W_{23} = 94.44\\text{ kJ}',
      },
    ],
    answerMath: 'W_{12} = 94.44\\text{ kJ}, \\qquad W_{23} = 0, \\qquad W_{\\text{net}} = 94.44\\text{ kJ}',
    note: 'The textbook wording refers to this path as a "cycle," although it specifies only two legs and does not return to state 1 ($V_3 = 3V_1$, $P_3 = P_1/2$).',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Neon'], contextRows: 1 }],
  },
  {
    id: 'td-3-p4',
    source: 'Part 3, Problem 3.4 (p. 103)',
    problem:
      'Nitrogen ($\\text{N}_2$, $m = 0.1\\text{ kg}$) starts at $P_1 = 0.6\\text{ MPa}$ and $T_1 = 400^\\circ\\text{C}$. It executes three quasi-equilibrium legs: (1–2) $P = C$ to $V_2 = 1.5V_1$, (2–3) $V = C$ to $P_3 = P_1/2$, and (3–4) $T = C$ to $V_4 = V_1$. Find the work for each leg and the net work.',
    problemMath:
      '\\text{N}_2,\\;m = 0.1\\text{ kg}, \\quad P_1 = 600\\text{ kPa}, \\quad T_1 = 673.15\\text{ K}',
    steps: [
      {
        title: 'Initial state using Table E5 for $\\text{N}_2$',
        explanation:
          'Read $R = 0.29680\\text{ kJ/(kg}\\cdot\\text{K)}$ from Table E5 (Azot).',
        math: 'V_1 = \\frac{0.1(0.29680)(673.15)}{600} = 0.03330\\text{ m}^3',
      },
      {
        title: 'Leg 1–2 ($P = C$ to $1.5V_1$) and Leg 2–3 ($V = C$ to $P_1/2$)',
        explanation:
          'Compute isobaric expansion work and note that isochoric cooling performs zero work.',
        math: 'V_2 = V_3 = 0.04995\\text{ m}^3, \\qquad T_2 = 1009.72\\text{ K}, \\qquad W_{12} = 600(0.04995 - 0.03330) = 9.99\\text{ kJ}, \\qquad W_{23} = 0',
      },
      {
        title: 'Leg 3–4 ($T = C$ to $V_4 = V_1$) and net work',
        explanation:
          'At state 3, $P_3 = 300\\text{ kPa}$ and $T_3 = T_2/2 = 504.86\\text{ K}$ ($231.71^\\circ\\text{C}$). Apply isothermal compression work.',
        math: 'P_4 = P_3\\frac{V_3}{V_4} = 450\\text{ kPa}, \\qquad W_{34} = P_3 V_3 \\ln\\frac{V_4}{V_3} = 300(0.04995)\\ln\\frac{1}{1.5} = -6.08\\text{ kJ}',
      },
      {
        title: 'Sum all three legs',
        explanation:
          'Combine the positive expansion and negative compression work.',
        math: 'W_{\\text{net}} = 9.99 + 0 - 6.08 = 3.91\\text{ kJ}',
      },
    ],
    answerMath:
      'W_{12} = 9.99\\text{ kJ}, \\quad W_{23} = 0, \\quad W_{34} = -6.08\\text{ kJ}, \\quad W_{\\text{net}} = 3.91\\text{ kJ}',
    note: 'State 4 does not close back to state 1: $T_4 = 0.75\\,T_1 = 504.86\\text{ K}$ and $P_4 = 450\\text{ kPa} \\neq 600\\text{ kPa}$.',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Azot'], contextRows: 1 }],
  },
  {
    id: 'td-3-p5',
    source: 'Part 3, Problem 3.5 (p. 103)',
    problem:
      'A closed system contains $10\\text{ kg}$ of water at $T_1 = 140^\\circ\\text{C}$ and quality $x_1 = 0.5$. It undergoes three quasi-equilibrium legs: (1–2) $P = C$ to $T_2 = 220^\\circ\\text{C}$, (2–3) $V = C$ to $T_3 = 24^\\circ\\text{C}$, and (3–4) polytropic compression $PV^{1.2} = C$ back to $V_4 = V_1$. Determine $(V, P, T)$ at states 1, 2, 3, and 4 and the work of each leg.',
    problemMath:
      'm = 10\\text{ kg}, \\quad T_1 = 140^\\circ\\text{C}\\;(x_1 = 0.5) \\xrightarrow{P=C} 220^\\circ\\text{C} \\xrightarrow{V=C} 24^\\circ\\text{C} \\xrightarrow{PV^{1.2}=C} V_1',
    steps: [
      {
        title: 'State 1 ($140^\\circ\\text{C}$, $x_1 = 0.5$)',
        explanation:
          'Read Table E8.1 at $140^\\circ\\text{C}$: $P_1 = 361.4\\text{ kPa}$, $v_s = 0.0010801\\text{ m}^3/\\text{kg}$, $v_b = 0.5085\\text{ m}^3/\\text{kg}$.',
        math: 'v_1 = 0.0010801 + 0.5(0.5085 - 0.0010801) = 0.25479\\text{ m}^3/\\text{kg}, \\qquad V_1 = 2.5479\\text{ m}^3',
      },
      {
        title: 'State 2 and $W_{12}$ ($P = 361.4\\text{ kPa}$, $T_2 = 220^\\circ\\text{C}$)',
        explanation:
          'Superheated steam at $220^\\circ\\text{C}$ lies between Table E8.3-200kPa ($v = 1.1280$, $Pv = 225.60$) and E8.3-400kPa ($v = 0.5589$, $Pv = 223.56$). Interpolating $Pv$ linearly avoids curvature error in $v \\propto 1/P$.',
        math: 'v_2 = \\frac{225.60 + \\frac{361.4 - 200}{200}(223.56 - 225.60)}{361.4} = 0.61968\\text{ m}^3/\\text{kg}, \\quad V_2 = 6.1968\\text{ m}^3, \\quad W_{12} = 361.4(6.1968 - 2.5479) = 1318.7\\text{ kJ}',
      },
      {
        title: 'State 3 and $W_{23}$ ($V_3 = V_2$, $T_3 = 24^\\circ\\text{C}$)',
        explanation:
          'From Table E8.1 at $24^\\circ\\text{C}$: $P_3 = 2.982\\text{ kPa}$, $v_s = 0.0010026$, $v_b = 45.93\\text{ m}^3/\\text{kg}$.',
        math: 'x_3 = \\frac{0.61968 - 0.0010026}{45.93 - 0.0010026} = 0.01347, \\qquad W_{23} = 0',
      },
      {
        title: 'State 4 and $W_{34}$ ($PV^{1.2} = C$ to $V_4 = V_1$)',
        explanation:
          'Compute $P_4$ from the polytropic law, then interpolate $T_4$ in Table E8.1 between $42^\\circ\\text{C}$ ($8.198\\text{ kPa}$) and $44^\\circ\\text{C}$ ($9.100\\text{ kPa}$).',
        math: 'P_4 = 2.982\\left(\\frac{6.1968}{2.5479}\\right)^{1.2} = 8.664\\text{ kPa}, \\quad T_4 = 43.03^\\circ\\text{C}\\;(x_4 = 0.01507), \\quad W_{34} = \\frac{8.664(2.5479) - 2.982(6.1968)}{1 - 1.2} = -17.97\\text{ kJ}',
      },
    ],
    answerMath:
      'W_{12} = 1318.7\\text{ kJ}, \\quad W_{23} = 0, \\quad W_{34} = -17.97\\text{ kJ}, \\quad W_{\\text{net}} = 1300.8\\text{ kJ}',
    note: 'Direct linear interpolation of $v$ (instead of $Pv$) between $200$ and $400\\text{ kPa}$ gives $v_2 = 0.6687\\text{ m}^3/\\text{kg}$, $W_{12} = 1496.0\\text{ kJ}$, $P_4 = 9.49\\text{ kPa}$ ($T_4 = 44.8^\\circ\\text{C}$), and $W_{34} = -21.2\\text{ kJ}$. Also note that the printed E8.3-200kPa row at $220^\\circ\\text{C}$ has an enthalpy typo ($2810.8$), which does not affect $v$.',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['24', '42', '44', '140'], caption: 'States 1, 3, and 4 bracket' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['220'], caption: 'State 2 lower pressure' },
      { tableId: 'E8.3-400kPa', highlightKeys: ['220'], caption: 'State 2 upper pressure' },
    ],
  },
  {
    id: 'td-3-p6',
    source: 'Part 3, Problem 3.6 (pp. 103–104)',
    problem:
      'A frictionless piston-cylinder with lower stops at $V_{\\text{stops}} = 0.5\\text{ m}^3$ holds $1\\text{ kg}$ of superheated steam at $P_1 = 0.3\\text{ MPa}$ and $T_1 = 300^\\circ\\text{C}$. It cools until it reaches thermal equilibrium with a $100^\\circ\\text{C}$ environment. Find the final state, pressure $P_3$, and total work done.',
    problemMath:
      'm = 1\\text{ kg}, \\quad P_1 = 0.3\\text{ MPa}, \\quad T_1 = 300^\\circ\\text{C}, \\quad V_{\\text{stops}} = 0.5\\text{ m}^3, \\quad T_3 = 100^\\circ\\text{C}',
    steps: [
      {
        title: 'Initial volume at $0.3\\text{ MPa}$, $300^\\circ\\text{C}$',
        explanation:
          'Interpolate $Pv$ between Table E8.3-200kPa ($v = 1.3162$, $Pv = 263.24$) and E8.3-400kPa ($v = 0.6549$, $Pv = 261.96$) at $300^\\circ\\text{C}$.',
        math: 'v_1 = \\frac{0.5(263.24 + 261.96)}{300} = 0.8753\\text{ m}^3/\\text{kg}, \\qquad V_1 = 0.8753\\text{ m}^3',
      },
      {
        title: 'Check when the piston hits the lower stops',
        explanation:
          'From Table E8.2 at $0.30\\text{ MPa}$: $T_d = 133.54^\\circ\\text{C}$, $v_s = 0.0010735$, $v_b = 0.6056\\text{ m}^3/\\text{kg}$. Since $V_{\\text{stops}} = 0.5 < 0.6056$, the piston hits the stops inside the wet dome.',
        math: 'P_2 = 300\\text{ kPa}, \\quad T_2 = 133.54^\\circ\\text{C}, \\quad V_2 = 0.5\\text{ m}^3, \\quad x_2 = \\frac{0.5 - 0.0010735}{0.6056 - 0.0010735} = 0.8253',
      },
      {
        title: 'Final state at $100^\\circ\\text{C}$ ($V_3 = V_2 = 0.5\\text{ m}^3$)',
        explanation:
          'After reaching the stops, cooling proceeds at constant volume. From Table E8.1 at $100^\\circ\\text{C}$: $P_3 = 101.33\\text{ kPa}$, $v_s = 0.0010437$, $v_b = 1.673\\text{ m}^3/\\text{kg}$.',
        math: 'x_3 = \\frac{0.5 - 0.0010437}{1.673 - 0.0010437} = 0.2984\\;(\\text{wet vapor})',
      },
      {
        title: 'Total boundary work',
        explanation:
          'Work occurs only during the constant-pressure leg 1–2 before the piston rests on the stops.',
        math: 'W_{12} = 300(0.5 - 0.8753) = -112.60\\text{ kJ}, \\qquad W_{23} = 0, \\qquad W_T = -112.60\\text{ kJ}',
      },
    ],
    answerMath:
      'P_3 = 101.33\\text{ kPa}, \\qquad x_3 = 0.2984, \\qquad W_T = -112.60\\text{ kJ}',
    note: 'Naive linear interpolation of $v$ across a 2:1 pressure span yields $v_1 = 0.9856\\text{ m}^3/\\text{kg}$ and $W_{12} = -145.67\\text{ kJ}$, overestimating compression work by roughly $29\\%$.',
    tableRefs: [
      { tableId: 'E8.3-200kPa', highlightKeys: ['300'], caption: 'State 1 lower pressure' },
      { tableId: 'E8.3-400kPa', highlightKeys: ['300'], caption: 'State 1 upper pressure' },
      { tableId: 'E8.2', highlightKeys: ['0.30 MPa'], caption: 'Stops check: 0.30 MPa' },
      { tableId: 'E8.1', highlightKeys: ['100'], caption: 'State 3: 100 °C' },
    ],
  },
  {
    id: 'td-3-p7',
    source: 'Part 3, Problem 3.7 (p. 104)',
    problem:
      'A piston sits on lower stops holding $10\\text{ kg}$ of wet steam at $P_1 = 200\\text{ kPa}$ and $x_1 = 0.5$. The piston requires $P_2 = 400\\text{ kPa}$ to lift. Heat is added until the steam expands to $V_3 = 2V_1$. Find $T_1$, $T_3$, and the total work done.',
    problemMath:
      'm = 10\\text{ kg}, \\quad P_1 = 200\\text{ kPa}\\;(x_1 = 0.5), \\quad P_{\\text{lift}} = 400\\text{ kPa}, \\quad V_3 = 2V_1',
    steps: [
      {
        title: 'Initial state on stops ($200\\text{ kPa}$, $x_1 = 0.5$)',
        explanation:
          'From Table E8.2 at $0.20\\text{ MPa}$: $T_1 = 120.23^\\circ\\text{C}$, $v_s = 0.0010608$, $v_b = 0.8854\\text{ m}^3/\\text{kg}$.',
        math: 'v_1 = 0.0010608 + 0.5(0.8854 - 0.0010608) = 0.44323\\text{ m}^3/\\text{kg}, \\qquad V_1 = 4.4323\\text{ m}^3',
      },
      {
        title: 'Lift state 2 ($V_2 = V_1$, $P_2 = 400\\text{ kPa}$)',
        explanation:
          'Heating at constant volume raises pressure to $400\\text{ kPa}$ with $W_{12} = 0$. From Table E8.2 at $0.40\\text{ MPa}$: $T_2 = 143.62^\\circ\\text{C}$, $v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$.',
        math: 'x_2 = \\frac{0.44323 - 0.0010839}{0.4622 - 0.0010839} = 0.9589, \\qquad W_{12} = 0',
      },
      {
        title: 'Final state 3 ($P_3 = 400\\text{ kPa}$, $V_3 = 2V_1$)',
        explanation:
          'At $v_3 = 2v_1 = 0.88646\\text{ m}^3/\\text{kg} > 0.4622$, the steam is superheated. Interpolate in Table E8.3-400kPa between $480^\\circ\\text{C}$ ($v = 0.8659$) and $500^\\circ\\text{C}$ ($v = 0.8892$).',
        math: 'T_3 = 480 + \\frac{0.88646 - 0.8659}{0.8892 - 0.8659}(20) = 497.65^\\circ\\text{C}',
      },
      {
        title: 'Total boundary work',
        explanation:
          'Work is done only during the isobaric expansion 2–3 at $400\\text{ kPa}$.',
        math: 'W_{23} = W_T = 400(8.8646 - 4.4323) = 1772.9\\text{ kJ}',
      },
    ],
    answerMath:
      'T_1 = 120.23^\\circ\\text{C}, \\qquad T_3 = 497.65^\\circ\\text{C}, \\qquad W_T = 1772.9\\text{ kJ}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.40 MPa'], caption: 'States 1 and 2' },
      { tableId: 'E8.3-400kPa', highlightKeys: ['480', '500'], caption: 'State 3 interpolation' },
    ],
  },
  {
    id: 'td-3-p8',
    source: 'Part 3, Problem 3.8 (p. 104)',
    problem:
      'A spring-loaded piston-cylinder with upper stops holds $1\\text{ kg}$ of water at $T_1 = 300^\\circ\\text{C}$ and $V_1 = 10\\text{ L}$ ($0.01\\text{ m}^3$). The piston hits the stops at $P_2 = 4\\text{ MPa}$, then heating continues at constant volume to $P_3 = 6\\text{ MPa}$. Given $A_p = 0.04\\text{ m}^2$, $k = 10^5\\text{ N/m}$, and $P_{\\text{atm}} = 1\\text{ bar}$, determine the work done and state temperatures.',
    problemMath:
      'm = 1\\text{ kg}, \\quad V_1 = 0.01\\text{ m}^3, \\quad P_2 = 4\\text{ MPa}, \\quad P_3 = 6\\text{ MPa}, \\quad k = 10^5\\text{ N/m}, \\quad A_p = 0.04\\text{ m}^2',
    steps: [
      {
        title: 'Flag the textbook temperature misprint at $300^\\circ\\text{C}$',
        explanation:
          'Check Table E8.1 at $300^\\circ\\text{C}$: $v_s = 0.0014041\\text{ m}^3/\\text{kg}$ and $v_b = 0.02165\\text{ m}^3/\\text{kg}$. With $v_1 = 0.01\\text{ m}^3/\\text{kg}$, the water would already be wet vapor at $P_1 = P_d(300^\\circ\\text{C}) = 8592.7\\text{ kPa} \\approx 8.59\\text{ MPa}$.',
        math: 'P_1(300^\\circ\\text{C}) = 8.59\\text{ MPa} > P_2 = 4\\text{ MPa}\\;(\\text{and } > P_3 = 6\\text{ MPa})',
      },
      {
        title: 'Solve the physically consistent case ($T_1 = 120^\\circ\\text{C}$)',
        explanation:
          'The identical setup in Chapter 4 Problem 4.19 uses $T_1 = 120^\\circ\\text{C}$. At $120^\\circ\\text{C}$, $P_1 = 198.54\\text{ kPa} < 4\\text{ MPa}$ (Table E8.1). Compute the spring-limited volume expansion to $4\\text{ MPa}$.',
        math: '\\Delta V = \\frac{(P_2 - P_1)A_p^2}{k} = \\frac{(4000 - 198.54)\\times 10^3(0.04)^2}{10^5} = 0.06082\\text{ m}^3, \\qquad V_2 = V_3 = 0.07082\\text{ m}^3',
      },
      {
        title: 'State 2 ($4\\text{ MPa}$) and state 3 ($6\\text{ MPa}$) temperatures',
        explanation:
          'Since $v_2 = 0.07082 > v_b(4\\text{ MPa}) = 0.04975$, both states are superheated. Interpolate in Tables E8.3-4MPa ($380$–$400^\\circ\\text{C}$) and E8.3-6MPa ($650$–$700^\\circ\\text{C}$).',
        math: 'T_2 = 381.2^\\circ\\text{C}, \\qquad T_3 = 667.8^\\circ\\text{C}',
      },
      {
        title: 'Total boundary work (for $T_1 = 120^\\circ\\text{C}$)',
        explanation:
          'The spring produces a linear $P$–$V$ trapezoid on leg 1–2; leg 2–3 is constant volume ($W_{23} = 0$).',
        math: 'W_{12} = \\frac{198.54 + 4000}{2}(0.06082) = 127.69\\text{ kJ}, \\qquad W_{23} = 0',
      },
    ],
    answerMath:
      'T_1 = 300^\\circ\\text{C}\\;(\\text{impossible: }8.59 > 4\\text{ MPa}); \\quad \\text{with }T_1 = 120^\\circ\\text{C}:\\;W_{12} = 127.69\\text{ kJ}',
    note: 'Critical textbook typo: $P_{\\text{sat}}(300^\\circ\\text{C}) = 8.59\\text{ MPa}$ already exceeds both the $4\\text{ MPa}$ stop pressure and the $6\\text{ MPa}$ target pressure. The problem likely intended $T_1 = 120^\\circ\\text{C}$ (giving $V_2 = 0.07082\\text{ m}^3$, $T_2 = 381.2^\\circ\\text{C}$, $T_3 = 667.8^\\circ\\text{C}$, $W = 127.69\\text{ kJ}$). If $P_1 = P_{\\text{atm}} = 100\\text{ kPa}$ were used instead, $V_2 = 0.0724\\text{ m}^3$ and $W = 127.92\\text{ kJ}$.',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120', '300'], caption: '120 °C vs printed 300 °C' },
      { tableId: 'E8.2', highlightKeys: ['4.0 MPa', '6 MPa'], caption: 'Stop and final pressures' },
      { tableId: 'E8.3-4MPa', highlightKeys: ['380', '400'], caption: 'State 2 (120 °C case)' },
      { tableId: 'E8.3-6MPa', highlightKeys: ['650', '700'], caption: 'State 3 (120 °C case)' },
    ],
  },
  {
    id: 'td-3-p9',
    source: 'Part 3, Problem 3.9 (p. 105)',
    problem:
      'A frictionless piston-cylinder with upper stops at $V_{\\text{stops}} = 2000\\text{ L}$ ($2\\text{ m}^3$) holds $2\\text{ kg}$ of air at $P_1 = 200\\text{ kPa}$ and $T_1 = 60^\\circ\\text{C}$. The air is heated until $T_3 = 850\\text{ K}$. Find $(P, V, T)$ at all states and the total work done.',
    problemMath:
      '\\text{air},\\;m = 2\\text{ kg}, \\quad P_1 = 200\\text{ kPa}, \\quad T_1 = 333.15\\text{ K}, \\quad V_{\\text{stops}} = 2\\text{ m}^3, \\quad T_3 = 850\\text{ K}',
    steps: [
      {
        title: 'Initial volume using Table E5 for air',
        explanation:
          'Use $R = 0.28700\\text{ kJ/(kg}\\cdot\\text{K)}$ from Table E5 (Hava).',
        math: 'V_1 = \\frac{m R T_1}{P_1} = \\frac{2(0.28700)(333.15)}{200} = 0.95614\\text{ m}^3',
      },
      {
        title: 'State 2 when piston hits the upper stops ($V_2 = 2.0\\text{ m}^3$)',
        explanation:
          'Expansion occurs at constant pressure $P_2 = 200\\text{ kPa}$. Check $T_2 < 850\\text{ K}$ to confirm the piston reaches the stops.',
        math: 'T_2 = \\frac{P_2 V_2}{m R} = \\frac{200(2.0)}{2(0.28700)} = 696.86\\text{ K}\\;(423.71^\\circ\\text{C}) < 850\\text{ K}',
      },
      {
        title: 'State 3 ($V_3 = 2.0\\text{ m}^3$, $T_3 = 850\\text{ K}$) and total work',
        explanation:
          'From state 2 to 3, volume is fixed ($W_{23} = 0$) and pressure rises linearly with $T$.',
        math: 'P_3 = \\frac{m R T_3}{V_3} = 243.95\\text{ kPa}, \\qquad W_{12} = 200(2.0 - 0.95614) = 208.77\\text{ kJ}, \\qquad W_{23} = 0',
      },
    ],
    answerMath:
      'V_1 = 0.9561\\text{ m}^3,\\;T_2 = 696.86\\text{ K},\\;P_3 = 243.95\\text{ kPa},\\;W_T = 208.77\\text{ kJ}',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
  {
    id: 'td-3-p10',
    source: 'Part 3, Problem 3.10 (p. 105)',
    problem:
      'Steam ($m = 2\\text{ kg}$) initially at $P_1 = 1\\text{ bar}$ ($100\\text{ kPa}$) and $T_1 = 120^\\circ\\text{C}$ expands polytropically according to $PV^{0.5} = C$ until $V_2 = 2V_1$. Determine the final phase, pressure $P_2$, temperature $T_2$, and work done $W_{12}$.',
    problemMath:
      'm = 2\\text{ kg}, \\quad P_1 = 100\\text{ kPa}, \\quad T_1 = 120^\\circ\\text{C}, \\quad PV^{0.5} = C \\implies V_2 = 2V_1',
    steps: [
      {
        title: 'Initial state from Table E8.3-100kPa',
        explanation:
          'At $100\\text{ kPa}$ and $120^\\circ\\text{C}$, the steam is superheated (since $T_d = 99.632^\\circ\\text{C}$ in Table E8.2).',
        math: 'v_1 = 1.793\\text{ m}^3/\\text{kg}, \\qquad V_1 = 2(1.793) = 3.586\\text{ m}^3',
      },
      {
        title: 'Final pressure, specific volume, and phase check',
        explanation:
          'Use $P_2 = P_1(V_1/V_2)^{0.5}$ and compare $v_2$ with Table E8.2 between $70\\text{ kPa}$ ($v_b = 2.365$) and $80\\text{ kPa}$ ($v_b = 2.087$).',
        math: 'P_2 = 100\\left(\\frac{1}{2}\\right)^{0.5} = 70.71\\text{ kPa}, \\quad v_2 = 3.586\\text{ m}^3/\\text{kg} > v_b(70.71\\text{ kPa}) \\approx 2.345 \\implies \\text{superheated}',
      },
      {
        title: 'Final temperature $T_2$ via $Pv$ interpolation',
        explanation:
          'Interpolating $Pv$ between E8.3-50kPa and E8.3-100kPa at $P_2 = 70.71\\text{ kPa}$ gives $v(260^\\circ\\text{C}) = 3.4720$ and $v(280^\\circ\\text{C}) = 3.6035\\text{ m}^3/\\text{kg}$.',
        math: 'T_2 = 260 + \\frac{3.586 - 3.4720}{3.6035 - 3.4720}(20) = 277.3^\\circ\\text{C}',
      },
      {
        title: 'Polytropic boundary work',
        explanation:
          'Apply $W_{12} = (P_2 V_2 - P_1 V_1)/(1 - n)$ with $n = 0.5$.',
        math: 'W_{12} = \\frac{70.71(7.172) - 100(3.586)}{1 - 0.5} = 297.07\\text{ kJ}',
      },
    ],
    answerMath:
      '\\text{superheated vapor}, \\quad P_2 = 70.71\\text{ kPa}, \\quad T_2 = 277.3^\\circ\\text{C}, \\quad W_{12} = 297.07\\text{ kJ}',
    note: 'As a quick sanity check, the ideal-gas estimate $T_2 = T_1(P_2 V_2)/(P_1 V_1) = 393.15\\sqrt{2} = 556.0\\text{ K}$ ($282.9^\\circ\\text{C}$) agrees closely with the superheated-table result.',
    tableRefs: [
      { tableId: 'E8.3-100kPa', highlightKeys: ['120', '260', '280'], caption: 'State 1 and upper bracket' },
      { tableId: 'E8.3-50kPa', highlightKeys: ['260', '280'], caption: 'State 2 lower bracket' },
      { tableId: 'E8.2', highlightKeys: ['70 kPa', '80 kPa', '100 kPa'], caption: 'Saturation phase checks' },
    ],
  },
  {
    id: 'td-3-p11',
    source: 'Part 3, Problem 3.11 (p. 105)',
    problem:
      'Rigid tank A ($V_A = 0.30\\text{ m}^3$) holds Argon at $P_1 = 300\\text{ kPa}$ and $T_1 = 300\\text{ K}$. It is connected through a valve to an initially empty frictionless piston-cylinder B whose piston lifts at $P_k = 160\\text{ kPa}$. The valve opens until equilibrium is reached again at $T_2 = 300\\text{ K}$. Find the work done by the Argon.',
    problemMath:
      '\\text{Ar},\\;V_1 = 0.30\\text{ m}^3, \\quad P_1 = 300\\text{ kPa} \\to P_2 = P_k = 160\\text{ kPa}, \\quad T_1 = T_2 = 300\\text{ K}',
    steps: [
      {
        title: 'Mass of Argon from Table E5',
        explanation:
          'Read $R = 0.20813\\text{ kJ/(kg}\\cdot\\text{K)}$ for Argon from Table E5.',
        math: 'm = \\frac{P_1 V_1}{R T_1} = \\frac{300(0.30)}{0.20813(300)} = 1.4414\\text{ kg}',
      },
      {
        title: 'Final total volume at equilibrium',
        explanation:
          'With $T_2 = T_1 = 300\\text{ K}$ and conserved mass, $P_1 V_1 = P_2 V_2$.',
        math: 'V_2 = \\frac{300(0.30)}{160} = 0.5625\\text{ m}^3, \\qquad V_{B2} = V_2 - V_A = 0.2625\\text{ m}^3',
      },
      {
        title: 'Non-equilibrium work against constant opposing pressure',
        explanation:
          'Tank A is rigid; all expansion pushes the floating piston B at constant pressure $P_k = 160\\text{ kPa}$.',
        math: 'W_{12} = P_k(V_2 - V_1) = 160(0.5625 - 0.30) = 42.00\\text{ kJ}',
      },
    ],
    answerMath: 'V_2 = 0.5625\\text{ m}^3, \\qquad W_{12} = 42.00\\text{ kJ}',
    note: 'The printed text says "again $30^\\circ\\text{C}$" despite stating $T_1 = 300\\text{ K}$ ($26.85^\\circ\\text{C}$). Using $T_2 = 300\\text{ K}$ gives $W = 42.00\\text{ kJ}$; if $T_2 = 30^\\circ\\text{C}$ ($303.15\\text{ K}$) were taken literally, $V_2 = 0.5684\\text{ m}^3$ and $W = 42.95\\text{ kJ}$.',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Argon'], contextRows: 1 }],
  },
  {
    id: 'td-3-p12',
    source: 'Part 3, Problem 3.12 (p. 106)',
    problem:
      'An insulated rigid tank A contains $5\\text{ kg}$ of steam at $P_1 = 1000\\text{ kPa}$ and $T_1 = 300^\\circ\\text{C}$. It connects via a valve to an initially empty insulated piston-cylinder B ($V_B = 0.3\\text{ m}^3$). The valve opens until the final pressure reaches $P_2 = 200\\text{ kPa}$ ($Q = 0$). Compute the work transfer $W_{12}$.',
    problemMath:
      'm = 5\\text{ kg}, \\quad P_1 = 1\\text{ MPa}, \\quad T_1 = 300^\\circ\\text{C}, \\quad V_B = 0.3\\text{ m}^3, \\quad P_2 = 200\\text{ kPa}, \\quad Q = 0',
    steps: [
      {
        title: 'Initial state of steam in tank A',
        explanation:
          'From Table E8.3-1MPa at $300^\\circ\\text{C}$: $v_1 = 0.2580\\text{ m}^3/\\text{kg}$, $h_1 = 3052.1\\text{ kJ/kg}$, $u_1 = 2794.1\\text{ kJ/kg}$.',
        math: 'V_A = m v_1 = 5(0.2580) = 1.2900\\text{ m}^3',
      },
      {
        title: 'Work transfer using cylinder volume $V_B = 0.3\\text{ m}^3$',
        explanation:
          'Assuming piston B sweeps $V_B = 0.3\\text{ m}^3$ against constant opposing pressure $P_2 = 200\\text{ kPa}$, the total volume becomes $V_2 = 1.5900\\text{ m}^3$ ($v_2 = 0.3180\\text{ m}^3/\\text{kg}$, wet vapor at $x_2 = 0.3584$ in Table E8.2).',
        math: 'W_{12} = P_2(V_2 - V_A) = 200(0.3) = 60.0\\text{ kJ}',
      },
    ],
    answerMath: 'W_{12} = P_2 \\Delta V = 60.0\\text{ kJ}',
    note: 'Problem ambiguity: an adiabatic ($Q = 0$) expansion against a *free-floating* piston at $P_k = 200\\text{ kPa}$ obeys $-P_2(V_2 - V_A) = m(u_2 - u_1) \\implies h_2 = u_1 + P_2 v_1 = 2845.7\\text{ kJ/kg}$, which gives $T_2 \\approx 187.8^\\circ\\text{C}$, $v_2 \\approx 1.0511\\text{ m}^3/\\text{kg}$, $V_B \\approx 3.97\\text{ m}^3$, and $W \\approx 793.1\\text{ kJ}$ (Table E8.3-200kPa between $180$ and $200^\\circ\\text{C}$; note also the printed $h$ typo at $220^\\circ\\text{C}$). Specifying $V_B = 0.3\\text{ m}^3$ fixes $W = 60.0\\text{ kJ}$ under constant $P_2$, making the problem over-constrained relative to $Q = 0$.',
    tableRefs: [
      { tableId: 'E8.3-1MPa', highlightKeys: ['300'], caption: 'State 1: 1 MPa, 300 °C' },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'], caption: 'Wet check at 200 kPa' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['180', '200'], caption: 'Unbounded adiabatic check' },
    ],
  },
  {
    id: 'td-3-p13',
    source: 'Part 3, Problem 3.13 (p. 106)',
    problem:
      'A linear spring-loaded piston-cylinder holds Neon initially at $T_1 = 40^\\circ\\text{C}$ and $V_1 = 0.2\\text{ m}^3$ (spring unstressed). It expands to $V_2 = 0.4\\text{ m}^3$. Given $k = 1000\\text{ N/m}$, $A_p = 0.1\\text{ m}^2$, $m_p = 120\\text{ kg}$, $P_{\\text{atm}} = 100\\text{ kPa}$, and $g = 9.8\\text{ m/s}^2$, find (a) $P_1, m$, (b) $P_2, T_2$, and (c) total, atmosphere+piston, and spring work.',
    problemMath:
      '\\text{Ne},\\;T_1 = 313.15\\text{ K}, \\quad V_1 = 0.2 \\to 0.4\\text{ m}^3, \\quad k = 1000\\text{ N/m}, \\quad A_p = 0.1\\text{ m}^2, \\quad m_p = 120\\text{ kg}',
    steps: [
      {
        title: 'Part (a): Initial pressure and mass of Neon',
        explanation:
          'Add piston weight pressure to $P_{\\text{atm}}$, then apply the ideal-gas law with $R = 0.41195\\text{ kJ/(kg}\\cdot\\text{K)}$ (Table E5, Neon).',
        math: 'P_1 = 100 + \\frac{120(9.8)}{0.1}\\times 10^{-3} = 111.76\\text{ kPa}, \\qquad m = \\frac{111.76(0.2)}{0.41195(313.15)} = 0.17327\\text{ kg}',
      },
      {
        title: 'Part (b): Final pressure and temperature',
        explanation:
          'Add the linear spring pressure rise $\\Delta P = k\\Delta V/A_p^2$ and solve $T_2 = P_2 V_2/(mR)$.',
        math: 'P_2 = 111.76 + \\frac{1000(0.2)}{0.1^2}\\times 10^{-3} = 131.76\\text{ kPa}, \\qquad T_2 = \\frac{131.76(0.4)}{0.17327(0.41195)} = 738.38\\text{ K}\\;(465.23^\\circ\\text{C})',
      },
      {
        title: 'Part (c): Work breakdown (trapezoid = rectangle + triangle)',
        explanation:
          'Split total moving-boundary work into the constant-pressure base and the triangular spring area.',
        math: 'W_{12} = \\frac{111.76 + 131.76}{2}(0.2) = 24.35\\text{ kJ}, \\qquad W_{\\text{atm+p}} = 111.76(0.2) = 22.35\\text{ kJ}, \\qquad W_y = \\frac{20}{2}(0.2) = 2.00\\text{ kJ}',
      },
    ],
    answerMath:
      'm = 0.17327\\text{ kg}, \\quad P_2 = 131.76\\text{ kPa}, \\quad T_2 = 738.38\\text{ K}, \\quad W_{12} = 24.35\\text{ kJ}\\;(22.35 + 2.00)',
    note: 'Parts (a) and (c) of the textbook misprint "air" instead of Neon. Using air ($R = 0.28700$) changes only the mass ($m_{\\text{air}} = 0.24870\\text{ kg}$); $P_1$, $P_2$, $T_2$, and all three work values remain identical.',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Neon'], contextRows: 1 }],
  },
  {
    id: 'td-3-p14',
    source: 'Part 3, Problem 3.14 (pp. 106–107)',
    problem:
      'A pinned piston-cylinder ($V_1 = 0.01\\text{ m}^3$) holds saturated R-134a vapor ($x_1 = 1$) at $T_1 = 50^\\circ\\text{C}$. Evaluate three separate processes: (a) $V = C$ heating to $140^\\circ\\text{C}$ (find $P_2, W$); (b) $P = C$ expansion to $V_2 = 0.02\\text{ m}^3$ (find $T_2, W$); (c) $PV = C$ expansion to $V_2 = 0.02\\text{ m}^3$ (find $P_2, T_2, W$).',
    problemMath:
      '\\text{R-134a},\\;V_1 = 0.01\\text{ m}^3, \\quad T_1 = 50^\\circ\\text{C}\\;(x_1 = 1)',
    steps: [
      {
        title: 'Initial state and mass from Table E11.1',
        explanation:
          'At $50^\\circ\\text{C}$ saturated vapor: $P_1 = 1317.6\\text{ kPa}$ and $v_1 = v_b = 0.01503\\text{ m}^3/\\text{kg}$.',
        math: 'm = \\frac{0.01}{0.01503} = 0.66534\\text{ kg}',
      },
      {
        title: 'Part (a): Constant volume to $140^\\circ\\text{C}$',
        explanation:
          'At $140^\\circ\\text{C}$ and $v_2 = 0.01503\\text{ m}^3/\\text{kg}$, interpolate between Table E11.2-1682kPa ($v = 0.01785$) and E11.2-2117.7kPa ($v = 0.01369$).',
        math: 'P_2 = 1682 + \\frac{0.01503 - 0.01785}{0.01369 - 0.01785}(2117.7 - 1682) = 1977.4\\text{ kPa}, \\qquad W_{12} = 0',
      },
      {
        title: 'Part (b): Constant pressure to $V_2 = 0.02\\text{ m}^3$',
        explanation:
          'Here $v_2 = 0.03006\\text{ m}^3/\\text{kg}$ lies above the $160^\\circ\\text{C}$ limit of Table E11.2-1317.6kPa ($150^\\circ\\text{C}$: $0.02417$; $160^\\circ\\text{C}$: $0.02492$). Extrapolate linearly for $T_2$ and compute isobaric work.',
        math: 'T_2 \\approx 160 + \\frac{0.03006 - 0.02492}{0.02492 - 0.02417}(10) = 228.5^\\circ\\text{C}, \\qquad W_{12} = 1317.6(0.02 - 0.01) = 13.18\\text{ kJ}',
      },
      {
        title: 'Part (c): $PV = C$ to $V_2 = 0.02\\text{ m}^3$',
        explanation:
          'Compute $P_2 = P_1/2 = 658.80\\text{ kPa}$. Interpolating Table E11.1 between $24^\\circ\\text{C}$ ($645.10\\text{ kPa}$, $v_b = 0.03171$) and $26^\\circ\\text{C}$ ($684.70\\text{ kPa}$, $v_b = 0.02986$) reveals $v_2 = 0.03006 < v_b(658.80\\text{ kPa}) = 0.03107$ — **wet vapor**!',
        math: 'T_2 = 24.69^\\circ\\text{C}\\;(x_2 = 0.967), \\qquad W_{12} = 1317.6(0.01)\\ln\\frac{0.02}{0.01} = 9.13\\text{ kJ}',
      },
    ],
    answerMath:
      '(a)\\;P_2 \\approx 1977\\text{ kPa},\\;W = 0; \\quad (b)\\;T_2 \\approx 228.5^\\circ\\text{C},\\;W = 13.18\\text{ kJ}; \\quad (c)\\;P_2 = 658.8\\text{ kPa},\\;T_2 = 24.69^\\circ\\text{C}\\;(x = 0.967),\\;W = 9.13\\text{ kJ}',
    note: 'In part (a), $Pv$ interpolation gives $P_2 = 1954.6\\text{ kPa}$ (within $1.2\\%$ of linear interpolation). In part (c), checking the saturation dome first is essential: blindly interpolating superheated tables would miss that state 2c is wet vapor.',
    tableRefs: [
      { tableId: 'E11.1', highlightKeys: ['24.00', '26.00', '50.00'], caption: 'State 1 and part (c) wet check' },
      { tableId: 'E11.2-1682kPa', highlightKeys: ['140.00'], caption: 'Part (a) lower bracket' },
      { tableId: 'E11.2-2117.7kPa', highlightKeys: ['140.00'], caption: 'Part (a) upper bracket' },
      { tableId: 'E11.2-1317.6kPa', highlightKeys: ['150.00', '160.00'], caption: 'Part (b) extrapolation' },
    ],
  },
  {
    id: 'td-3-p15',
    source: 'Part 3, Problem 3.15 (p. 107)',
    problem:
      'A pinned piston-cylinder ($V_1 = 0.03\\text{ m}^3$) contains R-134a at $T_1 = 25^\\circ\\text{C}$ and quality $x_1 = 0.80$. Piston mass is $m_p = 92\\text{ kg}$, cross-sectional area is $A_p = 0.005\\text{ m}^2$, $P_{\\text{atm}} = 100\\text{ kPa}$, and $g = 9.81\\text{ m/s}^2$. The pin is removed and the R-134a reaches equilibrium at $T_2 = 25^\\circ\\text{C}$. Find $P_2$, $V_2$, and work done $W_{12}$.',
    problemMath:
      '\\text{R-134a},\\;V_1 = 0.03\\text{ m}^3, \\quad T_1 = T_2 = 25^\\circ\\text{C}, \\quad x_1 = 0.80, \\quad m_p = 92\\text{ kg}, \\quad A_p = 0.005\\text{ m}^2',
    steps: [
      {
        title: 'Initial state and mass at $25^\\circ\\text{C}$ (Table E11.1)',
        explanation:
          'Average the $24.00^\\circ\\text{C}$ and $26.00^\\circ\\text{C}$ rows of Table E11.1: $P_1 = 664.90\\text{ kPa}$, $v_s = 0.000829\\text{ m}^3/\\text{kg}$, $v_b = 0.03078\\text{ m}^3/\\text{kg}$.',
        math: 'v_1 = 0.000829 + 0.80(0.03078 - 0.000829) = 0.02479\\text{ m}^3/\\text{kg}, \\qquad m = \\frac{0.03}{0.02479} = 1.2100\\text{ kg}',
      },
      {
        title: 'Constant opposing pressure $P_2 = P_k$',
        explanation:
          'Once the pin is removed, the external pressure equals atmosphere plus piston weight. Since $P_k < P_{\\text{sat}}(25^\\circ\\text{C}) = 664.90\\text{ kPa}$, state 2 is superheated vapor.',
        math: 'P_2 = P_k = 100 + \\frac{92(9.81)}{0.005}\\times 10^{-3} = 280.50\\text{ kPa}',
      },
      {
        title: 'Final specific volume and total volume',
        explanation:
          'From Table E11.2-414.1kPa at $25^\\circ\\text{C}$ (average of $20$ and $30^\\circ\\text{C}$), $v = 0.05322\\text{ m}^3/\\text{kg}$ giving $Z(414.1) = 0.9072$ with $R = 0.08149\\text{ kJ/(kg}\\cdot\\text{K)}$. Scaling $1 - Z$ linearly to $280.50\\text{ kPa}$ gives $Z = 0.9371$.',
        math: 'v_2 = Z\\frac{R T_2}{P_2} = 0.9371\\frac{0.08149(298.15)}{280.50} = 0.08117\\text{ m}^3/\\text{kg}, \\qquad V_2 = m v_2 = 0.09821\\text{ m}^3',
      },
      {
        title: 'Non-equilibrium boundary work',
        explanation:
          'Apply $W_{12} = P_k(V_2 - V_1)$ using the constant opposing pressure.',
        math: 'W_{12} = 280.50(0.09821 - 0.03) = 19.13\\text{ kJ}',
      },
    ],
    answerMath:
      'P_2 = 280.50\\text{ kPa}, \\qquad V_2 = 0.09821\\text{ m}^3, \\qquad W_{12} = 19.13\\text{ kJ}',
    note: 'The bundled R-134a superheated appendix (Table E11.2) begins at $414.1\\text{ kPa}$ and omits lower-pressure sheets ($243.1$ / $292.5\\text{ kPa}$), so $v_2$ is obtained via virial compressibility scaling from E11.2-414.1kPa. For comparison, the ideal-gas bound gives $v_2 = 0.08662\\text{ m}^3/\\text{kg}$ ($W = 20.98\\text{ kJ}$) and direct $Pv$ scaling from $414.1\\text{ kPa}$ gives $v_2 = 0.07857\\text{ m}^3/\\text{kg}$ ($W = 18.25\\text{ kJ}$).',
    tableRefs: [
      { tableId: 'E11.1', highlightKeys: ['24.00', '26.00'], caption: 'State 1 interpolation (25 °C)' },
      { tableId: 'E11.2-414.1kPa', highlightKeys: ['20.00', '30.00'], caption: 'Compressibility reference' },
    ],
  },
];
