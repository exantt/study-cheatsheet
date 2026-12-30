import type { Topic } from '../../../../types/course';
import {
  systemsEliminationExamples,
  systemsNormalMatrixExamples,
} from '../examples/lecture13';
import {
  laplaceBasicsExamples,
  laplaceOdeSystemsExamples,
} from '../examples/lecture14';
import { powerSeriesExamples } from '../examples/lecture15';

export const systemsLaplaceTopics: Topic[] = [
  {
    id: 'systems-normal-matrix',
    branchId: 'systems-laplace',
    title: 'Normal & Matrix Form of Systems',
    titleEn: 'Normal & Matrix Form',
    totalLectureExamples: systemsNormalMatrixExamples.length,
    generalFormLatex: "\\mathbf{x}' = A(t)\\mathbf{x} + \\mathbf{F}(t)",
    previewExampleLatex: "y^{(4)}+3y''-\\sin(t)y'+8y=t^2",
    shortHint: 'Convert an n-th order DE into a 1st-order system and matrix notation',
    algorithm: [
      "To convert an $n$-th order DE into a 1st-order system, introduce $n$ new functions: $x_1 = y,\\; x_2 = y',\\; \\dots,\\; x_n = y^{(n-1)}$.",
      "Write the automatic chain of derivatives: $x_1' = x_2,\\; x_2' = x_3,\\; \\dots,\\; x_{n-1}' = x_n$.",
      "Solve the original DE for the highest derivative $y^{(n)} = x_n'$ in terms of $t$ and $x_1, \\dots, x_n$.",
      "Transfer initial conditions $y(0), y'(0), \\dots$ directly to $x_1(0), x_2(0), \\dots$.",
      'To write the system in matrix form, collect coefficients of the unknowns into matrix $A(t)$ and the forcing terms into vector $\\mathbf{F}(t)$.',
    ],
    theory: [
      {
        heading: 'Why Move from a Single DE to a System?',
        body: 'In real physics, biology, and economics, one quantity rarely evolves in isolation: usually **the rate of change of $x$ depends on $y$, and the rate of change of $y$ depends on $x$** (predator–prey populations, coupled pendulums, two-loop electrical circuits). That is a **system of differential equations**.\n\nIt turns out that **any** $n$-th order linear DE can also be rewritten as a system of **$n$ first-order equations** — which is exactly how DEs are stored and solved numerically on computers (via Euler, Runge–Kutta, etc.).',
      },
      {
        heading: 'Normal Form and Matrix Notation',
        body: "In **normal form**, the left-hand side of each equation holds just **one first derivative**, while the right-hand side is a linear combination of the unknown functions plus a forcing function of $t$. This packs neatly into a single vector equation $\\mathbf{x}' = A(t)\\mathbf{x} + \\mathbf{F}(t)$:",
        formula:
          "\\begin{pmatrix} x_1' \\\\ x_2' \\end{pmatrix} = \\begin{pmatrix} a_{11}(t) & a_{12}(t) \\\\ a_{21}(t) & a_{22}(t) \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} + \\begin{pmatrix} F_1(t) \\\\ F_2(t) \\end{pmatrix}",
        bullets: [
          "If $\\mathbf{F}(t) \\equiv \\mathbf{0}$, the system is **homogeneous**: $\\mathbf{x}' = A(t)\\mathbf{x}$.",
          "The row/column order of $A(t)$ is strict: row $i$ corresponds to the equation for $x_i'$, and column $j$ holds the coefficient of $x_j$ (put **$0$** if that variable is absent from the equation!).",
        ],
      },
      {
        heading: 'How to Reduce an $n$-th Order DE to a 1st-Order System',
        body: "Remember the simple \"state-variable chain\" rule: an $n$-th order equation needs exactly **$n$** new variables (from $y$ up through its $(n-1)$-th derivative). For instance, for a 3rd-order DE define $u = y,\\; v = y',\\; w = y''$ — the first two equations ($u' = v,\\; v' = w$) write themselves, and the third ($w' = y'''$) comes from isolating the highest derivative in the original DE.",
        callout: {
          kind: 'tip',
          text: "Double-check every sign when moving terms to the right-hand side! If $y'' + 3y' - 2y = t$, then $y'' = t - 3y' + 2y \\implies v' = 2u - 3v + t$.",
        },
      },
    ],
    examples: systemsNormalMatrixExamples,
  },
  {
    id: 'systems-elimination',
    branchId: 'systems-laplace',
    title: 'Operator Elimination for Systems',
    titleEn: 'Operator Elimination',
    totalLectureExamples: systemsEliminationExamples.length,
    generalFormLatex: '(L_1 L_4 - L_2 L_3)x = L_4 f_1 - L_2 f_2',
    previewExampleLatex: "x' = y,\\; y' = x",
    shortHint: 'Rewrite the system using D = d/dt and eliminate one unknown',
    algorithm: [
      'Write all equations in operator form ($D = \\frac{d}{dt}$), keeping $x$ and $y$ terms on the left and functions of $t$ on the right.',
      'Eliminate one unknown (e.g., $y$) by cross-applying operators: $(L_1 L_4 - L_2 L_3)x = L_4 f_1 - L_2 f_2$.',
      'Solve the resulting single constant-coefficient linear DE to find $x(t)$.',
      "Find the second function $y(t)$ by substituting into the simplest equation of the system (ideally solving algebraically or via $x'$).",
      'Check that the number of **independent** arbitrary constants equals the order of $L_1 L_4 - L_2 L_3$! If an \"extra\" constant appears, substitute back into the second equation to express it in terms of the others.',
    ],
    theory: [
      {
        heading: 'Intuition: High-School Elimination, Now with $D$',
        body: 'Remember solving $\\begin{cases} ax + by = f_1 \\\\ cx + dy = f_2 \\end{cases}$ in algebra? Multiply equation 1 by $d$, equation 2 by $b$, and subtract — $y$ disappears!\n\nFor **constant-coefficient** linear systems, the operators $L_1, L_2, L_3, L_4$ (polynomials in $D = \\frac{d}{dt}$) **commute** ($L_4 L_2 = L_2 L_4$ — Lecture 8!). So we cross-multiply in the exact same way to isolate a **single ordinary DE** for one unknown:',
        formula:
          '\\begin{cases} L_1 x + L_2 y = f_1(t) \\\\ L_3 x + L_4 y = f_2(t) \\end{cases} \\implies \\begin{cases} (L_1 L_4 - L_2 L_3)x = L_4 f_1 - L_2 f_2 \\\\ (L_1 L_4 - L_2 L_3)y = L_1 f_2 - L_3 f_1 \\end{cases}',
      },
      {
        heading: 'Important: Apply the Operator to the Right-Hand Side Too!',
        body: 'A common beginner mistake is writing $(L_1 L_4 - L_2 L_3)x$ on the left while leaving the untouched $f_1, f_2$ on the right! Remember: if you apply $L_4 = D - 3$ to the **first equation**, you must apply it to $f_1(t)$ as well — e.g., $(D - 3)(e^{2t}) = 2e^{2t} - 3e^{2t} = -e^{2t}$!',
      },
      {
        heading: 'How Many Constants You Should Have (and Where \"Extra\" Ones Come From)',
        body: 'The true number of independent arbitrary constants in the general solution **always equals the order of the operator determinant** $\\Delta = L_1 L_4 - L_2 L_3$. (For a standard first-order $2\\times 2$ system, the order of $\\Delta$ is $2$; for the 2nd-order system in Example 5, it is $4$.)',
        bullets: [
          '**Best way to find $y(t)$:** solve for $y(t)$ **algebraically** from one of the equations using $x(t)$ and its derivatives (no extra integration means no extra constants!).',
          '**If you had to integrate** (or solved the second DE $(L_1L_4 - L_2L_3)y = \\dots$ separately), **extra constants** $c_3, c_4$ appear. Plug the pair $(x(t), y(t))$ back into the original system and express the extra constants in terms of $c_1, c_2$!',
          '**Bonus shortcut:** before cross-multiplying, check whether adding or subtracting the equations immediately cancels terms (as in Example 6, where $2y\'$ and $3x$ drop right out!).',
        ],
        callout: {
          kind: 'warning',
          text: 'Operator elimination with $D$ works **only for constant coefficients** (variable-coefficient operators do not commute). And when initial conditions are given at $t = 0$, the **Laplace transform** (Lecture 14) is often faster!',
        },
      },
    ],
    examples: systemsEliminationExamples,
  },
  {
    id: 'laplace-basics',
    branchId: 'systems-laplace',
    title: 'Laplace Transform: Table, L⁻¹ & Convolution',
    titleEn: 'Laplace Basics & Convolution',
    totalLectureExamples: laplaceBasicsExamples.length,
    generalFormLatex: 'F(s) = \\int_0^\\infty e^{-st} f(t)\\,dt',
    previewExampleLatex: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{s+4}{s^2+4s+8}\\right\\}',
    shortHint: 'Forward & inverse transforms, shifting, s-differentiation, and convolution',
    algorithm: [
      'For the forward transform $\\mathcal{L}\\{f(t)\\}$, use linearity, the basic table, and the shifting / $t^n$-multiplication properties.',
      'For the inverse transform $\\mathcal{L}^{-1}\\{F(s)\\}$, inspect the denominator first:',
      '— if the denominator is **irreducible** over the reals ($s^2 + ps + q$), **complete the square** $(s-a)^2 + b^2$ and rewrite the numerator in terms of $(s-a)$ and $b$;',
      '— if it **factors**, use **partial fractions**;',
      '— if it is a product $F(s)G(s)$ with simple inverse transforms, apply the **convolution theorem**: $(f*g)(t) = \\int_0^t f(\\tau)g(t-\\tau)\\,d\\tau$.',
    ],
    theory: [
      {
        heading: 'Why We Need the Laplace Transform (the Logarithm Analogy)',
        body: 'Recall how logarithms turn hard **multiplication** into easy **addition** ($\\ln(ab) = \\ln a + \\ln b$): move to log-world → add → return via $e^x$.\n\nThe **Laplace transform** $\\mathcal{L}$ plays the exact same role for differential equations: it converts a time function $f(t)$ ($t > 0$) into a function of $s$ — **$F(s) = \\mathcal{L}\\{f(t)\\}$**. In the $s$-domain, **differentiation becomes ordinary multiplication by $s$**, turning a DE into a high-school algebraic equation! After solving for $F(s)$, we return to the $t$-domain via the inverse transform $\\mathcal{L}^{-1}\\{F(s)\\}$.',
        formula: 'F(s) = \\mathcal{L}\\{f(t)\\} = \\int_0^\\infty e^{-st} f(t)\\,dt, \\qquad f(t) = \\mathcal{L}^{-1}\\{F(s)\\}',
        bullets: [
          '**Domain of convergence ($s > a$):** the exponential $e^{-st}$ must outgrow $f(t)$ as $t \\to \\infty$ so the improper integral converges.',
          '**Linearity:** $\\mathcal{L}\\{af + bg\\} = a\\mathcal{L}\\{f\\} + b\\mathcal{L}\\{g\\}$ (and likewise for $\\mathcal{L}^{-1}$!).',
        ],
      },
      {
        heading: 'Table of Basic Laplace Transforms',
        body: 'Know this table cold — almost every problem reduces to combining its rows:',
        table: {
          headers: ['Function $f(t)$', 'Transform $F(s) = \\mathcal{L}\\{f(t)\\}$', 'Condition on $s$'],
          rows: [
            ['$1$', '$\\dfrac{1}{s}$', '$s > 0$'],
            ['$t^n$ ($n=0,1,2,\\dots$)', '$\\dfrac{n!}{s^{n+1}}$', '$s > 0$'],
            ['$e^{at}$', '$\\dfrac{1}{s - a}$', '$s > a$'],
            ['$\\sin(at)$', '$\\dfrac{a}{s^2 + a^2}$', '$s > 0$'],
            ['$\\cos(at)$', '$\\dfrac{s}{s^2 + a^2}$', '$s > 0$'],
            ['$t^n e^{at}$', '$\\dfrac{n!}{(s - a)^{n+1}}$', '$s > a$'],
            ['$e^{at}\\sin(bt)$', '$\\dfrac{b}{(s - a)^2 + b^2}$', '$s > a$'],
            ['$e^{at}\\cos(bt)$', '$\\dfrac{s - a}{(s - a)^2 + b^2}$', '$s > a$'],
          ],
        },
      },
      {
        heading: 'Three Core Properties (Shifting, $t^n$ Multiplication, Convolution)',
        body: 'How do you transform products that are not in the basic table? (Remember: $\\mathcal{L}\\{fg\\} \\neq \\mathcal{L}\\{f\\}\\mathcal{L}\\{g\\}$!)',
        bullets: [
          '**First shifting theorem ($s$-shift):** multiplying by $e^{at}$ in $t$-space simply shifts $s \\to s - a$ in $s$-space: $\\mathcal{L}\\{e^{at}f(t)\\} = F(s - a)$. Example: from $\\mathcal{L}\\{\\cos 2x\\} = \\frac{s}{s^2+4}$ we instantly get $\\mathcal{L}\\{e^{-x}\\cos 2x\\} = \\frac{s+1}{(s+1)^2+4}$.',
          "**Differentiation in $s$ (multiplication by $t^n$):** $\\mathcal{L}\\{t^n f(t)\\} = (-1)^n \\frac{d^n}{ds^n} F(s)$. For $n=1$ this is just $-F'(s)$! If **both** $e^{at}$ and $t^n$ appear (like $t e^{2t}\\cos 7t$), apply $-F'(s)$ to $\\cos 7t$ first, **then** shift $s \\to s - 2$!",
          '**Convolution theorem:** multiplication **in $s$-space** corresponds not to ordinary multiplication, but to the **convolution integral** in $t$-space: $(f * g)(t) = \\int_0^t f(\\tau)g(t - \\tau)\\,d\\tau$, with $\\mathcal{L}\\{f * g\\} = F(s)G(s) \\iff \\mathcal{L}^{-1}\\{F(s)G(s)\\} = (f * g)(t)$. Convolution is commutative ($f*g = g*f$), so give the shifted argument $(t - \\tau)$ to whichever function is simpler!',
        ],
      },
      {
        heading: 'Choosing the Right Inverse Transform $\\mathcal{L}^{-1}$ Trick',
        body: 'Look straight at the denominator of $F(s)$:',
        bullets: [
          '**Irreducible quadratic** ($D < 0$, like $s^2 + 4s + 8$): **complete the square** $(s - a)^2 + b^2$! Then rewrite the numerator in terms of $(s - a)$ (e.g., $s + 4 = (s + 2) + 2$) to split into $e^{at}\\cos bt$ and $e^{at}\\sin bt$.',
          '**Factorable denominator** (like $s^2 + 3s + 2 = (s+1)(s+2)$ or $s^3 + 3s^2 = s^2(s+3)$): use **partial fractions**.',
          '**Power of a shifted binomial** $\\frac{s}{(s+1)^5}$: skip long partial fractions — rewrite the numerator as $(s + 1) - 1$ and divide term by term!',
          '**Leading coefficient on $s$** (like $\\frac{1}{3s - 5}$): factor out $3$ first — $\\frac{1}{3}\\cdot\\frac{1}{s - 5/3}$!',
        ],
        callout: {
          kind: 'tip',
          text: 'Mind the constants for $\\sin$ and $t^n$: for $\\mathcal{L}^{-1}\\{\\frac{3}{s^2+25}\\}$ the numerator needs **$5$**, so multiply and divide by $5$ to get $\\frac{3}{5}\\sin 5t$. Likewise, $\\frac{1}{s^4}$ needs **$3! = 6$**, giving $\\frac{1}{6}t^3$.',
        },
      },
    ],
    examples: laplaceBasicsExamples,
  },
  {
    id: 'laplace-ode-systems',
    branchId: 'systems-laplace',
    title: 'Solving IVPs & Systems via Laplace',
    titleEn: 'Solving IVPs & Systems via Laplace',
    totalLectureExamples: laplaceOdeSystemsExamples.length,
    generalFormLatex: "\\mathcal{L}\\{y''\\} = s^2 Y - sy(0) - y'(0)",
    previewExampleLatex: "y'' - 6y' + 5y = 3e^{2t}",
    shortHint: 'Transform the DE (or system) into algebra in s, solve for Y(s), apply L⁻¹',
    algorithm: [
      'Apply $\\mathcal{L}$ to both sides of the equation (or every equation in the system), substituting the initial conditions at $t = 0$ immediately.',
      "Solve the resulting **algebraic** equation (or $2\\times 2$ system via Cramer's rule / elimination) for $Y(s)$ (and $X(s)$).",
      'Decompose $Y(s)$ using partial fractions (or complete the square).',
      'Apply the inverse transform $\\mathcal{L}^{-1}\\{Y(s)\\}$ to obtain the final particular solution $y(t)$ with all initial conditions already built in!',
    ],
    theory: [
      {
        heading: 'Why Differentiation Becomes Multiplication by $s$ (Derivation)',
        body: "Start from the definition $\\mathcal{L}\\{y'\\} = \\int_0^\\infty e^{-st} y'(t)\\,dt$ and integrate **by parts** ($u = e^{-st}$, $dv = y'(t)\\,dt \\implies du = -s e^{-st}\\,dt$, $v = y(t)$):\n\nAt infinity $e^{-st} y(t) \\to 0$, at $t = 0$ we get $-y(0)$, and the remaining integral is exactly $+s\\mathcal{L}\\{y\\}$! Repeating the trick for $y''$ and $y'''$ gives the key formulas:",
        formula: "\\mathcal{L}\\{y'\\} = sY - y(0), \\qquad \\mathcal{L}\\{y''\\} = s^2 Y - sy(0) - y'(0)",
        bullets: [
          "For 3rd order: $\\mathcal{L}\\{y'''\\} = s^3 Y(s) - s^2 y(0) - sy'(0) - y''(0)$.",
          "Notice the sign pattern: $s^n Y$ has a **plus** sign, while every initial value $y(0), y'(0), \\dots$ has a **minus** sign, with the power of $s$ stepping down by $1$ each time!",
        ],
      },
      {
        heading: "Laplace's Big Advantage Over Classical Methods",
        body: "Classical methods (Lectures 9–12) take **three** separate steps: find $y_h$, find $y_p$, then differentiate $y_h + y_p$ and solve a system for $c_1, c_2$. With Laplace transforms, **the initial conditions $y(0), y'(0)$ are baked in at Step 1**, and $\\mathcal{L}^{-1}\\{Y(s)\\}$ hands you the final answer directly (no $c_1, c_2$ and no separate $y_p$ search!).",
      },
      {
        heading: 'Solving Systems and the Cover-Up Shortcut',
        body: "For **constant-coefficient linear systems** with initial conditions at $t = 0$, apply $\\mathcal{L}$ to each equation: you get an ordinary $2\\times 2$ algebraic system for $X(s)$ and $Y(s)$, solved by substitution or Cramer's rule. Common factors between numerator and denominator often cancel (like $(s - 3)$ in Example 6) — always check!",
        callout: {
          kind: 'tip',
          text: "Shortcut for distinct linear factors (**cover-up method**): if $Y(s) = \\frac{P(s)}{(s - a)(s - b)(s - c)}$, find the coefficient $A$ of $\\frac{A}{s - a}$ instantly — mentally **cover up** $(s - a)$ in the denominator and plug $s = a$ into what remains! Always run a 5-second sanity check at the end: evaluate $y(t)$ and $y'(t)$ at $t = 0$ and compare with the given initial conditions.",
        },
      },
    ],
    examples: laplaceOdeSystemsExamples,
  },
  {
    id: 'power-series-solutions',
    branchId: 'systems-laplace',
    title: 'Power Series Solutions',
    titleEn: 'Power Series Solutions',
    totalLectureExamples: powerSeriesExamples.length,
    generalFormLatex: 'y(x) = \\sum_{n=0}^{\\infty} c_n(x - a)^n',
    previewExampleLatex: "(x - 3)y' + 2y = 0",
    shortHint: 'Substitute a power series, shift indices, and solve the recurrence for cₙ',
    algorithm: [
      'Assume a power series solution centered at $a = 0$: $y = \\sum_{n=0}^{\\infty} c_n x^n$.',
      "Differentiate term by term as many times as needed: $y' = \\sum_{n=1}^{\\infty} n c_n x^{n-1}$ and $y'' = \\sum_{n=2}^{\\infty} n(n - 1)c_n x^{n-2}$.",
      'Substitute into the DE and distribute any polynomial factors (like $x$, $x^2$, or $x - 3$) directly into the sums.',
      'Shift summation indices so every series contains $x^n$, and peel off any low-order terms ($n = 0$, $n = 1$, ...) so all remaining sums share the same lower index.',
      'Combine into a single sum and apply the identity principle (set each coefficient of $x^n$ to $0$) to obtain the recurrence relation.',
      'Compute coefficients recursively in terms of $c_0$ (and $c_1$ for 2nd order), group by arbitrary constants, and sum into known Maclaurin series whenever possible.',
    ],
    theory: [
      {
        heading: 'What Is a Power Series?',
        body: 'Many differential equations with variable coefficients cannot be solved using elementary combinations of $e^x$, $\\sin x$, or polynomials. Instead, we look for a solution as an **infinite polynomial** — a **power series** centered at $x = a$ (most often $a = 0$):\n\nOn any interval $I$ where the partial sums $\\sum_{n=0}^{N} c_n x^n$ approach a finite limit as $N \\to \\infty$, the series converges and defines a smooth function $f(x)$. Even a finite partial sum gives a remarkably accurate approximation — for example, for $e^x$ the partial sum with $N = 10$ tracks the true curve far more closely than $N = 5$.',
        formula:
          '\\sum_{n=0}^{\\infty} c_n(x - a)^n = c_0 + c_1(x - a) + c_2(x - a)^2 + \\cdots \\xrightarrow{\\;a = 0\\;} \\sum_{n=0}^{\\infty} c_n x^n',
      },
      {
        heading: 'Common Power Series Expansions',
        body: 'After solving a recurrence relation, you can often recognize one of these standard series and write the answer in closed form:',
        table: {
          headers: ['Function', 'Power series expansion', 'Convergence'],
          rows: [
            ['$e^x$', '$\\sum_{n=0}^{\\infty} \\dfrac{x^n}{n!} = 1 + x + \\dfrac{x^2}{2!} + \\dfrac{x^3}{3!} + \\cdots$', 'All $x \\in \\mathbb{R}$'],
            ['$\\cos x$', '$\\sum_{n=0}^{\\infty} \\dfrac{(-1)^n x^{2n}}{(2n)!} = 1 - \\dfrac{x^2}{2!} + \\dfrac{x^4}{4!} - \\cdots$', 'All $x \\in \\mathbb{R}$'],
            ['$\\sin x$', '$\\sum_{n=0}^{\\infty} \\dfrac{(-1)^n x^{2n+1}}{(2n + 1)!} = x - \\dfrac{x^3}{3!} + \\dfrac{x^5}{5!} - \\cdots$', 'All $x \\in \\mathbb{R}$'],
            ['$\\ln(1 + x)$', '$\\sum_{n=1}^{\\infty} \\dfrac{(-1)^{n+1} x^n}{n} = x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3} - \\cdots$', '$-1 < x \\le 1$'],
            ['$\\dfrac{1}{1 - x}$', '$\\sum_{n=0}^{\\infty} x^n = 1 + x + x^2 + x^3 + \\cdots$', '$|x| < 1$'],
          ],
        },
      },
      {
        heading: 'Differentiation, Addition, and Index Shifting',
        body: 'Within its interval of convergence, a power series behaves just like a polynomial — you can differentiate it term by term (for instance, differentiating $\\frac{1}{1 - x} = \\sum_{n=0}^{\\infty} x^n$ immediately yields $\\frac{1}{(1 - x)^2} = \\sum_{n=1}^{\\infty} n x^{n-1}$). To add or subtract two series, they **must** share the same starting index and the same power $x^n$.',
        formula:
          '\\sum_{n=T}^{\\infty} a_n x^n = \\sum_{n=T+k}^{\\infty} a_{n-k} x^{n-k} = \\sum_{n=T-k}^{\\infty} a_{n+k} x^{n+k}',
        bullets: [
          '**Peeling off initial terms:** when one sum starts higher than another, pull out the extra leading terms separately: $\\sum_{n=0}^{\\infty} c_n x^n = c_0 + c_1 x + \\sum_{n=2}^{\\infty} c_n x^n$.',
          '**Dropping zero leading terms:** a sum like $\\sum_{n=1}^{\\infty} n c_n x^n$ can safely start at $n = 0$ because its $n = 0$ term is $0 \\cdot c_0 = 0$.',
        ],
      },
      {
        heading: 'Identity Principle and Recurrence Relations',
        body: 'If two power series agree on an open interval $I$, then **all corresponding coefficients are equal**: $\\sum_{n=0}^{\\infty} a_n x^n = \\sum_{n=0}^{\\infty} b_n x^n \\implies a_n = b_n$ for every $n \\ge 0$. In particular, $\\sum_{n=0}^{\\infty} a_n x^n = 0$ forces $a_n = 0$ for every $n \\ge 0$, which yields the **recurrence relation** linking higher coefficients to earlier ones.',
        callout: {
          kind: 'warning',
          text: 'Before setting coefficients to zero, make sure **both** the exponent $x^n$ **and** the lower summation index match across every sum. Handle leftover low-order terms separately (for example, $2c_2 = 0$ when solving $(x^2 + 1)y\'\' + xy\' + 2xy = 0$).',
        },
      },
      {
        heading: 'Radius of Convergence',
        body: 'For a power series $\\sum c_n(x - a)^n$, if the limit $\\rho = \\lim_{n \\to \\infty} \\left|\\dfrac{c_n}{c_{n+1}}\\right|$ exists (finite or infinite), then $\\rho$ is the **radius of convergence**:',
        bullets: [
          '**$\\rho = 0$:** the series diverges for every $x \\neq a$.',
          '**$0 < \\rho < \\infty$:** converges for $|x - a| < \\rho$ and diverges for $|x - a| > \\rho$.',
          '**$\\rho = \\infty$:** converges for every real $x$.',
        ],
        callout: {
          kind: 'tip',
          text: 'Count your free constants as a sanity check: a **1st-order** DE leaves **one** arbitrary constant ($c_0$), while a **2nd-order** DE leaves **two** arbitrary constants ($c_0$ and $c_1$) corresponding to two linearly independent series solutions.',
        },
      },
    ],
    examples: powerSeriesExamples,
  },
];
