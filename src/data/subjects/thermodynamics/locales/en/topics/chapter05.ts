import type { Topic } from '../../../../../../types/course';
import {
  carnotHeatEnginesExamples,
  carnotRefrigeratorsHpExamples,
  secondLawStatementsExamples,
} from '../examples/chapter05';
import { ch5ProblemsExamples } from '../examples/chapter05Problems';

export const ch5Topics: Topic[] = [
  {
    id: 'thermo-second-law-statements',
    branchId: 'thermo-ch5',
    title: 'Second Law & Irreversibility',
    titleEn: 'Second Law & Irreversibility',
    totalLectureExamples: secondLawStatementsExamples.length,
    generalFormLatex: '\\eta < \\eta_{\\max} = 1 - \\frac{T_L}{T_H}, \\qquad \\text{COP} < \\text{COP}_{\\max}',
    previewExampleLatex: '\\eta = 0.80 > \\eta_C = 0.58',
    shortHint: 'Kelvin-Planck & Clausius statements, 7 causes of irreversibility, feasibility test',
    algorithm: [
      'Compute the **claimed performance** ($\\eta = W/Q_H$ for an engine, $\\text{COP}_{HP} = Q_H/W$ for a heat pump, or $\\text{COP}_R = Q_L/W$ for a refrigerator).',
      'Convert both reservoir temperatures to **Kelvin** ($T_H$ and $T_L$).',
      'Compute the **reversible (Carnot) upper limit** between the same two reservoirs.',
      'Conclude: **impossible** if claimed $>$ Carnot; **reversible** if equal; **irreversible (possible)** if less.',
    ],
    theory: [
      {
        heading: 'Why the First Law Is Not Enough',
        body: 'The First Law tracks *how much* energy moves, but not *which way* it can naturally flow. A hot cup of coffee never spontaneously absorbs heat from a cool room to boil itself. The **Second Law** sets the direction and quality limit of every energy conversion.',
        bullets: [
          '**Kelvin-Planck Statement:** It is impossible for a cyclic heat engine to absorb heat from a **single** thermal reservoir and convert all of it into work ($\\eta = 100\\%$ is impossible).',
          '**Clausius Statement:** It is impossible for a cyclic device to transfer heat from a **cold** body to a **hot** body with **zero** external work input.',
        ],
      },
      {
        heading: 'Reversible vs. Irreversible Processes',
        body: 'A process is **reversible** if both the system and surroundings can be restored to their exact initial states with zero net change. Every real process is **irreversible** due to one or more of the following causes:',
        bullets: [
          '1. Friction',
          '2. Expansion across a finite pressure difference (or free expansion into vacuum)',
          '3. Heat transfer across a finite temperature difference $\\Delta T$',
          '4. Mixing of different substances / diffusion',
          '5. Combustion / chemical reactions',
        ],
        callout: {
          kind: 'tip',
          text: 'Internal vs. external irreversibility: a boiling fluid receiving heat from a much hotter flame is *internally reversible* (uniform $T$) but *externally irreversible* (finite $\\Delta T$ across the boundary).',
        },
      },
    ],
    examples: secondLawStatementsExamples,
  },
  {
    id: 'thermo-carnot-heat-engines',
    branchId: 'thermo-ch5',
    title: 'Carnot Cycle & Heat Engines',
    titleEn: 'Carnot Heat Engines',
    totalLectureExamples: carnotHeatEnginesExamples.length,
    generalFormLatex: '\\eta_C = 1 - \\frac{T_L}{T_H}, \\qquad \\frac{Q_H}{Q_L} = \\frac{T_H}{T_L}',
    previewExampleLatex: 'W_C = Q_H - Q_L',
    shortHint: '4 Carnot steps, Carnot principles, thermodynamic temperature scale, magnitudes convention',
    algorithm: [
      'Remember Chapter 5 uses **absolute magnitudes** for $Q_H, Q_L$, and $W_{\\text{net}}$ (no minus signs on rejected heat).',
      'Convert $T_H$ and $T_L$ to **Kelvin** immediately ($T + 273.15$).',
      'Compute **Carnot efficiency** $\\eta_C = 1 - T_L/T_H$ and use $Q_H/Q_L = T_H/T_L$ for reversible engines.',
      'Find work via $W_C = Q_H - Q_L = \\eta_C \\cdot Q_H$.',
    ],
    theory: [
      {
        heading: 'The 4 Reversible Processes of the Carnot Cycle',
        body: 'Proposed by Sadi Carnot, the Carnot cycle is the theoretical benchmark for all power cycles. Because it depends **only on the two reservoir temperatures**, it is completely independent of the working fluid.',
        table: {
          headers: ['Leg', 'Process Type', 'Heat / Work'],
          rows: [
            ['$1 \\to 2$', 'Reversible isothermal expansion', 'Absorbs $Q_H$ at $T_H$'],
            ['$2 \\to 3$', 'Reversible adiabatic expansion', '$Q = 0$, $T$ drops $T_H \\to T_L$'],
            ['$3 \\to 4$', 'Reversible isothermal compression', 'Rejects $Q_L$ at $T_L$'],
            ['$4 \\to 1$', 'Reversible adiabatic compression', '$Q = 0$, $T$ rises $T_L \\to T_H$'],
          ],
        },
      },
      {
        heading: 'Carnot Principles & Kelvin Temperature Ratio',
        body: 'Two corollaries govern every engine between $T_H$ and $T_L$: (a) no engine can beat a reversible engine, and (b) all reversible engines share the exact same efficiency. Choosing Kelvin\'s linear scale $f(T) = T$ gives:',
        formula: '\\frac{Q_H}{Q_L} = \\frac{T_H}{T_L}, \\qquad \\eta_C = 1 - \\frac{T_L}{T_H}',
        callout: {
          kind: 'warning',
          text: 'Never substitute Celsius into $1 - T_L/T_H$. A negative Celsius $T_L$ would produce an absurd efficiency above $100\\%$!',
        },
      },
    ],
    examples: carnotHeatEnginesExamples,
  },
  {
    id: 'thermo-carnot-refrigerators-hp',
    branchId: 'thermo-ch5',
    title: 'Refrigerators & Heat Pumps (COP)',
    titleEn: 'Refrigerators & Heat Pumps',
    totalLectureExamples: carnotRefrigeratorsHpExamples.length,
    generalFormLatex: '\\text{STK}_C = \\frac{T_L}{T_H - T_L}, \\quad \\text{ITK}_C = 1 + \\text{STK}_C',
    previewExampleLatex: '\\text{COP}_{HP} = \\frac{Q_H}{W_{\\text{net}}}',
    shortHint: 'Carnot cooling COP (STK), heating COP (ITK), coupled engine + heat pump, seasonal systems',
    algorithm: [
      'Identify the **desired energy**: **cooling** ($Q_L$, refrigerator / $\\text{STK}$) or **heating** ($Q_H$, heat pump / $\\text{ITK}$).',
      'Always use **magnitude balance** $W = Q_H - Q_L$ and **Kelvin** temperatures.',
      'For reversible (Carnot) devices, use $\\text{STK}_C = \\frac{T_L}{T_H - T_L}$ and $\\text{ITK}_C = \\frac{T_H}{T_H - T_L}$.',
      'Cross-check with the universal identity: **$\\text{ITK} = \\text{STK} + 1$** (always $> 1$ for a heat pump!).',
    ],
    theory: [
      {
        heading: 'Same Reversed Cycle, Two Different Goals',
        body: 'Both refrigerators and heat pumps run the same reversed cycle, using work input $W$ to pump heat from a cold space $T_L$ to a warm space $T_H$. Because their coefficient of performance (COP) is routinely **greater than $1$**, we never call it "efficiency".',
        table: {
          headers: ['Device', 'Desired Output', 'General Formula', 'Carnot (Reversible) Formula'],
          rows: [
            ['**Refrigerator** ($\\text{STK} / \\text{COP}_R$)', '$Q_L$ (cooling)', '$\\frac{Q_L}{W} = \\frac{Q_L}{Q_H - Q_L}$', '$\\frac{T_L}{T_H - T_L}$'],
            ['**Heat Pump** ($\\text{ITK} / \\text{COP}_{HP}$)', '$Q_H$ (heating)', '$\\frac{Q_H}{W} = \\frac{Q_H}{Q_H - Q_L}$', '$\\frac{T_H}{T_H - T_L}$'],
          ],
        },
        formula: '\\text{ITK} = \\frac{Q_H}{W} = \\frac{Q_L + W}{W} = 1 + \\text{STK}',
        callout: {
          kind: 'tip',
          text: 'The closer $T_L$ and $T_H$ are, the higher both COPs climb. Halving the temperature difference doubles the COP!',
        },
      },
    ],
    examples: carnotRefrigeratorsHpExamples,
  },
  {
    id: 'thermo-ch5-problems',
    branchId: 'thermo-ch5',
    title: 'Chapter 5 Problems & Solutions',
    titleEn: 'Chapter 5 Problems & Solutions',
    totalLectureExamples: ch5ProblemsExamples.length,
    generalFormLatex: '\\eta_C = 1 - \\frac{T_L}{T_H}, \\qquad \\text{STK}_C = \\frac{T_L}{T_H - T_L}',
    previewExampleLatex: '\\text{ITK}_C - \\text{STK}_C = 1',
    shortHint: '7 end-of-chapter problems: feasibility checks, Carnot engines, heat pumps, refrigerators',
    algorithm: [
      'Convert both reservoir temperatures to **Kelvin** ($T + 273.15$) before substituting into any Carnot relation.',
      'Identify the device type: **heat engine** ($\\eta_C$), **heat pump** ($\\text{ITK}_C$), or **refrigerator** ($\\text{STK}_C$).',
      'Use **exact ratios** ($T_H/T_L = Q_H/Q_L$ and unrounded COPs) to avoid rounding drift when solving for $Q$, $W$, or $T$.',
      'Cross-check feasibility claims against the Carnot bound and verify **$\\text{ITK}_C - \\text{STK}_C = 1$** whenever both COPs share the same reservoirs.',
    ],
    theory: [
      {
        heading: 'Quick Reference: Carnot Bounds & Relations',
        body: 'All 7 Chapter 5 problems use absolute energy magnitudes ($W = Q_H - Q_L$) and require Kelvin reservoir temperatures. No property tables are needed.',
        table: {
          headers: ['Device', 'Performance Metric', 'Carnot (Maximum) Limit'],
          rows: [
            ['**Heat Engine**', '$\\eta = W/Q_H = 1 - Q_L/Q_H$', '$\\eta_C = 1 - T_L/T_H$'],
            ['**Heat Pump**', '$\\text{ITK} = Q_H/W$', '$\\text{ITK}_C = T_H/(T_H - T_L)$'],
            ['**Refrigerator**', '$\\text{STK} = Q_L/W$', '$\\text{STK}_C = T_L/(T_H - T_L)$'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'A higher sink temperature $T_L$ lowers $\\eta_C$, while a wider temperature lift $T_H - T_L$ sharply lowers both $\\text{ITK}_C$ and $\\text{STK}_C$.',
        },
      },
    ],
    examples: ch5ProblemsExamples,
  },
];
