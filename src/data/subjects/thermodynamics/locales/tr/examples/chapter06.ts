import type { WorkedExample } from '../../../../../../types/course';

export const entropyClausiusNetExamples: WorkedExample[] = [
  {
    id: 'td-6-1',
    source: 'Bölüm 6, Örnek 6.1 (s. 204–206)',
    problem: '$500\\text{ kPa}$ ve $400\\text{ K}$ durumundaki $0.6\\text{ kg}$ $\\text{N}_2$ gazı ($R = 0.296$, $c_{vo} = 0.7448$, $c_{po} = 1.0416\\text{ kJ/(kg}\\cdot\\text{K)}$) $V_2 = 2V_1$ ve $P_2 = 203\\text{ kPa}$ durumuna genleşmektedir. Çevre sıcaklığı $T_{\\text{cevre}} = 200^\\circ\\text{C}$ ($473.15\\text{ K}$) değerindedir. (a) $Q_{12} = 100\\text{ kJ}$ ise yapılabilirliği kontrol edin. (b) $Q_{12} = 10\\text{ kJ}$ ise yapılabilirlik ve tersinirliği kontrol edip $W_{12}$ değerini bulun.',
    problemMath: 'm = 0.6\\text{ kg}, \\quad P_1 = 500\\text{ kPa} \\to P_2 = 203\\text{ kPa}, \\quad V_2 = 2V_1, \\quad T_{\\text{cevre}} = 473.15\\text{ K}',
    steps: [
      {
        title: '$T_2$ ve sistem entropi değişimi $\\Delta S_{12}$ değerlerini bul',
        explanation: '$V_1 = 0.142\\text{ m}^3$, $V_2 = 0.284\\text{ m}^3$ kullanıldığında $T_2 = 324.9\\text{ K}$ olur. Ardından ideal gaz entropi formülünü uygulayın.',
        math: '\\Delta S_{12} = 0.6\\left[1.0416\\ln 2 + 0.7448\\ln\\frac{203}{500}\\right] = +0.0305\\text{ kJ/K}',
      },
      {
        title: '(a) Şıkkı: $Q_{12} = 100\\text{ kJ}$',
        explanation: 'Sistem + çevre için net entropi değişimini hesaplayın.',
        math: '\\Delta S_{\\text{net}} = 0.0305 - \\frac{100}{473.15} = -0.1808\\text{ kJ/K} < 0 \\implies \\text{Imkansiz}',
      },
      {
        title: '(b) Şıkkı: $Q_{12} = 10\\text{ kJ}$ — gerek ve yeter koşulları kontrol et',
        explanation: '$T_1 = 400\\text{ K}$ sıcaklığında $\\Delta S_{\\text{net}}$ ve dış tersinmezlik entropisi $\\Delta S_d$ değerlerini hesaplayın.',
        math: '\\Delta S_{\\text{net}} = 0.0305 - \\frac{10}{473.15} = 0.0094\\text{ kJ/K}, \\qquad \\Delta S_d = 10\\left(\\frac{1}{400} - \\frac{1}{473.15}\\right) = 0.00386\\text{ kJ/K}',
      },
      {
        title: '(b) şıkkında yapılan iş',
        explanation: '$\\Delta S_{\\text{net}} > \\Delta S_d > 0$ olduğundan hal değişimi mümkün ve tersinmezdir. Birinci Kanunu uygulayın.',
        math: 'W_{12} = Q_{12} - m c_{vo}(T_2 - T_1) = 10 - 0.6(0.7448)(324.9 - 400) = 43.56\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;\\Delta S_{\\text{net}} = -0.181\\text{ kJ/K (imkansiz)}, \\qquad (b)\\;\\text{mumkun ve tz.},\\;W_{12} = 43.56\\text{ kJ}',
    note: 'Basılı çözümde (b) şıkkında küçük aritmetik hatalar vardır ($0.0094\\text{ kJ/K}$ yerine $0.0125$ ve $c_{vo} = 0.7468$), ancak sonuç ve iş değeri ($\\approx 43.6\\text{ kJ}$) değişmez.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'] },
    ],
  },
  {
    id: 'td-6-2',
    source: 'Bölüm 6, Örnek 6.2 (s. 206–208)',
    problem: '$200\\text{ kPa}$ ve $30^\\circ\\text{C}$ durumundaki $0.3\\text{ kg}$ R-12 izotermal olarak doymuş buhar ($x_2 = 1$) durumuna sıkıştırılmaktadır. Ölçülen iş girişi $15\\text{ kJ}$ ($W_{12} = -15\\text{ kJ}$) ve çevre sıcaklığı $T_{\\text{cevre}} = 20^\\circ\\text{C}$ ($293.15\\text{ K}$) olduğuna göre (a) hal değişiminin mümkün olup olmadığını ve (b) kayıp işi ($W_{\\text{ky}}$) bulun.',
    problemMath: 'm = 0.3\\text{ kg}\\;(\\text{R-12}), \\quad T = 30^\\circ\\text{C} = 303.15\\text{ K}, \\quad W_{12} = -15\\text{ kJ}',
    steps: [
      {
        title: 'Özellikler ve Birinci Kanun ısı transferi',
        explanation: '1. hal: $u_1 = 188.92\\text{ kJ/kg}, s_1 = 0.7995\\text{ kJ/(kg}\\cdot\\text{K)}$. 2. hal: $u_2 = 183.34\\text{ kJ/kg}, s_2 = 0.6899\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'Q_{12} = -15 + 0.3(183.34 - 188.92) = -16.674\\text{ kJ}',
      },
      {
        title: '(a) Şıkkı: Net ve dış entropi üretimi',
        explanation: '$\\Delta S_{\\text{net}} > \\Delta S_d > 0$ koşulunu doğrulayın.',
        math: '\\Delta S_{\\text{net}} = 0.3(0.6899 - 0.7995) - \\frac{-16.674}{293.15} = +0.0240\\text{ kJ/K}, \\qquad \\Delta S_d = -16.674\\left(\\frac{1}{303.15} - \\frac{1}{293.15}\\right) = 0.00188\\text{ kJ/K}',
      },
      {
        title: '(b) Şıkkı: Tersinir izotermal iş ve kayıp iş',
        explanation: 'Önce $Q_{12,\\text{tr}} = mT(s_2 - s_1)$, ardından $W_{12,\\text{tr}}$ ve son olarak $W_{\\text{ky}} = W_{12,\\text{tr}} - W_{12}$ değerlerini bulun.',
        math: 'Q_{12,\\text{tr}} = -9.97\\text{ kJ} \\implies W_{12,\\text{tr}} = -8.29\\text{ kJ} \\implies W_{\\text{ky}} = -8.29 - (-15) = 6.71\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;\\text{Mumkun ve tersinmez}\\;(\\Delta S_{\\text{net}} = 0.024\\text{ kJ/K}), \\qquad (b)\\;W_{\\text{ky}} = 6.71\\text{ kJ}',
    tableRefs: [
      { tableId: 'E10-219kPa', highlightKeys: ['30'], caption: '200 kPa için en yakın kızgın buhar R-12 tablosu (219 kPa)' },
      { tableId: 'E9', highlightKeys: ['30'] },
    ],
  },
];

export const entropyIdealGasExamples: WorkedExample[] = [
  {
    id: 'td-6-3',
    source: 'Bölüm 6, Örnek 6.3 (s. 212–213)',
    problem: '$200\\text{ kPa}$ ve $30^\\circ\\text{C}$ durumundaki $1\\text{ kg}$ hava tersinir ve adyabatik (izentropik) olarak $100\\text{ kPa}$ basıncına genleşmektedir. (b) $V_2, T_2$ ve (c) $W_{12}$ işini bulun. ($R = 0.287, c_{vo} = 0.7165, k = 1.4$.)',
    problemMath: 'm = 1\\text{ kg}, \\quad P_1 = 200\\text{ kPa} \\to P_2 = 100\\text{ kPa}, \\quad T_1 = 303.15\\text{ K}, \\quad s_2 = s_1',
    steps: [
      {
        title: 'Başlangıç hacmi ve izentropik son hal',
        explanation: '$V_2 = V_1(P_1/P_2)^{1/k}$ ve $T_2 = T_1(P_2/P_1)^{(k-1)/k}$ bağıntılarını uygulayın.',
        math: 'V_1 = 0.435\\text{ m}^3, \\qquad V_2 = 0.435(2)^{1/1.4} = 0.71\\text{ m}^3, \\qquad T_2 = 303.15(0.5)^{0.4/1.4} = 248.6\\text{ K}',
      },
      {
        title: 'İzentropik genleşme işi',
        explanation: '$Q = 0$ olduğundan $W_{12} = -m c_{vo}(T_2 - T_1) = mR(T_2 - T_1)/(1 - k)$ yazılır.',
        math: 'W_{12} = -1(0.7165)(248.6 - 303.15) = 39.1\\text{ kJ}',
      },
    ],
    answerMath: 'V_2 = 0.71\\text{ m}^3, \\qquad T_2 = 248.6\\text{ K}, \\qquad W_{12} = 39.1\\text{ kJ}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-4',
    source: 'Bölüm 6, Örnek 6.4 (s. 214–215)',
    problem: 'Yalıtılmış sabit hacimli A tankı ($1\\text{ m}^3$, $1\\text{ MPa}, 600\\text{ K}$ hava), $T_{A2} = 500\\text{ K}$ olana kadar diyatermal piston-silindir B düzenini ($0.25\\text{ m}^3$, $0.2\\text{ MPa}, 400\\text{ K}$ hava) beslemektedir (A izentropik; B sabit $P = 0.2\\text{ MPa}, T = 400\\text{ K}$; $T_{\\text{cevre}} = 20^\\circ\\text{C}$). (a) $P_{A2}, V_{B2}$, (b) $W_{12}, Q_{12}$ ve (c) $\\Delta S_T$ değerlerini bulun.',
    problemMath: 'V_A = 1\\text{ m}^3\\;(1\\text{ MPa}, 600\\text{ K}) \\to 500\\text{ K}, \\qquad P_B = 0.2\\text{ MPa},\\;T_B = 400\\text{ K}',
    steps: [
      {
        title: '(a) Şıkkı: Kütleler, $P_{A2}$ ve $V_{B2}$',
        explanation: 'İlk kütleleri hesaplayın, A için izentropik bağıntıyı uygulayın ve B\'ye $\\Delta m = 2.13\\text{ kg}$ aktarın.',
        math: 'm_{A1} = 5.81\\text{ kg}, \\; m_{B1} = 0.436\\text{ kg}, \\; P_{A2} = 1000\\left(\\frac{500}{600}\\right)^{3.5} = 528.3\\text{ kPa}, \\; m_{A2} = 3.68\\text{ kg}, \\; V_{B2} = 1.473\\text{ m}^3',
      },
      {
        title: '(b) Şıkkı: Birleşik sistemin (A+B) iş ve ısı transferi',
        explanation: '$W_{12} = P_B(V_{B2} - V_{B1})$ ve Birinci Kanunu uygulayın.',
        math: 'W_{12} = 200(1.473 - 0.25) = 244.6\\text{ kJ}, \\qquad Q_{12} = 244.6 + \\Delta U_A + \\Delta U_B = -324.3\\text{ kJ}',
      },
      {
        title: '(c) Şıkkı: Düzeltilmiş toplam entropi değişimi',
        explanation: '$s_{A2} = s_{A1}$ ve $s_{B2} = s_{B1}$ olduğundan yalnızca aktarılan $\\Delta m = 2.13\\text{ kg}$ kütlenin özgül entropisi değişir.',
        math: '\\Delta S_T = 2.13\\left[1.0035\\ln\\frac{400}{600} - 0.287\\ln\\frac{200}{1000}\\right] - \\frac{-324.3}{293.15} = +0.117 + 1.106 = +1.22\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'P_{A2} = 528.3\\text{ kPa}, \\quad V_{B2} = 1.473\\text{ m}^3, \\quad W_{12} = 244.6\\text{ kJ}, \\quad Q_{12} = -324.3\\text{ kJ}, \\quad \\Delta S_T = +1.22\\text{ kJ/K (mumkun)}',
    note: 'Önemli ders kitabı hatası: basılı çözümde $c_{po}\\ln(v_2/v_1)$ ifadesine özgül hacimler ($v$) yerine toplam hacimler ($V$) yazılarak hatalı biçimde $\\Delta S_T = -2.2\\text{ kJ/K}$ bulunmuştur. Özgül entropi doğru kullanıldığında $\\Delta S_T = +1.22\\text{ kJ/K} > 0$ (mümkün) elde edilir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-5',
    source: 'Bölüm 6, Örnek 6.5 (s. 221–223)',
    problem: '$500\\text{ kPa}$ ve $400\\text{ K}$ durumundaki $0.6\\text{ kg}$ $\\text{N}_2$ ($R = 0.2968, c_{vo} = 0.7448, k = 1.4$) $PV^{1.3} = C$ boyunca tersinir olarak $V_2 = 2V_1$ hacmine genleşmektedir. (a) $W_{12}, Q_{12}$ değerlerini bulun. (b) Hesaplama yapmadan $n = 1.6$ olması halinde $W$ değerini ve $Q$\'nun işaretini karşılaştırın.',
    problemMath: 'm = 0.6\\text{ kg}\\;(\\text{N}_2), \\quad P_1 = 500\\text{ kPa}, \\quad T_1 = 400\\text{ K}, \\quad V_2 = 2V_1, \\quad n = 1.3\\text{ vs }1.6',
    steps: [
      {
        title: '(a) Şıkkı: $n = 1.3$ genleşmesi',
        explanation: '$P_2 = 203\\text{ kPa}$ ve $T_2 = 324.9\\text{ K}$ değerlerini bulun, ardından iş ve ısıyı hesaplayın.',
        math: 'W_{12} = \\frac{0.6(0.2968)(324.9 - 400)}{1 - 1.3} = 44.58\\text{ kJ}, \\qquad Q_{12} = 44.58 + 0.6(0.7448)(324.9 - 400) = 10.95\\text{ kJ}',
      },
      {
        title: '(b) Şıkkı: Görsel diyagram karşılaştırması ($n = 1.6 > k = 1.4$)',
        explanation: '$P$-$V$ diyagramında daha dik bir eğri altında daha az alan kalır ($W_{n=1.6} < W_{n=1.3}$). $n = 1.6 > k$ olduğundan eğri $T$-$s$ diyagramında sola eğilir ($s_2 < s_1$), yani gazdan dışarı ısı atılır ($Q_{n=1.6} < 0$).',
      },
    ],
    answerMath: '(a)\\;W_{12} = 44.58\\text{ kJ},\\;Q_{12} = 10.95\\text{ kJ}, \\qquad (b)\\;W_{1.6} < W_{1.3},\\;Q_{1.6} < 0',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'] },
    ],
  },
  {
    id: 'td-6-6',
    source: 'Bölüm 6, Örnek 6.6 (s. 223–225)',
    problem: '$200\\text{ kPa}$ ve $300\\text{ K}$ durumundaki $0.5\\text{ kg}$ hava tersinir bir çevrim gerçekleştirmektedir: (1–2) $V_2 = V_1/4$ hacmine izentropik sıkıştırma; (2–3) $P_3 = 200\\text{ kPa}$ basıncına izotermal genleşme; (3–1) izobarik soğutma ile 1. hale dönüş. Her hal değişimi için $W, Q, \\Delta S$ ve ısıl verim $\\eta$ değerlerini bulun.',
    problemMath: 'm = 0.5\\text{ kg}, \\quad (200\\text{ kPa}, 300\\text{ K}) \\xrightarrow{s=C} V_1/4 \\xrightarrow{T=C} 200\\text{ kPa} \\xrightarrow{P=C} \\text{durum }1',
    steps: [
      {
        title: '1–2 Hal değişimi (izentropik)',
        explanation: '$V_1 = 0.2153\\text{ m}^3$, $V_2 = 0.0538\\text{ m}^3$, $T_2 = 300(4)^{0.4} = 522.33\\text{ K}$, $P_2 = 200(4)^{1.4} = 1392.9\\text{ kPa}$.',
        math: 'Q_{12} = 0, \\qquad W_{12} = \\frac{0.5(0.287)(522.33 - 300)}{1 - 1.4} = -79.76\\text{ kJ}, \\qquad \\Delta S_{12} = 0',
      },
      {
        title: '2–3 Hal değişimi (izotermal, $T_3 = 522.33\\text{ K}$)',
        explanation: '$V_3 = 0.375\\text{ m}^3$; $\\Delta U = 0$ olduğundan $Q_{23} = W_{23}$ olur.',
        math: 'W_{23} = Q_{23} = 200(0.375)\\ln\\frac{0.375}{0.0538} = 145.62\\text{ kJ}, \\qquad \\Delta S_{23} = +0.2785\\text{ kJ/K}',
      },
      {
        title: '3–1 Hal değişimi (izobarik) ve verim',
        explanation: '1. hale dönün ($T_1 = 300\\text{ K}$). $\\sum \\Delta S = 0$ olduğunu doğrulayın.',
        math: 'W_{31} = -31.94\\text{ kJ}, \\quad Q_{31} = -111.55\\text{ kJ}, \\quad \\Delta S_{31} = -0.2785\\text{ kJ/K}, \\quad \\eta = \\frac{34.0}{145.62} = 23.3\\%',
      },
    ],
    answerMath: 'W_{\\text{net}} \\approx 34.0\\text{ kJ}, \\qquad \\eta = 23.3\\%\\;(\\text{kitap: }23\\%), \\qquad \\sum \\Delta S = 0',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-7',
    source: 'Bölüm 6, Örnek 6.7 (s. 226–227)',
    problem: '$400\\text{ kPa}$ ve $30^\\circ\\text{C}$ durumundaki $0.2\\text{ kg}$ hava adyabatik bir silindir içinde pim ile tutulmaktadır. Pim çekildiğinde hava $P_k = 120\\text{ kPa}$ karşı basıncına karşı tersinmez biçimde genleşir. (a) $T_2, V_2$, (b) $W_{12}$ ve (c) $\\Delta S_{\\text{net}}$ değerlerini bulun.',
    problemMath: 'm = 0.2\\text{ kg}, \\quad P_1 = 400\\text{ kPa} \\to P_2 = P_k = 120\\text{ kPa}, \\quad Q = 0',
    steps: [
      {
        title: '$W_{12} = P_k(V_2 - V_1)$ ile Birinci Kanunu uygula',
        explanation: '$V_1 = 0.0435\\text{ m}^3$ değerini bulun ve $V_2 = mRT_2/P_2$ ifadesini $-W_{12} = m c_{vo}(T_2 - T_1)$ denkleminde yerine koyun.',
        math: '-(0.2(0.287)T_2 - 120(0.0435)) = 0.2(0.7165)(T_2 - 303.15) \\implies T_2 = 242.45\\text{ K}, \\quad V_2 = 0.1159\\text{ m}^3',
      },
      {
        title: 'İş ve net entropi üretimi',
        explanation: 'Silindir adyabatik olduğundan $\\Delta S_{\\text{net}} = \\Delta S_{12}$ olur.',
        math: 'W_{12} = 120(0.1159 - 0.0435) = 8.69\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = 0.2\\left[1.0035\\ln\\frac{242.45}{303.15} - 0.287\\ln\\frac{120}{400}\\right] = 0.024\\text{ kJ/K}',
      },
    ],
    answerMath: 'T_2 = 242.45\\text{ K}, \\qquad V_2 = 0.1159\\text{ m}^3, \\qquad W_{12} = 8.69\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = 0.024\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
];

export const entropyPureReversibleExamples: WorkedExample[] = [
  {
    id: 'td-6-8',
    source: 'Bölüm 6, Örnek 6.8 (s. 230–232)',
    problem: '$200^\\circ\\text{C}$ sıcaklığındaki $5\\text{ kg}$ doymuş sıvı su ($x_1 = 0$) tersinir ve izotermal olarak $200\\text{ kPa}$ basıncına genleşmektedir. Çevre sıcaklığı $300^\\circ\\text{C}$ ($573.15\\text{ K}$) olduğuna göre $Q_{12}, W_{12}$ ve $\\Delta S_{\\text{net}}$ değerlerini bulun.',
    problemMath: 'm = 5\\text{ kg}\\;(\\text{H}_2\\text{O}), \\quad T = 200^\\circ\\text{C}\\;(473.15\\text{ K}), \\quad x_1 = 0 \\to P_2 = 200\\text{ kPa}',
    steps: [
      {
        title: '1. ve 2. hallerde özellikleri oku',
        explanation: '1. hal ($200^\\circ\\text{C}, x=0$): $P_1=1554.9\\text{ kPa}, h_1=852.37, s_1=2.3307, v_1=0.0011565$. 2. hal ($200\\text{ kPa}, 200^\\circ\\text{C}$): $h_2=2870.5, s_2=7.5072, v_2=1.0804$.',
        math: 'Q_{12} = m T (s_2 - s_1) = 5(473.15)(7.5072 - 2.3307) = 12246.3\\text{ kJ}',
      },
      {
        title: 'Birinci Kanun ile iş ve net entropi',
        explanation: 'Saf maddenin izotermal genleşmesinde önce $T\\Delta S$ üzerinden $Q$ bulunur, ardından $W = Q - \\Delta U$ çözülür.',
        math: 'W_{12} = 12246.3 - 5[(2870.5 - 852.37) - (200\\times 1.0804 - 1554.9\\times 0.0011565)] = 3227.1\\text{ kJ}',
      },
      {
        title: 'Net entropi değişimi',
        explanation: '$T_{\\text{cevre}} = 573.15\\text{ K}$ sıcaklığındaki ısı kaynağını dahil edin.',
        math: '\\Delta S_{\\text{net}} = 5(7.5072 - 2.3307) - \\frac{12246.3}{573.15} = 4.515\\text{ kJ/K}',
      },
    ],
    answerMath: 'Q_{12} = 12246.3\\text{ kJ}, \\qquad W_{12} = 3227.1\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = 4.515\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['200'] },
      { tableId: 'E8.3-200kPa', highlightKeys: ['200'] },
    ],
  },
  {
    id: 'td-6-9',
    source: 'Bölüm 6, Örnek 6.9 (s. 232–234)',
    problem: '$400\\text{ kPa}$ basıncındaki $10\\text{ kg}$ doymuş sıvı su ($x_1 = 0$) sabit basınçta tersinir olarak genleşmekte (1–2), ardından izentropik olarak $8\\text{ MPa}, 320^\\circ\\text{C}$ durumuna sıkıştırılmaktadır (2–3). Isı kaynağı $200^\\circ\\text{C}$ ($473\\text{ K}$) sıcaklığındadır. $x_2$, her adım için $W$ ve $Q$ ile $\\Delta S_{\\text{net}}$ değerlerini bulun.',
    problemMath: 'm = 10\\text{ kg}, \\quad P_1 = P_2 = 400\\text{ kPa} \\xrightarrow{s=C} (8\\text{ MPa}, 320^\\circ\\text{C})',
    steps: [
      {
        title: '$s_2 = s_3$ kullanarak 3. halden geriye doğru çöz',
        explanation: '$8\\text{ MPa}, 320^\\circ\\text{C}$ durumunda: $h_3 = 2878.7, s_3 = 5.9519, v_3 = 0.02681$. $400\\text{ kPa}$ basıncında $s_2 = 5.9519$ değerini eşleştirerek $x_2 = 0.815$, $h_2 = 2343$, $v_2 = 0.37687$ bulunur.',
        math: 'W_{12} = 10(400)(0.37687 - 0.001) = 1503.5\\text{ kJ}, \\qquad Q_{12} = 10(2343 - 604.67) = 17383.3\\text{ kJ}',
      },
      {
        title: 'İzentropik sıkıştırma (2–3) ve net entropi',
        explanation: '$Q_{23} = 0$ olduğundan $W_{23} = -m(u_3 - u_2)$ yazılır.',
        math: 'W_{23} = 10(2343 - 2878.7) + 10(8000)(0.02681) - 10(400)(0.37687) = -4719.7\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = 10(5.9519 - 1.7764) - \\frac{17383.3}{473} = 5.0\\text{ kJ/K}',
      },
    ],
    answerMath: 'x_2 = 0.815, \\quad W_{12} = 1503.5\\text{ kJ}, \\quad Q_{12} = 17383.3\\text{ kJ}, \\quad W_{23} = -4719.7\\text{ kJ}, \\quad \\Delta S_{\\text{net}} = 5.0\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.40 MPa'] },
      { tableId: 'E8.3-8MPa', highlightKeys: ['320'] },
    ],
  },
  {
    id: 'td-6-10',
    source: 'Bölüm 6, Örnek 6.10 (s. 234–236)',
    problem: '$3\\text{ kg}$ yaş buhar ($100\\text{ kPa}, x_1 = 0.5$) tersinir bir çevrim gerçekleştirmektedir: (1–2) $400\\text{ kPa}$ basıncına izentropik sıkıştırma; (2–3) $100\\text{ kPa}$ basıncına izotermal genleşme; (3–1) izobarik ısı atma ile 1. hale dönüş. Her kol için $W, Q$ ve $\\eta$ değerlerini bulun.',
    problemMath: 'm = 3\\text{ kg}, \\quad (100\\text{ kPa}, x_1=0.5) \\xrightarrow{s=C} 400\\text{ kPa} \\xrightarrow{T=C} 100\\text{ kPa} \\xrightarrow{P=C} \\text{durum }1',
    steps: [
      {
        title: '1–2 ($s = C$) ve 2–3 ($T = C$) hal değişimleri',
        explanation: '1. halde: $u_1 = 1461.71, s_1 = 4.3313$. 2. halde ($400\\text{ kPa}, s_2 = s_1$): $T_2 = 143.62^\\circ\\text{C}, u_2 = 1578.5$. 3. halde ($100\\text{ kPa}$, yakl. $140^\\circ\\text{C}$): $u_3 = 2567.5, h_3 = 2756.4, s_3 = 7.5662, v_3 = 1.889$.',
        math: 'W_{12} = -350.37\\text{ kJ}, \\quad Q_{23} = 4044.63\\text{ kJ}, \\quad W_{23} = 1077.63\\text{ kJ}',
      },
      {
        title: '3–1 ($P = C$) hal değişimi ve ısıl verim',
        explanation: 'Çevrim kapanışını doğrulayın: $\\sum W = \\sum Q = 414.81\\text{ kJ}$.',
        math: 'W_{31} = -312.45\\text{ kJ}, \\quad Q_{31} = -3629.8\\text{ kJ}, \\quad \\eta = \\frac{414.81}{4044.63} = 10.3\\%',
      },
    ],
    answerMath: 'W_{\\text{net}} = 414.8\\text{ kJ}, \\qquad Q_{\\text{giren}} = 4044.6\\text{ kJ}, \\qquad \\eta = 10.3\\%',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '0.40 MPa'] },
      { tableId: 'E8.3-100kPa', highlightKeys: ['140'] },
    ],
  },
  {
    id: 'td-6-11',
    source: 'Bölüm 6, Örnek 6.11 (s. 236–237)',
    problem: '$2\\text{ kg}$ kuru doymuş buhar ($2\\text{ MPa}, x_1 = 1$) bir pim çekildikten sonra $P_2 = 0.2\\text{ MPa}$ karşı basıncına karşı adyabatik ve tersinmez biçimde genleşmektedir. Son hacmi, sıcaklığı, yapılan işi ve entropi değişimini bulun.',
    problemMath: 'm = 2\\text{ kg}, \\quad P_1 = 2\\text{ MPa}\\;(x_1=1) \\xrightarrow{Q=0,\\;\\text{tersinmez}} P_2 = 0.2\\text{ MPa}',
    steps: [
      {
        title: '$W_{12} = m P_2(v_2 - v_1)$ ile Birinci Kanundan $h_2$ türet',
        explanation: '$-mP_2(v_2 - v_1) = m(u_2 - u_1)$ eşitliğinden $h_2 = u_2 + P_2 v_2$ terimini yalnız bırakın.',
        math: 'h_2 = h_1 - (P_1 - P_2)v_1 = 2797.2 - (2000 - 200)(0.09954) = 2618.03\\text{ kJ/kg}',
      },
      {
        title: 'Kuruluk derecesi, hacim, sıcaklık, iş ve $\\Delta S_{12}$ değerlerini bul',
        explanation: '$0.2\\text{ MPa}$ basıncında: $T_d = 120.23^\\circ\\text{C}$, $x_2 = 0.9599$, $v_2 = 0.84994\\text{ m}^3/\\text{kg}$, $s_2 = 6.9024\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: 'V_2 = 2(0.84994) = 1.70\\text{ m}^3, \\quad W_{12} = 2(200)(0.84994 - 0.09954) = 300.2\\text{ kJ}, \\quad \\Delta S_{12} = 2(6.9024 - 6.3367) = 1.131\\text{ kJ/K}',
      },
    ],
    answerMath: 'T_2 = 120.23^\\circ\\text{C}, \\quad V_2 = 1.70\\text{ m}^3, \\quad W_{12} = 300.2\\text{ kJ}, \\quad \\Delta S_{12} = 1.131\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['2.0 MPa', '0.20 MPa'] },
    ],
  },
  {
    id: 'td-6-12',
    source: 'Bölüm 6, Örnek 6.12 (s. 239–241)',
    problem: 'Tersinir bir ısı makinesi sabit hacimli B tankından ($0.8\\text{ kg}$ hava, $T_{B1} = 800^\\circ\\text{C}$, $c_{vo} = 0.72314$) ısı çekip A silindirine ($0.2\\text{ MPa}$ basıncında $x_1 = 1$ halinden $160^\\circ\\text{C}$ sıcaklığına ısıtılan $2\\text{ kg}$ buhar) ısı vermektedir. (a) $T_{B2}$, (b) toplam iş $W_T = W_m + W_p$, (c) $\\eta_m$ ve (d) genel verim $\\eta_s$ değerlerini bulun.',
    problemMath: 'm_A = 2\\text{ kg}\\;(\\text{H}_2\\text{O}), \\qquad m_B = 0.8\\text{ kg}\\;(\\text{hava}), \\qquad \\Delta S_A + \\Delta S_B = 0',
    steps: [
      {
        title: '(a) Şıkkı: Tersinirlik koşulunu uygula: $\\Delta S_A + \\Delta S_B = 0$',
        explanation: 'Buhar $s_{A1} = 7.1268$ değerinden $s_{A2} = 7.3275\\text{ kJ/(kg}\\cdot\\text{K)}$ değerine geçer. $T_{B2}$ için çözün.',
        math: '2(7.3275 - 7.1268) + 0.8(0.72314)\\ln\\frac{T_{B2}}{1073.15} = 0 \\implies T_{B2} = 536.19\\text{ K}\\;(263.04^\\circ\\text{C})',
      },
      {
        title: '(b) Şıkkı: Isı transferleri ve işler',
        explanation: '$Q_H = -Q_B$, $Q_L = Q_A$, makine işi $W_m$ ve buhar piston işi $W_p$ değerlerini bulun.',
        math: 'Q_H = 310.6\\text{ kJ}, \\quad Q_L = 166.8\\text{ kJ}, \\quad W_m = 143.8\\text{ kJ}, \\quad W_p = 2(200)(0.984 - 0.8854) = 39.44\\text{ kJ}, \\quad W_T = 183.3\\text{ kJ}',
      },
      {
        title: '(c) ve (d) şıkları: Makine ve genel verim',
        explanation: 'İş çıktılarını $Q_H$ değerine bölün.',
        math: '\\eta_m = \\frac{143.8}{310.6} = 46.3\\%, \\qquad \\eta_s = \\frac{183.3}{310.6} = 59.0\\%',
      },
    ],
    answerMath: 'T_{B2} = 536.2\\text{ K}, \\quad W_T = 183.3\\text{ kJ}, \\quad \\eta_m = 46.3\\%, \\quad \\eta_s = 59.0\\%',
    note: 'Kitapta basılı yuvarlanmış değerler kullanıldığında ($h_{A2} = 2789.7$ yerine $2789.1$ üzerinden $Q_H = 311.8$, $Q_L = 165.6$) $W_T = 185.64\\text{ kJ}$, $\\eta_m = 47\\%$ ve $\\eta_s = 60\\%$ elde edilir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'] },
      { tableId: 'E8.3-200kPa', highlightKeys: ['160'] },
    ],
  },
  {
    id: 'td-6-13',
    source: 'Bölüm 6, Örnek 6.13 (s. 241–242)',
    problem: 'Tersinir bir çevrim makinesi $T_1 = 800\\text{ K}$ kaynağından $Q_1 = 800\\text{ kJ}$ ve $T_2 = 400\\text{ K}$ kaynağından $Q_2 = 1600\\text{ kJ}$ ısı çekip $T_3 = 300\\text{ K}$ kaynağı ile $Q_3$ ısı alışverişi yapmaktadır. $Q_3$ (büyüklük ve yön), $W_m$ ve $\\eta_m$ değerlerini bulun.',
    problemMath: 'Q_1 = 800\\text{ kJ}\\;(800\\text{ K}), \\quad Q_2 = 1600\\text{ kJ}\\;(400\\text{ K}), \\quad T_3 = 300\\text{ K}',
    steps: [
      {
        title: 'Tersinir entropi dengesini uygula: $\\Delta S_{\\text{net}} = 0$',
        explanation: 'Sıcak kaynaklardan çıkan ısı, kaynakların entropisini azaltır (eksi işareti).',
        math: '-\\frac{800}{800} - \\frac{1600}{400} + \\frac{Q_3}{300} = 0 \\implies Q_3 = 5 \\times 300 = +1500\\text{ kJ}\\;(300\\text{ K kaynagina atilan})',
      },
      {
        title: 'İş çıktısı ve ısıl verim',
        explanation: '$Q_{\\text{giren}} = Q_1 + Q_2 = 2400\\text{ kJ}$ için ısı girişlerini toplayın.',
        math: 'W_m = 800 + 1600 - 1500 = 900\\text{ kJ}, \\qquad \\eta_m = \\frac{900}{2400} = 0.375 = 37.5\\%',
      },
    ],
    answerMath: 'Q_3 = 1500\\text{ kJ (atilan)}, \\qquad W_m = 900\\text{ kJ}, \\qquad \\eta_m = 37.5\\%',
  },
];
