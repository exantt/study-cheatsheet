import type { Topic } from '../../../../../../types/course';
import {
  idealGasProcessesExamples,
  propertyTablesQualityExamples,
  pureSubstancePhasesExamples,
  realGasesCompressibilityExamples,
} from '../examples/chapter02';
import { ch2ProblemsExamples } from '../examples/chapter02Problems';

export const ch2Topics: Topic[] = [
  {
    id: 'thermo-pure-substance-phases',
    branchId: 'thermo-ch2',
    title: 'Pure Substances & Phase Diagrams',
    titleEn: 'Pure Substances & Phases',
    totalLectureExamples: pureSubstancePhasesExamples.length,
    generalFormLatex: 'T < T_d\\;(\\text{liq}), \\quad T = T_d\\;(\\text{wet}), \\quad T > T_d\\;(\\text{sup})',
    previewExampleLatex: 'P = 150\\text{ kPa},\\;T = 120^\\circ\\text{C}',
    shortHint: 'Pure substance, T-v / P-v / P-T diagrams, critical & triple points, phase identification',
    algorithm: [
      'Confirm the substance has uniform, fixed chemical composition across all phases (e.g. liquid water + steam is pure; liquid + gaseous air is not).',
      'Given **$(P, T)$**: look up $T_d$ at $P$ (or $P_d$ at $T$). If $T < T_d$ (**compressed liquid**); $T = T_d$ (**saturated/wet mixture**); $T > T_d$ (**superheated vapor**).',
      'Given **$(P, v)$** or **$(T, v)$**: look up $v_s$ and $v_b$. Compare $v$ against $v_s$ and $v_b$ to fix the region.',
      'If $P > P_k$ (critical pressure), no distinct boiling occurs — compare $T$ with $T_k$ instead.',
    ],
    theory: [
      {
        heading: 'What Counts as a Pure Substance?',
        body: 'A **pure substance** has a fixed, homogeneous chemical composition throughout. Water (solid, liquid, vapor, or any mixture of them), nitrogen, helium, and $\\text{CO}_2$ are pure substances. Uniform gaseous air can be treated as a pure substance, **but** a mixture of liquid air and gaseous air is **not**, because nitrogen and oxygen condense at different temperatures.',
      },
      {
        heading: 'Five States Along Constant-Pressure Heating',
        body: 'As liquid water is heated at constant pressure (e.g. $1\\text{ atm}$), temperature climbs to the **saturation temperature** $T_d = 100^\\circ\\text{C}$, stays constant while boiling absorbs latent heat ($2257.1\\text{ kJ/kg}$ for water at $1\\text{ atm}$), and climbs again once only vapor remains.',
        table: {
          headers: ['Phase Region', 'Given $(P, T)$ Test', 'Given $(P, v)$ or $(T, v)$ Test'],
          rows: [
            ['**Compressed (subcooled) liquid**', '$T < T_{d@P}$ or $P > P_{d@T}$', '$v < v_s$'],
            ['**Saturated liquid ($x = 0$)**', '$T = T_{d@P}$ (onset of boiling)', '$v = v_s$'],
            ['**Wet vapor / mixture ($0 < x < 1$)**', '$T = T_{d@P}$ (needs $x$ to fix state)', '$v_s < v < v_b$'],
            ['**Saturated vapor ($x = 1$)**', '$T = T_{d@P}$ (last drop evaporates)', '$v = v_b$'],
            ['**Superheated vapor**', '$T > T_{d@P}$ or $P < P_{d@T}$', '$v > v_b$'],
          ],
        },
      },
      {
        heading: 'Critical Point and Triple Point',
        body: 'On $T$-$v$ and $P$-$v$ diagrams, the saturated liquid line ($x=0$) and saturated vapor line ($x=1$) meet at the **critical point** ($K$). Above $P_k$, liquid and vapor are indistinguishable. All three phases coexist along the **triple line** (a single point on the $P$-$T$ diagram).',
        bullets: [
          '**Water critical point:** $T_k = 374.14^\\circ\\text{C}$, $P_k = 22.09\\text{ MPa}$, $v_k = 0.003155\\text{ m}^3/\\text{kg}$.',
          '**Water triple point:** $T_{\\text{tr}} = 0.01^\\circ\\text{C}$ ($273.16\\text{ K}$), $P_{\\text{tr}} = 0.6113\\text{ kPa}$.',
        ],
      },
    ],
    examples: pureSubstancePhasesExamples,
  },
  {
    id: 'thermo-property-tables-quality',
    branchId: 'thermo-ch2',
    title: 'Property Tables, Quality & Interpolation',
    titleEn: 'Property Tables & Quality',
    totalLectureExamples: propertyTablesQualityExamples.length,
    generalFormLatex: 'y = y_s + x(y_b - y_s), \\qquad x = \\frac{m_b}{m_s + m_b}',
    previewExampleLatex: '\\frac{T - T_1}{T_2 - T_1} = \\frac{v - v_1}{v_2 - v_1}',
    shortHint: 'Turkish table subscripts (s, b, sb), quality x, linear interpolation, compressed liquid rule',
    algorithm: [
      'Identify the correct table: **Saturated ($T$ or $P$ table)**, **Superheated Vapor**, or **Compressed Liquid**.',
      'In the **wet vapor region**, compute quality $x = (v - v_s)/(v_b - v_s)$ (or from $u, h, s$) and apply $y = y_s + x(y_b - y_s)$ to find the remaining properties.',
      'If a required $T$ or $P$ lies between two tabulated rows, apply **linear interpolation**: $y = y_1 + \\frac{x - x_1}{x_2 - x_1}(y_2 - y_1)$.',
      'If no compressed liquid table is available, approximate $v \\approx v_{s@T}$, $u \\approx u_{s@T}$, and $h \\approx h_{s@T} + v_{s@T}(P - P_{d@T})$.',
    ],
    theory: [
      {
        heading: 'Table Subscript Notation (Turkish vs. English)',
        body: 'Knowing how the subscripts map between Turkish (*Mühendisler İçin Termodinamiğin Esasları*) and English (*Cengel*) tables prevents costly lookup errors during exams.',
        table: {
          headers: ['Turkish Subscript', 'English Equivalent', 'Meaning'],
          rows: [
            ['$s$ (*sivi*)', '$f$', 'Saturated liquid ($x = 0$)'],
            ['$b$ (*buhar*)', '$g$', 'Saturated vapor ($x = 1$)'],
            ['$sb$', '$fg$', 'Difference: vapor minus liquid (e.g. $h_{sb} = h_b - h_s$)'],
            ['$d$ (*doyma*)', '$\\text{sat}$', 'Saturation value ($T_d, P_d$)'],
            ['$k$ (*kritik*)', '$\\text{cr}$', 'Critical point property ($P_k, T_k, v_k$)'],
          ],
        },
      },
      {
        heading: 'Quality (Dryness Fraction) in the Wet Vapor Region',
        body: 'Inside the vapor dome, temperature and pressure are **dependent** ($T = T_d(P)$), so knowing both $P$ and $T$ does not fix the state! You need a second independent property such as **quality** $x$ — the mass fraction of vapor in the mixture ($0 \\le x \\le 1$).',
        formula: 'x = \\frac{m_b}{m_s + m_b}, \\qquad v = v_s + x(v_b - v_s), \\qquad h = h_s + x h_{sb}, \\qquad u = u_s + x u_{sb}, \\qquad s = s_s + x s_{sb}',
        callout: {
          kind: 'tip',
          text: 'Always sanity-check your result after interpolating or applying quality: in the wet region, $v_s \\le v \\le v_b$ and $0 \\le x \\le 1$; when interpolating, the result must sit strictly between $y_1$ and $y_2$.',
        },
      },
      {
        heading: 'Enthalpy and Compressed Liquid Approximation',
        body: 'Property tables tabulate specific enthalpy $h = u + Pv$ directly. Whenever you need internal energy $u$ for a closed-system First Law balance, compute $u = h - Pv$ (keeping $P$ in $\\text{kPa}$ and $v$ in $\\text{m}^3/\\text{kg}$ so $Pv$ is in $\\text{kJ/kg}$).',
        formula: 'h = u + Pv, \\qquad u = h - Pv, \\qquad h_{\\text{comp}} \\approx h_{s@T} + v_{s@T}(P - P_{d@T})',
      },
    ],
    examples: propertyTablesQualityExamples,
  },
  {
    id: 'thermo-ideal-gas-processes',
    branchId: 'thermo-ch2',
    title: 'Ideal Gas Law & Polytropic Relations',
    titleEn: 'Ideal Gas Processes',
    totalLectureExamples: idealGasProcessesExamples.length,
    generalFormLatex: 'PV = mRT, \\qquad PV^n = \\text{const}',
    previewExampleLatex: '\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{n-1}{n}}',
    shortHint: 'Ideal gas equation, universal R, isochoric/isobaric/isothermal/polytropic laws',
    algorithm: [
      'Confirm the gas is far from condensation (low $P$ or high $T > 2T_k$) so the ideal gas model is valid.',
      'Convert **$P$ to absolute $\\text{kPa}$**, **$V$ to $\\text{m}^3$**, and **$T$ to Kelvin**; look up $R = \\bar{R}/M$ for the specific gas (air: $0.287$, $\\text{N}_2$: $0.2968$, $\\text{Ar}$: $0.20813\\text{ kJ/(kg}\\cdot\\text{K)}$).',
      'Compute mass $m = P_1 V_1/(R T_1)$ once at a fully known state; for a closed system $m$ stays constant.',
      'Apply the matching process law (isochoric, isobaric, isothermal, or polytropic $PV^n = \\text{const}$) to link states 1 and 2.',
    ],
    theory: [
      {
        heading: 'The Ideal Gas Equation of State',
        body: 'At low pressures and/or high temperatures relative to the critical point, molecules are far apart and intermolecular forces become negligible. Any gas then obeys the simple **ideal gas equation of state**.',
        formula: 'Pv = RT, \\qquad PV = mRT, \\qquad P\\bar{v} = \\bar{R}T, \\qquad R = \\frac{\\bar{R}}{M}',
        bullets: [
          'Universal gas constant: $\\bar{R} = 8.3144\\text{ kJ/(kmol}\\cdot\\text{K)}$.',
          'Common specific gas constants ($\\text{kJ/(kg}\\cdot\\text{K)}$): Air $0.287$, $\\text{N}_2$ $0.2968$, $\\text{CO}$ $0.29693$, $\\text{Ar}$ $0.20813$.',
          'Unit check: $[\\text{kPa}]\\cdot[\\text{m}^3] = [\\text{kg}]\\cdot[\\text{kJ/(kg}\\cdot\\text{K)}]\\cdot[\\text{K}] = [\\text{kJ}]$.',
        ],
      },
      {
        heading: 'Summary of Quasi-Equilibrium Ideal Gas Processes',
        body: 'Combining $P_1 V_1/T_1 = P_2 V_2/T_2$ with each special constraint produces the four classic ideal-gas state relations.',
        table: {
          headers: ['Process', 'Exponent $n$', 'Constraint', '$P$-$V$-$T$ Relation'],
          rows: [
            ['Isobaric ($P = C$)', '$n = 0$', '$P_2 = P_1$', '$\\frac{V_2}{V_1} = \\frac{T_2}{T_1}$'],
            ['Isothermal ($T = C$)', '$n = 1$', '$T_2 = T_1$', '$P_1 V_1 = P_2 V_2$'],
            ['Isentropic (rev. adia.)', '$n = k$', '$s_2 = s_1$', '$\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}} = \\left(\\frac{V_1}{V_2}\\right)^{k-1}$'],
            ['Polytropic', '$n$', '$PV^n = C$', '$\\frac{P_2}{P_1} = \\left(\\frac{V_1}{V_2}\\right)^n, \\; \\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{n-1}{n}}$'],
            ['Isochoric ($V = C$)', '$n = \\pm\\infty$', '$V_2 = V_1$', '$\\frac{P_2}{P_1} = \\frac{T_2}{T_1}$'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'Do not assume $PV = \\text{const}$ means $T = \\text{const}$ for steam or refrigerants! That equivalence holds **only** for ideal gases.',
        },
      },
    ],
    examples: idealGasProcessesExamples,
  },
  {
    id: 'thermo-real-gases-compressibility',
    branchId: 'thermo-ch2',
    title: 'Real Gases & Compressibility Factor',
    titleEn: 'Compressibility Factor z',
    totalLectureExamples: realGasesCompressibilityExamples.length,
    generalFormLatex: 'z = \\frac{Pv}{RT}, \\qquad P_i = \\frac{P}{P_k}, \\quad T_i = \\frac{T}{T_k}',
    previewExampleLatex: 'v = z\\,\\frac{RT}{P}',
    shortHint: 'Deviation from ideal gas, reduced properties, Nelson-Obert chart, van der Waals EOS',
    algorithm: [
      'Check if the gas is close to its critical point or saturation dome (where ideal gas error can exceed $10\\text{–}50\\%$).',
      'Look up the critical properties $P_k$ and $T_k$ (in **Kelvin**!) for the substance.',
      'Compute reduced pressure $P_i = P/P_k$ and reduced temperature $T_i = T/T_k$.',
      'Read the **compressibility factor $z$** from the generalized chart and calculate $v = z RT/P$.',
    ],
    theory: [
      {
        heading: 'Measuring Non-Ideality with $z$',
        body: 'The **compressibility factor** $z$ compares the real specific volume of a gas to the value predicted by the ideal gas equation at the same $P$ and $T$. For an ideal gas, $z = 1$ identically; the farther $z$ sits from $1$, the stronger the intermolecular forces and molecular-volume effects.',
        formula: 'z = \\frac{v_{\\text{real}}}{v_{\\text{ideal}}} = \\frac{Pv}{RT}',
        bullets: [
          'Gases behave almost ideally ($z \\approx 1$) when **$P$ is very low** ($P \\ll P_k$) or when **$T > 2T_k$** and $P < 5P_k$.',
          'Near the critical point, ideal-gas errors for water vapor can reach nearly $290\\%$.',
        ],
      },
      {
        heading: 'Principle of Corresponding States',
        body: 'When pressure and temperature are normalized by the critical constants, all gases behave similarly — they share approximately the same $z$ at the same **reduced coordinates** $(P_i, T_i)$. This lets a single **generalized compressibility chart** (Nelson-Obert) estimate real-gas volumes within about $5\\%$ for most gases.',
        formula: 'P_i = \\frac{P}{P_k}, \\qquad T_i = \\frac{T}{T_k}, \\qquad v_i = \\frac{v}{v_k}',
      },
      {
        heading: 'Classical Real-Gas Equations of State',
        body: 'For analytical work or software tables, more accurate equations add empirical constants representing molecular attraction and finite molecular volume.',
        table: {
          headers: ['Equation of State', 'Form / Key Constants'],
          rows: [
            ['**Van der Waals** (2 constants)', '$\\left(P + \\frac{a}{v^2}\\right)(v - b) = RT$, $\\;a = \\frac{27}{64}\\frac{R^2 T_k^2}{P_k}$, $\\;b = \\frac{RT_k}{8P_k}$'],
            ['**Redlich-Kwong** (2 constants)', '$P = \\frac{RT}{v-b} - \\frac{a}{T^{1/2}v(v+b)}$'],
            ['**Beattie-Bridgeman** (5 constants)', 'Uses $A_0, a, B_0, b, c$ for moderate densities'],
            ['**Benedict-Webb-Rubin** (8 constants)', 'High-precision equation with $e^{-\\gamma/v^2}$ term'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'Always use **absolute Kelvin** when computing reduced temperature $T_i = T/T_k$, and match the units of $P$ and $P_k$ (both in $\\text{MPa}$ or both in $\\text{kPa}$).',
        },
      },
    ],
    examples: realGasesCompressibilityExamples,
  },
  {
    id: 'thermo-ch2-problems',
    branchId: 'thermo-ch2',
    title: 'Chapter 2 Problems & Solutions',
    titleEn: 'Chapter 2 Problems',
    totalLectureExamples: ch2ProblemsExamples.length,
    generalFormLatex: 'y = y_s + x(y_b - y_s), \\qquad PV = mRT, \\qquad PV^n = C',
    previewExampleLatex: 'x = \\frac{v - v_s}{v_b - v_s}, \\qquad z = \\frac{Pv}{RT}',
    shortHint: '21 end-of-chapter problems: property tables, interpolation, rigid tanks, ideal & polytropic piston-cylinders',
    algorithm: [
      'Identify the substance and fix the **phase region** first by comparing given $(P, T)$ to $(P_d, T_d)$ or $(P, v)$ to $(v_s, v_b)$.',
      'Read exact rows from the matching saturated or superheated table; apply **linear interpolation** whenever $P$ or $T$ falls between rows.',
      'For **rigid tanks**, specific volume $v = V/m$ stays constant; compare $v$ with $v_k$ to predict the single-phase outcome upon heating.',
      'For **piston-cylinders with stops**, split into constant-$P$ motion until hitting the stops, then constant-$V$ heating or cooling.',
    ],
    theory: [
      {
        heading: 'Scope of Chapter 2 End-of-Chapter Problems',
        body: 'These **21 worked problems** (Part 2, Section 2.10, pp. 67–72) drill every property-evaluation workflow covered in Chapter 2, with direct links to the referenced property table rows.',
        bullets: [
          '**Problems 2.1–2.7:** Multi-substance table completion and phase determination (water, ammonia, R-12, R-134a, $\\text{N}_2$, $\\text{CO}_2$).',
          '**Problems 2.8–2.16:** Wet-mixture quality, $P$-$T$ fusion slope, ideal-gas error checks, rigid tanks, boiling under a weighted lid, and critical-volume reasoning.',
          '**Problems 2.17–2.21:** Closed-system ideal gas processes (isobaric, isothermal $PV=C$, polytropic $PV^n=C$) and two-stage piston-cylinder processes with stops.',
        ],
      },
      {
        heading: 'Exam-Safe Table Lookup Checklist',
        body: 'Most mistakes in property-table problems come from unit mismatches or skipping the phase test.',
        table: {
          headers: ['Check', 'Rule of Thumb'],
          rows: [
            ['Pressure units', 'Match $\\text{kPa}$ vs. $\\text{MPa}$ ($1\\text{ MPa} = 1000\\text{ kPa} = 10\\text{ bar}$).'],
            ['Liquid specific volume', 'Tables list $v_s \\times 1000$; divide by $1000$ before using $v$ or $Pv$!'],
            ['Internal energy sanity check', 'Verify $u = h - Pv$ (with $P$ in $\\text{kPa}$, $v$ in $\\text{m}^3/\\text{kg}$).'],
            ['Compressed liquid', 'If no table row exists, use $v \\approx v_{s@T}$ and $h \\approx h_{s@T} + v_{s@T}(P - P_{d@T})$.'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'Click **Show Tables** on any problem below to view the exact highlighted table rows used for direct lookup or linear interpolation.',
        },
      },
    ],
    examples: ch2ProblemsExamples,
  },
];
