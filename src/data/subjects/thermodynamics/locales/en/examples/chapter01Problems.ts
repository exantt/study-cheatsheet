import type { WorkedExample } from '../../../../../../types/course';

export const ch1ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-1-p1',
    source: 'Part 1, Q1 (pp. 22–23)',
    problem: 'Complete all 21 fill-in-the-blank statements (a)–(u) covering fundamental thermodynamic definitions: systems, boundaries, states, processes, cycles, specific properties, and pressure terminology.',
    problemMath: '\\text{(a)--(u): systems, boundaries, states, processes, properties \\& pressure}',
    steps: [
      {
        title: 'Parts (a)–(e): Systems, surroundings, and boundaries',
        explanation:
          '**(a)** **Closed system** (*control mass*): a fixed amount of matter selected for analysis; no mass crosses its boundary. ' +
          '**(b)** **Surroundings** (with the adjacent region that interacts directly called the **immediate surroundings**): the mass or region outside the system. ' +
          '**(c)** **Boundary**: the real or imaginary surface separating the system from its surroundings. ' +
          '**(d)** **Control volume** (*open system*): a chosen region in space through which both mass and energy may cross. ' +
          '**(e)** **Control surface**: the real or imaginary boundary enclosing a control volume.',
      },
      {
        title: 'Parts (f)–(i): Boundary conventions, mass, and special systems',
        explanation:
          '**(f)** **Solid lines** represent a closed-system boundary, while **dashed lines** represent a control surface (open system). ' +
          '**(g)** **Mass** (**fixed mass**) cannot cross the boundary of a closed system; only energy (heat or work) may cross. ' +
          '**(h)** **Adiabatic system**: a thermally insulated system across whose boundary no heat flows ($Q = 0$), although work transfer is allowed. ' +
          '**(i)** **Isolated system**: a system that exchanges neither mass nor energy (heat or work) with its surroundings ($Q = 0, W = 0$).',
      },
      {
        title: 'Parts (j)–(n): State, process, and equilibrium',
        explanation:
          '**(j)** **State** and **properties**: the condition of a system at a given instant, completely described by its macroscopic **properties**. ' +
          '**(k)** **Process**: any transformation a system undergoes from one equilibrium state to another. ' +
          '**(l)** **Initial state**, **final state**, and **intermediate states**: the starting point, end point, and continuous sequence of states along a process path. ' +
          '**(m)** **Quasi-equilibrium** (*quasi-static*) process: proceeds slowly enough that the system stays infinitesimally close to equilibrium at every instant (drawn with a solid line). ' +
          '**(n)** **Non-equilibrium** process: involves rapid or finite departures from equilibrium, leaving intermediate states undefined (drawn with a dashed line).',
      },
      {
        title: 'Parts (o)–(r): Cycle, specific volume, density, and pressure',
        explanation:
          '**(o)** **Cycle**: a sequence of processes that brings the system back to its initial state ($\\oint dB = 0$ for any property $B$). ' +
          '**(p)** **Specific volume** ($v = V/m$): total volume per unit mass, an intensive property measured in $\\text{m}^3/\\text{kg}$. ' +
          '**(q)** **Density** ($\\rho = m/V = 1/v$): mass per unit volume, measured in $\\text{kg/m}^3$. ' +
          '**(r)** **Pressure** ($P = F_n/A$): normal force exerted by a fluid per unit area; its SI unit is the **pascal** ($1\\text{ Pa} = 1\\text{ N/m}^2$).',
      },
      {
        title: 'Parts (s)–(u): Gauge, absolute, vacuum, and hydrostatic pressure',
        explanation:
          '**(s)** **Gauge** (*effective*) **pressure** ($P_{\\text{ef}}$) is read relative to local atmospheric pressure, so **absolute pressure** equals atmospheric plus gauge pressure ($P = P_{\\text{atm}} + P_{\\text{ef}}$). ' +
          '**(t)** **Vacuum pressure** ($P_v = P_{\\text{atm}} - P$) measures pressure below local atmospheric pressure (corresponding to negative gauge pressure). ' +
          '**(u)** **Hydrostatic pressure** ($\\Delta P = \\rho g h$) is the pressure difference produced by a static fluid column of density $\\rho$ and vertical height $h$.',
        math: 'v = \\frac{V}{m} = \\frac{1}{\\rho}, \\qquad P = P_{\\text{atm}} + P_{\\text{ef}} = P_{\\text{atm}} - P_v, \\qquad \\Delta P = \\rho g h',
      },
    ],
    answerMath: '\\text{All 21 blanks (a)--(u) answered across 5 conceptual groups}',
    note: 'Blank items (a)–(u) are organized thematically to cover every key term in the Chapter 1 terminology review.',
  },
  {
    id: 'td-1-p2',
    source: 'Part 1, Q2 (p. 23)',
    problem: 'State and explain the Zeroth Law of Thermodynamics and its practical role in temperature measurement.',
    problemMath: '(A \\text{ eq. } C) \\;\\text{ and }\\; (B \\text{ eq. } C) \\implies (A \\text{ eq. } B)',
    steps: [
      {
        title: 'Define thermal equilibrium',
        explanation: 'Two bodies placed in thermal contact reach **thermal equilibrium** when heat stops flowing between them and their observed properties no longer change. At this point, both bodies share the same temperature.',
      },
      {
        title: 'State the Zeroth Law (transitivity)',
        explanation: 'If body $A$ is in thermal equilibrium with a third body $C$, and body $B$ is also in thermal equilibrium with body $C$, then bodies $A$ and $B$ are in thermal equilibrium with each other — even if they are never brought into direct contact.',
        math: 'T_A = T_C \\quad \\text{and} \\quad T_B = T_C \\implies T_A = T_B',
      },
      {
        title: 'Explain the thermometer principle',
        explanation: 'Body $C$ acts as a **thermometer**. By calibrating a measurable thermometric property of $C$ (such as mercury column height or electrical resistance) against fixed reference points, we can compare the temperatures of $A$ and $B$ without touching them together. The law is called the *Zeroth* Law because it logically precedes the First and Second Laws, though it was formulated later.',
      },
    ],
    answerMath: 'T_A = T_C,\\; T_B = T_C \\implies T_A = T_B',
  },
  {
    id: 'td-1-p3',
    source: 'Part 1, Q3 (p. 23)',
    problem: 'A tank with a volume of $2000\\text{ L}$ holds $500\\text{ kg}$ of a fluid. Find the fluid density $\\rho$ and specific volume $v$.',
    problemMath: 'V = 2000\\text{ L}, \\qquad m = 500\\text{ kg}, \\qquad \\rho = ?, \\quad v = ?',
    steps: [
      {
        title: 'Convert volume to cubic meters',
        explanation: 'Use $1\\text{ L} = 10^{-3}\\text{ m}^3$ to express $V$ in base SI units.',
        math: 'V = 2000\\text{ L} = 2000 \\times 10^{-3}\\text{ m}^3 = 2\\text{ m}^3',
      },
      {
        title: 'Calculate density',
        explanation: 'Divide total mass by total volume.',
        math: '\\rho = \\frac{m}{V} = \\frac{500\\text{ kg}}{2\\text{ m}^3} = 250\\text{ kg/m}^3',
      },
      {
        title: 'Calculate specific volume',
        explanation: 'Take the reciprocal of density (or divide volume by mass).',
        math: 'v = \\frac{1}{\\rho} = \\frac{V}{m} = \\frac{2\\text{ m}^3}{500\\text{ kg}} = 0.004\\text{ m}^3/\\text{kg}',
      },
    ],
    answerMath: '\\rho = 250\\text{ kg/m}^3, \\qquad v = 0.004\\text{ m}^3/\\text{kg}',
  },
  {
    id: 'td-1-p4',
    source: 'Part 1, Q4 (p. 23)',
    problem: 'A storage tank holds $2\\text{ ton}$ of water with density $\\rho = 1000\\text{ kg/m}^3$. Determine the volume $V$ of the tank.',
    problemMath: 'm = 2\\text{ ton} = 2000\\text{ kg}, \\qquad \\rho = 1000\\text{ kg/m}^3, \\qquad V = ?',
    steps: [
      {
        title: 'Convert mass to kilograms',
        explanation: 'One metric ton equals $1000\\text{ kg}$.',
        math: 'm = 2\\text{ ton} \\times 1000\\text{ kg/ton} = 2000\\text{ kg}',
      },
      {
        title: 'Solve for volume from density',
        explanation: 'Rearrange $\\rho = m/V$ to $V = m/\\rho$.',
        math: 'V = \\frac{m}{\\rho} = \\frac{2000\\text{ kg}}{1000\\text{ kg/m}^3} = 2\\text{ m}^3 = 2000\\text{ L}',
      },
    ],
    answerMath: 'V = 2\\text{ m}^3 = 2000\\text{ L}',
  },
  {
    id: 'td-1-p5',
    source: 'Part 1, Q5 (p. 24)',
    problem: 'A pressure gauge on a boiler reads $16\\text{ atu}$, and atmospheric pressure is $P_{\\text{atm}} = 1\\text{ at}$. Find the absolute pressure inside the boiler in engineering units ($\\text{ata}$) and SI units ($\\text{kPa}$, $\\text{bar}$).',
    problemMath: 'P_{\\text{ef}} = 16\\text{ atu}, \\qquad P_{\\text{atm}} = 1\\text{ at}',
    steps: [
      {
        title: 'Compute absolute pressure in engineering units',
        explanation: 'Add atmospheric pressure to the gauge reading to obtain absolute technical atmospheres ($\\text{ata}$).',
        math: 'P_m = P_{\\text{ef}} + P_{\\text{atm}} = 16 + 1 = 17\\text{ ata}\\;\\left(\\frac{\\text{kp}}{\\text{cm}^2}\\right)',
      },
      {
        title: 'Convert to kilopascals',
        explanation: 'Multiply by the exact conversion factor $1\\text{ at} = 98.0665\\text{ kPa}$.',
        math: 'P_m = 17 \\times 98.0665\\text{ kPa} = 1667.1305\\text{ kPa}',
      },
      {
        title: 'Convert to bar',
        explanation: 'Divide by $100\\text{ kPa/bar}$ to express the pressure in $\\text{bar}$.',
        math: 'P_m = \\frac{1667.1305\\text{ kPa}}{100\\text{ kPa/bar}} = 16.6713\\text{ bar} \\approx 16.67\\text{ bar}',
      },
    ],
    answerMath: 'P_m = 17\\text{ ata} = 1667.13\\text{ kPa} \\approx 16.67\\text{ bar}',
    note: 'In standard atmospheres ($1\\text{ atm} = 101.325\\text{ kPa}$), this corresponds to $P_m = 16.45\\text{ atm}$.',
  },
  {
    id: 'td-1-p6',
    source: 'Part 1, Q6 (p. 24)',
    problem: 'A vacuum gauge on a tank reads $75\\text{ kPa}$ when atmospheric pressure is $P_{\\text{atm}} = 100\\text{ kPa}$. Determine the absolute pressure inside the tank.',
    problemMath: 'P_v = 75\\text{ kPa}, \\qquad P_{\\text{atm}} = 100\\text{ kPa}, \\qquad P_m = ?',
    steps: [
      {
        title: 'Subtract the vacuum reading from atmospheric pressure',
        explanation: 'Vacuum pressure equals how far the absolute pressure lies below $P_{\\text{atm}}$, so $P_m = P_{\\text{atm}} - P_v$.',
        math: 'P_m = P_{\\text{atm}} - P_v = 100\\text{ kPa} - 75\\text{ kPa} = 25\\text{ kPa}',
      },
    ],
    answerMath: 'P_m = 25\\text{ kPa}',
  },
  {
    id: 'td-1-p7',
    source: 'Part 1, Q7 (p. 24)',
    problem: 'A U-tube manometer filled with water is connected to a gas tank, and the open arm stands $h = 80\\text{ cm}$ higher than the tank arm. (a) Find the absolute gas pressure (assuming $P_{\\text{atm}} = 100\\text{ kPa}$, $\\rho_w = 1000\\text{ kg/m}^3$, and $g = 10\\text{ m/s}^2$, matching Ex. 1.4). (b) What column height difference would occur if mercury ($\\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3$) were used instead?',
    problemMath: 'h = 0.80\\text{ m}, \\quad P_{\\text{atm}} = 100\\text{ kPa}, \\quad \\rho_w = 1000\\text{ kg/m}^3, \\quad \\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3, \\quad g = 10\\text{ m/s}^2',
    steps: [
      {
        title: 'Part (a): Compute hydrostatic gauge pressure',
        explanation: 'Because the open arm is higher, the tank gas pressure exceeds atmospheric pressure by $\\rho_w g h$.',
        math: 'P_{\\text{ef}} = \\rho_w g h = 1000 \\times 10 \\times 0.80 = 8000\\text{ Pa} = 8\\text{ kPa}',
      },
      {
        title: 'Part (a): Add atmospheric pressure',
        explanation: 'Combine gauge and atmospheric pressure to obtain the absolute pressure.',
        math: 'P_g = P_{\\text{atm}} + P_{\\text{ef}} = 100 + 8 = 108\\text{ kPa}',
      },
      {
        title: 'Part (b): Find the equivalent mercury column height',
        explanation: 'Equate $\\rho_{\\text{Hg}} g h_{\\text{Hg}} = P_{\\text{ef}}$ and solve for $h_{\\text{Hg}}$. Note that $g$ cancels out when comparing column heights directly ($h_{\\text{Hg}} = h\\,\\rho_w/\\rho_{\\text{Hg}}$).',
        math: 'h_{\\text{Hg}} = \\frac{P_{\\text{ef}}}{\\rho_{\\text{Hg}} g} = \\frac{8000}{13600 \\times 10} = 0.05882\\text{ m} \\approx 5.88\\text{ cm}\\;(58.82\\text{ mm})',
      },
    ],
    answerMath: 'P_g = 108\\text{ kPa}, \\qquad h_{\\text{Hg}} = 5.88\\text{ cm}\\;(0.0588\\text{ m})',
    note: 'If $g = 9.81\\text{ m/s}^2$ is used instead of $10\\text{ m/s}^2$, $P_{\\text{ef}} = 7.85\\text{ kPa}$ and $P_g = 107.85\\text{ kPa}$, while $h_{\\text{Hg}} = 5.88\\text{ cm}$ is unchanged.',
  },
  {
    id: 'td-1-p8',
    source: 'Part 1, Q8 (p. 24)',
    problem: 'Using the same U-tube water manometer setup as Q7, suppose the open arm stands $h = 50\\text{ cm}$ higher than the tank arm. (a) Find the absolute gas pressure (assuming $P_{\\text{atm}} = 100\\text{ kPa}$, $\\rho_w = 1000\\text{ kg/m}^3$, and $g = 10\\text{ m/s}^2$). (b) Find the equivalent mercury column height ($\\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3$).',
    problemMath: 'h = 0.50\\text{ m}, \\quad P_{\\text{atm}} = 100\\text{ kPa}, \\quad \\rho_w = 1000\\text{ kg/m}^3, \\quad \\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3, \\quad g = 10\\text{ m/s}^2',
    steps: [
      {
        title: 'Part (a): Compute hydrostatic gauge pressure',
        explanation: 'Convert $h = 50\\text{ cm} = 0.50\\text{ m}$ and apply $P_{\\text{ef}} = \\rho_w g h$.',
        math: 'P_{\\text{ef}} = \\rho_w g h = 1000 \\times 10 \\times 0.50 = 5000\\text{ Pa} = 5\\text{ kPa}',
      },
      {
        title: 'Part (a): Add atmospheric pressure',
        explanation: 'Sum atmospheric and gauge pressures for the absolute gas pressure.',
        math: 'P_g = P_{\\text{atm}} + P_{\\text{ef}} = 100 + 5 = 105\\text{ kPa}',
      },
      {
        title: 'Part (b): Compute equivalent mercury height',
        explanation: 'Keep the same gauge pressure difference $P_{\\text{ef}} = 5000\\text{ Pa}$ and divide by $\\rho_{\\text{Hg}} g$.',
        math: 'h_{\\text{Hg}} = \\frac{5000}{13600 \\times 10} = 0.03676\\text{ m} \\approx 3.68\\text{ cm}\\;(36.76\\text{ mm})',
      },
    ],
    answerMath: 'P_g = 105\\text{ kPa}, \\qquad h_{\\text{Hg}} = 3.68\\text{ cm}\\;(0.0368\\text{ m})',
    note: 'This end-of-chapter problem has the same numerical parameters as Example 1.4. Using $g = 9.81\\text{ m/s}^2$ gives $P_g = 104.91\\text{ kPa}$ and the same $h_{\\text{Hg}} = 3.68\\text{ cm}$.',
  },
  {
    id: 'td-1-p9',
    source: 'Part 1, Q9 (p. 25)',
    problem: 'An inverted vertical frictionless piston-cylinder contains gas above the piston: gas pressure $P_m$ and piston weight pressure $P_p$ act downward, while atmospheric pressure $P_{\\text{atm}} = 100\\text{ kPa}$ pushes upward. Given $m = 40\\text{ kg}$, $g = 9.8\\text{ m/s}^2$, and printed piston area $A_p = 0.0030\\text{ m}^2$, evaluate $P_m$ literally and with the corrected area $A_p = 0.030\\text{ m}^2$.',
    problemMath: 'P_{\\text{atm}} = P_m + P_p, \\qquad m = 40\\text{ kg}, \\qquad g = 9.8\\text{ m/s}^2, \\qquad A_p = 0.0030\\text{ m}^2\\;(\\text{corr. } 0.030\\text{ m}^2)',
    steps: [
      {
        title: 'Write the vertical force balance',
        explanation: 'Atmospheric pressure acting upward balances the downward gas pressure and piston weight.',
        math: 'P_{\\text{atm}} A_p = P_m A_p + m g \\implies P_m = P_{\\text{atm}} - P_p = P_{\\text{atm}} - \\frac{m g}{A_p}',
      },
      {
        title: 'Evaluate literally with printed $A_p = 0.0030\\text{ m}^2$',
        explanation: 'Substituting the printed piston area makes the piston weight pressure larger than atmospheric pressure.',
        math: 'P_p = \\frac{40 \\times 9.8}{0.0030} = 130666.7\\text{ Pa} = 130.67\\text{ kPa} > P_{\\text{atm}}',
      },
      {
        title: 'Show the unphysical result',
        explanation: 'Subtracting $P_p$ from $P_{\\text{atm}}$ yields a negative absolute pressure, which is physically impossible.',
        math: 'P_m = 100 - 130.67 = -30.67\\text{ kPa} \\quad (\\text{unphysical})',
      },
      {
        title: 'Re-evaluate with corrected $A_p = 0.030\\text{ m}^2$',
        explanation: 'Moving the decimal point by one place gives a realistic piston area and a valid sub-atmospheric absolute gas pressure.',
        math: 'P_p = \\frac{40 \\times 9.8}{0.030} = 13066.7\\text{ Pa} = 13.07\\text{ kPa} \\implies P_m = 100 - 13.07 = 86.93\\text{ kPa}',
      },
    ],
    answerMath: '\\text{Printed } A_p:\\; P_m = -30.67\\text{ kPa (unphysical)}; \\qquad \\text{Corrected } A_p = 0.030\\text{ m}^2:\\; P_m = 86.93\\text{ kPa}',
    note: 'The textbook prints a decimal-point typo ($A_p = 0.0030\\text{ m}^2$ instead of $0.030\\text{ m}^2$). With $0.0030\\text{ m}^2$, the piston weight exceeds the upward force of $P_{\\text{atm}} = 100\\text{ kPa}$, so the piston would fall out rather than reach equilibrium. With $A_p = 0.030\\text{ m}^2$, $P_m = 86.93\\text{ kPa}$ (a partial vacuum of $13.07\\text{ kPa}$).',
  },
  {
    id: 'td-1-p10',
    source: 'Part 1, Q10 (p. 25)',
    problem: 'A horizontal piston-cylinder device contains a gas at absolute pressure $P_m = 6\\text{ MPa}$ acting on a piston of area $A_p = 0.06\\text{ m}^2$. Calculate the net horizontal holding force $F = A_p(P_m - P_{\\text{atm}})$ required for equilibrium, stating your atmospheric pressure assumption.',
    problemMath: 'P_m = 6\\text{ MPa}, \\qquad A_p = 0.06\\text{ m}^2, \\qquad F = A_p(P_m - P_{\\text{atm}})',
    steps: [
      {
        title: 'Convert pressures to consistent units',
        explanation: 'Assume $P_{\\text{atm}} = 100\\text{ kPa} = 0.1\\text{ MPa}$ (consistent with the course convention in Chapter 1) and express both pressures in $\\text{kPa}$.',
        math: 'P_m = 6\\text{ MPa} = 6000\\text{ kPa}, \\qquad P_{\\text{atm}} = 100\\text{ kPa}',
      },
      {
        title: 'Apply the horizontal force balance',
        explanation: 'Because the piston moves horizontally, piston weight acts perpendicular to the motion and does not enter the force balance. Remember $1\\text{ kPa}\\cdot\\text{m}^2 = 1\\text{ kN}$.',
        math: 'F = A_p(P_m - P_{\\text{atm}}) = 0.06\\text{ m}^2 \\times (6000 - 100)\\text{ kPa} = 0.06 \\times 5900\\text{ kN} = 354\\text{ kN}',
      },
    ],
    answerMath: 'F = 354\\text{ kN} = 354000\\text{ N} \\quad (P_{\\text{atm}} = 100\\text{ kPa})',
    note: 'If standard atmospheric pressure $P_{\\text{atm}} = 101.325\\text{ kPa}$ is used instead, $F = 0.06 \\times 5898.675 = 353.92\\text{ kN}$ ($353920.5\\text{ N}$).',
  },
  {
    id: 'td-1-p11',
    source: 'Part 1, Q11 (p. 25)',
    problem: 'An upright vertical frictionless piston-cylinder has a combined piston-and-weight mass of $m = 400\\text{ kg}$ and a piston area of $A_p = 0.30\\text{ m}^2$. Given $P_{\\text{atm}} = 100\\text{ kPa}$ and $g = 10\\text{ m/s}^2$, find the absolute gas pressure $P$ inside the cylinder.',
    problemMath: 'm = 400\\text{ kg}, \\qquad A_p = 0.30\\text{ m}^2, \\qquad P_{\\text{atm}} = 100\\text{ kPa}, \\qquad g = 10\\text{ m/s}^2',
    steps: [
      {
        title: 'Compute the piston weight pressure',
        explanation: 'Divide the weight force $mg$ by the piston cross-sectional area $A_p$ and convert $\\text{Pa}$ to $\\text{kPa}$.',
        math: 'P_p = \\frac{m g}{A_p} = \\frac{400 \\times 10}{0.30} = 13333.33\\text{ Pa} = 13.33\\text{ kPa}',
      },
      {
        title: 'Add atmospheric pressure',
        explanation: 'The internal gas supports both the atmosphere and the piston weight.',
        math: 'P = P_{\\text{atm}} + P_p = 100 + 13.33 = 113.33\\text{ kPa}',
      },
    ],
    answerMath: 'P = 113.33\\text{ kPa}',
  },
  {
    id: 'td-1-p12',
    source: 'Part 1, Q12 (p. 26)',
    problem: 'Gas in a vertical piston-cylinder with initial volume $V_1 = 0.2\\text{ m}^3$ and piston area $A_p = 0.25\\text{ m}^2$ is bounded by a piston of mass $m = 20\\text{ kg}$ initially touching an unstressed linear spring ($k = 8 \\times 10^3\\text{ N/m}$). Heat is added until $V_2 = 0.4\\text{ m}^3$. Given $P_{\\text{atm}} = 100\\text{ kPa}$ and $g = 9.81\\text{ m/s}^2$, find the initial and final pressures $P_1$ and $P_2$.',
    problemMath: 'V_1 = 0.2\\text{ m}^3, \\quad V_2 = 0.4\\text{ m}^3, \\quad A_p = 0.25\\text{ m}^2, \\quad k = 8 \\times 10^3\\text{ N/m}, \\quad m = 20\\text{ kg}',
    steps: [
      {
        title: 'Find piston weight pressure and initial pressure $P_1$',
        explanation: 'Initially the spring exerts zero force ($P_{y1} = 0$), so only the atmosphere and piston weight act on the gas.',
        math: 'P_p = \\frac{m g}{A_p} = \\frac{20 \\times 9.81}{0.25} = 784.8\\text{ Pa} = 0.7848\\text{ kPa}',
      },
      {
        title: 'Sum initial pressure terms',
        explanation: 'Combine $P_{\\text{atm}}$ and $P_p$ to obtain $P_1$.',
        math: 'P_1 = P_{\\text{atm}} + P_p + P_{y1} = 100 + 0.7848 + 0 = 100.7848\\text{ kPa} \\approx 100.78\\text{ kPa}',
      },
      {
        title: 'Compute spring compression and spring pressure $P_{y2}$',
        explanation: 'As volume expands from $0.2$ to $0.4\\text{ m}^3$, the piston travels upward by $x = (V_2 - V_1)/A_p$, generating spring force $F_s = kx$ and added pressure $P_{y2} = F_s/A_p$.',
        math: 'x = \\frac{0.4 - 0.2}{0.25} = 0.80\\text{ m}, \\qquad F_s = (8 \\times 10^3)(0.80) = 6400\\text{ N}',
      },
      {
        title: 'Convert spring pressure and find final pressure $P_2$',
        explanation: 'Divide $F_s$ by $A_p$ (equivalently $P_{y2} = k(V_2 - V_1)/A_p^2$), convert to $\\text{kPa}$, and add to $P_1$.',
        math: 'P_{y2} = \\frac{6400}{0.25} = 25600\\text{ Pa} = 25.6\\text{ kPa} \\implies P_2 = 100.7848 + 25.6 = 126.3848\\text{ kPa} \\approx 126.38\\text{ kPa}',
      },
    ],
    answerMath: 'P_1 = 100.78\\text{ kPa}, \\qquad P_2 = 126.38\\text{ kPa}',
    note: 'The printed diagram beside this problem erroneously carries labels from a different exercise (Su $120^\\circ\\text{C}$, $10\\text{ lt}$, $1\\text{ kg}$); ignore those figure labels and solve using the stated parameters ($V_1 = 0.2\\text{ m}^3$, $V_2 = 0.4\\text{ m}^3$, $m = 20\\text{ kg}$).',
  },
  {
    id: 'td-1-p13',
    source: 'Part 1, Q13 (p. 26)',
    problem: 'Convert each given temperature into the remaining three temperature scales (Celsius, Kelvin, Fahrenheit, and Rankine): (1) $60^\\circ\\text{C}$, (2) $40^\\circ\\text{F}$, and (3) $600\\text{ K}$.',
    problemMath: 'T_1 = 60^\\circ\\text{C}, \\qquad T_2 = 40^\\circ\\text{F}, \\qquad T_3 = 600\\text{ K}',
    steps: [
      {
        title: 'Part (1): Convert $60^\\circ\\text{C}$ to $\\text{K}$, $^\\circ\\text{F}$, and $^\\circ\\text{R}$',
        explanation: 'Use $T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$, $T(^\\circ\\text{F}) = \\frac{9}{5}T(^\\circ\\text{C}) + 32$, and $T(^\\circ\\text{R}) = T(^\\circ\\text{F}) + 459.67$ (check: $1.8 \\times 333.15 = 599.67$).',
        math: 'T = 60 + 273.15 = 333.15\\text{ K}, \\quad \\frac{9}{5}(60) + 32 = 140^\\circ\\text{F}, \\quad 140 + 459.67 = 599.67^\\circ\\text{R}',
      },
      {
        title: 'Part (2): Convert $40^\\circ\\text{F}$ to $^\\circ\\text{C}$, $^\\circ\\text{R}$, and $\\text{K}$',
        explanation: 'Compute Celsius with $T(^\\circ\\text{C}) = \\frac{5}{9}[T(^\\circ\\text{F}) - 32]$, Rankine with $+459.67$, and Kelvin with $T(^\\circ\\text{C}) + 273.15$ (equivalently $T(^\\circ\\text{R})/1.8 = 277.5944\\text{ K}$).',
        math: 'T = \\frac{5}{9}(40 - 32) = 4.44^\\circ\\text{C}, \\quad 40 + 459.67 = 499.67^\\circ\\text{R}, \\quad 4.4444 + 273.15 = 277.59\\text{ K}',
      },
      {
        title: 'Part (3): Convert $600\\text{ K}$ to $^\\circ\\text{C}$, $^\\circ\\text{F}$, and $^\\circ\\text{R}$',
        explanation: 'Subtract $273.15$ for Celsius, multiply Kelvin by $1.8$ for Rankine, and subtract $459.67$ for Fahrenheit.',
        math: 'T = 600 - 273.15 = 326.85^\\circ\\text{C}, \\quad 1.8 \\times 600 = 1080^\\circ\\text{R}, \\quad 1080 - 459.67 = 620.33^\\circ\\text{F}',
      },
    ],
    answerMath: '(1)\\;333.15\\text{ K},\\;140^\\circ\\text{F},\\;599.67^\\circ\\text{R} \\quad (2)\\;4.44^\\circ\\text{C},\\;499.67^\\circ\\text{R},\\;277.59\\text{ K} \\quad (3)\\;326.85^\\circ\\text{C},\\;620.33^\\circ\\text{F},\\;1080^\\circ\\text{R}',
    note: 'All converted values match the printed textbook answers using the exact Rankine offset $459.67$ (and Kelvin offset $273.15$).',
  },
];
