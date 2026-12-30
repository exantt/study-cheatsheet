import type { WorkedExample } from '../../../../../../types/course';

export const systemsPropertiesExamples: WorkedExample[] = [
  {
    id: 'td-1-q3',
    source: 'Part 1, Q3 (p. 23)',
    problem: 'A tank with a volume of $2000\\text{ L}$ contains $500\\text{ kg}$ of fluid. Calculate its density and specific volume.',
    problemMath: 'V = 2000\\text{ L}, \\qquad m = 500\\text{ kg}, \\qquad \\rho = ?, \\quad v = ?',
    steps: [
      {
        title: 'Convert volume to SI units',
        explanation: 'Express the volume in cubic meters so density and specific volume come out in standard SI units.',
        math: 'V = 2000\\text{ L} = 2000 \\times 10^{-3}\\text{ m}^3 = 2\\text{ m}^3',
      },
      {
        title: 'Compute density',
        explanation: 'Divide mass by total volume.',
        math: '\\rho = \\frac{m}{V} = \\frac{500\\text{ kg}}{2\\text{ m}^3} = 250\\text{ kg/m}^3',
      },
      {
        title: 'Compute specific volume',
        explanation: 'Specific volume is the reciprocal of density.',
        math: 'v = \\frac{1}{\\rho} = \\frac{V}{m} = \\frac{2}{500} = 0.004\\text{ m}^3/\\text{kg}',
      },
    ],
    answerMath: '\\rho = 250\\text{ kg/m}^3, \\qquad v = 0.004\\text{ m}^3/\\text{kg}',
  },
  {
    id: 'td-1-1',
    source: 'Part 1, Ex. 1.1 (p. 12)',
    problem: 'Determine how many $\\text{kPa}$, $\\text{atm}$, $\\text{mmHgS}$, $\\text{mmSS}$, and $\\text{mSS}$ correspond to one technical atmosphere ($1\\text{ at}$).',
    problemMath: '1\\text{ at} = 1\\text{ kp/cm}^2, \\qquad 1\\text{ kp} = 9.80665\\text{ N}',
    steps: [
      {
        title: 'Convert technical atmosphere to kilopascals',
        explanation: 'Substitute $1\\text{ kp} = 9.80665\\text{ N}$ and $1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$.',
        math: '1\\text{ at} = 1\\,\\frac{\\text{kp}}{\\text{cm}^2} = \\frac{9.80665\\text{ N}}{10^{-4}\\text{ m}^2} = 98066.5\\text{ Pa} = 98.0665\\text{ kPa}',
      },
      {
        title: 'Convert to standard atmospheres',
        explanation: 'Use $1\\text{ atm} = 101.325\\text{ kPa}$.',
        math: '1\\text{ at} = \\frac{98.0665\\text{ kPa}}{101.325\\text{ kPa/atm}} = 0.967841\\text{ atm}',
      },
      {
        title: 'Convert to mercury column height',
        explanation: 'Use $1\\text{ atm} = 760\\text{ mmHgS}$ (millimeters of mercury column).',
        math: '1\\text{ at} = 0.967841 \\times 760\\text{ mmHgS} = 735.559\\text{ mmHgS}',
      },
      {
        title: 'Convert to water column height',
        explanation: 'Use $1\\text{ mmSS} = 9.80665\\text{ Pa}$ ($\\rho = 1000\\text{ kg/m}^3$, $g = 9.80665\\text{ m/s}^2$).',
        math: '1\\text{ at} = \\frac{98066.5}{9.80665} = 10^4\\text{ mmSS} = 10\\text{ mSS}',
      },
    ],
    answerMath: '1\\text{ at} = 98.0665\\text{ kPa} = 0.967841\\text{ atm} = 735.559\\text{ mmHgS} = 10^4\\text{ mmSS} = 10\\text{ mSS}',
    note: 'The printed textbook contains minor fraction typesetting slips in the intermediate steps, while the final converted values above are exact.',
  },
];

