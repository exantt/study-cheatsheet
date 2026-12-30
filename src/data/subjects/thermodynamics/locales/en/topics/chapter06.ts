import type { Topic } from '../../../../../../types/course';
import {
  entropyClausiusNetExamples,
  entropyIdealGasExamples,
  entropyPureReversibleExamples,
} from '../examples/chapter06';
import { ch6ProblemsExamples } from '../examples/chapter06Problems';

export const ch6Topics: Topic[] = [
  {
    id: 'thermo-entropy-clausius-net',
    branchId: 'thermo-ch6',
    title: 'Clausius Inequality, Entropy & Lost Work',
    titleEn: 'Clausius & Entropy Balance',
    totalLectureExamples: entropyClausiusNetExamples.length,
    generalFormLatex: '\\oint \\frac{\\delta Q}{T} \\le 0, \\qquad \\Delta S_{\\text{net}} = \\Delta S_{\\text{sys}} - \\frac{Q_{12}}{T_{\\text{env}}} \\ge 0',
    previewExampleLatex: 'T\\,dS = dU + P\\,dV = dH - V\\,dP',
    shortHint: 'Clausius inequality, Gibbs T dS equations, lost work, necessary & sufficient conditions',
    algorithm: [
      'Compute the system entropy change **$\\Delta S_{12} = S_2 - S_1$** using state tables or ideal-gas formulas (valid for both reversible and irreversible paths).',
      'Compute the surroundings entropy change **$\\Delta S_{\\text{env}} = -Q_{12}/T_{\\text{env}}$** (Kelvin!).',
      'Add them to get **$\\Delta S_{\\text{net}} = \\Delta S_{12} - Q_{12}/T_{\\text{env}}$**.',
      'Check **necessary** ($\\Delta S_{\\text{net}} \\ge 0$) and **sufficient** ($\\Delta S_{\\text{net}} \\ge \\Delta S_d = Q_{12}(1/T - 1/T_{\\text{env}}) \\ge 0$) conditions.',
    ],
    theory: [
      {
        heading: 'Clausius Inequality & Entropy as a Property',
        body: 'The **Clausius inequality** is the analytical heart of the Second Law: equality holds for reversible cycles and strict inequality ($< 0$) for irreversible ones. Along any reversible path, $\\delta Q/T$ is an exact differential defining **entropy** $S$ — a true state function.',
        formula: 'dS = \\left(\\frac{\\delta Q}{T}\\right)_{\\text{tr}}, \\qquad S_2 - S_1 \\ge \\int_1^2 \\frac{\\delta Q}{T}, \\qquad \\Delta S_{\\text{net}} \\ge 0',
      },
      {
        heading: 'Gibbs ($T\\,dS$) Equations and Lost Work',
        body: 'Combining the First and Second Laws yields two universal property equations that hold for **every** process (reversible or irreversible) between equilibrium states.',
        formula: 'T\\,dS = dU + P\\,dV, \\qquad T\\,dS = dH - V\\,dP, \\qquad W_{\\text{ky}} = W_{\\text{tr}} - W_{\\text{tz}} \\ge 0',
        callout: {
          kind: 'warning',
          text: '$\\Delta S_{\\text{net}} > 0$ alone is only the *necessary* condition. When heat crosses a finite $\\Delta T$, external entropy generation $\\Delta S_d = Q(1/T - 1/T_{\\text{env}})$ must also be satisfied: $\\Delta S_{\\text{net}} \\ge \\Delta S_d \\ge 0$.',
        },
      },
    ],
    examples: entropyClausiusNetExamples,
  },
  {
    id: 'thermo-entropy-ideal-gas',
    branchId: 'thermo-ch6',
    title: 'Entropy Change & Isentropic Ideal Gases',
    titleEn: 'Ideal Gas Entropy & Isentropic',
    totalLectureExamples: entropyIdealGasExamples.length,
    generalFormLatex: 's_2 - s_1 = c_{po}\\ln\\frac{T_2}{T_1} - R\\ln\\frac{P_2}{P_1}, \\qquad PV^k = C',
    previewExampleLatex: '\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}}',
    shortHint: '3 ideal-gas entropy formulas, isentropic relations (k), T-s slopes, irreversible expansion',
    algorithm: [
      'Choose whichever of the **3 equivalent $\\Delta s$ formulas** matches your known variables: $(T, v)$, $(T, P)$, or $(P, v)$.',
      'Always use **specific** volumes ($v_2/v_1$) — or total volumes only when mass is unchanged!',
      'For **isentropic** ($s_2 = s_1$, reversible adiabatic) processes, apply $PV^k = C$ with $k = c_{po}/c_{vo}$.',
      'Remember on a **$T$-$s$ diagram**, constant-volume curves are **steeper** than constant-pressure curves because $T/c_{vo} > T/c_{po}$.',
    ],
    theory: [
      {
        heading: 'Three Constant-Specific-Heat Entropy Formulas',
        body: 'Integrating the Gibbs equations for an ideal gas yields three exact formulas (multiply by $m$ for total $\\Delta S$ in $\\text{kJ/K}$):',
        formula: '\\begin{aligned} s_2 - s_1 &= c_{vo}\\ln\\frac{T_2}{T_1} + R\\ln\\frac{v_2}{v_1} \\\\ s_2 - s_1 &= c_{po}\\ln\\frac{T_2}{T_1} - R\\ln\\frac{P_2}{P_1} \\\\ s_2 - s_1 &= c_{vo}\\ln\\frac{P_2}{P_1} + c_{po}\\ln\\frac{v_2}{v_1} \\end{aligned}',
      },
      {
        heading: 'Isentropic Process Summary ($s_2 = s_1$)',
        body: 'Setting $s_2 - s_1 = 0$ produces the classic isentropic ideal-gas power laws:',
        formula: 'P_1 V_1^k = P_2 V_2^k, \\qquad \\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}} = \\left(\\frac{V_1}{V_2}\\right)^{k-1}, \\qquad W_{12} = m c_{vo}(T_1 - T_2)',
        callout: {
          kind: 'warning',
          text: 'Never plug **total** volumes of two different-sized vessels into $c_{po}\\ln(V_2/V_1)$ when mass is transferring between them — always use **specific** volumes $v = V/m$.',
        },
      },
    ],
    examples: entropyIdealGasExamples,
  },
  {
    id: 'thermo-entropy-pure-reversible',
    branchId: 'thermo-ch6',
    title: 'Pure-Substance Entropy & Reversible Machines',
    titleEn: 'Pure Entropy & Rev. Machines',
    totalLectureExamples: entropyPureReversibleExamples.length,
    generalFormLatex: 'Q_{\\text{tr}} = \\int_1^2 T\\,dS, \\qquad \\Delta S_{\\text{net}} = \\sum \\Delta S_i = 0',
    previewExampleLatex: 's = s_s + x(s_b - s_s)',
    shortHint: 'T-s and Mollier h-s diagrams, isothermal Q first, variable & multi-reservoir engines',
    algorithm: [
      'For **pure substances**, read $s$ from property tables (in the wet dome, $s = s_s + x s_{sb}$; compressed liquid $s \\approx s_{s@T}$).',
      'For a **reversible isothermal** process, find **$Q_{12} = mT(s_2 - s_1)$ FIRST**, then solve for $W_{12} = Q_{12} - m(u_2 - u_1)$.',
      'For an **isentropic** process, carry $s_2 = s_1$ straight to the final pressure/temperature table.',
      'For **reversible engines with variable or multiple reservoirs**, set total entropy change **$\\sum \\Delta S_k = 0$** (the engine cycle contributes $0$).',
    ],
    theory: [
      {
        heading: 'Reversible Pure-Substance Processes on $T$-$s$ Diagrams',
        body: 'On a $T$-$s$ diagram, the area under any **reversible** process curve equals the heat transfer $Q_{12} = \\int T\\,dS$. An isentropic process is simply a vertical straight line ($s = \\text{const}$).',
        table: {
          headers: ['Process', 'Key Equation', 'Heat $Q_{12}$', 'Work $W_{12}$'],
          rows: [
            ['Isochoric ($v = C$)', '$v_2 = v_1$', '$m(u_2 - u_1)$', '$0$'],
            ['Isobaric ($P = C$)', '$P_2 = P_1$', '$m(h_2 - h_1)$', '$mP(v_2 - v_1)$'],
            ['Isothermal ($T = C$, rev.)', '$T_2 = T_1$', '$mT(s_2 - s_1)$', '$Q_{12} - m(u_2 - u_1)$'],
            ['Isentropic ($s = C$)', '$s_2 = s_1$', '$0$', '$-m(u_2 - u_1)$'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'For **reversible machines interacting with 3+ reservoirs** or finite-capacity bodies (like a cooling tank of air), always write $\\Delta S_{\\text{res},1} + \\Delta S_{\\text{res},2} + \\dots = 0$ to unlock the unknown heat or final temperature.',
        },
      },
    ],
    examples: entropyPureReversibleExamples,
  },
  {
    id: 'thermo-ch6-problems',
    branchId: 'thermo-ch6',
    title: 'Chapter 6 Problems & Solutions',
    titleEn: 'Chapter 6 Problems',
    totalLectureExamples: ch6ProblemsExamples.length,
    generalFormLatex: '\\Delta S_{\\text{net}} = \\Delta S_{\\text{sys}} - \\frac{Q}{T_{\\text{env}}} \\ge 0, \\qquad s_2 - s_1 = c_{po}\\ln\\frac{T_2}{T_1} - R\\ln\\frac{P_2}{P_1}',
    previewExampleLatex: 'W_{\\text{ky}} = W_{\\text{tr}} - W_{\\text{tz}}',
    shortHint: '12 end-of-chapter problems: isentropic, cycles, mixing tanks, springs, stops & errata flags',
    algorithm: [
      'Identify the working fluid (**ideal gas** from Table E5 vs **water/steam** from Tables E8.1–E8.3) and check every stated pressure/temperature against the saturation curve.',
      'Write the **First Law** carefully for each leg (keeping track of paddle-wheel work, spring work, piston weight, and stop volumes).',
      'For reversible isothermal legs of pure substances, compute **$Q = mT\\Delta s$ first**, then $W = Q - \\Delta U$.',
      'Evaluate **$\\Delta S_{\\text{net}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{env}}$** to verify Second-Law feasibility and spot missing/inconsistent reservoir temperatures.',
    ],
    theory: [
      {
        heading: 'Problem-Set Traps & Textbook Errata to Watch',
        body: 'The 12 end-of-chapter problems in Part 6 combine ideal-gas processes, multi-leg cycles, pure-substance phase change, tank-filling, and spring/stop pistons. Several statements contain classic subtleties or print errors flagged inside each solution:',
        bullets: [
          '**Table E8.2 print typos:** always verify $u_s = h_s - P v_s$ (notably $100\\text{ kPa}$ prints $313.17$ instead of $417.41$, and $160\\text{ kPa}$ prints $306.63$ instead of $475.21$).',
          '**Physical consistency checks (P3, P5, P10):** check saturation pressure at given $(T, v)$, polytropic heat sign when $n > k$ during compression, and whether $T_{\\text{env}}$ is hot enough to supply $Q > 0$.',
          '**Missing / ambiguous specs (P8, P12):** explicitly state any lower bound on $T_H$ and clarify stop-volume vs travel-distance wording.',
        ],
      },
    ],
    examples: ch6ProblemsExamples,
  },
];
