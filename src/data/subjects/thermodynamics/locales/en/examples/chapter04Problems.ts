import type { WorkedExample } from '../../../../../../types/course';

export const ch4ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-4-p1',
    source: 'Part 4, Problem 4.1 (p. 152)',
    problem:
      'Air initially at $P_1 = 150\\text{ kPa}$, $T_1 = 15^\\circ\\text{C}$, and $V_1 = 0.2\\text{ m}^3$ is compressed polytropically ($PV^{1.2} = C$) to $P_2 = 0.6\\text{ MPa}$ (the problem text also lists $T_2 = 110^\\circ\\text{C}$ and the sketch labels $m = 0.05\\text{ kg}$). Find $W_{12}$ and $Q_{12}$ using $n = 1.2$ and $V_1 = 0.2\\text{ m}^3$.',
    problemMath:
      '\\text{Air}, \\quad P_1 = 150\\text{ kPa}, \\quad T_1 = 288.15\\text{ K}, \\quad V_1 = 0.2\\text{ m}^3 \\xrightarrow{PV^{1.2}=C} P_2 = 600\\text{ kPa}',
    steps: [
      {
        title: 'Air constants (Table E5) and initial mass',
        explanation:
          'Read $R = 0.28700$, $c_{vo} = 0.7165$, $c_{po} = 1.0035\\text{ kJ/(kg}\\cdot\\text{K)}$, and $k = 1.400$ for air, then solve for $m$ from $V_1 = 0.2\\text{ m}^3$.',
        math: 'm = \\frac{P_1 V_1}{R T_1} = \\frac{150 \\times 0.2}{0.287 \\times 288.15} = 0.36276\\text{ kg}',
      },
      {
        title: 'Final volume and polytropic temperature',
        explanation:
          'Use $P_1 V_1^{1.2} = P_2 V_2^{1.2}$ and $T_2/T_1 = (P_2/P_1)^{(n-1)/n}$ with $n = 1.2$.',
        math: 'V_2 = 0.2\\left(\\frac{150}{600}\\right)^{1/1.2} = 0.06300\\text{ m}^3, \\qquad T_2 = 288.15\\left(\\frac{600}{150}\\right)^{0.2/1.2} = 363.05\\text{ K}\\;(89.90^\\circ\\text{C})',
      },
      {
        title: 'Polytropic work and heat transfer',
        explanation:
          'Apply $W_{12} = (P_2 V_2 - P_1 V_1)/(1 - n)$ and the First Law $Q_{12} = W_{12} + m c_{vo}(T_2 - T_1)$.',
        math: 'W_{12} = \\frac{600(0.06300) - 150(0.2)}{1 - 1.2} = -38.99\\text{ kJ}, \\qquad Q_{12} = -38.99 + 0.36276(0.7165)(363.05 - 288.15) = -19.52\\text{ kJ}',
      },
    ],
    answerMath:
      'm = 0.363\\text{ kg}, \\quad V_2 = 0.0630\\text{ m}^3, \\quad T_2 = 89.9^\\circ\\text{C}, \\quad W_{12} = -38.99\\text{ kJ}, \\quad Q_{12} = -19.52\\text{ kJ}',
    note: 'Two textbook typos make the statement overconstrained: (1) the diagram prints $m = 0.05\\text{ kg}$ instead of matching $V_1 = 0.2\\text{ m}^3$ (with $m = 0.05\\text{ kg}$ and $n = 1.2$: $V_1 = 0.02757\\text{ m}^3$, $V_2 = 0.00868\\text{ m}^3$, $W_{12} = -5.37\\text{ kJ}$, $Q_{12} = -2.69\\text{ kJ}$); (2) $P_2 = 600\\text{ kPa}$ and $n = 1.2$ force $T_2 = 89.90^\\circ\\text{C}$, not $110^\\circ\\text{C}$ (enforcing $T_2 = 110^\\circ\\text{C}$ with $V_1 = 0.2\\text{ m}^3$ yields $n = 1.259$, $V_2 = 0.06648\\text{ m}^3$, $W_{12} = -38.23\\text{ kJ}$, $Q_{12} = -13.54\\text{ kJ}$).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_po, c_vo, k)' },
    ],
  },
  {
    id: 'td-4-p2',
    source: 'Part 4, Problem 4.2 (p. 152)',
    problem:
      'A closed system containing $0.05\\text{ kg}$ of air undergoes a three-process cycle starting at $T_1 = 300\\text{ K}$ and $P_1 = 1\\text{ bar}$: (1–2) constant-volume heating to $20\\text{ bar}$; (2–3) isothermal expansion to $1\\text{ bar}$; (3–1) constant-pressure cooling back to $300\\text{ K}$. Find $W$ and $Q$ for each process and verify cycle closure.',
    problemMath:
      'm = 0.05\\text{ kg}\\;(\\text{Air}), \\quad (100\\text{ kPa}, 300\\text{ K}) \\xrightarrow{V=C} 2000\\text{ kPa} \\xrightarrow{T=C} 100\\text{ kPa} \\xrightarrow{P=C} 300\\text{ K}',
    steps: [
      {
        title: 'Determine all three corner states',
        explanation:
          'Use $R = 0.28700\\text{ kJ/(kg}\\cdot\\text{K)}$ from Table E5 and ideal-gas process ratios.',
        math: 'V_1 = V_2 = \\frac{0.05(0.287)(300)}{100} = 0.04305\\text{ m}^3, \\quad T_2 = T_3 = 300\\frac{20}{1} = 6000\\text{ K}, \\quad V_3 = 0.86100\\text{ m}^3',
      },
      {
        title: 'Process 1–2 ($V = C$) and Process 2–3 ($T = C$)',
        explanation:
          'With $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$, leg 1–2 has zero work; leg 2–3 has $\\Delta U_{23} = 0$ so $Q_{23} = W_{23}$.',
        math: 'W_{12} = 0, \\quad Q_{12} = 0.05(0.7165)(6000 - 300) = 204.20\\text{ kJ}, \\qquad W_{23} = Q_{23} = 2000(0.04305)\\ln 20 = 257.93\\text{ kJ}',
      },
      {
        title: 'Process 3–1 ($P = C$) and cycle balance',
        explanation:
          'Use $c_{po} = 1.0035\\text{ kJ/(kg}\\cdot\\text{K)}$. Confirm $\\sum W = \\sum Q$.',
        math: 'W_{31} = 100(0.04305 - 0.86100) = -81.80\\text{ kJ}, \\qquad Q_{31} = 0.05(1.0035)(300 - 6000) = -286.00\\text{ kJ}',
      },
      {
        title: 'Net work, heat added, and thermal efficiency',
        explanation:
          'Both $Q_{12}$ and $Q_{23}$ are positive heat inputs.',
        math: 'W_{\\text{net}} = Q_{\\text{net}} = 176.14\\text{ kJ}, \\qquad Q_{\\text{in}} = 204.20 + 257.93 = 462.14\\text{ kJ}, \\qquad \\eta_{\\text{th}} = 38.11\\%',
      },
    ],
    answerMath:
      'W_{12}=0,\\;Q_{12}=204.20\\text{ kJ}; \\quad W_{23}=Q_{23}=257.93\\text{ kJ}; \\quad W_{31}=-81.80\\text{ kJ},\\;Q_{31}=-286.00\\text{ kJ}',
    note: 'A $20:1$ isochoric pressure ratio from $300\\text{ K}$ pushes $T_2$ to $6000\\text{ K}$; the problem assumes an ideal gas with constant room-temperature specific heats from Table E5.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_po, c_vo)' },
    ],
  },
  {
    id: 'td-4-p3',
    source: 'Part 4, Problem 4.3 (p. 152)',
    problem:
      'A piston-cylinder contains $50\\text{ kg}$ of wet steam at $P_1 = 4\\text{ bar}$ ($0.40\\text{ MPa}$) and quality $x_1 = 0.6$. It is cooled at constant pressure until its volume drops to half the initial volume (reaching lower stops), and then cooled at constant volume to $T_3 = 20^\\circ\\text{C}$. Find $W_{\\text{net}}$ and total heat transfer $Q_{13}$.',
    problemMath:
      'm = 50\\text{ kg}, \\quad P_1 = 0.40\\text{ MPa}\\;(x_1 = 0.6) \\xrightarrow{P=C} V_2 = V_1/2 \\xrightarrow{V=C} T_3 = 20^\\circ\\text{C}',
    steps: [
      {
        title: 'State 1 at $0.40\\text{ MPa}$, $x_1 = 0.6$ (Table E8.2)',
        explanation:
          'Read $T_d = 143.62^\\circ\\text{C}$, $v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$, $h_s = 604.67$, $h_b = 2737.6\\text{ kJ/kg}$. Compute true $u_s = h_s - Pv_s = 604.24$ and $u_b = 2552.72\\text{ kJ/kg}$.',
        math: 'v_1 = 0.27775\\text{ m}^3/\\text{kg}, \\quad V_1 = 13.888\\text{ m}^3, \\quad h_1 = 1884.43\\text{ kJ/kg}, \\quad u_1 = 1773.33\\text{ kJ/kg}',
      },
      {
        title: 'State 2 at lower stops ($P_2 = 0.40\\text{ MPa}$, $V_2 = V_1/2$)',
        explanation:
          'Halve the specific volume to $v_2 = 0.13888\\text{ m}^3/\\text{kg}$ and find $x_2$, $h_2$, and $u_2$.',
        math: 'x_2 = \\frac{0.13888 - 0.0010839}{0.4622 - 0.0010839} = 0.29882, \\qquad h_2 = 1242.04\\text{ kJ/kg}, \\qquad u_2 = 1186.49\\text{ kJ/kg}',
      },
      {
        title: 'State 3 at $T_3 = 20^\\circ\\text{C}$, $v_3 = v_2$ (Table E8.1)',
        explanation:
          'At $20^\\circ\\text{C}$, $P_d = 2.337\\text{ kPa}$, $v_s = 0.0010017$, $v_b = 57.84\\text{ m}^3/\\text{kg}$, $h_s = 83.86$, $h_b = 2538.2\\text{ kJ/kg}$ ($u_s = 83.86$, $u_b = 2403.03\\text{ kJ/kg}$).',
        math: 'x_3 = \\frac{0.13888 - 0.0010017}{57.84 - 0.0010017} = 0.002384, \\qquad u_3 = 89.39\\text{ kJ/kg}',
      },
      {
        title: 'Work and heat transfers',
        explanation:
          'Only leg 1–2 has boundary work ($W_{23} = 0$). Compute $Q_{12} = m(h_2 - h_1)$ and $Q_{23} = m(u_3 - u_2)$.',
        math: 'W_{\\text{net}} = W_{12} = 400(6.944 - 13.888) = -2777.5\\text{ kJ}, \\quad Q_{12} = -32119\\text{ kJ}, \\quad Q_{23} = -54855\\text{ kJ}',
      },
    ],
    answerMath:
      'W_{\\text{net}} = -2777.5\\text{ kJ}, \\qquad Q_{13} = -86974.6\\text{ kJ}\\;(-86.97\\text{ MJ})',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.40 MPa'], caption: 'States 1 & 2: 0.40 MPa (4 bar)' },
      { tableId: 'E8.1', highlightKeys: ['20'], caption: 'State 3: 20 °C saturation' },
    ],
  },
  {
    id: 'td-4-p4',
    source: 'Part 4, Problem 4.4 (p. 153)',
    problem:
      'A closed system containing $20\\text{ kg}$ of wet steam at $T_1 = 120^\\circ\\text{C}$ and $x_1 = 0.7$ executes a four-process cycle: (1–2) constant-pressure heating to $200^\\circ\\text{C}$; (2–3) constant-volume cooling to $20^\\circ\\text{C}$; (3–4) polytropic compression $PV^{1.2} = C$ back to $V_4 = V_1$; (4–1) constant-volume heating back to state 1. Find $W$ and $Q$ for each process.',
    problemMath:
      'm = 20\\text{ kg}, \\quad (120^\\circ\\text{C}, x_1=0.7) \\xrightarrow{P=C} 200^\\circ\\text{C} \\xrightarrow{V=C} 20^\\circ\\text{C} \\xrightarrow{PV^{1.2}=C} V_1 \\xrightarrow{V=C} 1',
    steps: [
      {
        title: 'States 1 and 2 (Tables E8.1 & E8.3-200kPa)',
        explanation:
          'At $120^\\circ\\text{C}$ ($P_1 = 198.54\\text{ kPa} \\approx 200\\text{ kPa}$): $v_s = 0.0010606$, $v_b = 0.8915\\text{ m}^3/\\text{kg}$, $h_s = 503.72$, $h_b = 2706.0\\text{ kJ/kg}$. State 2 uses Table E8.3-200kPa at $200^\\circ\\text{C}$ ($v_2 = 1.0804\\text{ m}^3/\\text{kg}$, $h_2 = 2870.5\\text{ kJ/kg}$, $u_2 = 2654.42\\text{ kJ/kg}$).',
        math: 'v_1 = 0.62437\\text{ m}^3/\\text{kg}, \\; V_1 = 12.487\\text{ m}^3, \\; u_1 = 1921.35\\text{ kJ/kg}, \\quad V_2 = 21.608\\text{ m}^3',
      },
      {
        title: 'States 3 and 4 (Tables E8.1 & E8.2)',
        explanation:
          'At $T_3 = 20^\\circ\\text{C}$ ($P_3 = 2.337\\text{ kPa}$), $v_3 = v_2 = 1.0804\\text{ m}^3/\\text{kg}$ gives $x_3 = 0.01866$ and $u_3 = 127.14\\text{ kJ/kg}$. Polytropic compression to $v_4 = v_1$ gives $P_4 = 4.513\\text{ kPa}$, interpolated between $4$ and $5\\text{ kPa}$ in Table E8.2 ($T_4 = 30.99^\\circ\\text{C}$, using true $u_s = h_s - Pv_s$).',
        math: 'P_4 = 2.337\\left(\\frac{1.0804}{0.62437}\\right)^{1.2} = 4.513\\text{ kPa}, \\qquad x_4 = 0.01985, \\qquad u_4 = 175.20\\text{ kJ/kg}',
      },
      {
        title: 'Legs 1–2 and 2–3',
        explanation:
          'Evaluate $W_{12} = P_1(V_2 - V_1)$ at exact $P_1 = 198.54\\text{ kPa}$ (using $200\\text{ kPa}$ gives $W_{12} = 1824.1\\text{ kJ}$, $Q_{12} = 16485.5\\text{ kJ}$).',
        math: 'W_{12} = 1810.8\\text{ kJ}, \\quad Q_{12} = 16472.1\\text{ kJ}; \\qquad W_{23} = 0, \\quad Q_{23} = 20(127.14 - 2654.42) = -50545.6\\text{ kJ}',
      },
      {
        title: 'Legs 3–4, 4–1, and cycle closure',
        explanation:
          'Compute polytropic work on 3–4 and isochoric heat on 4–1. Check $\\sum W = \\sum Q$.',
        math: 'W_{34} = \\frac{4.513(12.487) - 2.337(21.608)}{1 - 1.2} = -29.27\\text{ kJ}, \\quad Q_{34} = 932.1\\text{ kJ}, \\quad W_{41} = 0, \\quad Q_{41} = 34923.0\\text{ kJ}',
      },
    ],
    answerMath:
      'W_{\\text{net}} = Q_{\\text{net}} = 1781.6\\text{ kJ} \\quad (W_{12}=1810.8,\\;W_{34}=-29.3,\\;W_{23}=W_{41}=0)',
    note: 'At $P_1 = 198.54\\text{ kPa}$, Table E8.3-200kPa provides a very close state 2 match ($0.7\\%$ pressure difference); keeping exact $P_1 = 198.54\\text{ kPa}$ ensures exact cycle closure $W_{\\text{net}} = Q_{\\text{net}} = 1781.55\\text{ kJ}$. Note that row $220^\\circ\\text{C}$ of Table E8.3-200kPa has a print typo in $h$, which does not affect $200^\\circ\\text{C}$.',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['20', '120'], caption: 'States 1 (120 °C) & 3 (20 °C)' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['200'], caption: 'State 2: 200 kPa, 200 °C' },
      { tableId: 'E8.2', highlightKeys: ['4 kPa', '5 kPa'], caption: 'State 4 bracket (4.51 kPa)' },
    ],
  },
  {
    id: 'td-4-p5',
    source: 'Part 4, Problem 4.5 (p. 153)',
    problem:
      'A piston-cylinder holds $0.1\\text{ kg}$ of Argon initially at $P_1 = 0.45\\text{ MPa}$ and $T_1 = 277^\\circ\\text{C}$. It executes a cycle: (1–2) polytropic expansion $PV^{1.5} = C$ to $V_2 = 1.5V_1$; (2–3) constant-pressure compression back to $V_3 = V_1$; (3–1) constant-volume heating back to state 1. Find $W, Q$ for each leg and $\\eta_{\\text{th}}$.',
    problemMath:
      '\\text{Ar},\\;m = 0.1\\text{ kg}, \\quad P_1 = 450\\text{ kPa}, \\quad T_1 = 550.15\\text{ K}, \\quad V_2 = 1.5V_1',
    steps: [
      {
        title: 'Argon constants (Table E5) and corner states',
        explanation:
          'Use $R = 0.20813$, $c_{po} = 0.5203$, $c_{vo} = 0.3122\\text{ kJ/(kg}\\cdot\\text{K)}$, and $k = 1.667$.',
        math: 'V_1 = V_3 = 0.025445\\text{ m}^3, \\quad V_2 = 0.038168\\text{ m}^3, \\quad P_2 = P_3 = 244.95\\text{ kPa}, \\quad T_2 = 449.20\\text{ K}, \\quad T_3 = 299.46\\text{ K}',
      },
      {
        title: 'Process 1–2 ($PV^{1.5} = C$)',
        explanation:
          'Compute polytropic work and heat transfer via the First Law.',
        math: 'W_{12} = \\frac{244.95(0.038168) - 450(0.025445)}{1 - 1.5} = 4.202\\text{ kJ}, \\qquad Q_{12} = 4.202 + 0.1(0.3122)(449.20 - 550.15) = 1.051\\text{ kJ}',
      },
      {
        title: 'Processes 2–3 ($P = C$) and 3–1 ($V = C$)',
        explanation:
          'Use $c_{po}$ for the isobaric leg and $c_{vo}$ for the isochoric leg.',
        math: 'W_{23} = 244.95(0.025445 - 0.038168) = -3.116\\text{ kJ}, \\quad Q_{23} = -7.791\\text{ kJ}, \\quad W_{31} = 0, \\quad Q_{31} = 7.826\\text{ kJ}',
      },
      {
        title: 'Net work, heat input, and thermal efficiency',
        explanation:
          'Sum positive heat transfers for $Q_{\\text{in}} = Q_{12} + Q_{31}$.',
        math: 'W_{\\text{net}} = Q_{\\text{net}} = 1.086\\text{ kJ}, \\qquad Q_{\\text{in}} = 1.051 + 7.826 = 8.877\\text{ kJ}, \\qquad \\eta_{\\text{th}} = \\frac{1.086}{8.877} = 12.23\\%',
      },
    ],
    answerMath:
      'W_{\\text{net}} = 1.086\\text{ kJ}, \\qquad Q_{\\text{in}} = 8.877\\text{ kJ}, \\qquad \\eta_{\\text{th}} = 12.23\\%',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Argon'], caption: 'Argon ideal-gas constants (R, c_po, c_vo, k)' },
    ],
  },
  {
    id: 'td-4-p6',
    source: 'Part 4, Problem 4.6 (pp. 153–154)',
    problem:
      '$15\\text{ kg}$ of Nitrogen ($\\text{N}_2$) initially at $P_1 = 10\\text{ bar}$ and $T_1 = 300\\text{ K}$ executes a four-process cycle: (1–2) constant-volume heating to $60\\text{ bar}$; (2–3) isentropic expansion ($n = k$) to $1\\text{ bar}$; (3–4) constant-pressure cooling to $300\\text{ K}$; (4–1) isothermal compression back to $10\\text{ bar}$. Find $W, Q$ for each leg and $\\eta_{\\text{th}}$.',
    problemMath:
      '\\text{N}_2,\\;m = 15\\text{ kg}, \\quad (1\\text{ MPa}, 300\\text{ K}) \\xrightarrow{V=C} 6\\text{ MPa} \\xrightarrow{PV^k=C} 0.1\\text{ MPa} \\xrightarrow{P=C} 300\\text{ K} \\xrightarrow{T=C} 1\\text{ MPa}',
    steps: [
      {
        title: 'Nitrogen constants (Table E5) and corner states',
        explanation:
          'Table E5 lists $R = 0.29680$, $c_{po} = 1.0416$, $c_{vo} = 0.7448\\text{ kJ/(kg}\\cdot\\text{K)}$, and rounded $k = 1.400$. Using exact $k = c_{po}/c_{vo} = 1.39850$ preserves exact cycle energy closure.',
        math: 'V_1 = V_2 = 1.3356\\text{ m}^3, \\; T_2 = 1800\\text{ K}, \\; V_3 = 24.955\\text{ m}^3, \\; T_3 = 560.53\\text{ K}, \\; V_4 = 13.356\\text{ m}^3',
      },
      {
        title: 'Legs 1–2 ($V = C$) and 2–3 (isentropic, $Q_{23} = 0$)',
        explanation:
          'Compute $Q_{12} = m c_{vo}(T_2 - T_1)$ and adiabatic expansion work $W_{23} = (P_3 V_3 - P_2 V_2)/(1 - k)$.',
        math: 'W_{12} = 0, \\quad Q_{12} = 16758.0\\text{ kJ}; \\qquad W_{23} = 13847.4\\text{ kJ}, \\quad Q_{23} = 0',
      },
      {
        title: 'Legs 3–4 ($P = C$) and 4–1 ($T = C$)',
        explanation:
          'Evaluate constant-pressure cooling and isothermal compression back to $10\\text{ bar}$.',
        math: 'W_{34} = -1159.9\\text{ kJ}, \\quad Q_{34} = -4070.4\\text{ kJ}; \\qquad W_{41} = Q_{41} = 100(13.356)\\ln(0.1) = -3075.3\\text{ kJ}',
      },
      {
        title: 'Cycle balance and thermal efficiency',
        explanation:
          'Only leg 1–2 adds heat ($Q_{\\text{in}} = Q_{12}$).',
        math: 'W_{\\text{net}} = Q_{\\text{net}} = 9612.2\\text{ kJ}, \\qquad \\eta_{\\text{th}} = \\frac{9612.2}{16758.0} = 57.36\\%',
      },
    ],
    answerMath:
      'W_{\\text{net}} = Q_{\\text{net}} = 9612.2\\text{ kJ}, \\qquad \\eta_{\\text{th}} = 57.36\\%',
    note: 'Using the rounded table value $k = 1.400$ instead of $c_{po}/c_{vo} = 1.3985$ gives $T_3 = 558.77\\text{ K}$, $W_{23} = 13814.9\\text{ kJ}$, $W_{\\text{net}} = 9587.6\\text{ kJ}$ vs $Q_{\\text{net}} = 9639.7\\text{ kJ}$ ($\\eta_{\\text{th}} = 57.21\\%$).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'], caption: 'Nitrogen ideal-gas constants (R, c_po, c_vo, k)' },
    ],
  },
  {
    id: 'td-4-p7',
    source: 'Part 4, Problem 4.7 (p. 154)',
    problem:
      '$0.1\\text{ kg}$ of Neon initially at $P_1 = 0.4\\text{ MPa}$ and $T_1 = 400^\\circ\\text{C}$ undergoes a three-process cycle: (1–2) constant-pressure expansion to $V_2 = 2V_1$; (2–3) constant-volume cooling to $P_3 = P_1/2$; (3–1) isothermal compression back to state 1. Find $W, Q$ for each leg and $\\eta_{\\text{th}}$.',
    problemMath:
      '\\text{Ne},\\;m = 0.1\\text{ kg}, \\quad P_1 = 400\\text{ kPa}, \\quad T_1 = 673.15\\text{ K}, \\quad V_2 = 2V_1, \\quad P_3 = 200\\text{ kPa}',
    steps: [
      {
        title: 'Neon constants (Table E5) and corner states',
        explanation:
          'Read $R = 0.41195$, $c_{po} = 1.0299$, and $c_{vo} = 0.6179\\text{ kJ/(kg}\\cdot\\text{K)}$. Confirm $T_3 = T_2(P_3/P_2) = T_1$ closes isothermally.',
        math: 'V_1 = 0.06933\\text{ m}^3, \\; V_2 = V_3 = 0.13865\\text{ m}^3, \\; T_2 = 1346.30\\text{ K}, \\; T_3 = 673.15\\text{ K}',
      },
      {
        title: 'Work and heat for each leg',
        explanation:
          'Apply isobaric, isochoric, and isothermal formulas in sequence.',
        math: 'W_{12} = 27.73\\text{ kJ}, \\; Q_{12} = 69.33\\text{ kJ}; \\quad W_{23} = 0, \\; Q_{23} = -41.59\\text{ kJ}; \\quad W_{31} = Q_{31} = -19.22\\text{ kJ}',
      },
      {
        title: 'Cycle net work and thermal efficiency',
        explanation:
          'Only leg 1–2 receives heat ($Q_{\\text{in}} = Q_{12}$).',
        math: 'W_{\\text{net}} = Q_{\\text{net}} = 8.51\\text{ kJ}, \\qquad \\eta_{\\text{th}} = \\frac{8.51}{69.33} = 12.27\\%',
      },
    ],
    answerMath:
      'W_{\\text{net}} = 8.51\\text{ kJ}, \\qquad Q_{\\text{in}} = 69.33\\text{ kJ}, \\qquad \\eta_{\\text{th}} = 12.27\\%',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Neon'], caption: 'Neon ideal-gas constants (R, c_po, c_vo)' },
    ],
  },
  {
    id: 'td-4-p8',
    source: 'Part 4, Problem 4.8 (p. 154)',
    problem:
      'A piston-cylinder holds $3\\text{ kg}$ of saturated liquid water at $P_1 = 200\\text{ kPa}$. It is heated at constant pressure until the piston reaches upper stops at $V_2 = 60\\text{ L}$, and then heated at constant volume until $P_3 = 400\\text{ kPa}$. Find the final liquid mass $m_{\\text{liq},3}$, total work $W_{13}$, and total heat transfer $Q_{13}$.',
    problemMath:
      'm = 3\\text{ kg}, \\quad P_1 = 0.20\\text{ MPa}\\;(x_1=0) \\xrightarrow{P=C} V_2 = 0.06\\text{ m}^3 \\xrightarrow{V=C} P_3 = 0.40\\text{ MPa}',
    steps: [
      {
        title: 'State 1 and State 2 at $0.20\\text{ MPa}$ (Table E8.2)',
        explanation:
          'At $0.20\\text{ MPa}$: $T_d = 120.23^\\circ\\text{C}$, $v_s = 0.0010608$, $v_b = 0.8854\\text{ m}^3/\\text{kg}$, $h_s = 504.70$, $h_b = 2706.3\\text{ kJ/kg}$ ($u_s = 504.49$, $u_b = 2529.22\\text{ kJ/kg}$). At stops, $v_2 = 0.06/3 = 0.0200\\text{ m}^3/\\text{kg}$.',
        math: 'V_1 = 0.003182\\text{ m}^3, \\qquad x_2 = \\frac{0.0200 - 0.0010608}{0.8854 - 0.0010608} = 0.02142, \\qquad h_2 = 551.85\\text{ kJ/kg}, \\qquad u_2 = 547.85\\text{ kJ/kg}',
      },
      {
        title: 'State 3 at $0.40\\text{ MPa}$, $v_3 = 0.0200\\text{ m}^3/\\text{kg}$',
        explanation:
          'At $0.40\\text{ MPa}$: $v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$, true $u_s = 604.24$, $u_b = 2552.72\\text{ kJ/kg}$.',
        math: 'x_3 = \\frac{0.0200 - 0.0010839}{0.4622 - 0.0010839} = 0.04102, \\qquad m_{\\text{liq},3} = 3(1 - 0.04102) = 2.877\\text{ kg}, \\qquad u_3 = 684.17\\text{ kJ/kg}',
      },
      {
        title: 'Total boundary work and heat transfer',
        explanation:
          'Leg 1–2 is isobaric ($Q_{12} = m(h_2 - h_1)$); leg 2–3 is constant volume ($W_{23} = 0$, $Q_{23} = m(u_3 - u_2)$).',
        math: 'W_{13} = 200(0.06 - 0.003182) = 11.36\\text{ kJ}, \\qquad Q_{12} = 141.45\\text{ kJ}, \\qquad Q_{23} = 408.95\\text{ kJ}, \\qquad Q_{13} = 550.40\\text{ kJ}',
      },
    ],
    answerMath:
      'm_{\\text{liq},3} = 2.877\\text{ kg}, \\qquad W_{13} = 11.36\\text{ kJ}, \\qquad Q_{13} = 550.40\\text{ kJ}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.40 MPa'], caption: 'Saturation at 200 kPa & 400 kPa' },
    ],
  },
  {
    id: 'td-4-p9',
    source: 'Part 4, Problem 4.9 (p. 155)',
    problem:
      'A piston-cylinder pinned against stops holds $1\\text{ kg}$ of air at $T_1 = 50^\\circ\\text{C}$ and $V_1 = 100\\text{ L}$. Heating adds $Q_{12} = 500\\text{ kJ}$ at constant volume until the stops break (state 2). The air then expands adiabatically ($Q_{23} = 0$) to $P_3 = 1.5\\text{ bar}$ and $V_3 = 0.6\\text{ m}^3$. Find $(P, V, T)$ at all three states and $W, Q$ for each leg.',
    problemMath:
      'm = 1\\text{ kg}\\;(\\text{Air}), \\quad (50^\\circ\\text{C}, 0.1\\text{ m}^3) \\xrightarrow{V=C,\\;Q=500\\text{ kJ}} 2 \\xrightarrow{Q_{23}=0} (150\\text{ kPa}, 0.6\\text{ m}^3)',
    steps: [
      {
        title: 'State 1 and State 2 (constant volume, $Q_{12} = 500\\text{ kJ}$)',
        explanation:
          'Using $R = 0.28700$ and $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$ from Table E5, apply $W_{12} = 0$ and $Q_{12} = m c_{vo}(T_2 - T_1)$.',
        math: 'P_1 = 927.44\\text{ kPa}, \\quad T_2 = 323.15 + \\frac{500}{0.7165} = 1020.99\\text{ K}\\;(747.84^\\circ\\text{C}), \\quad P_2 = 2930.23\\text{ kPa}',
      },
      {
        title: 'State 3 and adiabatic work $W_{23}$',
        explanation:
          'Find $T_3$ from the ideal-gas law, then apply $Q_{23} - W_{23} = m c_{vo}(T_3 - T_2)$ with $Q_{23} = 0$.',
        math: 'T_3 = \\frac{150 \\times 0.6}{1 \\times 0.287} = 313.59\\text{ K}\\;(40.44^\\circ\\text{C}), \\qquad W_{23} = -1(0.7165)(313.59 - 1020.99) = 506.85\\text{ kJ}',
      },
      {
        title: 'Totals and Second Law sanity check',
        explanation:
          'For a reversible adiabatic (isentropic) expansion from state 2 to $V_3 = 0.6\\text{ m}^3$, temperature cannot drop below $T_{3s}$.',
        math: 'W_{13} = 506.85\\text{ kJ}, \\qquad Q_{13} = 500\\text{ kJ}, \\qquad T_{3s} = 1020.99\\left(\\frac{0.1}{0.6}\\right)^{0.4} = 498.61\\text{ K} > T_3 = 313.59\\text{ K}',
      },
    ],
    answerMath:
      'P_1 = 927.4\\text{ kPa}, \\quad P_2 = 2930.2\\text{ kPa}\\;(T_2 = 1021\\text{ K}), \\quad T_3 = 313.6\\text{ K}, \\quad W_{23} = 506.9\\text{ kJ}',
    note: 'Second Law warning: the prescribed final state violates the Clausius inequality for an adiabatic process, since $s_3 - s_2 = -0.332\\text{ kJ/(kg}\\cdot\\text{K)} < 0$ ($T_{3s} = 498.6\\text{ K} > T_3 = 313.6\\text{ K}$). Real adiabatic expansion cannot achieve $1.5\\text{ bar}$ at $0.6\\text{ m}^3$ without heat rejection.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_vo, k)' },
    ],
  },
  {
    id: 'td-4-p10',
    source: 'Part 4, Problem 4.10 (p. 155)',
    problem:
      'A piston-cylinder on lower stops holds $10\\text{ kg}$ of wet steam at $P_1 = 100\\text{ kPa}$ ($4\\text{ kg}$ liquid, $6\\text{ kg}$ vapor). Heating raises pressure until the piston lifts at $P_2 = 200\\text{ kPa}$, and continues at constant pressure until volume increases by $20\\%$ ($V_3 = 1.2V_1$). Find $T_1, T_3$, liquid mass at state 2 ($m_{\\text{liq},2}$), total work $W_{13}$, and total heat transfer $Q_{13}$.',
    problemMath:
      'm = 10\\text{ kg}, \\quad (100\\text{ kPa}, x_1=0.6) \\xrightarrow{V=C} 200\\text{ kPa} \\xrightarrow{P=C} V_3 = 1.2V_1',
    steps: [
      {
        title: 'State 1 at $100\\text{ kPa}$, $x_1 = 0.6$ (Table E8.2)',
        explanation:
          'Compute true $u_s = h_s - Pv_s = 417.51 - 100(0.0010434) = 417.41\\text{ kJ/kg}$ (Table E8.2 misprints $313.17$!). With $v_b = 1.694\\text{ m}^3/\\text{kg}$ and $u_b = 2506.0\\text{ kJ/kg}$:',
        math: 'T_1 = 99.63^\\circ\\text{C}, \\quad v_1 = 1.0168\\text{ m}^3/\\text{kg}, \\quad V_1 = 10.168\\text{ m}^3, \\quad u_1 = 1670.56\\text{ kJ/kg}',
      },
      {
        title: 'State 2 at lift ($P_2 = 200\\text{ kPa}$, $v_2 = v_1$)',
        explanation:
          'Compare $v_2 = 1.0168$ against $v_b(200\\text{ kPa}) = 0.8854\\text{ m}^3/\\text{kg}$: state 2 is already **superheated** ($m_{\\text{liq},2} = 0$). Interpolate in Table E8.3-200kPa between $160^\\circ\\text{C}$ ($v = 0.9840$) and $180^\\circ\\text{C}$ ($v = 1.0325$).',
        math: 'm_{\\text{liq},2} = 0\\text{ kg}, \\qquad T_2 = 173.53^\\circ\\text{C}, \\qquad h_2 = 2816.77\\text{ kJ/kg}, \\qquad u_2 = 2613.41\\text{ kJ/kg}',
      },
      {
        title: 'State 3 ($P_3 = 200\\text{ kPa}$, $V_3 = 1.2V_1$)',
        explanation:
          'Compute $v_3 = 1.2(1.0168) = 1.2202\\text{ m}^3/\\text{kg}$ and interpolate between $240^\\circ\\text{C}$ ($v = 1.1753$) and $260^\\circ\\text{C}$ ($v = 1.2224$) in Table E8.3-200kPa.',
        math: 'V_3 = 12.202\\text{ m}^3, \\qquad T_3 = 259.06^\\circ\\text{C}, \\qquad h_3 = 2989.50\\text{ kJ/kg}, \\qquad u_3 = 2745.47\\text{ kJ/kg}',
      },
      {
        title: 'Work and heat transfers',
        explanation:
          'Leg 1–2 is constant volume ($W_{12} = 0$); leg 2–3 is isobaric ($Q_{23} = m(h_3 - h_2)$).',
        math: 'W_{13} = 200(12.202 - 10.168) = 406.73\\text{ kJ}, \\quad Q_{12} = 9428.5\\text{ kJ}, \\quad Q_{23} = 1727.3\\text{ kJ}, \\quad Q_{13} = 11155.8\\text{ kJ}',
      },
    ],
    answerMath:
      'T_1 = 99.6^\\circ\\text{C}, \\quad T_3 = 259.1^\\circ\\text{C}, \\quad m_{\\text{liq},2} = 0, \\quad W_{13} = 406.7\\text{ kJ}, \\quad Q_{13} = 11155.8\\text{ kJ}',
    note: 'Important Table E8.2 erratum: the printed $u_s$ at $100\\text{ kPa}$ ($313.17$) mistakenly subtracted $100 \\times 1.0434$ instead of $100 \\times 0.0010434$; the true value is $u_s = 417.41\\text{ kJ/kg}$.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '0.20 MPa'], caption: 'Saturation at 100 kPa & 200 kPa' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['160', '180', '240', '260'], caption: 'States 2 & 3 interpolation brackets' },
    ],
  },
  {
    id: 'td-4-p11',
    source: 'Part 4, Problem 4.11 (p. 155)',
    problem:
      'A $10\\text{ L}$ adiabatic rigid tank contains $1\\text{ kg}$ of air at $T_1 = 20^\\circ\\text{C}$. A paddle wheel stirs the air until its temperature reaches $T_2 = 300^\\circ\\text{C}$. Find $Q_{12}$, paddle-wheel work $W_{12}$, $P_1$, and $P_2$.',
    problemMath:
      'V = C = 0.01\\text{ m}^3, \\quad m = 1\\text{ kg}\\;(\\text{Air}), \\quad Q = 0, \\quad T_1 = 293.15\\text{ K} \\to T_2 = 573.15\\text{ K}',
    steps: [
      {
        title: 'Initial and final pressures',
        explanation:
          'Apply the ideal-gas law $P = mRT/V$ with $R = 0.28700\\text{ kJ/(kg}\\cdot\\text{K)}$ from Table E5.',
        math: 'P_1 = \\frac{1(0.287)(293.15)}{0.01} = 8413.4\\text{ kPa}, \\qquad P_2 = \\frac{1(0.287)(573.15)}{0.01} = 16449.4\\text{ kPa}',
      },
      {
        title: 'Heat and paddle-wheel work',
        explanation:
          'The tank is adiabatic ($Q_{12} = 0$) and rigid ($W_{hs} = 0$). From $0 - W_{\\text{paddle}} = m c_{vo}(T_2 - T_1)$ with $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$:',
        math: 'Q_{12} = 0, \\qquad W_{12} = -1(0.7165)(300 - 20) = -200.62\\text{ kJ}',
      },
    ],
    answerMath:
      'Q_{12} = 0, \\quad W_{12} = -200.62\\text{ kJ}, \\quad P_1 = 8.41\\text{ MPa}, \\quad P_2 = 16.45\\text{ MPa}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_vo)' },
    ],
  },
  {
    id: 'td-4-p12',
    source: 'Part 4, Problem 4.12 (p. 156)',
    problem:
      'A $1\\text{ m}^3$ rigid tank contains air at $P_1 = 5\\text{ bar}$ ($500\\text{ kPa}$) and $T_1 = 300^\\circ\\text{C}$. It is cooled until the temperature reaches $T_2 = 300\\text{ K}$. Find $P_2$, $W_{12}$, and $Q_{12}$.',
    problemMath:
      'V = C = 1\\text{ m}^3, \\quad P_1 = 500\\text{ kPa}, \\quad T_1 = 573.15\\text{ K} \\to T_2 = 300\\text{ K}',
    steps: [
      {
        title: 'Air mass and final pressure',
        explanation:
          'Using $R = 0.28700\\text{ kJ/(kg}\\cdot\\text{K)}$ from Table E5, solve for $m$ and scale pressure with Kelvin temperature.',
        math: 'm = \\frac{500 \\times 1}{0.287 \\times 573.15} = 3.0396\\text{ kg}, \\qquad P_2 = 500 \\times \\frac{300}{573.15} = 261.71\\text{ kPa}',
      },
      {
        title: 'Work and heat transfer',
        explanation:
          'Rigid tank implies $W_{12} = 0$ and $Q_{12} = m c_{vo}(T_2 - T_1)$ with $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'W_{12} = 0, \\qquad Q_{12} = 3.0396(0.7165)(300 - 573.15) = -594.89\\text{ kJ}',
      },
    ],
    answerMath:
      'P_2 = 261.71\\text{ kPa}, \\qquad W_{12} = 0, \\qquad Q_{12} = -594.89\\text{ kJ}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_vo)' },
    ],
  },
  {
    id: 'td-4-p13',
    source: 'Part 4, Problem 4.13 (p. 156)',
    problem:
      'A rigid tank holds $3\\text{ kg}$ of air at $T_1 = 300\\text{ K}$ and $P_1 = 2\\text{ bar}$. An electric resistance heater warms the air while $150\\text{ kJ}$ of heat escapes to the surroundings until the pressure reaches $P_2 = 10\\text{ bar}$. Find $T_2$, electrical work $W_e$, and $Q_{12}$.',
    problemMath:
      'm = 3\\text{ kg}\\;(\\text{Air}), \\quad V = C, \\quad (200\\text{ kPa}, 300\\text{ K}) \\to 1000\\text{ kPa}, \\quad Q_{12} = -150\\text{ kJ}',
    steps: [
      {
        title: 'Final temperature ($V = C$)',
        explanation:
          'Pressure rises by a factor of $5$, so absolute temperature rises by a factor of $5$.',
        math: 'T_2 = 300 \\times \\frac{10}{2} = 1500\\text{ K}\\;(1226.85^\\circ\\text{C})',
      },
      {
        title: 'First Law for electrical work input',
        explanation:
          'With $W_{hs} = 0$ and $Q_{12} = -150\\text{ kJ}$, solve $Q_{12} - W_e = m c_{vo}(T_2 - T_1)$ using $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: '\\Delta U = 3(0.7165)(1500 - 300) = 2579.40\\text{ kJ}, \\qquad W_e = -150 - 2579.40 = -2729.40\\text{ kJ}',
      },
    ],
    answerMath:
      'T_2 = 1500\\text{ K}, \\qquad Q_{12} = -150\\text{ kJ}, \\qquad W_e = -2729.4\\text{ kJ}\\;(2729.4\\text{ kJ in})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constant (c_vo)' },
    ],
  },
  {
    id: 'td-4-p14',
    source: 'Part 4, Problem 4.14 (p. 156)',
    problem:
      'A cylinder separated by a steel membrane holds air in compartment A ($m_A = 1.5\\text{ kg}$, $0.2\\text{ MPa}$, $150^\\circ\\text{C}$) and wet steam in compartment B ($V_B = 0.2\\text{ m}^3$, $150^\\circ\\text{C}$, $x_{B1} = 0.8$). Air undergoes polytropic compression ($PV^{1.3} = C$) and both sides reach $400^\\circ\\text{C}$. Find $W_A$ and $P_{B2}$.',
    problemMath:
      'A:\\;1.5\\text{ kg Air}\\;(0.2\\text{ MPa}, 150^\\circ\\text{C}) \\xrightarrow{PV^{1.3}=C} 400^\\circ\\text{C}, \\qquad B:\\;0.2\\text{ m}^3\\;\\text{steam}\\;(150^\\circ\\text{C}, x=0.8) \\to 400^\\circ\\text{C}',
    steps: [
      {
        title: 'Air compartment A (polytropic compression)',
        explanation:
          'Using $R = 0.28700$ and $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$ from Table E5, compute $V_{A1}, V_{A2}, P_{A2}, W_A$, and $Q_A$.',
        math: 'V_{A1} = 0.9108\\text{ m}^3, \\quad V_{A2} = 0.1938\\text{ m}^3, \\quad P_{A2} = 1495.2\\text{ kPa}, \\quad W_A = -358.75\\text{ kJ}',
      },
      {
        title: 'Steam compartment B initial state (Table E8.1)',
        explanation:
          'At $150^\\circ\\text{C}$, $P_d = 476.0\\text{ kPa}$, $v_s = 0.0010908$, $v_b = 0.3924\\text{ m}^3/\\text{kg}$, $h_s = 632.15$, $h_b = 2745.4\\text{ kJ/kg}$ ($u_s = 631.63$, $u_b = 2558.62\\text{ kJ/kg}$).',
        math: 'v_{B1} = 0.31414\\text{ m}^3/\\text{kg}, \\qquad m_B = \\frac{0.2}{0.31414} = 0.6367\\text{ kg}, \\qquad u_{B1} = 2173.22\\text{ kJ/kg}',
      },
      {
        title: 'Final steam pressure $P_{B2}$ (rigid steel membrane, $V_B = C$)',
        explanation:
          'A rigid steel membrane keeps $v_{B2} = v_{B1} = 0.31414\\text{ m}^3/\\text{kg}$ at $400^\\circ\\text{C}$. Interpolate between Table E8.3-800kPa ($v = 0.3842$) and Table E8.3-1MPa ($v = 0.3065$).',
        math: 'P_{B2} = 800 + \\frac{0.31414 - 0.3842}{0.3065 - 0.3842}(1000 - 800) = 980.3\\text{ kPa}, \\qquad Q_B = m_B(u_{B2} - u_{B1}) = 499.7\\text{ kJ}',
      },
    ],
    answerMath:
      'W_A = -358.75\\text{ kJ}, \\qquad P_{B2} = 980.3\\text{ kPa}\\;(\\text{rigid membrane})',
    note: 'Wording quirks: (1) if the cylinder were adiabatic as loosely stated, $PV^{1.3} = C$ would contradict $k = 1.4$ ($Q_A = -90.1\\text{ kJ}$); (2) if the steel membrane were instead treated as a movable frictionless piston, $V_{B2} = 0.2 + (0.9108 - 0.1938) = 0.9170\\text{ m}^3$ ($v_{B2} = 1.440\\text{ m}^3/\\text{kg}$), giving $P_{B2} = 228.0\\text{ kPa}$ (between E8.3-200kPa and E8.3-400kPa) and $Q_B = 863.8\\text{ kJ}$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_vo)' },
      { tableId: 'E8.1', highlightKeys: ['150'], caption: 'Steam state B1: 150 °C' },
      { tableId: 'E8.3-800kPa', highlightKeys: ['400'], caption: 'State B2 lower bracket (800 kPa, 400 °C)' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['400'], caption: 'State B2 upper bracket (1 MPa, 400 °C)' },
    ],
  },
  {
    id: 'td-4-p15',
    source: 'Part 4, Problem 4.15 (pp. 156–157)',
    problem:
      'A divided cylinder with a frictionless adiabatic piston holds $4\\text{ kg}$ of saturated steam vapor in A (initially in equilibrium at $200\\text{ kPa}$, stirred by a paddle wheel delivering $100\\text{ kJ}$ of shaft work plus heat addition) and $0.8\\text{ m}^3$ of air at $200\\text{ kPa}, 32^\\circ\\text{C}$ in B. Air undergoes $PV^{1.6} = C$ as both sides reach $500\\text{ kPa}$. Find $W_B, Q_B, T_{A2}$, and $Q_A$.',
    problemMath:
      'A:\\;4\\text{ kg steam}\\;(200\\text{ kPa}, x=1,\\;W_p=-100\\text{ kJ}), \\quad B:\\;0.8\\text{ m}^3\\;\\text{Air}\\;(200\\text{ kPa}, 32^\\circ\\text{C}) \\xrightarrow{PV^{1.6}=C} 500\\text{ kPa}',
    steps: [
      {
        title: 'Air compartment B (polytropic compression to $500\\text{ kPa}$)',
        explanation:
          'Using Table E5 ($R = 0.28700$, $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$) and $T_{B1} = 305.15\\text{ K}$:',
        math: 'm_B = 1.8269\\text{ kg}, \\quad V_{B2} = 0.4512\\text{ m}^3, \\quad T_{B2} = 430.27\\text{ K}, \\quad W_B = -109.34\\text{ kJ}, \\quad Q_B = 54.44\\text{ kJ}',
      },
      {
        title: 'Steam compartment A states (Tables E8.2 & E8.3-500kPa)',
        explanation:
          'At $0.20\\text{ MPa}$ saturated vapor: $v_{A1} = 0.8854\\text{ m}^3/\\text{kg}$ ($V_{A1} = 3.5416\\text{ m}^3$), $u_{A1} = 2529.22\\text{ kJ/kg}$. Compression of B expands A to $V_{A2} = 3.5416 + (0.8 - 0.4512) = 3.8904\\text{ m}^3$ ($v_{A2} = 0.97260\\text{ m}^3/\\text{kg}$). Interpolate between $750^\\circ\\text{C}$ ($v = 0.9532$) and $800^\\circ\\text{C}$ ($v = 0.9896$) in Table E8.3-500kPa.',
        math: 'T_{A2} = 776.6^\\circ\\text{C}, \\qquad h_{A2} = 4102.2\\text{ kJ/kg}, \\qquad u_{A2} = 3615.9\\text{ kJ/kg}',
      },
      {
        title: 'First Law for steam compartment A',
        explanation:
          'Include both moving boundary work $W_{A,hs} = -W_B = +109.34\\text{ kJ}$ and paddle-wheel shaft work $W_p = -100\\text{ kJ}$.',
        math: 'Q_A = 4(3615.9 - 2529.22) + 109.34 - 100 = 4356.0\\text{ kJ}',
      },
    ],
    answerMath:
      'W_B = -109.3\\text{ kJ}, \\quad Q_B = 54.4\\text{ kJ}, \\quad T_{A2} = 776.6^\\circ\\text{C}, \\quad Q_A = 4356.0\\text{ kJ}',
    note: 'Three print typos in the problem statement were resolved: (1) A and B labels are swapped in the text relative to the diagram; (2) the paddle wheel supplies $100\\text{ kJ}$ of shaft work ($W_p = -100\\text{ kJ}$), not heat; (3) $200\\text{ kPa}$ is the shared initial equilibrium pressure.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_vo)' },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'], caption: 'Steam state A1: 200 kPa saturated vapor' },
      { tableId: 'E8.3-500kPa', highlightKeys: ['750', '800'], caption: 'Steam state A2 bracket (500 kPa)' },
    ],
  },
  {
    id: 'td-4-p16',
    source: 'Part 4, Problem 4.16 (p. 157)',
    problem:
      'A $1\\text{ m}^3$ rigid cylinder divided by a frictionless adiabatic piston holds air in A ($T_{A1} = 100^\\circ\\text{C}$, $PV^{1.35} = C$) and wet steam in B ($2\\text{ bar}$, $x_{B1} = 0.8$; text prints $12\\text{ kg}$, intended $m_B = 1.2\\text{ kg}$). With $Q = 500\\text{ kJ}$ added to the steam side, find the final equilibrium pressure $P_2$ and air state.',
    problemMath:
      'V_{\\text{tot}} = 1\\text{ m}^3, \\quad A:\\;\\text{Air}\\;(100^\\circ\\text{C},\\;PV^{1.35}=C), \\quad B:\\;1.2\\text{ kg steam}\\;(0.20\\text{ MPa}, x=0.8), \\quad Q_B = 500\\text{ kJ}',
    steps: [
      {
        title: 'Correct the steam mass and establish initial volumes (Table E8.2)',
        explanation:
          'At $0.20\\text{ MPa}$ and $x_{B1} = 0.8$: $v_{B1} = 0.70853\\text{ m}^3/\\text{kg}$, $h_{B1} = 2265.98\\text{ kJ/kg}$, $u_{B1} = 2124.27\\text{ kJ/kg}$. A mass of $12\\text{ kg}$ would require $8.50\\text{ m}^3 > 1\\text{ m}^3$; using intended $m_B = 1.2\\text{ kg}$:',
        math: 'V_{B1} = 1.2(0.70853) = 0.8502\\text{ m}^3, \\qquad V_{A1} = 1 - 0.8502 = 0.1498\\text{ m}^3, \\qquad m_A = \\frac{200(0.1498)}{0.287(373.15)} = 0.2797\\text{ kg}',
      },
      {
        title: 'Test energy balance on steam side B ($Q_B = 500\\text{ kJ}$)',
        explanation:
          'Steam requires $1.2(2529.22 - 2124.27) = 485.94\\text{ kJ}$ at constant volume to reach saturated vapor ($x = 1$). Solving $m_B(u_{B2} - u_{B1}) - W_A = 500\\text{ kJ}$ with $V_{A2} = V_{A1}(P_1/P_2)^{1/1.35}$ converges right at $P_2 \\approx 250\\text{ kPa}$ ($0.25\\text{ MPa}$).',
        math: 'P_2 \\approx 250\\text{ kPa}, \\quad V_{A2} = 0.1269\\text{ m}^3, \\quad V_{B2} = 0.8731\\text{ m}^3, \\quad v_{B2} = 0.7276\\text{ m}^3/\\text{kg} \\;(\\approx v_b = 0.7184)',
      },
      {
        title: 'Resulting air and steam energy check at $250\\text{ kPa}$',
        explanation:
          'At $0.25\\text{ MPa}$, $u_b = 2536.8\\text{ kJ/kg}$ gives $Q_B = 500.1\\text{ kJ}$, while air compresses slightly.',
        math: 'T_{A2} = 395.4\\text{ K}\\;(122.3^\\circ\\text{C}), \\quad W_A = -5.10\\text{ kJ}, \\quad Q_A = -0.64\\text{ kJ}, \\quad Q_B = 1.2(2536.8 - 2124.27) + 5.10 = 500.1\\text{ kJ}',
      },
    ],
    answerMath:
      'P_2 \\approx 250\\text{ kPa}\\;(\\text{near sat. vapor}), \\quad T_{A2} = 122.3^\\circ\\text{C}, \\quad W_A = -5.10\\text{ kJ}, \\quad Q_A = -0.64\\text{ kJ}',
    note: 'Critical textbook errata: (1) $m_B = 12\\text{ kg}$ is impossible inside $1\\text{ m}^3$ ($8.50\\text{ m}^3$ needed) — intended mass is $1.2\\text{ kg}$; (2) adding $Q_A = +500\\text{ kJ}$ to air with $PV^{1.35} = C$ ($1 < n < k$) is physically impossible because $Q_A = m_A c_{vo}(k-n)/(1-n)\\,\\Delta T = -0.02863\\,\\Delta T$, which would force $T_{A2} = -17093\\text{ K} < 0$. Assigning $Q_B = 500\\text{ kJ}$ to the steam yields a physical equilibrium right at $P_2 \\approx 0.25\\text{ MPa}$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Air ideal-gas constants (R, c_vo, k)' },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.25 MPa'], caption: 'Steam states B1 (200 kPa) & B2 (250 kPa)' },
    ],
  },
  {
    id: 'td-4-p17',
    source: 'Part 4, Problem 4.17 (p. 157)',
    problem:
      'A $1\\text{ m}^3$ cylinder divided into equal halves ($V_{A1} = V_{B1} = 0.5\\text{ m}^3$) holds Nitrogen ($\\text{N}_2$, $PV^{1.5} = C$) in A and $50\\text{ kg}$ of water at $80^\\circ\\text{C}$ in B. The water is heated until the shared pressure reaches $P_2 = 20\\text{ bar}$ ($2.0\\text{ MPa}$). Find $W_A, Q_A$, and $Q_B$.',
    problemMath:
      'V_{A1} = V_{B1} = 0.5\\text{ m}^3, \\quad A:\\;\\text{N}_2\\;(PV^{1.5}=C), \\quad B:\\;50\\text{ kg water}\\;(80^\\circ\\text{C}) \\to 2.0\\text{ MPa}',
    steps: [
      {
        title: 'Initial equilibrium from water side B (Table E8.1)',
        explanation:
          'At $80^\\circ\\text{C}$: $P_d = 47.36\\text{ kPa}$, $v_s = 0.0010292$, $v_b = 3.409\\text{ m}^3/\\text{kg}$, true $u_s = 334.87$, $u_b = 2482.35\\text{ kJ/kg}$. Since $v_{B1} = 0.5/50 = 0.0100\\text{ m}^3/\\text{kg} > v_s$, compartment B is wet steam.',
        math: 'x_{B1} = 0.002632, \\qquad u_{B1} = 340.52\\text{ kJ/kg}, \\qquad P_1 = 47.36\\text{ kPa}, \\qquad T_1 = 353.15\\text{ K}',
      },
      {
        title: 'Nitrogen compartment A compressed to $2.0\\text{ MPa}$ ($n = 1.5$)',
        explanation:
          'From Table E5 ($R = 0.29680$, $c_{vo} = 0.7448\\text{ kJ/(kg}\\cdot\\text{K)}$), compute $m_A$, final state, work, and heat transfer.',
        math: 'm_A = 0.2259\\text{ kg}, \\quad V_{A2} = 0.04123\\text{ m}^3, \\quad T_{A2} = 1229.8\\text{ K}\\;(956.6^\\circ\\text{C}), \\quad W_A = -117.56\\text{ kJ}, \\quad Q_A = 29.95\\text{ kJ}',
      },
      {
        title: 'Water compartment B final state and heat input (Table E8.2)',
        explanation:
          'At $2.0\\text{ MPa}$: $T_d = 212.37^\\circ\\text{C}$, $v_s = 0.0011766$, $v_b = 0.09954\\text{ m}^3/\\text{kg}$, $u_s = 906.24$, $u_b = 2598.12\\text{ kJ/kg}$. With $W_{B,hs} = -W_A = +117.56\\text{ kJ}$:',
        math: 'V_{B2} = 0.9588\\text{ m}^3, \\; v_{B2} = 0.01918\\text{ m}^3/\\text{kg}, \\; x_{B2} = 0.1830, \\; u_{B2} = 1215.8\\text{ kJ/kg}, \\; Q_B = 43882\\text{ kJ}',
      },
    ],
    answerMath:
      'W_A = -117.6\\text{ kJ}, \\qquad Q_A = 30.0\\text{ kJ}, \\qquad Q_B = 43.88\\text{ MJ}',
    note: 'Textbook contradictions: (1) text says A is adiabatic yet specifies $PV^{1.5} = C$ while $\\text{N}_2$ has $k = 1.400$ (true isentropic $k = 1.4$ gives $V_{A2} = 0.0345\\text{ m}^3$, $T_{A2} = 755.9^\\circ\\text{C}$, $W_A = -113.3\\text{ kJ}$); (2) the stated $T_{A2} = 150^\\circ\\text{C}$ is incompatible with $P_2 = 20\\text{ bar}$ under $n = 1.5$ ($150^\\circ\\text{C}$ would yield only $P_{A2} = 81.5\\text{ kPa}$).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'], caption: 'Nitrogen ideal-gas constants (R, c_vo, k)' },
      { tableId: 'E8.1', highlightKeys: ['80'], caption: 'Water state B1: 80 °C' },
      { tableId: 'E8.2', highlightKeys: ['2.0 MPa'], caption: 'Water state B2: 20 bar (2.0 MPa)' },
    ],
  },
  {
    id: 'td-4-p18',
    source: 'Part 4, Problem 4.18 (p. 158)',
    problem:
      'A $100\\text{ L}$ ($0.1\\text{ m}^3$) insulated cylinder split by a frictionless adiabatic piston holds Oxygen ($\\text{O}_2$, $2\\text{ bar}$, $40^\\circ\\text{C}$, $PV^{1.4} = C$) in A and $5\\text{ kg}$ of water at $60^\\circ\\text{C}$ in B. An electric heater supplies work to B until the pressure reaches $10\\text{ bar}$ ($1.0\\text{ MPa}$). Find $W_A, Q_A$, and electrical work $W_e$.',
    problemMath:
      'V_{\\text{tot}} = 0.1\\text{ m}^3, \\quad A:\\;\\text{O}_2\\;(0.2\\text{ MPa}, 40^\\circ\\text{C},\\;PV^{1.4}=C), \\quad B:\\;5\\text{ kg water}\\;(60^\\circ\\text{C}) \\xrightarrow{W_e} 1.0\\text{ MPa}',
    steps: [
      {
        title: 'Initial volumes and Oxygen mass (Tables E8.1 & E5)',
        explanation:
          'At $60^\\circ\\text{C}$ and $200\\text{ kPa}$, water is compressed liquid; approximate with Table E8.1 saturated liquid ($v_{B1} \\approx v_s = 0.0010171\\text{ m}^3/\\text{kg}$, $u_{B1} \\approx 251.07\\text{ kJ/kg}$). For $\\text{O}_2$, $R = 0.25983$, $c_{vo} = 0.6618\\text{ kJ/(kg}\\cdot\\text{K)}$, $k = 1.393$.',
        math: 'V_{B1} = 0.005085\\text{ m}^3, \\qquad V_{A1} = 0.094915\\text{ m}^3, \\qquad m_A = \\frac{200(0.094915)}{0.25983(313.15)} = 0.2333\\text{ kg}',
      },
      {
        title: 'Oxygen compartment A at $1.0\\text{ MPa}$ ($PV^{1.4} = C$)',
        explanation:
          'Because $k_{\\text{O}_2} = 1.393 \\approx n = 1.4$, heat transfer on side A is nearly zero.',
        math: 'V_{A2} = 0.030065\\text{ m}^3, \\quad T_{A2} = 495.97\\text{ K}\\;(222.8^\\circ\\text{C}), \\quad W_A = -27.71\\text{ kJ}, \\quad Q_A = 0.52\\text{ kJ} \\approx 0',
      },
      {
        title: 'Water compartment B final state and electric work (Table E8.2)',
        explanation:
          'At $1.0\\text{ MPa}$: $T_d = 179.88^\\circ\\text{C}$, $v_s = 0.0011274$, $v_b = 0.1943\\text{ m}^3/\\text{kg}$, $u_s = 761.48$, $u_b = 2581.90\\text{ kJ/kg}$. Apply $0 - (W_{B,hs} + W_e) = m_B(u_{B2} - u_{B1})$ with $W_{B,hs} = +27.71\\text{ kJ}$.',
        math: 'V_{B2} = 0.069935\\text{ m}^3, \\; x_{B2} = 0.06657, \\; u_{B2} = 882.67\\text{ kJ/kg}, \\; W_e = -(3158.0 + 27.7) = -3185.7\\text{ kJ}',
      },
    ],
    answerMath:
      'W_A = -27.71\\text{ kJ}, \\qquad Q_A = 0.52\\text{ kJ}\\;(\\approx 0), \\qquad W_e = -3185.7\\text{ kJ}',
    note: 'Since $\\text{O}_2$ has $k = 1.393 \\approx 1.400$ in Table E5, the polytropic path $PV^{1.4} = C$ is nearly adiabatic ($Q_A = 0.52\\text{ kJ}$).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Oksijen'], caption: 'Oxygen ideal-gas constants (R, c_vo, k)' },
      { tableId: 'E8.1', highlightKeys: ['60'], caption: 'Water state B1: 60 °C compressed liquid approx.' },
      { tableId: 'E8.2', highlightKeys: ['1.0 MPa'], caption: 'Water state B2: 10 bar (1.0 MPa)' },
    ],
  },
  {
    id: 'td-4-p19',
    source: 'Part 4, Problem 4.19 (p. 158)',
    problem:
      'A piston-cylinder ($A_p = 0.04\\text{ m}^2$, $P_{\\text{atm}} = 1\\text{ bar}$) loaded by a linear spring ($k = 10^5\\text{ N/m}$) holds $1\\text{ kg}$ of water at $T_1 = 120^\\circ\\text{C}$ and $V_1 = 10\\text{ L}$ ($0.01\\text{ m}^3$). Heated slowly, the piston reaches upper stops at $P_2 = 4\\text{ MPa}$, then heating continues at constant volume to $P_3 = 6\\text{ MPa}$. Find $W_{13}$ and $Q_{13}$.',
    problemMath:
      'm = 1\\text{ kg}, \\quad (120^\\circ\\text{C}, 0.01\\text{ m}^3) \\xrightarrow{\\text{spring}} 4\\text{ MPa} \\xrightarrow{V=C} 6\\text{ MPa}, \\quad k = 10^5\\text{ N/m}, \\quad A_p = 0.04\\text{ m}^2',
    steps: [
      {
        title: 'State 1 at $120^\\circ\\text{C}$, $v_1 = 0.0100\\text{ m}^3/\\text{kg}$ (Table E8.1)',
        explanation:
          'At $120^\\circ\\text{C}$: $P_1 = 198.54\\text{ kPa}$, $v_s = 0.0010606$, $v_b = 0.8915\\text{ m}^3/\\text{kg}$, $u_s = 503.51$, $u_b = 2529.00\\text{ kJ/kg}$.',
        math: 'x_1 = \\frac{0.0100 - 0.0010606}{0.8915 - 0.0010606} = 0.01004, \\qquad u_1 = 523.84\\text{ kJ/kg}',
      },
      {
        title: 'Linear spring pressure–volume slope and State 2 ($4\\text{ MPa}$)',
        explanation:
          'Spring slope is $dP/dV = k/A_p^2 = 10^5/0.04^2 = 62500\\text{ kPa/m}^3$. Interpolate $v_2 = 0.07082\\text{ m}^3/\\text{kg}$ in Table E8.3-4MPa between $380^\\circ\\text{C}$ ($v = 0.07066$) and $400^\\circ\\text{C}$ ($v = 0.07338$).',
        math: '\\Delta V = \\frac{4000 - 198.54}{62500} = 0.06082\\text{ m}^3, \\quad V_2 = 0.07082\\text{ m}^3, \\quad T_2 = 381.2^\\circ\\text{C}, \\quad u_2 = 2887.95\\text{ kJ/kg}',
      },
      {
        title: 'State 3 ($6\\text{ MPa}$, $v_3 = v_2 = 0.07082\\text{ m}^3/\\text{kg}$)',
        explanation:
          'Interpolate in Table E8.3-6MPa between $650^\\circ\\text{C}$ ($v = 0.06936$) and $700^\\circ\\text{C}$ ($v = 0.07348$).',
        math: 'T_3 = 667.8^\\circ\\text{C}, \\qquad h_3 = 3815.5\\text{ kJ/kg}, \\qquad u_3 = 3390.54\\text{ kJ/kg}',
      },
      {
        title: 'Total boundary work and heat transfer',
        explanation:
          'Trapezoid area under the linear spring line gives $W_{12}$; leg 2–3 is constant volume ($W_{23} = 0$). Note $W_{\\text{atm}} = 100(0.06082) = 6.08\\text{ kJ}$ is included inside $W_{12}$.',
        math: 'W_{13} = \\frac{198.54 + 4000}{2}(0.06082) = 127.68\\text{ kJ}, \\quad Q_{12} = 2491.8\\text{ kJ}, \\quad Q_{23} = 502.6\\text{ kJ}, \\quad Q_{13} = 2994.4\\text{ kJ}',
      },
    ],
    answerMath:
      'W_{13} = 127.68\\text{ kJ}, \\qquad Q_{13} = 2994.38\\text{ kJ}\\;(Q_{12} = 2491.8,\\;Q_{23} = 502.6\\text{ kJ})',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: 'State 1: 120 °C saturation' },
      { tableId: 'E8.3-4MPa', highlightKeys: ['380', '400'], caption: 'State 2 bracket: 4 MPa superheated' },
      { tableId: 'E8.3-6MPa', highlightKeys: ['650', '700'], caption: 'State 3 bracket: 6 MPa superheated' },
    ],
  },
];
