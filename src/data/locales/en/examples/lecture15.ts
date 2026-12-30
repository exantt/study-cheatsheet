import type { WorkedExample } from '../../../../types/course';

export const powerSeriesExamples: WorkedExample[] = [
  {
    id: 'power-series-ex-1',
    source: 'Lecture 15, pp. 5–6',
    problem: 'Solve the first-order differential equation using the power series method:',
    problemMath: "y' + 2y = 0",
    steps: [
      {
        title: 'Assume a power series solution and differentiate',
        math: "y = \\sum_{n=0}^{\\infty} c_n x^n, \\qquad y' = \\sum_{n=1}^{\\infty} n c_n x^{n-1}",
        explanation:
          'We seek a solution centered at $a = 0$. Differentiating term by term drops the constant term $c_0$, so the sum for $y\'$ starts at $n = 1$.',
      },
      {
        title: 'Substitute into the equation',
        math: '\\sum_{n=1}^{\\infty} n c_n x^{n-1} + 2\\sum_{n=0}^{\\infty} c_n x^n = 0',
        explanation:
          'Before combining the two sums, both series must share the same power $x^n$ and the same starting index.',
      },
      {
        title: 'Shift the index in the first sum ($n \\to n + 1$)',
        math: '\\sum_{n=0}^{\\infty} (n + 1)c_{n+1} x^n + 2\\sum_{n=0}^{\\infty} c_n x^n = \\sum_{n=0}^{\\infty}\\bigl[(n + 1)c_{n+1} + 2c_n\\bigr]x^n = 0',
        explanation:
          'Replacing $n$ with $n + 1$ lowers the starting index from $n = 1$ to $n = 0$ and changes $x^{n-1}$ into $x^n$.',
      },
      {
        title: 'Apply the identity principle to get the recurrence relation',
        math: '(n + 1)c_{n+1} + 2c_n = 0 \\implies c_{n+1} = -\\frac{2}{n + 1}c_n \\qquad (n \\ge 0)',
        explanation:
          'Because the power series equals zero identically, every coefficient of $x^n$ must vanish.',
      },
      {
        title: 'Compute successive coefficients and recognize the function',
        math: 'c_1 = -2c_0, \\quad c_2 = \\frac{(-2)^2}{2!}c_0, \\quad c_3 = \\frac{(-2)^3}{3!}c_0 \\implies c_n = \\frac{(-2)^n}{n!}c_0',
        explanation:
          'Factoring out the single arbitrary constant $c_0$ reveals the Maclaurin series of $e^{-2x}$.',
      },
    ],
    answerMath: 'y(x) = c_0\\sum_{n=0}^{\\infty}\\frac{(-2)^n}{n!}x^n = c_0 e^{-2x}',
  },
  {
    id: 'power-series-ex-2',
    source: 'Lecture 15, p. 7',
    problem: 'Solve the variable-coefficient equation using the power series method:',
    problemMath: "(x - 3)y' + 2y = 0",
    steps: [
      {
        title: 'Substitute $y$ and $y\'$ and distribute $(x - 3)$',
        math: '\\sum_{n=1}^{\\infty} n c_n x^n - 3\\sum_{n=1}^{\\infty} n c_n x^{n-1} + 2\\sum_{n=0}^{\\infty} c_n x^n = 0',
        explanation:
          'Multiplying $x^{n-1}$ by $x$ restores $x^n$ in the first sum, while multiplying by $-3$ leaves $x^{n-1}$ in the second sum.',
      },
      {
        title: 'Align starting indices and powers',
        math: '\\sum_{n=0}^{\\infty} n c_n x^n - 3\\sum_{n=0}^{\\infty} (n + 1)c_{n+1} x^n + 2\\sum_{n=0}^{\\infty} c_n x^n = \\sum_{n=0}^{\\infty}\\bigl[(n + 2)c_n - 3(n + 1)c_{n+1}\\bigr]x^n = 0',
        explanation:
          'The first sum can start at $n = 0$ because its $n = 0$ term is $0 \\cdot c_0 = 0$. In the second sum, shift $n \\to n + 1$.',
      },
      {
        title: 'Extract the recurrence relation',
        math: 'c_{n+1} = \\frac{n + 2}{3(n + 1)}c_n \\qquad (n \\ge 0)',
        explanation:
          'Setting the combined coefficient of $x^n$ equal to zero gives $c_{n+1}$ directly in terms of $c_n$.',
      },
      {
        title: 'Compute terms and spot the telescoping pattern',
        math: 'c_1 = \\frac{2}{3}c_0, \\quad c_2 = \\frac{3}{3 \\cdot 2}c_1 = \\frac{3}{3^2}c_0, \\quad c_3 = \\frac{4}{3 \\cdot 3}c_2 = \\frac{4}{3^3}c_0, \\quad c_4 = \\frac{5}{3^4}c_0',
        explanation:
          'Adjacent numerators and denominators cancel, leaving the clean general formula $c_n = \\frac{n + 1}{3^n}c_0$ for all $n \\ge 0$.',
      },
      {
        title: 'Write the series solution (and optional closed form)',
        math: 'y(x) = c_0\\sum_{n=0}^{\\infty}\\frac{n + 1}{3^n}x^n = c_0\\sum_{n=0}^{\\infty}(n + 1)\\!\\left(\\frac{x}{3}\\right)^n = \\frac{c_0}{(1 - x/3)^2} \\quad (|x| < 3)',
        explanation:
          'Differentiating the geometric series $\\frac{1}{1 - u} = \\sum_{n=0}^{\\infty} u^n$ gives $\\frac{1}{(1 - u)^2} = \\sum_{n=0}^{\\infty} (n + 1)u^n$; here $u = x/3$.',
      },
    ],
    answerMath: 'y(x) = c_0\\sum_{n=0}^{\\infty}\\frac{n + 1}{3^n}x^n = \\frac{c_0}{(1 - x/3)^2} \\quad (|x| < 3)',
  },
  {
    id: 'power-series-ex-3',
    source: 'Lecture 15, p. 8',
    problem: 'Use the power series method to solve the second-order equation:',
    problemMath: "y'' + y = 0",
    steps: [
      {
        title: 'Substitute $y$ and $y\'\'$ into the equation',
        math: '\\sum_{n=2}^{\\infty} n(n - 1)c_n x^{n-2} + \\sum_{n=0}^{\\infty} c_n x^n = 0',
        explanation:
          'Differentiating twice kills both $c_0$ and $c_1 x$, so the series for $y\'\'$ begins at $n = 2$.',
      },
      {
        title: 'Shift the index in the first sum ($n \\to n + 2$)',
        math: '\\sum_{n=0}^{\\infty}\\bigl[(n + 2)(n + 1)c_{n+2} + c_n\\bigr]x^n = 0',
        explanation:
          'Replacing $n$ with $n + 2$ turns $x^{n-2}$ into $x^n$ and aligns the starting index to $n = 0$.',
      },
      {
        title: 'Write the recurrence relation',
        math: 'c_{n+2} = -\\frac{c_n}{(n + 2)(n + 1)} \\qquad (n \\ge 0)',
        explanation:
          'Because the index jumps by $2$, even and odd coefficients form two independent chains driven by the arbitrary constants $c_0$ and $c_1$.',
      },
      {
        title: 'Compute even and odd coefficients separately',
        math: 'c_{2k} = \\frac{(-1)^k}{(2k)!}c_0, \\qquad c_{2k+1} = \\frac{(-1)^k}{(2k + 1)!}c_1 \\qquad (k \\ge 0)',
        explanation:
          'Specifically: $c_2 = -\\frac{c_0}{2!},\\; c_4 = \\frac{c_0}{4!},\\; \\dots$ and $c_3 = -\\frac{c_1}{3!},\\; c_5 = \\frac{c_1}{5!},\\; \\dots$.',
      },
      {
        title: 'Group by $c_0$ and $c_1$ and sum the series',
        math: 'y(x) = c_0\\!\\left(1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots\\right) + c_1\\!\\left(x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots\\right) = c_0\\cos x + c_1\\sin x',
        explanation:
          'Both series converge for all $x \\in \\mathbb{R}$, recovering the classic general solution of the harmonic oscillator.',
      },
    ],
    answerMath:
      'y(x) = c_0\\sum_{k=0}^{\\infty}\\frac{(-1)^k x^{2k}}{(2k)!} + c_1\\sum_{k=0}^{\\infty}\\frac{(-1)^k x^{2k+1}}{(2k + 1)!} = c_0\\cos x + c_1\\sin x',
  },
  {
    id: 'power-series-ex-4',
    source: 'Lecture 15, p. 9',
    problem: 'Find the power series solution about $x = 0$:',
    problemMath: "(x^2 + 1)y'' + x y' + 2xy = 0",
    steps: [
      {
        title: 'Expand and substitute $y$, $y\'$, and $y\'\'$',
        math: '\\sum_{n=2}^{\\infty} n(n - 1)c_n x^n + \\sum_{n=2}^{\\infty} n(n - 1)c_n x^{n-2} + \\sum_{n=1}^{\\infty} n c_n x^n + 2\\sum_{n=0}^{\\infty} c_n x^{n+1} = 0',
        explanation:
          'Distributing $(x^2 + 1)y\'\' = x^2 y\'\' + y\'\'$ splits the second derivative into one series with $x^n$ and one with $x^{n-2}$.',
      },
      {
        title: 'Shift indices and peel off the $n = 0$ constant term',
        math: '2c_2 + \\sum_{n=1}^{\\infty}\\bigl[(n + 2)(n + 1)c_{n+2} + n^2 c_n + 2c_{n-1}\\bigr]x^n = 0',
        explanation:
          'Shift $n \\to n + 2$ in the 2nd sum and $n \\to n - 1$ in the 4th sum. Since the 4th sum starts at $n = 1$, pull out the $n = 0$ term ($2c_2$) from the 2nd sum. Also note $n(n - 1) + n = n^2$ (and its $n = 1$ term from $x^2y\'\'$ is $0$).',
      },
      {
        title: 'Apply the identity principle',
        math: 'c_2 = 0, \\qquad c_{n+2} = -\\frac{n^2 c_n + 2c_{n-1}}{(n + 2)(n + 1)} \\qquad (n \\ge 1)',
        explanation:
          'The constant term forces $c_2 = 0$, while $c_0$ and $c_1$ remain arbitrary constants.',
      },
      {
        title: 'Compute the first few coefficients in terms of $c_0$ and $c_1$',
        math: '\\begin{aligned} n=1:\\quad c_3 &= -\\frac{c_1 + 2c_0}{6} = -\\frac{1}{3}c_0 - \\frac{1}{6}c_1 \\\\ n=2:\\quad c_4 &= -\\frac{4c_2 + 2c_1}{12} = -\\frac{1}{6}c_1 \\\\ n=3:\\quad c_5 &= -\\frac{9c_3 + 2c_2}{20} = \\frac{3}{20}c_0 + \\frac{3}{40}c_1 \\\\ n=4:\\quad c_6 &= -\\frac{16c_4 + 2c_3}{30} = \\frac{1}{45}c_0 + \\frac{1}{10}c_1 \\end{aligned}',
        explanation:
          'Notice how $c_2 = 0$ simplifies $c_4$ and $c_5$, while $c_6$ picks up contributions from both $c_4$ and $c_3$.',
      },
      {
        title: 'Group the series by $c_0$ and $c_1$',
        math: 'y(x) = c_0\\!\\left(1 - \\frac{1}{3}x^3 + \\frac{3}{20}x^5 + \\frac{1}{45}x^6 + \\cdots\\right) + c_1\\!\\left(x - \\frac{1}{6}x^3 - \\frac{1}{6}x^4 + \\frac{3}{40}x^5 + \\frac{1}{10}x^6 + \\cdots\\right)',
        explanation:
          'This yields two linearly independent series solutions convergent at least for $|x| < 1$ (since $x^2 + 1$ vanishes at $x = \\pm i$, at distance $1$ from $x = 0$).',
      },
    ],
    answerMath:
      'y(x) = c_0\\!\\left(1 - \\frac{1}{3}x^3 + \\frac{3}{20}x^5 + \\frac{1}{45}x^6 + \\cdots\\right) + c_1\\!\\left(x - \\frac{1}{6}x^3 - \\frac{1}{6}x^4 + \\frac{3}{40}x^5 + \\frac{1}{10}x^6 + \\cdots\\right)',
  },
  {
    id: 'power-series-ex-5',
    source: 'Lecture 15, p. 10',
    problem: 'Find the general solution of the differential equation in a neighborhood of $x = 0$:',
    problemMath: "y'' - (x - 2)y' + 2y = 0",
    steps: [
      {
        title: 'Expand and substitute $y$, $y\'$, and $y\'\'$',
        math: '\\sum_{n=2}^{\\infty} n(n - 1)c_n x^{n-2} - \\sum_{n=1}^{\\infty} n c_n x^n + 2\\sum_{n=1}^{\\infty} n c_n x^{n-1} + 2\\sum_{n=0}^{\\infty} c_n x^n = 0',
        explanation:
          'First rewrite $-(x - 2)y\' = -xy\' + 2y\'$ so every term gives a single power of $x$.',
      },
      {
        title: 'Shift indices so all four sums run from $n = 0$ with $x^n$',
        math: '\\sum_{n=0}^{\\infty}\\bigl[(n + 2)(n + 1)c_{n+2} + 2(n + 1)c_{n+1} + (2 - n)c_n\\bigr]x^n = 0',
        explanation:
          'Shift $n \\to n + 2$ in the 1st sum and $n \\to n + 1$ in the 3rd sum. The 2nd sum can begin at $n = 0$ since $0 \\cdot c_0 = 0$.',
      },
      {
        title: 'Obtain the recurrence relation',
        math: 'c_{n+2} = \\frac{-2(n + 1)c_{n+1} + (n - 2)c_n}{(n + 2)(n + 1)} \\qquad (n \\ge 0)',
        explanation:
          'Both $c_0$ and $c_1$ are arbitrary constants; every higher coefficient is built from the previous two.',
      },
      {
        title: 'Compute coefficients up to $c_5$',
        math: '\\begin{aligned} n=0:\\quad c_2 &= \\frac{-2c_1 - 2c_0}{2} = -c_0 - c_1 \\\\ n=1:\\quad c_3 &= \\frac{-4c_2 - c_1}{6} = \\frac{2}{3}c_0 + \\frac{1}{2}c_1 \\\\ n=2:\\quad c_4 &= \\frac{-6c_3 + 0}{12} = -\\frac{1}{3}c_0 - \\frac{1}{4}c_1 \\\\ n=3:\\quad c_5 &= \\frac{-8c_4 + c_3}{20} = \\frac{1}{6}c_0 + \\frac{1}{8}c_1 \\end{aligned}',
        explanation:
          'At $n = 2$, the factor $(n - 2)$ vanishes, so $c_4 = -\\frac{1}{2}c_3$.',
      },
      {
        title: 'Group terms by $c_0$ and $c_1$',
        math: 'y(x) = c_0\\!\\left(1 - x^2 + \\frac{2}{3}x^3 - \\frac{1}{3}x^4 + \\frac{1}{6}x^5 - \\cdots\\right) + c_1\\!\\left(x - x^2 + \\frac{1}{2}x^3 - \\frac{1}{4}x^4 + \\frac{1}{8}x^5 - \\cdots\\right)',
        explanation:
          'Since the leading coefficient is $1$ (no singular points anywhere in the complex plane), both series converge for all $x \\in \\mathbb{R}$.',
      },
    ],
    answerMath:
      'y(x) = c_0\\!\\left(1 - x^2 + \\frac{2}{3}x^3 - \\frac{1}{3}x^4 + \\frac{1}{6}x^5 - \\cdots\\right) + c_1\\!\\left(x - x^2 + \\frac{1}{2}x^3 - \\frac{1}{4}x^4 + \\frac{1}{8}x^5 - \\cdots\\right)',
    note: 'Quick check: choosing $c_0 = 3$ and $c_1 = -4$ collapses all terms from $x^3$ onward to zero, giving the exact polynomial solution $y = x^2 - 4x + 3$.',
  },
];
