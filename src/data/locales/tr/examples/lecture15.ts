import type { WorkedExample } from '../../../../types/course';

export const powerSeriesExamples: WorkedExample[] = [
  {
    id: 'power-series-ex-1',
    source: 'Ders 15, s. 5–6',
    problem: 'Birinci mertebe diferansiyel denklemi kuvvet serileri yöntemiyle çözün:',
    problemMath: "y' + 2y = 0",
    steps: [
      {
        title: 'Kuvvet serisi çözümünü varsayın ve türevini alın',
        math: "y = \\sum_{n=0}^{\\infty} c_n x^n, \\qquad y' = \\sum_{n=1}^{\\infty} n c_n x^{n-1}",
        explanation:
          '$a = 0$ merkezli bir çözüm arıyoruz. Terim terim türev alındığında sabit $c_0$ terimi düştüğü için $y\'$ toplamı $n = 1$\'den başlar.',
      },
      {
        title: 'Denklemde yerine yazın',
        math: '\\sum_{n=1}^{\\infty} n c_n x^{n-1} + 2\\sum_{n=0}^{\\infty} c_n x^n = 0',
        explanation:
          'İki toplamı birleştirmeden önce her iki serinin de aynı $x^n$ kuvvetine ve aynı alt indekse sahip olması gerekir.',
      },
      {
        title: 'İlk toplamda indeks kaydırma yapın ($n \\to n + 1$)',
        math: '\\sum_{n=0}^{\\infty} (n + 1)c_{n+1} x^n + 2\\sum_{n=0}^{\\infty} c_n x^n = \\sum_{n=0}^{\\infty}\\bigl[(n + 1)c_{n+1} + 2c_n\\bigr]x^n = 0',
        explanation:
          '$n$ yerine $n + 1$ yazmak alt sınırı $n = 1$\'den $n = 0$\'a indirir ve $x^{n-1}$ ifadesini $x^n$ yapar.',
      },
      {
        title: 'Özdeşlik ilkesinden yineleme bağıntısını bulun',
        math: '(n + 1)c_{n+1} + 2c_n = 0 \\implies c_{n+1} = -\\frac{2}{n + 1}c_n \\qquad (n \\ge 0)',
        explanation:
          'Kuvvet serisi özdeş olarak sıfıra eşit olduğundan, her $x^n$ teriminin katsayısı sıfır olmalıdır.',
      },
      {
        title: 'Katsayıları hesaplayın ve fonksiyonu tanıyın',
        math: 'c_1 = -2c_0, \\quad c_2 = \\frac{(-2)^2}{2!}c_0, \\quad c_3 = \\frac{(-2)^3}{3!}c_0 \\implies c_n = \\frac{(-2)^n}{n!}c_0',
        explanation:
          'Tek keyfi sabit olan $c_0$ dışarı alındığında $e^{-2x}$ fonksiyonunun Maclaurin serisi ortaya çıkar.',
      },
    ],
    answerMath: 'y(x) = c_0\\sum_{n=0}^{\\infty}\\frac{(-2)^n}{n!}x^n = c_0 e^{-2x}',
  },
  {
    id: 'power-series-ex-2',
    source: 'Ders 15, s. 7',
    problem: 'Değişken katsayılı denklemi kuvvet serileri yöntemiyle çözün:',
    problemMath: "(x - 3)y' + 2y = 0",
    steps: [
      {
        title: '$y$ ve $y\'$ ifadelerini yerine koyun ve $(x - 3)$ çarpanını dağıtın',
        math: '\\sum_{n=1}^{\\infty} n c_n x^n - 3\\sum_{n=1}^{\\infty} n c_n x^{n-1} + 2\\sum_{n=0}^{\\infty} c_n x^n = 0',
        explanation:
          '$x^{n-1}$ terimini $x$ ile çarpmak ilk toplamda $x^n$ verir; $-3$ ile çarpmak ise ikinci toplamda $x^{n-1}$ bırakır.',
      },
      {
        title: 'Başlangıç indekslerini ve kuvvetleri hizalayın',
        math: '\\sum_{n=0}^{\\infty} n c_n x^n - 3\\sum_{n=0}^{\\infty} (n + 1)c_{n+1} x^n + 2\\sum_{n=0}^{\\infty} c_n x^n = \\sum_{n=0}^{\\infty}\\bigl[(n + 2)c_n - 3(n + 1)c_{n+1}\\bigr]x^n = 0',
        explanation:
          'İlk toplamın $n = 0$ terimi $0 \\cdot c_0 = 0$ olduğu için $n = 0$\'dan başlatılabilir. İkinci toplamda $n \\to n + 1$ kaydırması yapılır.',
      },
      {
        title: 'Yineleme bağıntısını çıkarın',
        math: 'c_{n+1} = \\frac{n + 2}{3(n + 1)}c_n \\qquad (n \\ge 0)',
        explanation:
          '$x^n$ teriminin birleşik katsayısını sıfıra eşitlemek $c_{n+1}$ ifadesini doğrudan $c_n$ cinsinden verir.',
      },
      {
        title: 'Ardışık terimleri hesaplayın ve sadeleşmeyi görün',
        math: 'c_1 = \\frac{2}{3}c_0, \\quad c_2 = \\frac{3}{3 \\cdot 2}c_1 = \\frac{3}{3^2}c_0, \\quad c_3 = \\frac{4}{3 \\cdot 3}c_2 = \\frac{4}{3^3}c_0, \\quad c_4 = \\frac{5}{3^4}c_0',
        explanation:
          'Ardışık pay ve paydalar birbirini götürür ve tüm $n \\ge 0$ için $c_n = \\frac{n + 1}{3^n}c_0$ genel formülü elde edilir.',
      },
      {
        title: 'Seri çözümünü (ve isteğe bağlı kapalı biçimi) yazın',
        math: 'y(x) = c_0\\sum_{n=0}^{\\infty}\\frac{n + 1}{3^n}x^n = c_0\\sum_{n=0}^{\\infty}(n + 1)\\!\\left(\\frac{x}{3}\\right)^n = \\frac{c_0}{(1 - x/3)^2} \\quad (|x| < 3)',
        explanation:
          'Geometrik seri $\\frac{1}{1 - u} = \\sum_{n=0}^{\\infty} u^n$ türetilirse $\\frac{1}{(1 - u)^2} = \\sum_{n=0}^{\\infty} (n + 1)u^n$ elde edilir; burada $u = x/3$\'tür.',
      },
    ],
    answerMath: 'y(x) = c_0\\sum_{n=0}^{\\infty}\\frac{n + 1}{3^n}x^n = \\frac{c_0}{(1 - x/3)^2} \\quad (|x| < 3)',
  },
  {
    id: 'power-series-ex-3',
    source: 'Ders 15, s. 8',
    problem: 'Kuvvet serileri yöntemiyle ikinci mertebe denklemi çözün:',
    problemMath: "y'' + y = 0",
    steps: [
      {
        title: '$y$ ve $y\'\'$ serilerini denklemde yerine yazın',
        math: '\\sum_{n=2}^{\\infty} n(n - 1)c_n x^{n-2} + \\sum_{n=0}^{\\infty} c_n x^n = 0',
        explanation:
          'İki kez türev almak hem $c_0$ hem de $c_1 x$ terimlerini sıfırladığı için $y\'\'$ serisi $n = 2$\'den başlar.',
      },
      {
        title: 'İlk toplamda indeks kaydırma yapın ($n \\to n + 2$)',
        math: '\\sum_{n=0}^{\\infty}\\bigl[(n + 2)(n + 1)c_{n+2} + c_n\\bigr]x^n = 0',
        explanation:
          '$n$ yerine $n + 2$ yazmak $x^{n-2}$ ifadesini $x^n$\'e çevirir ve alt indeksi $n = 0$\'a hizalar.',
      },
      {
        title: 'Yineleme bağıntısını yazın',
        math: 'c_{n+2} = -\\frac{c_n}{(n + 2)(n + 1)} \\qquad (n \\ge 0)',
        explanation:
          'İndeks $2$\'şer atladığı için çift ve tek katsayılar, keyfi $c_0$ ve $c_1$ sabitlerinden türeyen iki bağımsız zincir oluşturur.',
      },
      {
        title: 'Çift ve tek katsayıları ayrı ayrı bulun',
        math: 'c_{2k} = \\frac{(-1)^k}{(2k)!}c_0, \\qquad c_{2k+1} = \\frac{(-1)^k}{(2k + 1)!}c_1 \\qquad (k \\ge 0)',
        explanation:
          'Açık olarak: $c_2 = -\\frac{c_0}{2!},\\; c_4 = \\frac{c_0}{4!},\\; \\dots$ ve $c_3 = -\\frac{c_1}{3!},\\; c_5 = \\frac{c_1}{5!},\\; \\dots$.',
      },
      {
        title: '$c_0$ ve $c_1$ parantezine alıp serileri toplayın',
        math: 'y(x) = c_0\\!\\left(1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots\\right) + c_1\\!\\left(x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots\\right) = c_0\\cos x + c_1\\sin x',
        explanation:
          'Her iki seri de tüm $x \\in \\mathbb{R}$ için yakınsar ve harmonik salınıcının klasik genel çözümünü geri verir.',
      },
    ],
    answerMath:
      'y(x) = c_0\\sum_{k=0}^{\\infty}\\frac{(-1)^k x^{2k}}{(2k)!} + c_1\\sum_{k=0}^{\\infty}\\frac{(-1)^k x^{2k+1}}{(2k + 1)!} = c_0\\cos x + c_1\\sin x',
  },
  {
    id: 'power-series-ex-4',
    source: 'Ders 15, s. 9',
    problem: '$x = 0$ civarında kuvvet serisi çözümünü bulun:',
    problemMath: "(x^2 + 1)y'' + x y' + 2xy = 0",
    steps: [
      {
        title: 'Parantezi açıp $y$, $y\'$ ve $y\'\'$ serilerini yerine yazın',
        math: '\\sum_{n=2}^{\\infty} n(n - 1)c_n x^n + \\sum_{n=2}^{\\infty} n(n - 1)c_n x^{n-2} + \\sum_{n=1}^{\\infty} n c_n x^n + 2\\sum_{n=0}^{\\infty} c_n x^{n+1} = 0',
        explanation:
          '$(x^2 + 1)y\'\' = x^2 y\'\' + y\'\'$ dağılımı ikinci türevi $x^n$ ve $x^{n-2}$ içeren iki ayrı seriye ayırır.',
      },
      {
        title: 'İndeksleri kaydırın ve $n = 0$ sabit terimini ayırın',
        math: '2c_2 + \\sum_{n=1}^{\\infty}\\bigl[(n + 2)(n + 1)c_{n+2} + n^2 c_n + 2c_{n-1}\\bigr]x^n = 0',
        explanation:
          '2. toplamda $n \\to n + 2$, 4. toplamda $n \\to n - 1$ kaydırması yapılır. 4. toplam $n = 1$\'den başladığından 2. toplamın $n = 0$ terimi ($2c_2$) dışarı çıkarılır. Ayrıca $n(n - 1) + n = n^2$ sadeleşmesine dikkat edin ($x^2 y\'\'$ toplamının $n = 1$ terimi zaten $0$\'dır).',
      },
      {
        title: 'Özdeşlik ilkesini uygulayın',
        math: 'c_2 = 0, \\qquad c_{n+2} = -\\frac{n^2 c_n + 2c_{n-1}}{(n + 2)(n + 1)} \\qquad (n \\ge 1)',
        explanation:
          'Sabit terim $c_2 = 0$ koşulunu zorlar; $c_0$ ve $c_1$ ise keyfi sabit olarak kalır.',
      },
      {
        title: 'İlk katsayıları $c_0$ ve $c_1$ cinsinden hesaplayın',
        math: '\\begin{aligned} n=1:\\quad c_3 &= -\\frac{c_1 + 2c_0}{6} = -\\frac{1}{3}c_0 - \\frac{1}{6}c_1 \\\\ n=2:\\quad c_4 &= -\\frac{4c_2 + 2c_1}{12} = -\\frac{1}{6}c_1 \\\\ n=3:\\quad c_5 &= -\\frac{9c_3 + 2c_2}{20} = \\frac{3}{20}c_0 + \\frac{3}{40}c_1 \\\\ n=4:\\quad c_6 &= -\\frac{16c_4 + 2c_3}{30} = \\frac{1}{45}c_0 + \\frac{1}{10}c_1 \\end{aligned}',
        explanation:
          '$c_2 = 0$ olması $c_4$ ve $c_5$\'i sadeleştirirken, $c_6$ hem $c_4$ hem de $c_3$\'ten katkı alır.',
      },
      {
        title: 'Seriyi $c_0$ ve $c_1$ etrafında gruplayın',
        math: 'y(x) = c_0\\!\\left(1 - \\frac{1}{3}x^3 + \\frac{3}{20}x^5 + \\frac{1}{45}x^6 + \\cdots\\right) + c_1\\!\\left(x - \\frac{1}{6}x^3 - \\frac{1}{6}x^4 + \\frac{3}{40}x^5 + \\frac{1}{10}x^6 + \\cdots\\right)',
        explanation:
          'Bu ifade, $x^2 + 1$ polinomu $x = \\pm i$ noktalarında sıfırlandığı için en az $|x| < 1$ aralığında yakınsayan lineer bağımsız iki seri çözümü verir.',
      },
    ],
    answerMath:
      'y(x) = c_0\\!\\left(1 - \\frac{1}{3}x^3 + \\frac{3}{20}x^5 + \\frac{1}{45}x^6 + \\cdots\\right) + c_1\\!\\left(x - \\frac{1}{6}x^3 - \\frac{1}{6}x^4 + \\frac{3}{40}x^5 + \\frac{1}{10}x^6 + \\cdots\\right)',
  },
  {
    id: 'power-series-ex-5',
    source: 'Ders 15, s. 10',
    problem: '$x = 0$ komşuluğunda diferansiyel denklemin genel çözümünü bulun:',
    problemMath: "y'' - (x - 2)y' + 2y = 0",
    steps: [
      {
        title: 'Parantezi açıp $y$, $y\'$ ve $y\'\'$ ifadelerini yerine yazın',
        math: '\\sum_{n=2}^{\\infty} n(n - 1)c_n x^{n-2} - \\sum_{n=1}^{\\infty} n c_n x^n + 2\\sum_{n=1}^{\\infty} n c_n x^{n-1} + 2\\sum_{n=0}^{\\infty} c_n x^n = 0',
        explanation:
          'Her terimde tek bir $x$ kuvveti kalması için önce $-(x - 2)y\' = -xy\' + 2y\'$ şeklinde düzenleyin.',
      },
      {
        title: 'Dört toplamın tümünü $n = 0$ ve $x^n$ biçimine getirin',
        math: '\\sum_{n=0}^{\\infty}\\bigl[(n + 2)(n + 1)c_{n+2} + 2(n + 1)c_{n+1} + (2 - n)c_n\\bigr]x^n = 0',
        explanation:
          '1. toplamda $n \\to n + 2$, 3. toplamda $n \\to n + 1$ kaydırması yapılır. 2. toplam $0 \\cdot c_0 = 0$ olduğundan $n = 0$\'dan başlatılabilir.',
      },
      {
        title: 'Yineleme bağıntısını elde edin',
        math: 'c_{n+2} = \\frac{-2(n + 1)c_{n+1} + (n - 2)c_n}{(n + 2)(n + 1)} \\qquad (n \\ge 0)',
        explanation:
          '$c_0$ ve $c_1$ keyfi sabitlerdir; daha yüksek her katsayı kendinden önceki ikisinden hesaplanır.',
      },
      {
        title: '$c_5$ terimine kadar katsayıları hesaplayın',
        math: '\\begin{aligned} n=0:\\quad c_2 &= \\frac{-2c_1 - 2c_0}{2} = -c_0 - c_1 \\\\ n=1:\\quad c_3 &= \\frac{-4c_2 - c_1}{6} = \\frac{2}{3}c_0 + \\frac{1}{2}c_1 \\\\ n=2:\\quad c_4 &= \\frac{-6c_3 + 0}{12} = -\\frac{1}{3}c_0 - \\frac{1}{4}c_1 \\\\ n=3:\\quad c_5 &= \\frac{-8c_4 + c_3}{20} = \\frac{1}{6}c_0 + \\frac{1}{8}c_1 \\end{aligned}',
        explanation:
          '$n = 2$ için $(n - 2)$ çarpanı sıfırlandığından $c_4 = -\\frac{1}{2}c_3$ bulunur.',
      },
      {
        title: 'Terimleri $c_0$ ve $c_1$ parantezinde toplayın',
        math: 'y(x) = c_0\\!\\left(1 - x^2 + \\frac{2}{3}x^3 - \\frac{1}{3}x^4 + \\frac{1}{6}x^5 - \\cdots\\right) + c_1\\!\\left(x - x^2 + \\frac{1}{2}x^3 - \\frac{1}{4}x^4 + \\frac{1}{8}x^5 - \\cdots\\right)',
        explanation:
          'Baş katsayı $1$ olduğu için (karmaşık düzlemde tekil nokta yoktur) her iki seri de tüm $x \\in \\mathbb{R}$ için yakınsar.',
      },
    ],
    answerMath:
      'y(x) = c_0\\!\\left(1 - x^2 + \\frac{2}{3}x^3 - \\frac{1}{3}x^4 + \\frac{1}{6}x^5 - \\cdots\\right) + c_1\\!\\left(x - x^2 + \\frac{1}{2}x^3 - \\frac{1}{4}x^4 + \\frac{1}{8}x^5 - \\cdots\\right)',
    note: 'Hızlı kontrol: $c_0 = 3$ ve $c_1 = -4$ seçildiğinde $x^3$ ve sonraki tüm terimler sıfırlanır ve tam polinom çözüm olan $y = x^2 - 4x + 3$ elde edilir.',
  },
];