export const pressureEquilibriumExamples: WorkedExample[] = [
  {
    id: 'td-1-2',
    source: 'Part 1, Ex. 1.2 (pp. 12–13)',
    problem: 'A pressure gauge on a steam boiler reads $10\\text{ atu}$ (gauge technical atmospheres). Atmospheric pressure is $1\\text{ at}$. Calculate the absolute pressure inside the boiler in both engineering and SI units.',
    problemMath: 'P_{\\text{ef}} = 10\\text{ atu}, \\qquad P_{\\text{atm}} = 1\\text{ at}',
    steps: [
      {
        title: 'Compute absolute pressure in engineering units',
        explanation: 'Add atmospheric pressure to the gauge pressure reading to obtain absolute pressure in $\\text{ata}$ ($\\text{kp/cm}^2$ absolute).',
        math: 'P_m = P_{\\text{ef}} + P_{\\text{atm}} = 10 + 1 = 11\\text{ ata}\\;\\left(\\frac{\\text{kp}}{\\text{cm}^2}\\right)',
      },
      {
        title: 'Convert to kilopascals and bar',
        explanation: 'Multiply by $1\\text{ at} = 98.0665\\text{ kPa}$ and divide by $100$ for $\\text{bar}$.',
        math: 'P_m = 11 \\times 98.0665 = 1078.7315\\text{ kPa} = 10.7873\\text{ bar}',
      },
    ],
    answerMath: 'P_m = 11\\text{ ata} = 1078.73\\text{ kPa} \\approx 10.79\\text{ bar}',
    note: 'The textbook accidentally drops a digit and prints $1078.715\\text{ kPa}$ ($10.78715\\text{ bar}$); exact multiplication gives $1078.7315\\text{ kPa}$.',
  },
  {
    id: 'td-1-3',
    source: 'Part 1, Ex. 1.3 (p. 13)',
    problem: 'A vacuum gauge mounted on an evacuated gas cylinder reads $90\\text{ kPa}$. If atmospheric pressure is $100\\text{ kPa}$, calculate the absolute pressure inside the cylinder.',
    problemMath: 'P_v = -P_{\\text{ef}} = 90\\text{ kPa}, \\qquad P_{\\text{atm}} = 100\\text{ kPa}',
    steps: [
      {
        title: 'Apply the vacuum pressure relation',
        explanation: 'Vacuum readings measure how far the pressure sits below atmospheric pressure, so subtract $P_v$ from $P_{\\text{atm}}$.',
        math: 'P_m = P_{\\text{atm}} + P_{\\text{ef}} = P_{\\text{atm}} - P_v = 100 - 90 = 10\\text{ kPa}',
      },
    ],
    answerMath: 'P_m = 10\\text{ kPa}',
  },
  {
    id: 'td-1-4',
    source: 'Part 1, Ex. 1.4 (pp. 13–14)',
    problem: 'A U-tube manometer filled with water is attached to a gas tank, and the open-end water column rises $h = 50\\text{ cm}$ higher than the tank side. (a) Find the absolute pressure of the gas. (b) If mercury were used instead of water, what would the column height difference be? Take $P_{\\text{atm}} = 100\\text{ kPa}$, $\\rho_{\\text{w}} = 1000\\text{ kg/m}^3$, $\\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3$, and $g = 10\\text{ m/s}^2$.',
    problemMath: 'h = 0.5\\text{ m}, \\qquad P_{\\text{atm}} = 100\\text{ kPa}, \\qquad g = 10\\text{ m/s}^2',
    steps: [
      {
        title: 'Find the hydrostatic gauge pressure and absolute pressure',
        explanation: 'Because the open column is higher, the tank pressure exceeds atmospheric pressure by $\\rho g h$.',
        math: 'P_{\\text{ef}} = \\rho_{\\text{w}} g h = 1000 \\times 10 \\times 0.5 = 5000\\text{ Pa} = 5\\text{ kPa}',
      },
      {
        title: 'Add atmospheric pressure',
        explanation: 'Combine gauge and atmospheric pressure to get absolute gas pressure.',
        math: 'P_g = P_{\\text{atm}} + P_{\\text{ef}} = 100 + 5 = 105\\text{ kPa}',
      },
      {
        title: 'Compute the equivalent mercury column height',
        explanation: 'Keep the same gauge pressure $P_{\\text{ef}} = 5000\\text{ Pa}$ and solve for $h_{\\text{Hg}}$.',
        math: 'h_{\\text{Hg}} = \\frac{P_{\\text{ef}}}{\\rho_{\\text{Hg}} g} = \\frac{5000}{13600 \\times 10} = 0.03676\\text{ m} \\approx 3.68\\text{ cm}',
      },
    ],
    answerMath: 'P_g = 105\\text{ kPa}, \\qquad h_{\\text{Hg}} = 3.68\\text{ cm}\\;(0.0368\\text{ m})',
    note: 'The problem statement misprints mercury density as $3600\\text{ kg/m}^3$, while the solution correctly uses $13600\\text{ kg/m}^3$ and truncates $0.03676\\text{ m}$ to $3.67\\text{ cm}$.',
  },
  {
    id: 'td-1-5',
    source: 'Part 1, Ex. 1.5 (pp. 15–16)',
    problem: 'In a vertical frictionless piston-cylinder device, the combined mass of the piston and weights is $60\\text{ kg}$, the piston area is $0.04\\text{ m}^2$, atmospheric pressure is $100\\text{ kPa}$, and $g = 10\\text{ m/s}^2$. Find the absolute pressure of the gas inside.',
    problemMath: 'm = 60\\text{ kg}, \\qquad A_p = 0.04\\text{ m}^2, \\qquad P_{\\text{atm}} = 100\\text{ kPa}',
    steps: [
      {
        title: 'Calculate the pressure from the piston weight',
        explanation: 'Divide the weight force $F_p = mg$ by the cross-sectional area of the piston.',
        math: 'P_p = \\frac{m g}{A_p} = \\frac{60 \\times 10}{0.04} = 15000\\text{ Pa} = 15\\text{ kPa}',
      },
      {
        title: 'Write the vertical force balance',
        explanation: 'The gas pressure supports both the atmosphere and the piston weight.',
        math: 'P = P_p + P_{\\text{atm}} = 15 + 100 = 115\\text{ kPa}',
      },
    ],
    answerMath: 'P = 115\\text{ kPa}',
  },
  {
    id: 'td-1-6',
    source: 'Part 1, Ex. 1.6 (p. 16)',
    problem: 'A vertical frictionless piston-cylinder has a combined piston-and-weight mass of $40\\text{ kg}$ and a piston area of $0.05\\text{ m}^2$. Given $P_{\\text{atm}} = 100\\text{ kPa}$ and $g = 10\\text{ m/s}^2$, find the absolute gas pressure inside the cylinder.',
    problemMath: 'm = 40\\text{ kg}, \\qquad A_p = 0.05\\text{ m}^2, \\qquad P_{\\text{atm}} = 100\\text{ kPa}',
    steps: [
      {
        title: 'Calculate the piston weight pressure',
        explanation: 'Apply $P_p = mg/A_p$ and convert from pascals to kilopascals.',
        math: 'P_p = \\frac{40 \\times 10}{0.05} = 8000\\text{ Pa} = 8\\text{ kPa}',
      },
      {
        title: 'Add atmospheric pressure',
        explanation: 'Sum piston and atmospheric pressures from mechanical equilibrium.',
        math: 'P = P_p + P_{\\text{atm}} = 8 + 100 = 108\\text{ kPa}',
      },
    ],
    answerMath: 'P = 108\\text{ kPa}',
  },
  {
    id: 'td-1-7',
    source: 'Part 1, Ex. 1.6 (dup.) (p. 18)',
    problem: 'Gas inside a vertical piston-cylinder has an initial volume of $0.1\\text{ m}^3$ and piston area $0.1\\text{ m}^2$. Initially a linear spring ($k = 10\\times 10^3\\text{ N/m}$) touches the piston with zero force. Heat is added until the gas volume reaches $0.2\\text{ m}^3$. Given $m = 20\\text{ kg}$, $g = 9.81\\text{ m/s}^2$, and $P_{\\text{atm}} = 100\\text{ kPa}$, find the initial and final gas pressures.',
    problemMath: 'V_1 = 0.1\\text{ m}^3, \\quad V_2 = 0.2\\text{ m}^3, \\quad A_p = 0.1\\text{ m}^2, \\quad k = 10^4\\text{ N/m}',
    steps: [
      {
        title: 'Find the initial pressure',
        explanation: 'At state 1 the spring exerts no force ($P_{y1} = 0$), so only the atmosphere and piston weight act on the gas.',
        math: 'P_p = \\frac{m g}{A_p} = \\frac{20 \\times 9.81}{0.1} = 1962\\text{ Pa} \\approx 1.96\\text{ kPa}',
      },
      {
        title: 'Sum initial pressure components',
        explanation: 'Add atmospheric pressure and piston pressure.',
        math: 'P_1 = P_{\\text{atm}} + P_p + P_{y1} = 100 + 1.96 + 0 = 101.96\\text{ kPa}',
      },
      {
        title: 'Compute the spring pressure rise',
        explanation: 'Piston displacement is $x = (V_2 - V_1)/A_p$, giving spring pressure $P_{y2} = k(V_2 - V_1)/A_p^2$.',
        math: 'P_{y2} = 10 \\times 10^3 \\cdot \\frac{0.2 - 0.1}{0.1^2} \\times 10^{-3} = 100\\text{ kPa}',
      },
      {
        title: 'Find the final gas pressure',
        explanation: 'Add the spring pressure contribution to the initial pressure.',
        math: 'P_2 = P_1 + P_{y2} = 101.96 + 100 = 201.96\\text{ kPa}',
      },
    ],
    answerMath: 'P_1 = 101.96\\text{ kPa}, \\qquad P_2 = 201.96\\text{ kPa}',
    note: 'In the textbook scan, this problem is accidentally numbered as a second Example 1.6 (unrounded values are $101.962\\text{ kPa}$ and $201.962\\text{ kPa}$).',
  },
];

