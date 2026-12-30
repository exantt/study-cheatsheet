import type { WorkedExample } from '../../../../../../types/course';

export const ch6ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-6-p1',
    source: 'Part 6, Problem 1 (p. 243)',
    problem: '$0.15\\text{ kg}$ of air at $180\\text{ kPa}$ and $35^\\circ\\text{C}$ expands reversibly and adiabatically (isentropically) to $100\\text{ kPa}$. Find the final volume $V_2$, final temperature $T_2$, and work done $W_{12}$.',
    problemMath: 'm = 0.15\\text{ kg}, \\quad P_1 = 180\\text{ kPa} \\to P_2 = 100\\text{ kPa}, \\quad T_1 = 308.15\\text{ K}, \\quad s_2 = s_1',
    steps: [
      {
        title: 'Air properties and initial volume $V_1$',
        explanation: 'Read $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$, and $k = 1.400$ from Table E5, then compute $V_1$ from the ideal-gas law.',
        math: 'V_1 = \\frac{m R T_1}{P_1} = \\frac{0.15(0.287)(308.15)}{180} = 0.07370\\text{ m}^3',
      },
      {
        title: 'Isentropic final state ($T_2, V_2$)',
        explanation: 'Apply the constant-specific-heat isentropic relations with $s_2 = s_1$.',
        math: 'T_2 = 308.15\\left(\\frac{100}{180}\\right)^{0.4/1.4} = 260.51\\text{ K}\\;(-12.64^\\circ\\text{C}), \\qquad V_2 = 0.07370\\left(\\frac{180}{100}\\right)^{1/1.4} = 0.11215\\text{ m}^3',
      },
      {
        title: 'Isentropic expansion work $W_{12}$',
        explanation: 'Since $Q_{12} = 0$, the First Law gives $W_{12} = -m c_{vo}(T_2 - T_1)$.',
        math: 'W_{12} = -0.15(0.7165)(260.51 - 308.15) = +5.12\\text{ kJ}',
      },
    ],
    answerMath: 'V_2 = 0.1122\\text{ m}^3, \\qquad T_2 = 260.5\\text{ K}\\;(-12.6^\\circ\\text{C}), \\qquad W_{12} = 5.12\\text{ kJ}',
    note: 'The accompanying textbook sketch shows a generic $Q$ arrow across the cylinder wall even though the problem explicitly specifies an adiabatic (isentropic) expansion ($Q_{12} = 0$). Using $mR(T_2 - T_1)/(1 - k)$ gives $5.13\\text{ kJ}$ due to rounding of $c_{vo}$ in Table E5.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-p2',
    source: 'Part 6, Problem 2 (p. 243)',
    problem: '$3.5\\text{ kg}$ of wet steam at $200\\text{ kPa}$ and quality $x_1 = 0.6$ undergoes (1–2) isentropic compression to $500\\text{ kPa}$, followed by (2–3) reversible isothermal expansion back to $200\\text{ kPa}$. Find $W$, $Q$, and $\\Delta S$ for each process.',
    problemMath: 'm = 3.5\\text{ kg}, \\quad (200\\text{ kPa}, x_1 = 0.6) \\xrightarrow{s=C} 500\\text{ kPa} \\xrightarrow{T=C,\\;\\text{rev.}} 200\\text{ kPa}',
    steps: [
      {
        title: 'State 1 ($200\\text{ kPa}, x_1 = 0.6$)',
        explanation: 'Read saturated properties from Table E8.2 at $0.20\\text{ MPa}$ ($T_1 = 120.23^\\circ\\text{C}$) and compute $u_s = h_s - P v_s$.',
        math: 'u_1 = 504.49 + 0.6(2529.22 - 504.49) = 1719.33\\text{ kJ/kg}, \\qquad s_1 = 1.5301 + 0.6(7.1268 - 1.5301) = 4.8881\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Process 1–2: isentropic compression to $500\\text{ kPa}$',
        explanation: 'Carry $s_2 = s_1 = 4.8881\\text{ kJ/(kg}\\cdot\\text{K)}$ to Table E8.2 at $0.5\\text{ MPa}$ ($T_2 = 151.84^\\circ\\text{C} = 424.99\\text{ K}$).',
        math: 'x_2 = \\frac{4.8881 - 1.8604}{6.8192 - 1.8604} = 0.6106, \\qquad u_2 = 1812.23\\text{ kJ/kg}',
      },
      {
        title: 'Work, heat, and entropy for leg 1–2',
        explanation: 'Isentropic compression implies $Q_{12} = 0$ and $\\Delta S_{12} = 0$.',
        math: 'W_{12} = -3.5(1812.23 - 1719.33) = -325.16\\text{ kJ}, \\qquad Q_{12} = 0, \\qquad \\Delta S_{12} = 0',
      },
      {
        title: 'State 3 ($200\\text{ kPa}, T_3 = 151.84^\\circ\\text{C}$) and leg 2–3',
        explanation: 'Interpolate Table E8.3 at $200\\text{ kPa}$ between $140^\\circ\\text{C}$ and $160^\\circ\\text{C}$ ($f = 0.5920$) to obtain $u_3 = 2579.53\\text{ kJ/kg}$ and $s_3 = 7.2876\\text{ kJ/(kg}\\cdot\\text{K)}$. For a reversible isothermal step, compute $Q_{23}$ first.',
        math: '\\Delta S_{23} = 3.5(7.2876 - 4.8881) = +8.398\\text{ kJ/K}, \\quad Q_{23} = 424.99(8.3983) = 3569.2\\text{ kJ}, \\quad W_{23} = 3569.2 - 3.5(2579.53 - 1812.23) = 883.7\\text{ kJ}',
      },
    ],
    answerMath: '1\\text{--}2:\\;W = -325.2\\text{ kJ},\\;Q = 0,\\;\\Delta S = 0; \\qquad 2\\text{--}3:\\;W = 883.7\\text{ kJ},\\;Q = 3569.2\\text{ kJ},\\;\\Delta S = 8.40\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.5 MPa'] },
      { tableId: 'E8.3-200kPa', highlightKeys: ['140', '160'] },
    ],
  },
  {
    id: 'td-6-p3',
    source: 'Part 6, Problem 3 (pp. 243–244)',
    problem: 'A vertical piston-cylinder with upper stops at $V_2 = 250\\text{ L}$ contains $20\\text{ L}$ of liquid water at $20^\\circ\\text{C}$ and $1\\text{ bar}$. Heat is supplied from a $500^\\circ\\text{C}$ source; the problem states pressure reaches $160\\text{ kPa}$ and final temperature reaches $240^\\circ\\text{C}$. Evaluate $W_{13}$, $Q_{13}$, and $\\Delta S_{\\text{net}}$.',
    problemMath: 'V_1 = 0.020\\text{ m}^3\\;(20^\\circ\\text{C}, 100\\text{ kPa}), \\quad V_{\\text{stops}} = 0.250\\text{ m}^3, \\quad T_{\\text{src}} = 773.15\\text{ K}, \\quad T_3 = 240^\\circ\\text{C}',
    steps: [
      {
        title: 'Mass and State 1 properties',
        explanation: 'Approximate compressed liquid at $20^\\circ\\text{C}$ using saturated liquid properties from Table E8.1 ($v_1 = 0.0010017\\text{ m}^3/\\text{kg}$, $u_1 = 83.86\\text{ kJ/kg}$, $s_1 = 0.2963\\text{ kJ/(kg}\\cdot\\text{K)}$).',
        math: 'm = \\frac{0.020}{0.0010017} = 19.966\\text{ kg}, \\qquad v_{\\text{stops}} = \\frac{0.250}{19.966} = 0.01252\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Check physical consistency at State 3 ($240^\\circ\\text{C}$)',
        explanation: 'At $240^\\circ\\text{C}$ (Table E8.1), $v_s = 0.0012291$ and $v_b = 0.05965\\text{ m}^3/\\text{kg}$. Since $v_3 = 0.01252\\text{ m}^3/\\text{kg}$ lies inside the wet dome, the true saturation pressure is $3347.8\\text{ kPa}$, not $160\\text{ kPa}$.',
        math: 'x_3 = \\frac{0.01252 - 0.0012291}{0.05965 - 0.0012291} = 0.1933, \\quad P_3 = 3347.8\\text{ kPa}, \\quad u_3 = 1336.76\\text{ kJ/kg}, \\quad s_3 = 3.3666\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Consistent work, heat, and net entropy (stops reached at $P_2 = 160\\text{ kPa}$)',
        explanation: 'If the piston reaches the stops at $P_2 = 160\\text{ kPa}$ ($T_2 = 113.32^\\circ\\text{C}, x_2 = 0.0105$) and is then heated at constant volume to $240^\\circ\\text{C}$ ($P_3 = 3347.8\\text{ kPa}$), use true $u_s = h_s - P v_s$ (note Table E8.2 print typos in $u_s$ at $100\\text{ kPa}$ and $160\\text{ kPa}$).',
        math: 'W_{13} = 160(0.250 - 0.020) = 36.8\\text{ kJ}, \\qquad Q_{13} = 36.8 + 19.966(1336.76 - 83.86) = 25052.3\\text{ kJ}',
      },
      {
        title: 'Net entropy change with the $500^\\circ\\text{C}$ source',
        explanation: 'Sum system entropy gain and heat-source entropy loss.',
        math: '\\Delta S_{\\text{net}} = 19.966(3.3666 - 0.2963) - \\frac{25052.3}{773.15} = 61.30 - 32.40 = +28.90\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'W_{13} = 36.8\\text{ kJ}, \\qquad Q_{13} = 25052\\text{ kJ}, \\qquad P_3 = 3347.8\\text{ kPa}, \\qquad \\Delta S_{\\text{net}} = +28.90\\text{ kJ/K}',
    note: 'Physical inconsistency in source statement: at $240^\\circ\\text{C}$ and $V = 250\\text{ L}$, $v = 0.01252\\text{ m}^3/\\text{kg}$ gives wet steam at $P_{\\text{sat}} = 3347.8\\text{ kPa}$ (not $160\\text{ kPa}$). Above, the stops are assumed to be reached at $P_2 = 160\\text{ kPa}$ before constant-volume heating continues to $240^\\circ\\text{C}$. If the piston instead moved at $P_1 = 100\\text{ kPa}$, then $W_{13} = 23.0\\text{ kJ}$, $Q_{13} = 25038.5\\text{ kJ}$, and $\\Delta S_{\\text{net}} = +28.92\\text{ kJ/K}$. Also note Table E8.2 prints erroneous $u_s$ values at $100\\text{ kPa}$ ($313.17$ vs true $417.41$) and $160\\text{ kPa}$ ($306.63$ vs true $475.21$).',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['20', '240'] },
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '160 kPa'] },
      { tableId: 'E8.3-100kPa', highlightKeys: ['20', '240'] },
    ],
  },
  {
    id: 'td-6-p4',
    source: 'Part 6, Problem 4 (p. 244)',
    problem: '$3\\text{ kg}$ of saturated liquid water at $200^\\circ\\text{C}$ undergoes: (1–2) reversible isothermal expansion to $1\\text{ MPa}$; (2–3) isentropic compression to $4\\text{ MPa}$; (3–4) isobaric heat rejection of $1500\\text{ kJ}$. Find $W$ and $Q$ for each leg and the required reservoir temperature(s) for feasibility.',
    problemMath: 'm = 3\\text{ kg}, \\quad (200^\\circ\\text{C}, x_1=0) \\xrightarrow{T=C} 1\\text{ MPa} \\xrightarrow{s=C} 4\\text{ MPa} \\xrightarrow{P=C,\\;Q_{34}=-1500\\text{ kJ}} 4',
    steps: [
      {
        title: 'Process 1–2: reversible isothermal expansion at $200^\\circ\\text{C}$ ($473.15\\text{ K}$)',
        explanation: 'State 1 from Table E8.1 ($200^\\circ\\text{C}, x=0$): $u_1 = 850.57\\text{ kJ/kg}, s_1 = 2.3307\\text{ kJ/(kg}\\cdot\\text{K)}$. State 2 from Table E8.3 at $1\\text{ MPa}, 200^\\circ\\text{C}$: $u_2 = 2620.9\\text{ kJ/kg}, s_2 = 6.6922\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: '\\Delta S_{12} = 3(6.6922 - 2.3307) = 13.085\\text{ kJ/K}, \\quad Q_{12} = 473.15(13.0845) = 6190.9\\text{ kJ}, \\quad W_{12} = 6190.9 - 3(2620.9 - 850.57) = 880.0\\text{ kJ}',
      },
      {
        title: 'Process 2–3: isentropic compression to $4\\text{ MPa}$',
        explanation: 'Interpolate Table E8.3 at $4\\text{ MPa}$ between $360^\\circ\\text{C}$ ($s = 6.6265$) and $380^\\circ\\text{C}$ ($s = 6.7019$) for $s_3 = 6.6922\\text{ kJ/(kg}\\cdot\\text{K)}$ ($f = 0.8714$).',
        math: 'T_3 = 377.4^\\circ\\text{C}, \\; v_3 = 0.07030, \\; h_3 = 3162.16, \\; u_3 = 2880.96, \\quad Q_{23} = 0, \\quad W_{23} = -3(2880.96 - 2620.9) = -780.2\\text{ kJ}',
      },
      {
        title: 'Process 3–4: isobaric cooling ($Q_{34} = -1500\\text{ kJ}$)',
        explanation: 'Use $h_4 = h_3 + Q_{34}/m = 3162.16 - 500 = 2662.16\\text{ kJ/kg}$. At $4\\text{ MPa}$ (Table E8.2), $h_s = 1087.4, h_b = 2800.3\\text{ kJ/kg}$, so state 4 is wet steam ($T_4 = 250.33^\\circ\\text{C}$).',
        math: 'x_4 = 0.9194, \\; v_4 = 0.04584, \\; s_4 = 5.8046, \\quad W_{34} = 3(4000)(0.04584 - 0.07030) = -293.6\\text{ kJ}, \\quad \\Delta S_{34} = -2.663\\text{ kJ/K}',
      },
      {
        title: 'Required reservoir temperatures for Second-Law feasibility',
        explanation: 'Evaluate $\\Delta S_{\\text{net}} \\ge 0$ for each heat-transfer leg (and for a hypothetical single reservoir handling $Q_{\\text{net}} = 4690.9\\text{ kJ}$ with $\\Delta S_{14} = 10.422\\text{ kJ/K}$).',
        math: 'T_{H,\\text{leg 1--2}} \\ge 473.15\\text{ K}\\;(200^\\circ\\text{C}), \\qquad T_{L,\\text{leg 3--4}} \\le 563.3\\text{ K}\\;(T_L \\le T_4 = 250.3^\\circ\\text{C}), \\qquad T_{\\text{single}} \\ge \\frac{4690.9}{10.422} = 450.1\\text{ K}',
      },
    ],
    answerMath: 'W_{12}=880.0,\\;Q_{12}=6190.9;\\quad W_{23}=-780.2,\\;Q_{23}=0;\\quad W_{34}=-293.6,\\;Q_{34}=-1500\\text{ kJ};\\quad T_H \\ge 200^\\circ\\text{C}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['200'] },
      { tableId: 'E8.2', highlightKeys: ['4.0 MPa'] },
      { tableId: 'E8.3-1MPa', highlightKeys: ['200'] },
      { tableId: 'E8.3-4MPa', highlightKeys: ['360', '380'] },
    ],
  },
  {
    id: 'td-6-p5',
    source: 'Part 6, Problem 5 (p. 244)',
    problem: 'A rigid insulated cylinder is divided by a movable steel membrane: side A holds $3\\text{ kg}$ of air at $0.4\\text{ MPa}, 150^\\circ\\text{C}$ undergoing polytropic compression ($n = 1.6$), and side B holds $0.4\\text{ m}^3$ of dry saturated steam at $150^\\circ\\text{C}$ ($x = 1$). Both sides finish at $400^\\circ\\text{C}$. Find $P_{B2}$, $W_A$, and $\\Delta S_{\\text{net}}$.',
    problemMath: 'm_A = 3\\text{ kg}\\;(0.4\\text{ MPa}, 150^\\circ\\text{C}, n=1.6), \\quad V_{B1} = 0.4\\text{ m}^3\\;(150^\\circ\\text{C}, x=1), \\quad T_{A2} = T_{B2} = 400^\\circ\\text{C}',
    steps: [
      {
        title: 'Polytropic compression of air (side A)',
        explanation: 'With $T_{A1} = 423.15\\text{ K}$ and $T_{A2} = 673.15\\text{ K}$ ($R = 0.287, c_{vo} = 0.7165, c_{po} = 1.0035$), find volumes, final pressure, work, and entropy change.',
        math: 'V_{A1} = 0.9108\\text{ m}^3, \\; V_{A2} = 0.9108\\left(\\frac{423.15}{673.15}\\right)^{1/0.6} = 0.4202\\text{ m}^3, \\; P_{A2} = 1379.5\\text{ kPa}',
      },
      {
        title: 'Work $W_A$, heat $Q_A$, and $\\Delta S_A$',
        explanation: 'Compute polytropic work and check the implied heat transfer into air.',
        math: 'W_A = \\frac{3(0.287)(673.15 - 423.15)}{1 - 1.6} = -358.8\\text{ kJ}, \\qquad Q_A = W_A + \\Delta U_A = +178.6\\text{ kJ}, \\qquad \\Delta S_A = +0.3317\\text{ kJ/K}',
      },
      {
        title: 'Final steam state (side B) and pressure $P_{B2}$',
        explanation: 'From Table E8.1 at $150^\\circ\\text{C}$ ($v_b = 0.3924, s_b = 6.8358$), find $m_B = 1.0194\\text{ kg}$. Rigid outer wall gives $V_{B2} = V_{B1} - \\Delta V_A = 0.8907\\text{ m}^3$, so $v_{B2} = 0.8738\\text{ m}^3/\\text{kg}$. Interpolate at $400^\\circ\\text{C}$ between Table E8.3 ($200\\text{ kPa}$, $v = 1.5492$) and ($400\\text{ kPa}$, $v = 0.7725$).',
        math: 'f = 0.8696 \\implies P_{B2} = 373.9\\text{ kPa}, \\qquad s_{B2} = 7.9415\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Steam and total system entropy change',
        explanation: 'Sum $\\Delta S_A$ and $\\Delta S_B$ (internal to the cylinder).',
        math: '\\Delta S_B = 1.0194(7.9415 - 6.8358) = +1.1271\\text{ kJ/K}, \\qquad \\Delta S_{\\text{net}} = 0.3317 + 1.1271 = +1.459\\text{ kJ/K}',
      },
    ],
    answerMath: 'P_{B2} = 373.9\\text{ kPa}, \\qquad W_A = -358.8\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = +1.459\\text{ kJ/K}',
    note: 'Important thermodynamic contradiction: because air undergoes compression ($T_{A2} > T_{A1}$) with $n = 1.6 > k = 1.4$, the polytropic heat relation gives $Q_A = +178.6\\text{ kJ} > 0$ (heat must enter A). Thus A cannot be adiabatic! Moreover, the final pressures do not match ($P_{A2} = 1379.5\\text{ kPa}$ vs $P_{B2} = 373.9\\text{ kPa}$) if the membrane moved freely without stopping or resisting.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
      { tableId: 'E8.1', highlightKeys: ['150'] },
      { tableId: 'E8.3-200kPa', highlightKeys: ['400'] },
      { tableId: 'E8.3-400kPa', highlightKeys: ['400'] },
    ],
  },
  {
    id: 'td-6-p6',
    source: 'Part 6, Problem 6 (pp. 244–245)',
    problem: 'A rigid $1\\text{ m}^3$ cylinder is separated by a piston: side A holds $1\\text{ kg}$ of air ($2\\text{ bar}, 280\\text{ K}$, isentropic), and side B holds $10\\text{ kg}$ of water initially in equilibrium at $2\\text{ bar}$. Side B receives heat from a $600\\text{ K}$ reservoir until pressure reaches $10\\text{ bar}$. Find $W$, $Q_B$, and $\\Delta S_{\\text{net}}$.',
    problemMath: 'V_{\\text{tot}} = 1\\text{ m}^3, \\quad m_A = 1\\text{ kg}\\;(2\\text{ bar}, 280\\text{ K}, s=C), \\quad m_B = 10\\text{ kg}\\;(\\text{H}_2\\text{O}, 2 \\to 10\\text{ bar}), \\quad T_{\\text{res}} = 600\\text{ K}',
    steps: [
      {
        title: 'Initial states of air (A) and water (B)',
        explanation: 'Find $V_{A1}$, then $V_{B1} = 1 - V_{A1}$. Use Table E8.2 at $0.20\\text{ MPa}$ ($T_1 = 120.23^\\circ\\text{C}$) to locate wet-steam state B1.',
        math: 'V_{A1} = \\frac{1(0.287)(280)}{200} = 0.4018\\text{ m}^3, \\quad v_{B1} = 0.05982\\text{ m}^3/\\text{kg} \\implies x_{B1} = 0.0664, \\quad u_{B1} = 639.02, \\quad s_{B1} = 1.9020',
      },
      {
        title: 'Final equilibrium at $P_2 = 10\\text{ bar}$ ($1.0\\text{ MPa}$)',
        explanation: 'Air compresses isentropically from $200$ to $1000\\text{ kPa}$, yielding $V_{A2}$, $V_{B2} = 1 - V_{A2}$, and water state B2 from Table E8.2 at $1.0\\text{ MPa}$ ($T_2 = 179.88^\\circ\\text{C}$).',
        math: 'T_{A2} = 280(5)^{0.4/1.4} = 443.47\\text{ K}, \\; V_{A2} = 0.1273\\text{ m}^3, \\; v_{B2} = 0.08727 \\implies x_{B2} = 0.4460, \\; u_{B2} = 1573.29, \\; s_{B2} = 4.1203',
      },
      {
        title: 'Work and heat transfer',
        explanation: 'Since A is isentropic, $W_A = -m_A c_{vo}(T_{A2} - T_{A1})$, and $W_B = -W_A$ (piston work done by water on air).',
        math: 'W_A = -1(0.7165)(443.47 - 280) = -117.1\\text{ kJ}, \\quad W_B = +117.1\\text{ kJ}, \\quad Q_B = 117.1 + 10(1573.29 - 639.02) = 9459.9\\text{ kJ}',
      },
      {
        title: 'Net entropy generation',
        explanation: '$\\Delta S_A = 0$. Combine water entropy gain with the $600\\text{ K}$ reservoir entropy loss.',
        math: '\\Delta S_{\\text{net}} = 10(4.1203 - 1.9020) - \\frac{9459.9}{600} = 22.183 - 15.767 = +6.416\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'W_B = 117.1\\text{ kJ}, \\qquad Q_B = 9459.9\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = +6.42\\text{ kJ/K}',
    note: 'Diagram typo note: the textbook figure prints "$600\\text{ K}$" inside compartment B, which actually denotes the external heat reservoir temperature. Compartment B initially contains wet steam in equilibrium at $2\\text{ bar}$ ($120.23^\\circ\\text{C}$).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '1.0 MPa'] },
      { tableId: 'E8.3-1MPa', highlightKeys: ['180'] },
    ],
  },
  {
    id: 'td-6-p7',
    source: 'Part 6, Problem 7 (p. 245)',
    problem: 'An insulated rigid tank A ($240\\text{ L}$, $12\\text{ kg}$ water at $10\\text{ bar}$) feeds an evacuated rigid tank B ($500\\text{ L}$) through a valve until $P_B = 5\\text{ bar}$ and $T_B = 160^\\circ\\text{C}$. The process is adiabatic ($T_{\\text{env}} = 300\\text{ K}$). Find $m_{A2}, m_{B2}$, $T_{A2}$, and $\\Delta S_{\\text{net}}$.',
    problemMath: 'V_A = 0.240\\text{ m}^3\\;(12\\text{ kg}, 1\\text{ MPa}), \\quad V_B = 0.500\\text{ m}^3\\;(\\text{vac.}) \\to (0.5\\text{ MPa}, 160^\\circ\\text{C}), \\quad Q = 0',
    steps: [
      {
        title: 'Initial state of tank A ($1.0\\text{ MPa}$)',
        explanation: 'Compute $v_{A1} = 0.240/12 = 0.0200\\text{ m}^3/\\text{kg}$ and read Table E8.2 at $1.0\\text{ MPa}$ ($T_{A1} = 179.88^\\circ\\text{C}$).',
        math: 'x_{A1} = \\frac{0.0200 - 0.0011274}{0.1943 - 0.0011274} = 0.0977, \\qquad u_{A1} = 939.33\\text{ kJ/kg}, \\qquad s_{A1} = 2.5724\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Final mass in tank B and remaining mass in tank A',
        explanation: 'Read superheated water at $500\\text{ kPa}, 160^\\circ\\text{C}$ from Table E8.3 ($v_{B2} = 0.3835, u_{B2} = 2574.65, s_{B2} = 6.8631$).',
        math: 'm_{B2} = \\frac{0.500}{0.3835} = 1.304\\text{ kg}, \\qquad m_{A2} = 12 - 1.304 = 10.696\\text{ kg}, \\qquad v_{A2} = \\frac{0.240}{10.696} = 0.02244\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Energy balance for $u_{A2}$ and $T_{A2}$',
        explanation: 'Because the combined system (A+B) is rigid and adiabatic ($Q = W = 0$), total internal energy is conserved: $m_{A1} u_{A1} = m_{A2} u_{A2} + m_{B2} u_{B2}$.',
        math: 'u_{A2} = \\frac{12(939.33) - 1.3038(2574.65)}{10.6962} = 740.00\\text{ kJ/kg}',
      },
      {
        title: 'Locate A2 in Table E8.1 and compute $\\Delta S_{\\text{net}}$',
        explanation: 'At $v_{A2} = 0.02244\\text{ m}^3/\\text{kg}$, interpolate Table E8.1 between $150^\\circ\\text{C}$ ($u = 736.75$) and $155^\\circ\\text{C}$ ($u = 772.36$) ($f = 0.0913$). Since $Q = 0$, $\\Delta S_{\\text{env}} = 0$.',
        math: 'T_{A2} = 150.5^\\circ\\text{C}, \\; x_{A2} = 0.0553, \\; s_{A2} = 2.1217, \\quad \\Delta S_{\\text{net}} = 10.696(2.1217) + 1.304(6.8631) - 12(2.5724) = +0.773\\text{ kJ/K}',
      },
    ],
    answerMath: 'm_{A2} = 10.70\\text{ kg}, \\quad m_{B2} = 1.30\\text{ kg}, \\quad T_{A2} = 150.5^\\circ\\text{C}, \\quad \\Delta S_{\\text{net}} = +0.773\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.0 MPa', '0.5 MPa'] },
      { tableId: 'E8.1', highlightKeys: ['150', '155'] },
      { tableId: 'E8.3-500kPa', highlightKeys: ['160'] },
    ],
  },
  {
    id: 'td-6-p8',
    source: 'Part 6, Problem 8 (pp. 245–246)',
    problem: 'Oxygen ($V_1 = 500\\text{ L}$, $T_1 = 300\\text{ K}$, $P_1 = 100\\text{ kPa}$) executes a reversible cycle: (1–2) isothermal compression to $10\\text{ bar}$; (2–3) isobaric heating to $600\\text{ K}$; (3–4) isentropic expansion to $1\\text{ bar}$; (4–1) isobaric cooling back to $300\\text{ K}$ ($T_{\\text{env}} = 300\\text{ K}$). Find $W, Q$ per leg, $\\eta$, and $\\Delta S_{\\text{net}}$.',
    problemMath: 'V_1 = 0.5\\text{ m}^3\\;(\\text{O}_2, 100\\text{ kPa}, 300\\text{ K}) \\xrightarrow{T=C} 10\\text{ bar} \\xrightarrow{P=C} 600\\text{ K} \\xrightarrow{s=C} 1\\text{ bar} \\xrightarrow{P=C} 1',
    steps: [
      {
        title: 'Oxygen properties (Table E5) and state points',
        explanation: 'Read $R = 0.25983$, $c_{po} = 0.9216$, $c_{vo} = 0.6618$, $k = 1.393$, and find $m = P_1 V_1 / (R T_1) = 0.6414\\text{ kg}$.',
        math: 'V_2 = 0.0500\\text{ m}^3, \\qquad V_3 = 0.1000\\text{ m}^3, \\qquad T_4 = 600(0.1)^{0.393/1.393} = 313.35\\text{ K}, \\qquad V_4 = 0.5222\\text{ m}^3',
      },
      {
        title: 'Legs 1–2 ($T=C$) and 2–3 ($P=C$)',
        explanation: 'Isothermal compression rejects heat; isobaric heating supplies $Q_{\\text{in}} = Q_{23}$.',
        math: 'W_{12} = Q_{12} = 50\\ln(0.1) = -115.13\\text{ kJ}, \\qquad W_{23} = 1000(0.05) = +50.00\\text{ kJ}, \\qquad Q_{23} = 0.6414(0.9216)(300) = +177.35\\text{ kJ}',
      },
      {
        title: 'Legs 3–4 ($s=C$) and 4–1 ($P=C$)',
        explanation: 'Compute expansion work and isobaric rejection back to $300\\text{ K}$.',
        math: 'W_{34} = -0.6414(0.6618)(313.35 - 600) = +121.69\\text{ kJ}, \\; Q_{34} = 0, \\quad W_{41} = -2.22\\text{ kJ}, \\; Q_{41} = -7.89\\text{ kJ}',
      },
      {
        title: 'Thermal efficiency and entropy check',
        explanation: 'Verify $\\sum W = \\sum Q = 54.33\\text{ kJ}$ and $\\Delta S_{\\text{cycle}} = 0$. Note that the hot reservoir temperature $T_H \\ge 600\\text{ K}$ is not specified for the external entropy balance.',
        math: '\\eta = \\frac{54.33}{177.35} = 30.6\\%, \\qquad \\Delta S_{\\text{net}}(T_H = 600\\text{ K}) = -\\frac{177.35}{600} + \\frac{115.13 + 7.89}{300} = +0.115\\text{ kJ/K}',
      },
    ],
    answerMath: 'W_{\\text{net}} = 54.33\\text{ kJ}, \\qquad Q_{\\text{in}} = 177.35\\text{ kJ}, \\qquad \\eta = 30.6\\%, \\qquad \\Delta S_{\\text{net}} \\ge +0.115\\text{ kJ/K}',
    note: 'The problem statement omits the hot reservoir temperature $T_H$ (which must satisfy $T_H \\ge T_3 = 600\\text{ K}$). Evaluating at the lower bound $T_H = 600\\text{ K}$ gives $\\Delta S_{\\text{net}} = +0.115\\text{ kJ/K}$; any higher $T_H$ produces a larger positive $\\Delta S_{\\text{net}}$.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Oksijen'] },
    ],
  },
  {
    id: 'td-6-p9',
    source: 'Part 6, Problem 9 (p. 246)',
    problem: '$10\\text{ kg}$ of $\\text{N}_2$ ($1\\text{ bar}, 300\\text{ K}$) undergoes a reversible cycle: (1–2) isothermal compression to $20\\text{ bar}$; (2–3) isobaric heating from a $2100\\text{ K}$ source to $2100\\text{ K}$; (3–4) isentropic expansion to $1\\text{ bar}$; (4–1) isobaric cooling back to $300\\text{ K}$ ($T_{\\text{env}} = 300\\text{ K}$). Find $\\eta$ and $\\Delta S_{\\text{net}}$.',
    problemMath: 'm = 10\\text{ kg}\\;(\\text{N}_2), \\quad (1\\text{ bar}, 300\\text{ K}) \\xrightarrow{T=C} 20\\text{ bar} \\xrightarrow{P=C} 2100\\text{ K} \\xrightarrow{s=C} 1\\text{ bar} \\xrightarrow{P=C} 1',
    steps: [
      {
        title: 'Nitrogen properties (Table E5) and $T_4$',
        explanation: 'Use $R = 0.2968$, $c_{po} = 1.0416$, $c_{vo} = 0.7448$, and $k = 1.400$ to find the turbine-exit temperature $T_4$.',
        math: 'T_4 = 2100\\left(\\frac{1}{20}\\right)^{0.4/1.4} = 892.27\\text{ K}',
      },
      {
        title: 'Work and heat for each leg',
        explanation: 'Compute $W$ and $Q$ for all four reversible legs.',
        math: '\\begin{aligned} W_{12} &= Q_{12} = 10(0.2968)(300)\\ln\\tfrac{1}{20} = -2667.4\\text{ kJ} \\\\ Q_{23} &= 10(1.0416)(1800) = 18748.8\\text{ kJ}, \\; W_{23} = 5342.4\\text{ kJ} \\\\ W_{34} &= -10(0.7448)(892.27 - 2100) = 8995.2\\text{ kJ}, \\; Q_{34} = 0 \\\\ Q_{41} &= 10(1.0416)(300 - 892.27) = -6169.1\\text{ kJ}, \\; W_{41} = -1757.9\\text{ kJ} \\end{aligned}',
      },
      {
        title: 'Thermal efficiency and net entropy generation',
        explanation: 'Check cycle closure ($W_{\\text{net}} = \\sum Q = 9912.3\\text{ kJ}$), then evaluate external entropy exchange with $T_H = 2100\\text{ K}$ and $T_{\\text{env}} = 300\\text{ K}$.',
        math: '\\eta = \\frac{9912.3}{18748.8} = 52.9\\%, \\qquad \\Delta S_{\\text{net}} = -\\frac{18748.8}{2100} + \\frac{2667.4 + 6169.1}{300} = -8.928 + 29.455 = +20.53\\text{ kJ/K}',
      },
    ],
    answerMath: 'W_{\\text{net}} = 9912.3\\text{ kJ}, \\qquad \\eta = 52.9\\%, \\qquad \\Delta S_{\\text{net}} = +20.53\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'] },
    ],
  },
  {
    id: 'td-6-p10',
    source: 'Part 6, Problem 10 (p. 246)',
    problem: 'A vertical insulated cylinder with an uninsulated bottom is split by a piston ($m_p = 100\\text{ kg}$, $A = 100\\text{ cm}^2$). Upper chamber A holds $0.5\\text{ kg}$ air ($20^\\circ\\text{C}$, isentropic). Lower chamber B holds $1\\text{ kg}$ air ($20^\\circ\\text{C}, 1.5\\text{ bar}$) stirred by a paddle wheel ($W_p = 200\\text{ kJ}$) until $P_B = 3\\text{ bar}$. Find $P_{A1}$, $P_{A2}$, work done on the piston and on A, and $\\Delta S_T$.',
    problemMath: 'm_A = 0.5\\text{ kg}, \\quad m_B = 1\\text{ kg}\\;(1.5 \\to 3\\text{ bar}, W_p = 200\\text{ kJ}), \\quad m_p = 100\\text{ kg}, \\quad A = 0.01\\text{ m}^2',
    steps: [
      {
        title: 'Force balance for pressures $P_{A1}$ and $P_{A2}$',
        explanation: 'The piston weight exerts $\\Delta P_p = m_p g / A = 100(9.81)/0.01 = 98.10\\text{ kPa}$ downward, so $P_A = P_B - \\Delta P_p$.',
        math: 'P_{A1} = 150 - 98.10 = 51.90\\text{ kPa}, \\qquad P_{A2} = 300 - 98.10 = 201.90\\text{ kPa}',
      },
      {
        title: 'Isentropic compression of upper air (A)',
        explanation: 'Use Table E5 for air ($R = 0.287, c_{vo} = 0.7165, k = 1.400$) starting at $T_{A1} = 293.15\\text{ K}$.',
        math: 'T_{A2} = 293.15\\left(\\frac{201.90}{51.90}\\right)^{0.4/1.4} = 432.17\\text{ K}, \\quad V_{A1} = 0.8105\\text{ m}^3, \\quad V_{A2} = 0.3072\\text{ m}^3, \\quad \\Delta V = 0.5034\\text{ m}^3',
      },
      {
        title: 'Work on air A and work lifting the piston',
        explanation: 'Compute both work transfers from $\\Delta U_A$ and $\\Delta P_p \\Delta V$.',
        math: 'W_{\\text{on }A} = 0.5(0.7165)(432.17 - 293.15) = 49.80\\text{ kJ}, \\qquad W_{\\text{piston}} = 98.10(0.5034) = 49.38\\text{ kJ}',
      },
      {
        title: 'Chamber B final state, heat transfer $Q_B$, and $\\Delta S_T$',
        explanation: 'Find $V_{B1} = 0.5609\\text{ m}^3$, $V_{B2} = V_{B1} + \\Delta V = 1.0643\\text{ m}^3$, and $T_{B2} = 300(1.0643)/0.287 = 1112.5\\text{ K}$. Apply First Law to B (shaft work $W_p = 200\\text{ kJ}$ enters B).',
        math: 'Q_B = 1(0.7165)(1112.48 - 293.15) + (49.80 + 49.38) - 200 = +486.23\\text{ kJ}, \\qquad \\Delta S_B = +1.1394\\text{ kJ/K}',
      },
    ],
    answerMath: 'P_{A1} = 51.90\\text{ kPa}, \\quad P_{A2} = 201.90\\text{ kPa}, \\quad W_{\\text{on }A} = 49.80\\text{ kJ}, \\quad W_{\\text{piston}} = 49.38\\text{ kJ}, \\quad \\Delta S_T = -0.519\\text{ kJ/K}\\;(\\text{at }T_{\\text{env}}=20^\\circ\\text{C})',
    note: 'Second-Law check: $\\Delta S_A = 0$, and if the $+486.23\\text{ kJ}$ of heat entered B from a $20^\\circ\\text{C}$ ($293.15\\text{ K}$) environment, then $\\Delta S_T = 1.1394 - 486.23/293.15 = -0.519\\text{ kJ/K} < 0$ (impossible). For the process to be possible, the uninsulated bottom must contact a reservoir at least at $T_{\\text{res}} \\ge 486.23/1.1394 = 426.7\\text{ K}$ (and physically $\\ge 1112.5\\text{ K}$ to reach $T_{B2}$).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-p11',
    source: 'Part 6, Problem 11 (p. 247)',
    problem: 'An initially empty spring-loaded cylinder A ($A = 0.07\\text{ m}^2$, $m_p = 45\\text{ kg}$, $k_y = 18\\text{ kN/m}$, $P_{\\text{atm}} = 95\\text{ kPa}$) is connected via a valve to a rigid tank B containing $1\\text{ kg}$ of air at $800\\text{ kPa}$ and $40^\\circ\\text{C}$. The entire system is adiabatic. Find final $P_2$, $T_2$, $m_{A2}$, $m_{B2}$, and $\\Delta S_T$.',
    problemMath: 'A = 0.07\\text{ m}^2, \\quad m_p = 45\\text{ kg}, \\quad k_y = 18\\text{ kN/m}, \\quad P_{\\text{atm}} = 95\\text{ kPa}, \\quad m_{B1} = 1\\text{ kg}\\;(800\\text{ kPa}, 313.15\\text{ K})',
    steps: [
      {
        title: 'Tank volume $V_B$ and linear spring-piston pressure law',
        explanation: 'Use air properties from Table E5 ($R = 0.287, c_{vo} = 0.7165, c_{po} = 1.0035$). Compute base pressure $P_0$ and spring stiffness per unit volume $\\alpha = k_y / A^2$.',
        math: 'V_B = \\frac{1(0.287)(313.15)}{800} = 0.11234\\text{ m}^3, \\quad P_0 = 95 + \\frac{45(9.81)}{0.07\\times 1000} = 101.31\\text{ kPa}, \\quad \\alpha = \\frac{18}{0.07^2} = 3673.5\\text{ kPa/m}^3',
      },
      {
        title: 'Adiabatic First Law with linear-spring boundary work',
        explanation: 'With $V_{A2} = (P_2 - P_0)/\\alpha$, the work against atmosphere, piston weight, and spring is $W_{12} = \\frac{1}{2}(P_0 + P_2)V_{A2} = (P_2^2 - P_0^2)/(2\\alpha)$. Substitute $T_2 = P_2(V_B + V_{A2})/(m R)$ into $W_{12} + m c_{vo}(T_2 - T_{B1}) = 0$.',
        math: '\\left(\\frac{0.5 + c_{vo}/R}{\\alpha}\\right)P_2^2 + \\frac{c_{vo}}{R}\\left(V_B - \\frac{P_0}{\\alpha}\\right)P_2 - \\frac{P_0^2}{2\\alpha} - m c_{vo} T_{B1} = 0',
      },
      {
        title: 'Solve quadratic for $P_2$, $T_2$, and final masses',
        explanation: 'Plug in numerical coefficients: $8.157\\times 10^{-4} P_2^2 + 0.2116 P_2 - 225.77 = 0$.',
        math: 'P_2 = 412.1\\text{ kPa}, \\quad V_{A2} = 0.08461\\text{ m}^3, \\quad T_2 = 282.8\\text{ K}\\;(9.7^\\circ\\text{C}), \\quad m_{A2} = 0.430\\text{ kg}, \\quad m_{B2} = 0.570\\text{ kg}',
      },
      {
        title: 'Total entropy generation $\\Delta S_T$',
        explanation: 'Because the combined system is adiabatic ($Q = 0$), $\\Delta S_T$ equals the air entropy change.',
        math: '\\Delta S_T = 1\\left[1.0035\\ln\\frac{282.83}{313.15} - 0.287\\ln\\frac{412.14}{800}\\right] = +0.0882\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'P_2 = 412.1\\text{ kPa}, \\quad T_2 = 282.8\\text{ K}, \\quad m_{A2} = 0.430\\text{ kg}, \\quad m_{B2} = 0.570\\text{ kg}, \\quad \\Delta S_T = +0.0882\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-p12',
    source: 'Part 6, Problem 12 (p. 247)',
    problem: 'A vertical piston-cylinder with lower stops contains $1000\\text{ L}$ of steam at $800\\text{ kPa}$ and $250^\\circ\\text{C}$. The piston floats (moves) at $200\\text{ kPa}$, and the lower-stop volume is $400\\text{ L}$. The steam is cooled to the surroundings at $50^\\circ\\text{C}$. Find $W$, $Q$, and $\\Delta S_{\\text{net}}$.',
    problemMath: 'V_1 = 1.000\\text{ m}^3\\;(800\\text{ kPa}, 250^\\circ\\text{C}), \\quad P_{\\text{mov}} = 200\\text{ kPa}, \\quad V_{\\text{stops}} = 0.400\\text{ m}^3, \\quad T_{\\text{env}} = 50^\\circ\\text{C}',
    steps: [
      {
        title: 'Initial state 1 ($800\\text{ kPa}, 250^\\circ\\text{C}$) and steam mass',
        explanation: 'Interpolate Table E8.3 at $800\\text{ kPa}$ between $240^\\circ\\text{C}$ and $260^\\circ\\text{C}$ ($f = 0.5$).',
        math: 'v_1 = 0.29320\\text{ m}^3/\\text{kg}, \\quad u_1 = 2715.79\\text{ kJ/kg}, \\quad s_1 = 7.0392\\text{ kJ/(kg}\\cdot\\text{K)}, \\quad m = \\frac{1.000}{0.29320} = 3.4106\\text{ kg}',
      },
      {
        title: 'Final equilibrium state 3 ($T_3 = 50^\\circ\\text{C}$, $V_3 = 400\\text{ L}$)',
        explanation: 'First the steam cools at constant volume to $200\\text{ kPa}$, then the piston drops at $200\\text{ kPa}$ onto the stops ($x_2 = 0.1314$ from Table E8.2), and finally cools at $V_3 = 0.400\\text{ m}^3$ to $50^\\circ\\text{C}$ ($P_3 = 12.335\\text{ kPa}$ from Table E8.1).',
        math: 'v_3 = \\frac{0.400}{3.4106} = 0.11728\\text{ m}^3/\\text{kg} \\implies x_3 = 0.00965, \\quad u_3 = 230.81\\text{ kJ/kg}, \\quad s_3 = 0.7747\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Boundary work $W$ and heat transfer $Q$',
        explanation: 'Work occurs only while the piston drops from $1000\\text{ L}$ to $400\\text{ L}$ at constant $P_{\\text{mov}} = 200\\text{ kPa}$.',
        math: 'W = 200(0.400 - 1.000) = -120.0\\text{ kJ}, \\qquad Q = -120.0 + 3.4106(230.81 - 2715.79) = -8595.4\\text{ kJ}',
      },
      {
        title: 'Net entropy generation',
        explanation: 'Include the $50^\\circ\\text{C}$ ($323.15\\text{ K}$) environment receiving $8595.4\\text{ kJ}$.',
        math: '\\Delta S_{\\text{net}} = 3.4106(0.7747 - 7.0392) - \\frac{-8595.4}{323.15} = -21.366 + 26.599 = +5.233\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'W = -120.0\\text{ kJ}, \\qquad Q = -8595.4\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = +5.233\\text{ kJ/K}',
    note: 'Stop-volume interpretation: the solution above interprets $400\\text{ L}$ as the final lower-stop volume ($V_{\\text{stops}} = 400\\text{ L}$). If $400\\text{ L}$ instead meant the piston travel distance ($V_{\\text{stops}} = 1000 - 400 = 600\\text{ L}$), then $x_3 = 0.0145$, $W = -80.0\\text{ kJ}$, $Q = -8518.3\\text{ kJ}$, and $\\Delta S_{\\text{net}} = +5.117\\text{ kJ/K}$.',
    tableRefs: [
      { tableId: 'E8.3-800kPa', highlightKeys: ['240', '260'] },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'] },
      { tableId: 'E8.1', highlightKeys: ['50'] },
    ],
  },
];
