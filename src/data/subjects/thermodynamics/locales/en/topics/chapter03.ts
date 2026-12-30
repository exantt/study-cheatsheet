import type { Topic } from '../../../../../../types/course';
import {
  boundaryWorkExamples,
  nonequilibriumWorkHeatExamples,
  springCoupledWorkExamples,
} from '../examples/chapter03';
import { ch3ProblemsExamples } from '../examples/chapter03Problems';

export const ch3Topics: Topic[] = [
  {
    id: 'thermo-boundary-work',
    branchId: 'thermo-ch3',
    title: 'Moving Boundary Work (Quasi-Equilibrium)',
    titleEn: 'Moving Boundary Work',
    totalLectureExamples: boundaryWorkExamples.length,
    generalFormLatex: 'W_{12} = \\int_1^2 P\\,dV',
    previewExampleLatex: 'W_{12} = P_1 V_1 \\ln\\frac{V_2}{V_1}',
    shortHint: 'Sign convention, P-V area, isochoric, isobaric, isothermal, and polytropic work',
    algorithm: [
      'Confirm the process is **quasi-equilibrium** (slow, frictionless piston so internal $P$ equals boundary pressure at every instant).',
      'Identify the process law linking $P$ and $V$ ($V=C$, $P=C$, $PV=C$, or $PV^n=C$).',
      'Plug initial and final states into the corresponding exact integral formula — remember **$P$ in $\\text{kPa}$** and **$V$ in $\\text{m}^3$** directly yield **$W$ in $\\text{kJ}$**.',
      'Verify the sign: **expansion** ($V_2 > V_1$) gives $W > 0$; **compression** ($V_2 < V_1$) gives $W < 0$.',
    ],
    theory: [
      {
        heading: 'Thermodynamic Definition & Classic Sign Convention',
        body: 'Work is a **path function** (inexact differential $\\delta W$): matter cannot *store* work; work exists only as energy crossing the system boundary. On a $P$-$V$ diagram, moving boundary work equals the **area under the process curve**.',
        formula: 'W_T = W_{hs} + W_{\\text{shaft}} + W_e, \\qquad W_{hs} = \\int_1^2 P\\,dV',
        bullets: [
          '**Work done BY the system** on surroundings (expansion): **$W > 0$ (+)**.',
          '**Work done ON the system** by surroundings (compression, paddle wheel, electric heater): **$W < 0$ (−)**.',
        ],
      },
      {
        heading: 'Boundary Work Formulas for Classic Processes',
        body: 'Memorizing this table eliminates re-integrating $\\int P\\,dV$ on every exam problem.',
        table: {
          headers: ['Process', 'Formula for $W_{12}$', 'Note'],
          rows: [
            ['Isochoric ($V = C$)', '$W_{12} = 0$', 'Vertical line on $P$-$V$'],
            ['Isobaric ($P = C$)', '$W_{12} = P(V_2 - V_1)$', 'Rectangle area'],
            ['$PV = C$ (Ideal gas $T = C$)', '$W_{12} = P_1 V_1 \\ln\\frac{V_2}{V_1} = P_1 V_1 \\ln\\frac{P_1}{P_2}$', 'Hyperbola area'],
            ['Polytropic ($PV^n = C,\\;n \\neq 1$)', '$W_{12} = \\frac{P_2 V_2 - P_1 V_1}{1 - n}$', 'Ideal gas: $\\frac{mR(T_2 - T_1)}{1 - n}$'],
            ['Linear ($P = cV,\\;n = -1$)', '$W_{12} = \\frac{P_1 + P_2}{2}(V_2 - V_1)$', 'Trapezoid area'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'For a **pure substance inside the wet vapor dome**, an isothermal process ($T = C$) is also isobaric ($P = P_{d@T} = C$), so $W_{12} = P_d(V_2 - V_1)$ — do **not** use the logarithmic ideal-gas formula!',
        },
      },
    ],
    examples: boundaryWorkExamples,
  },
  {
    id: 'thermo-spring-coupled-work',
    branchId: 'thermo-ch3',
    title: 'Linear Springs & Coupled Systems',
    titleEn: 'Spring & Coupled Work',
    totalLectureExamples: springCoupledWorkExamples.length,
    generalFormLatex: 'W_{12} = \\frac{P_1 + P_2}{2}(V_2 - V_1), \\qquad W_A = -W_B',
    previewExampleLatex: 'W_y = \\frac{P_2 - P_1}{2}(V_2 - V_1)',
    shortHint: 'Linear P-V trapezoids, spring + atmosphere split, two-compartment piston-cylinders',
    algorithm: [
      'For **linear spring pistons**, find $P_1 = P_{\\text{atm}} + mg/A_p$ (plus any initial spring compression) and $P_2 = P_1 + k(V_2 - V_1)/A_p^2$.',
      'Compute total boundary work as the **trapezoid area** $\\frac{P_1 + P_2}{2}(V_2 - V_1)$.',
      'Split total work into constant-pressure base (**atmosphere + piston**) $P_1(V_2 - V_1)$ and the upper triangle (**spring**) $\\frac{P_2 - P_1}{2}(V_2 - V_1)$.',
      'For **two-compartment rigid cylinders** ($V_T = V_A + V_B$), enforce $P_A = P_B$ and $W_{A12} = -W_{B12}$.',
    ],
    theory: [
      {
        heading: 'Splitting Work in a Spring-Loaded Piston',
        body: 'Because a linear spring adds pressure strictly proportional to piston displacement ($\\Delta P = k\\Delta V/A_p^2$), the process path on a $P$-$V$ diagram is a **straight sloped line** starting at $(V_1, P_1)$ and ending at $(V_2, P_2)$. The area under it naturally splits into a rectangle and a right triangle.',
        formula: 'W_{12} = \\underbrace{P_1(V_2 - V_1)}_{W_{\\text{atm+piston}}} + \\underbrace{\\frac{P_2 - P_1}{2}(V_2 - V_1)}_{W_{\\text{spring}}}',
        callout: {
          kind: 'tip',
          text: 'Always wrap $(P_1 + P_2)$ in parentheses when typing $\\frac{P_1 + P_2}{2}(V_2 - V_1)$ into a calculator. A missing pair of parentheses caused a well-known error in textbook Example 3.5!',
        },
      },
      {
        heading: 'Two-Compartment Piston-Cylinder Systems',
        body: 'When a rigid tank is split by a frictionless floating piston into sides $A$ and $B$, total volume is fixed ($V_{A1} + V_{B1} = V_{A2} + V_{B2}$), pressures match at every equilibrium state ($P_A = P_B$), and any work done by one side equals the negative of the work done by the other.',
        formula: 'V_T = V_A + V_B = \\text{const}, \\qquad P_A = P_B, \\qquad W_{A12,hs} = -W_{B12,hs}',
      },
    ],
    examples: springCoupledWorkExamples,
  },
  {
    id: 'thermo-nonequilibrium-work-heat',
    branchId: 'thermo-ch3',
    title: 'Non-Equilibrium Work, Heat & Power',
    titleEn: 'Non-Equilibrium Work & Heat',
    totalLectureExamples: nonequilibriumWorkHeatExamples.length,
    generalFormLatex: 'W_{12} = \\int_1^2 P_k\\,dV, \\qquad \\dot{W} = \\frac{\\delta W}{dt}, \\quad \\dot{Q} = \\frac{\\delta Q}{dt}',
    previewExampleLatex: 'W_{12} = P_k(V_2 - V_1)',
    shortHint: 'Pinned pistons, free expansion into vacuum, heat sign convention, energy/power units',
    algorithm: [
      'When equilibrium is lost suddenly (pin pulled, valve opened, membrane burst), **do not** use the gas law curve $\\int P\\,dV$.',
      'Identify the external **opposing pressure $P_k$** acting on the moving boundary (for absolute vacuum, $P_k = 0$).',
      'Apply $W_{12} = P_k(V_2 - V_1)$ when $P_k$ is constant (such as atmosphere + piston weight).',
      'Check **heat sign**: heat **into** system is $Q > 0$ (+); heat **out of** system is $Q < 0$ (−); adiabatic means $Q = 0$.',
    ],
    theory: [
      {
        heading: 'Three Classic Non-Equilibrium Expansion Cases',
        body: 'During a rapid expansion, pressure inside the fluid is not uniform, so internal $P$ is undefined at intermediate states. Work is governed strictly by the **opposing pressure $P_k$** resisting the boundary motion.',
        table: {
          headers: ['Scenario', 'Opposing Pressure $P_k$', 'Work Formula'],
          rows: [
            ['**Free expansion into vacuum**', '$P_k = 0$', '$W_{12} = 0$'],
            ['**Pinned piston released**', '$P_k = P_{\\text{atm}} + mg/A_p$', '$W_{12} = P_k(V_2 - V_1)$'],
            ['**Tank + empty piston-cylinder**', '$P_k = P_2$ (piston lift pressure)', '$W_{12} = P_k(V_2 - V_1)$'],
          ],
        },
      },
      {
        heading: 'Heat ($Q$) and Essential Energy / Power Units',
        body: 'Heat is energy transferred solely because of a **temperature difference** (via conduction, convection, or radiation). Like work, it is a **path function** ($\\delta Q$) and not a stored property of matter.',
        table: {
          headers: ['Energy Conversions', 'Power Conversions'],
          rows: [
            ['$1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$, $\\;1\\text{ kJ} = 1000\\text{ J}$', '$1\\text{ W} = 1\\text{ J/s}$, $\\;1\\text{ kW} = 1\\text{ kJ/s}$'],
            ['$1\\text{ kcal} = 4.1855 \\approx 4.18\\text{ kJ}$', '$1\\text{ kW} = 3600\\text{ kJ/h} = 860\\text{ kcal/h}$'],
            ['$1\\text{ kWh} = 3600\\text{ kJ} = 860\\text{ kcal}$', '$1\\text{ BG (hp)} = 0.736\\text{ kW} = 632\\text{ kcal/h}$'],
          ],
        },
      },
    ],
    examples: nonequilibriumWorkHeatExamples,
  },
  {
    id: 'thermo-ch3-problems',
    branchId: 'thermo-ch3',
    title: 'Chapter 3 Problems & Solutions',
    titleEn: 'Chapter 3 Problems & Solutions',
    totalLectureExamples: ch3ProblemsExamples.length,
    generalFormLatex: 'W_{12} = \\int_1^2 P\\,dV, \\qquad W_{12,\\text{noneq}} = P_k(V_2 - V_1)',
    previewExampleLatex: 'W_{12} = \\frac{P_1 + P_2}{2}(V_2 - V_1)',
    shortHint: '15 end-of-chapter problems: rigid tanks, ideal-gas cycles, stops, springs, pinned pistons, R-134a',
    algorithm: [
      'Classify the boundary type first: **rigid** ($W = 0$), **quasi-equilibrium** ($P = C$, $PV = C$, $PV^n = C$, or linear spring), or **non-equilibrium** ($W = P_k \\Delta V$).',
      'Pin down the **phase** of pure substances (water or R-134a) by comparing $v$ against $v_s$ and $v_b$ before selecting a saturation or superheated table.',
      'For **piston-with-stops** and **spring** problems, check pressure limits carefully to confirm whether the piston actually reaches the stops or stays inside the wet dome.',
      'Cross-check units every time: **$P$ in $\\text{kPa}$**, **$V$ in $\\text{m}^3$**, and **$R$ in $\\text{kJ/(kg}\\cdot\\text{K)}$** yield **$W$ directly in $\\text{kJ}$**.',
    ],
    theory: [
      {
        heading: 'Problem Map & Known Textbook Quirks (3.1–3.15)',
        body: 'All 15 end-of-chapter problems from Part 3 (`3.6`, pp. 102–107) are solved with exact values from Tables E5, E8, and E11. Watch for these printed errata on exam prep.',
        table: {
          headers: ['Problems', 'Core System & Process', 'Watch Out For'],
          rows: [
            ['**3.1–3.2**', 'Rigid tank water heating & cooling', 'P3.1 sketch puts $140^\\circ\\text{C}$ on state 1; final state is compressed liquid'],
            ['**3.3–3.4**', 'Ideal-gas multi-leg paths (Ne, $\\text{N}_2$)', 'Neither path closes back to state 1 ($T_4 = 0.75T_1$ in P3.4)'],
            ['**3.5–3.7**', 'Water multi-leg & piston with lower stops', 'Use $Pv$ interpolation across $200$–$400\\text{ kPa}$ superheated steam'],
            ['**3.8–3.9**', 'Spring+stops (water) & upper stops (air)', 'P3.8 misprints $300^\\circ\\text{C}$ ($8.59\\text{ MPa} > 4\\text{ MPa}$); likely meant $120^\\circ\\text{C}$'],
            ['**3.10–3.13**', 'Polytropic steam, valve+tank, spring Ne', 'P3.11 mixes $300\\text{ K}$/$30^\\circ\\text{C}$; P3.12 over-constrains $V_B$; P3.13 prints "air"'],
            ['**3.14–3.15**', 'Pinned R-134a piston-cylinders', 'P3.14(c) lands inside the wet dome; P3.15 expands to superheated vapor'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'Always test superheated steam and R-134a state points with **$P \\cdot v$ interpolation** rather than raw linear $v$ interpolation when bracketing wide pressure intervals.',
        },
      },
    ],
    examples: ch3ProblemsExamples,
  },
];