export const temperatureZerothLawExamples: WorkedExample[] = [
  {
    id: 'td-1-q13',
    source: 'Part 1, Q13 (p. 26)',
    problem: 'Convert each of the following temperatures into the other three standard temperature scales (Celsius, Kelvin, Fahrenheit, and Rankine): (a) $60^\\circ\\text{C}$, (b) $40^\\circ\\text{F}$, and (c) $600\\text{ K}$.',
    problemMath: 'T_a = 60^\\circ\\text{C}, \\qquad T_b = 40^\\circ\\text{F}, \\qquad T_c = 600\\text{ K}',
    steps: [
      {
        title: 'Part (a): Convert $60^\\circ\\text{C}$',
        explanation: 'Use $T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$, $T(^\\circ\\text{F}) = \\frac{9}{5}T(^\\circ\\text{C}) + 32$, and $T(^\\circ\\text{R}) = T(^\\circ\\text{F}) + 459.67$.',
        math: 'T = 60 + 273.15 = 333.15\\text{ K}, \\quad \\frac{9}{5}(60) + 32 = 140^\\circ\\text{F}, \\quad 140 + 459.67 = 599.67^\\circ\\text{R}',
      },
      {
        title: 'Part (b): Convert $40^\\circ\\text{F}$',
        explanation: 'Convert to Celsius first, then shift to absolute scales Kelvin and Rankine.',
        math: 'T = \\frac{5}{9}(40 - 32) = 4.44^\\circ\\text{C}, \\quad 4.44 + 273.15 = 277.59\\text{ K}, \\quad 40 + 459.67 = 499.67^\\circ\\text{R}',
      },
      {
        title: 'Part (c): Convert $600\\text{ K}$',
        explanation: 'Subtract $273.15$ for Celsius, multiply Kelvin by $1.8$ for Rankine, and subtract $459.67$ for Fahrenheit.',
        math: 'T = 600 - 273.15 = 326.85^\\circ\\text{C}, \\quad 1.8 \\times 600 = 1080^\\circ\\text{R}, \\quad 1080 - 459.67 = 620.33^\\circ\\text{F}',
      },
    ],
    answerMath: '(a)\\;333.15\\text{ K},\\;140^\\circ\\text{F},\\;599.67^\\circ\\text{R} \\quad (b)\\;4.44^\\circ\\text{C},\\;277.59\\text{ K},\\;499.67^\\circ\\text{R} \\quad (c)\\;326.85^\\circ\\text{C},\\;620.33^\\circ\\text{F},\\;1080^\\circ\\text{R}',
    note: 'The printed answers use the exact Rankine offset $459.67$ rather than the rounded $+460$ shown in Eq. 1.19.',
  },
];
