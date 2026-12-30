import type { Topic } from '../../../../../../types/course';
import {
  pressureEquilibriumExamples,
  systemsPropertiesExamples,
  temperatureZerothLawExamples,
} from '../examples/chapter01';
import { ch1ProblemsExamples } from '../examples/chapter01Problems';

export const ch1Topics: Topic[] = [
  {
    id: 'thermo-systems-properties',
    branchId: 'thermo-ch1',
    title: 'Systems, Properties & Units',
    titleEn: 'Systems, Properties & Units',
    totalLectureExamples: systemsPropertiesExamples.length,
    generalFormLatex: 'v = \\frac{V}{m} = \\frac{1}{\\rho}, \\qquad \\oint dB = 0',
    previewExampleLatex: '1\\text{ at} = 98.0665\\text{ kPa}',
    shortHint: 'Closed vs. open systems, intensive/extensive properties, quasi-equilibrium, SI units',
    algorithm: [
      'Draw the **system boundary**: solid line for a **closed system** (fixed mass), dashed control surface for an **open system** (mass crosses boundary).',
      'Classify each quantity as **intensive** (independent of mass, lowercase like $v, u, h, s$, plus $P, T$) or **extensive** (proportional to mass, uppercase like $V, U, H, S$).',
      'Distinguish **state functions** ($dB$, exact differential, $\\oint dB = 0$) from **path functions** ($\\delta Q, \\delta W$, depend on the process path).',
      'Convert every input into consistent **SI units** ($\\text{kg}, \\text{m}, \\text{s}, \\text{N}, \\text{kPa}, \\text{kJ}$) before substituting into formulas.',
    ],
    theory: [
      {
        heading: 'Thermodynamic Systems and Boundaries',
        body: 'Classical thermodynamics takes a **macroscopic** viewpoint: instead of tracking individual molecules, we enclose a chosen region of matter or space and measure bulk properties like pressure, volume, and temperature.\n\nChoosing the right boundary is always step 1 of solving any thermodynamics problem, because energy and mass transfers are counted strictly where they cross that boundary.',
        table: {
          headers: ['System Type', 'Mass Crossing?', 'Energy (Heat / Work)?', 'Boundary Convention'],
          rows: [
            ['**Closed system** (*control mass*)', 'No', 'Yes ($Q$ and $W$)', 'Solid line'],
            ['**Open system** (*control volume*)', 'Yes ($\\dot{m}$)', 'Yes ($\\dot{Q}$ and $\\dot{W}$)', 'Dashed control surface'],
            ['**Adiabatic system**', 'Depends on type', 'Work only ($Q = 0$)', 'Insulated wall'],
            ['**Isolated system**', 'No', 'No ($Q = 0, W = 0$)', 'Completely sealed from surroundings'],
          ],
        },
      },
      {
        heading: 'Intensive vs. Extensive Properties, State & Process',
        body: 'A **property** is any macroscopic characteristic of a system that has a definite value at a given state. If you divide a uniform tank of air in half, temperature $T$ and pressure $P$ stay the same (**intensive**), while mass $m$ and volume $V$ drop by half (**extensive**). Dividing any extensive property by mass yields a **specific property** (always intensive).',
        formula: 'v = \\frac{V}{m}\\;[\\text{m}^3/\\text{kg}], \\qquad \\rho = \\frac{m}{V}\\;[\\text{kg/m}^3], \\qquad \\bar{v} = M v\\;[\\text{m}^3/\\text{kmol}]',
        bullets: [
          '**State & Exact Differential:** Every property satisfies $\\int_1^2 dB = B_2 - B_1$ and $\\oint dB = 0$ around a closed cycle.',
          '**Quasi-equilibrium process:** The system departs from equilibrium only infinitesimally at every instant, so intermediate states are well defined (drawn with **solid lines**).',
          '**Non-equilibrium process:** Rapid or finite jumps (e.g. pulling a pin on a piston) leave intermediate states undefined (drawn with **dashed lines**).',
        ],
      },
      {
        heading: 'Unit Systems and Practical Conversions',
        body: 'This course uses **SI units** ($1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2$, $1\\text{ Pa} = 1\\text{ N/m}^2$), but older engineering tables and gauges also use the technical metric unit **kilopond** ($\\text{kp}$) and technical atmosphere ($\\text{at} = \\text{kp/cm}^2$).',
        formula: '1\\text{ kp} = 9.80665\\text{ N}, \\qquad 1\\text{ bar} = 100\\text{ kPa}, \\qquad 1\\text{ atm} = 101.325\\text{ kPa}',
        callout: {
          kind: 'tip',
          text: 'Always convert liters to cubic meters immediately: $1\\text{ L} = 10^{-3}\\text{ m}^3$ and $1000\\text{ L} = 1\\text{ m}^3$. Notice that $1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ}$, which saves many factor-of-$1000$ mistakes.',
        },
      },
    ],
    examples: systemsPropertiesExamples,
  },
  {
    id: 'thermo-pressure-equilibrium',
    branchId: 'thermo-ch1',
    title: 'Pressure & Mechanical Equilibrium',
    titleEn: 'Pressure & Mechanical Equilibrium',
    totalLectureExamples: pressureEquilibriumExamples.length,
    generalFormLatex: 'P = P_{\\text{atm}} + \\frac{m g}{A_p} + k\\,\\frac{V - V_1}{A_p^2}',
    previewExampleLatex: 'P = P_{\\text{atm}} + P_{\\text{ef}}',
    shortHint: 'Absolute vs. gauge/vacuum pressure, U-tube manometers, pistons, and linear springs',
    algorithm: [
      'Convert any **gauge** ($P_{\\text{ef}}$ / $\\text{atu}$) or **vacuum** ($P_v$) reading into **absolute pressure** before using any thermodynamic law or property table.',
      'For **hydrostatic columns** (manometers), compute $\\Delta P = \\rho g \\Delta z$ in $\\text{Pa}$ and divide by $1000$ for $\\text{kPa}$.',
      'For **piston-cylinder devices**, draw a free-body diagram of the piston and balance upward vs. downward forces divided by piston area $A_p$.',
      'If a **linear spring** of stiffness $k$ compresses by $x = (V_2 - V_1)/A_p$, add the spring pressure term $P_y = k(V_2 - V_1)/A_p^2$.',
    ],
    theory: [
      {
        heading: 'Absolute, Gauge, and Vacuum Pressure',
        body: 'Pressure is the normal force exerted per unit area ($P = F_n/A$). Most real-world pressure gauges read zero in open air, meaning they report **gauge (effective) pressure** relative to the local atmosphere rather than true zero pressure (**absolute vacuum**).\n\nThermodynamic tables and the ideal gas law **always** require **absolute pressure**.',
        formula: 'P = P_{\\text{atm}} + P_{\\text{ef}}, \\qquad P = P_{\\text{atm}} - P_v\\;(\\text{vacuum})',
        table: {
          headers: ['Unit / Abbreviation', 'Equivalent in SI', 'Meaning'],
          rows: [
            ['$1\\text{ atm}$', '$101.325\\text{ kPa} = 760\\text{ mmHgS}$', 'Standard atmospheric pressure'],
            ['$1\\text{ bar}$', '$100\\text{ kPa} = 10^5\\text{ Pa}$', 'Common industrial pressure unit'],
            ['$1\\text{ at}$ ($\\text{ata}$)', '$98.0665\\text{ kPa} = 10\\text{ mSS}$', 'Absolute technical atmosphere ($\\text{kp/cm}^2$)'],
            ['$\\text{atu}$', '$P_{\\text{ef}}$ in $\\text{kp/cm}^2$', 'Gauge technical atmosphere (add $P_{\\text{atm}}$!)'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'Never substitute a gauge reading (like $10\\text{ atu}$) or a vacuum reading (like $90\\text{ kPa}$ vacuum) directly into $PV = mRT$ or steam tables without converting to absolute pressure first.',
        },
      },
      {
        heading: 'Hydrostatic Pressure and Manometers',
        body: 'Inside a static fluid of constant density $\\rho$, pressure increases linearly with depth $\\Delta z$. Two points at the **same elevation** inside the same continuous liquid column share the exact same pressure.',
        formula: '\\Delta P = \\int_{z_1}^{z_2} \\rho g\\,dz \\xrightarrow{\\rho = \\text{const}} \\Delta P = \\rho g \\Delta z',
        bullets: [
          'If the open-end fluid column is **higher** than the tank side, tank pressure is **above** $P_{\\text{atm}}$ ($P = P_{\\text{atm}} + \\rho g h$).',
          'Water ($\\rho \\approx 1000\\text{ kg/m}^3$) produces much taller columns than mercury ($\\rho \\approx 13600\\text{ kg/m}^3$) for the same pressure difference.',
        ],
      },
      {
        heading: 'Piston-Cylinder and Spring Mechanical Equilibrium',
        body: 'When a frictionless, leak-tight piston sits at rest, the internal gas pressure balances the outside atmospheric pressure, the piston (plus weights) weight pressure $P_p = mg/A_p$, and any spring force pressing on the piston.',
        formula: 'P_1 = P_{\\text{atm}} + \\frac{m g}{A_p} + P_{y1}, \\qquad P_2 = P_{\\text{atm}} + \\frac{m g}{A_p} + k\\,\\frac{V_2 - V_1}{A_p^2}',
        bullets: [
          'With **no spring** (free piston), the gas pressure stays constant ($P = \\text{const}$) as heat is added and the piston rises.',
          'With a **linear spring** initially touching with zero force ($P_{y1} = 0$), pressure rises linearly with volume $V$ as the spring compresses.',
        ],
      },
    ],
    examples: pressureEquilibriumExamples,
  },
  {
    id: 'thermo-temperature-zeroth-law',
    branchId: 'thermo-ch1',
    title: 'Temperature & the Zeroth Law',
    titleEn: 'Temperature & Zeroth Law',
    totalLectureExamples: temperatureZerothLawExamples.length,
    generalFormLatex: 'T(\\text{K}) = T(^\\circ\\text{C}) + 273.15',
    previewExampleLatex: 'T(^\\circ\\text{C}) = \\frac{5}{9}\\bigl(T(^\\circ\\text{F}) - 32\\bigr)',
    shortHint: 'Thermal equilibrium, Zeroth Law, Kelvin/Celsius/Fahrenheit/Rankine conversions',
    algorithm: [
      'Recognize that the **Zeroth Law** defines temperature via transitivity of thermal equilibrium ($T_A = T_C$ and $T_B = T_C \\implies T_A = T_B$).',
      'Always convert temperatures to an **absolute scale** (**Kelvin** in SI, **Rankine** in English units) whenever $T$ stands alone in a ratio or formula ($PV = mRT$, Carnot $\\eta_C$, $Q/T$).',
      'For **temperature differences** $\\Delta T$, remember that $1\\text{ K} = 1^\\circ\\text{C}$ and $1^\\circ\\text{R} = 1^\\circ\\text{F}$.',
    ],
    theory: [
      {
        heading: 'Thermal Equilibrium and the Zeroth Law',
        body: 'When two bodies at different temperatures are brought into thermal contact, heat flows until both reach the same temperature — **thermal equilibrium**. Temperature is the intensive potential that governs the direction of heat transfer.\n\nThe **Zeroth Law of Thermodynamics** states: if body $A$ is in thermal equilibrium with body $C$, and body $B$ is also in thermal equilibrium with body $C$, then $A$ and $B$ are in thermal equilibrium with each other. Practically, body $C$ acts as a **thermometer**.',
      },
      {
        heading: 'Relative vs. Absolute Temperature Scales',
        body: 'Celsius ($^\\circ\\text{C}$) and Fahrenheit ($^\\circ\\text{F}$) assign arbitrary zero points, which makes ratios like $T_2/T_1$ meaningless. Thermodynamics defines **absolute zero** ($0\\text{ K} = 0^\\circ\\text{R}$), yielding the Kelvin and Rankine scales.',
        formula: 'T(\\text{K}) = T(^\\circ\\text{C}) + 273.15, \\qquad T(^\\circ\\text{R}) = T(^\\circ\\text{F}) + 459.67, \\qquad T(^\\circ\\text{R}) = 1.8\\,T(\\text{K})',
        table: {
          headers: ['Reference Point', 'Celsius', 'Kelvin', 'Fahrenheit', 'Rankine'],
          rows: [
            ['Boiling point of water ($1\\text{ atm}$)', '$100^\\circ\\text{C}$', '$373.15\\text{ K}$', '$212^\\circ\\text{F}$', '$671.67^\\circ\\text{R}$'],
            ['Freezing point of water ($1\\text{ atm}$)', '$0^\\circ\\text{C}$', '$273.15\\text{ K}$', '$32^\\circ\\text{F}$', '$491.67^\\circ\\text{R}$'],
            ['Absolute zero', '$-273.15^\\circ\\text{C}$', '$0\\text{ K}$', '$-459.67^\\circ\\text{F}$', '$0^\\circ\\text{R}$'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'Writing $\\Delta T = T_2 - T_1$ in $^\\circ\\text{C}$ gives the same number as in $\\text{K}$. Writing $T_2/T_1$ or $PV/RT$ in $^\\circ\\text{C}$ is always wrong — you must use $\\text{K}$.',
        },
      },
    ],
    examples: temperatureZerothLawExamples,
  },
  {
    id: 'thermo-ch1-problems',
    branchId: 'thermo-ch1',
    title: 'Chapter 1 Problems & Solutions',
    titleEn: 'Chapter 1 Problems & Solutions',
    totalLectureExamples: ch1ProblemsExamples.length,
    generalFormLatex: 'P = P_{\\text{atm}} + \\frac{m g}{A_p} + k\\,\\frac{V - V_1}{A_p^2}, \\qquad T(\\text{K}) = T(^\\circ\\text{C}) + 273.15',
    previewExampleLatex: 'P = P_{\\text{atm}} + \\rho g h',
    shortHint: '13 end-of-chapter problems: definitions, density, manometers, pistons, springs, temperature scales',
    algorithm: [
      'Convert all inputs into consistent **SI units** first ($1\\text{ L} = 10^{-3}\\text{ m}^3$, $1\\text{ ton} = 1000\\text{ kg}$, $1\\text{ at} = 98.0665\\text{ kPa}$, $1\\text{ bar} = 100\\text{ kPa}$).',
      'Always convert **gauge** ($P_{\\text{ef}}$, $\\text{atu}$) or **vacuum** ($P_v$) readings to **absolute pressure** ($P = P_{\\text{atm}} + P_{\\text{ef}} = P_{\\text{atm}} - P_v$).',
      'Draw a **free-body diagram** for pistons and manometers; verify sign direction (upright adds $mg/A_p$, inverted subtracts $mg/A_p$, horizontal ignores weight).',
      'Check **physical sanity** (absolute pressure $P > 0$, diagram vs. written statement) and use exact offsets ($273.15$ and $459.67$) for temperature conversions.',
    ],
    theory: [
      {
        heading: 'Chapter 1 Problem-Solving Checklist',
        body: 'The 13 end-of-chapter problems cover terminology (Q1–Q2), basic fluid properties (Q3–Q4), pressure conversions and manometers (Q5–Q8), mechanical equilibrium of pistons and springs (Q9–Q12), and temperature scales (Q13).',
        table: {
          headers: ['Problem Group', 'Core Equation', 'Common Pitfall'],
          rows: [
            ['**Properties** (Q3–Q4)', '$\\rho = m/V,\\quad v = 1/\\rho$', 'Forgetting $1000\\text{ L} = 1\\text{ m}^3$ or $1\\text{ ton} = 1000\\text{ kg}$'],
            ['**Gauge & Vacuum** (Q5–Q6)', '$P = P_{\\text{atm}} + P_{\\text{ef}} = P_{\\text{atm}} - P_v$', 'Confusing $\\text{atu}$ (gauge) with $\\text{ata}$ (absolute)'],
            ['**Manometers** (Q7–Q8)', '$P_{\\text{ef}} = \\rho g h$', 'Using $\\text{cm}$ instead of $\\text{m}$, or forgetting $\\div 1000$ for $\\text{kPa}$'],
            ['**Pistons & Springs** (Q9–Q12)', '$P = P_{\\text{atm}} \\pm mg/A_p + k\\Delta V/A_p^2$', 'Wrong sign on inverted piston or misprinted area/diagram'],
            ['**Temperature** (Q13)', '$T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$', 'Using rounded $+460$ instead of $+459.67$ for Rankine'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'For quick unit checks, remember $1\\text{ kPa}\\cdot\\text{m}^2 = 1\\text{ kN}$ (force balance) and $1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ}$ (energy).',
        },
      },
    ],
    examples: ch1ProblemsExamples,
  },
];
