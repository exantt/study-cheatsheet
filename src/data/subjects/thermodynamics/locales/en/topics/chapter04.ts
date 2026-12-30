import type { Topic } from '../../../../../../types/course';
import {
  cyclesEfficiencyExamples,
  firstLawClosedExamples,
  firstLawIdealGasExamples,
  firstLawPureSubstanceExamples,
} from '../examples/chapter04';
import { ch4ProblemsExamples } from '../examples/chapter04Problems';

export const ch4Topics: Topic[] = [
  {
    id: 'thermo-first-law-closed',
    branchId: 'thermo-ch4',
    title: 'First Law, Energy & Specific Heats',
    titleEn: 'First Law & Specific Heats',
    totalLectureExamples: firstLawClosedExamples.length,
    generalFormLatex: 'Q_{12} - W_{12} = \\Delta U + \\Delta KE + \\Delta PE',
    previewExampleLatex: 'Q_{12} - W_{12} = U_2 - U_1',
    shortHint: 'Energy conservation, sign conventions, enthalpy h = u + Pv, specific heats cv and cp',
    algorithm: [
      'Write the stationary closed-system First Law: **$Q_{12} - W_{12} = U_2 - U_1$** (drop $KE$ and $PE$ unless velocities or elevations change).',
      'Assign signs strictly: **$Q > 0$ into system**, **$W > 0$ out of system** (expansion), **$W < 0$ into system** (compression, paddle wheel, electric work).',
      'Include **all** work crossing the boundary: $W_{12} = W_{hs} + W_{\\text{paddle}} + W_e$.',
      'For rate problems, divide by $dt$: $\\dot{Q} - \\dot{W} = dE/dt$.',
    ],
    theory: [
      {
        heading: 'Energy Conservation for Processes and Cycles',
        body: 'Individually, heat $\\delta Q$ and work $\\delta W$ depend on the path. Yet experiment (Joule) proves that their difference $\\delta Q - \\delta W$ depends **only on the end states** — defining the total energy property $E = U + KE + PE$. Around any closed cycle, $\\oint dE = 0$, so net heat equals net work.',
        formula: '\\oint \\delta Q = \\oint \\delta W, \\qquad Q_{12} - W_{12} = U_2 - U_1 + m\\frac{V_2^2 - V_1^2}{2} + mg(z_2 - z_1)',
      },
      {
        heading: 'Enthalpy and Specific Heats ($c_v, c_p$)',
        body: 'Constant-volume heating puts all energy into internal energy ($\\delta Q = dU$), while constant-pressure heating also drives boundary work, naturally introducing **enthalpy** $H = U + PV$.',
        formula: 'h = u + Pv, \\qquad c_v = \\left(\\frac{\\partial u}{\\partial T}\\right)_v, \\qquad c_p = \\left(\\frac{\\partial h}{\\partial T}\\right)_p',
        callout: {
          kind: 'warning',
          text: 'Be careful with double negatives! When $100\\text{ kJ}$ of work is done **on** the system ($W = -100\\text{ kJ}$), $Q - (-100) = Q + 100$.',
        },
      },
    ],
    examples: firstLawClosedExamples,
  },
  {
    id: 'thermo-first-law-ideal-gas',
    branchId: 'thermo-ch4',
    title: 'First Law for Ideal Gases',
    titleEn: 'Ideal Gas First Law',
    totalLectureExamples: firstLawIdealGasExamples.length,
    generalFormLatex: '\\Delta U = m c_{vo}(T_2 - T_1), \\qquad \\Delta H = m c_{po}(T_2 - T_1)',
    previewExampleLatex: 'c_{po} - c_{vo} = R, \\qquad k = \\frac{c_{po}}{c_{vo}}',
    shortHint: 'Mayer relation, cv/cp ratios, isochoric/isobaric/isothermal/polytropic Q and W',
    algorithm: [
      'Confirm the working fluid is an **ideal gas** so $u = u(T)$ and $h = h(T)$ depend solely on temperature.',
      'Use **Mayer\'s relation** $c_{po} - c_{vo} = R$ and $k = c_{po}/c_{vo}$ if any specific heat is missing.',
      'Identify the process ($V=C$, $P=C$, $T=C$, $PV^n=C$, or non-equilibrium) and apply the exact $W_{12}$ and $Q_{12}$ relations.',
      'For multi-stage piston-with-stops or spring problems, solve stage by stage and check total $\\Delta U = m c_{vo}(T_{\\text{end}} - T_1)$.',
    ],
    theory: [
      {
        heading: 'Zero-Pressure Specific Heats & Mayer\'s Relation',
        body: 'For ideal gases, $du = c_{vo}\\,dT$ and $dh = c_{po}\\,dT$ hold for **every** process (not only constant $V$ or constant $P$!). Differentiating $h = u + RT$ yields Mayer\'s relation.',
        formula: 'c_{po} - c_{vo} = R, \\qquad k = \\frac{c_{po}}{c_{vo}}, \\qquad c_{vo} = \\frac{R}{k - 1}, \\qquad c_{po} = \\frac{kR}{k - 1}',
      },
      {
        heading: 'Master Table of Quasi-Equilibrium Ideal Gas Processes',
        body: 'Work and heat formulas for closed systems assuming constant specific heats:',
        table: {
          headers: ['Process', 'Work $W_{12}$', 'Heat Transfer $Q_{12}$'],
          rows: [
            ['Isochoric ($V = C$)', '$0$', '$m c_{vo}(T_2 - T_1)$'],
            ['Isobaric ($P = C$)', '$P(V_2 - V_1)$', '$m c_{po}(T_2 - T_1)$'],
            ['Isothermal ($T = C$)', '$P_1 V_1 \\ln\\frac{V_2}{V_1}$', '$Q_{12} = W_{12}$ ($\\Delta U = 0$)'],
            ['Polytropic ($PV^n = C$)', '$\\frac{mR(T_2 - T_1)}{1 - n}$', '$m\\frac{k - n}{1 - n} c_{vo}(T_2 - T_1)$'],
            ['Non-equilibrium ($P_k = C$)', '$P_k(V_2 - V_1)$', '$W_{12} + m c_{vo}(T_2 - T_1)$'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'Internal energy is a state function: for a multi-step process $1 \\to 2 \\to 3 \\to 4$, you can find total heat in one step via $Q_{14} = m c_{vo}(T_4 - T_1) + W_{14}$.',
        },
      },
    ],
    examples: firstLawIdealGasExamples,
  },
  {
    id: 'thermo-first-law-pure-substance',
    branchId: 'thermo-ch4',
    title: 'First Law for Pure Substances',
    titleEn: 'Pure Substance First Law',
    totalLectureExamples: firstLawPureSubstanceExamples.length,
    generalFormLatex: 'Q_{12} - W_{12} = m(u_2 - u_1), \\qquad u = h - Pv',
    previewExampleLatex: 'Q_{P=C} = m(h_2 - h_1)',
    shortHint: 'Table-based u and h, constant-V/P/T and polytropic steam & refrigerant processes',
    algorithm: [
      'Fix **state 1** and **state 2** using property tables (find $v, h$, and compute $u = h - Pv$ if $u$ is not tabulated).',
      'Calculate moving boundary work $W_{12}$ according to the process constraint ($V=C \\to 0$, $P=C \\to mP(v_2 - v_1)$, $PV^n=C \\to \\frac{P_2 V_2 - P_1 V_1}{1-n}$).',
      'Plug into $Q_{12} = m(u_2 - u_1) + W_{12}$ (or directly $Q_{12} = m(h_2 - h_1)$ when $P = \\text{const}$).',
      'Always convert $P$ to $\\text{kPa}$ so $Pv$ has units $\\text{kJ/kg}$, matching $h$ and $u$.',
    ],
    theory: [
      {
        heading: 'Table Properties Replace $c_v \\Delta T$',
        body: 'Unlike ideal gases, steam and refrigerants undergo phase changes and strong intermolecular forces, so **never** write $\\Delta u = c_v \\Delta T$ for a pure substance. Instead, read $v$ and $h$ (or $u$) directly from property tables.',
        table: {
          headers: ['Process', 'Work $W_{12}$', 'Heat $Q_{12}$'],
          rows: [
            ['Isochoric ($v_2 = v_1$)', '$0$', '$m(u_2 - u_1)$'],
            ['Isobaric ($P_2 = P_1$)', '$mP_1(v_2 - v_1)$', '$m(h_2 - h_1)$'],
            ['Wet-vapor isothermal ($T = C$)', '$mP_d(v_2 - v_1)$', '$m(h_2 - h_1)$'],
            ['Polytropic ($PV^n = C$)', '$\\frac{P_2 V_2 - P_1 V_1}{1 - n}$', '$m(u_2 - u_1) + W_{12}$'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'For **isobaric** processes ($P = C$), $Q = m\\Delta h$ works only if there is **no shaft or electrical work**! If a paddle wheel or heater is present, use $Q - (W_{hs} + W_{\\text{other}}) = m\\Delta u$.',
        },
      },
    ],
    examples: firstLawPureSubstanceExamples,
  },
  {
    id: 'thermo-cycles-efficiency',
    branchId: 'thermo-ch4',
    title: 'Thermodynamic Cycles & Efficiency',
    titleEn: 'Cycles & Thermal Efficiency',
    totalLectureExamples: cyclesEfficiencyExamples.length,
    generalFormLatex: '\\eta_{\\text{th}} = \\frac{W_{\\text{net}}}{Q_{\\text{in}}} = 1 - \\frac{Q_{\\text{out}}}{Q_{\\text{in}}}',
    previewExampleLatex: '\\sum W_i = \\sum Q_i',
    shortHint: 'Net work = net heat, P-V enclosed area, positive heat input Q_in, thermal efficiency',
    algorithm: [
      'Tabulate $(P, V, T)$ at every corner state and compute $W_i$ and $Q_i$ for every process leg.',
      'Self-check closure: verify that **$\\sum W_i = \\sum Q_i$** (within rounding) because $\\oint dU = 0$.',
      'Sum **only the positive** heat transfers to get total heat input: $Q_{\\text{in}} = \\sum_{Q_i > 0} Q_i$.',
      'Compute thermal efficiency $\\eta_{\\text{th}} = W_{\\text{net}} / Q_{\\text{in}}$ and confirm $0 < \\eta_{\\text{th}} < 1$.',
    ],
    theory: [
      {
        heading: 'Closing the Energy Balance Around a Cycle',
        body: 'In a cycle, the working fluid returns to its initial state, so internal energy change is zero ($\\oint dU = 0$). Geometrically, a **clockwise** cycle on a $P$-$V$ diagram produces positive net work ($W_{\\text{net}} > 0$, a power cycle), equal to the enclosed area.',
        formula: 'W_{\\text{net}} = Q_{\\text{net}}, \\qquad \\eta_{\\text{th}} = \\frac{W_{\\text{net}}}{Q_{\\text{in}}}',
        callout: {
          kind: 'tip',
          text: 'Common exam trap: dividing $W_{\\text{net}}$ by $Q_{\\text{net}}$ instead of $Q_{\\text{in}}$ always gives $100\\%$! $Q_{\\text{in}}$ includes only heat added ($Q_i > 0$), never the rejected heat.',
        },
      },
    ],
    examples: cyclesEfficiencyExamples,
  },
  {
    id: 'thermo-ch4-problems',
    branchId: 'thermo-ch4',
    title: 'Chapter 4 Problems & Solutions',
    titleEn: 'Chapter 4 Problems & Solutions',
    totalLectureExamples: ch4ProblemsExamples.length,
    generalFormLatex: 'Q_{12} - W_{12} = m(u_2 - u_1), \\qquad \\eta_{\\text{th}} = \\frac{W_{\\text{net}}}{Q_{\\text{in}}}',
    previewExampleLatex: 'Q_B = m_B(u_{B2} - u_{B1}) - W_A + W_{\\text{other}}',
    shortHint: '19 end-of-chapter problems: ideal-gas cycles, stops, rigid tanks, divided cylinders, spring+stops',
    algorithm: [
      'Classify each system first: **single gas** (Table E5), **pure substance** (Tables E8/E9 with true $u_s = h_s - Pv_s$), or **coupled divided cylinder** ($V_A + V_B = C$, $W_{B,hs} = -W_A$).',
      'Check **phase boundaries** against $v_s$ and $v_b$ at every leg — pistons lifting off stops (like P4.10) can already enter the superheated region.',
      'Include **all** work crossing the boundary ($W_{hs}$, $W_{\\text{paddle}}$, $W_e$) and verify cycle closure $\\sum W_i = \\sum Q_i$ on P4.2 and P4.4–P4.7.',
      'Watch for overconstrained or typo-ridden problem statements (flagged in each problem note) and validate against the First and Second Laws.',
    ],
    theory: [
      {
        heading: 'Problem Map & Known Textbook Errata (4.1–4.19)',
        body: 'All 19 end-of-chapter problems from Part 4 (`4.12`, pp. 152–158) are solved directly from Tables E5 and E8 using true $u_s = h_s - Pv_s$. Watch for the printed errata summarized below.',
        table: {
          headers: ['Problems', 'Core System & Process', 'Watch Out For'],
          rows: [
            ['**4.1–4.2**', 'Polytropic air & 3-leg air cycle', 'P4.1 sketch prints $0.05\\text{ kg}$ vs $0.2\\text{ m}^3$ and $T_2 = 110^\\circ\\text{C}$ vs $89.9^\\circ\\text{C}$'],
            ['**4.3–4.4**', 'Wet steam cooling w/ stops & 4-leg cycle', 'P4.4 uses E8.3-200kPa at $200^\\circ\\text{C}$ (exact $P_1 = 198.54\\text{ kPa}$ closes cycle)'],
            ['**4.5–4.7**', 'Ar, $\\text{N}_2$, and Ne ideal-gas cycles', 'P4.6 rounded $k = 1.400$ vs $c_{po}/c_{vo} = 1.3985$ shifts closure by $0.5\\%$'],
            ['**4.8–4.10**', 'Stops (water), breaking stops (air), wet steam', 'P4.9 violates 2nd law ($T_{3s} > T_3$); P4.10 Table E8.2 misprints $u_s(100\\text{ kPa})$'],
            ['**4.11–4.13**', 'Rigid air tanks (paddle wheel, cooling, heater)', 'Convert $P$ to $\\text{kPa}$ and $T$ to $\\text{K}$; heater work $W_e < 0$ enters system'],
            ['**4.14–4.18**', 'Divided cylinders (air/$\text{N}_2$/$\text{O}_2$ + steam)', 'P4.15 swaps A/B & labels $W_p$ as heat; P4.16 prints $12\\text{ kg}$ (needs $1.2\\text{ kg}$); P4.17–18 note $n$ vs $k$'],
            ['**4.19**', 'Spring + upper stops steam cylinder', 'Linear spring slope $dP/dV = k/A_p^2 = 62500\\text{ kPa/m}^3$; ends superheated'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'Table E8.2 misprints $u_s$ for several rows from $50$ to $160\\text{ kPa}$ (e.g. $313.17$ instead of $417.41\\text{ kJ/kg}$ at $100\\text{ kPa}$) because it multiplied $P$ by $1000 v_s$. Always recompute **$u_s = h_s - P v_s$** with $v_s$ in $\\text{m}^3/\\text{kg}$!',
        },
      },
    ],
    examples: ch4ProblemsExamples,
  },
];
