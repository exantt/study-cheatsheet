import type { WorkedExample } from '../../../../../../types/course';

export const firstLawClosedExamples: WorkedExample[] = [
  {
    id: 'td-4-1',
    source: 'Bölüm 4, Örnek 4.1 (s. 114–115)',
    problem: 'Kapalı bir sistem hal değişimi sırasında sistem **üzerine** $100\\text{ kJ}$ iş yapılırken iç enerjisi $20\\text{ kJ}$ artıyor. Isı transferini bulun ve yönünü belirtin.',
    problemMath: 'W_{12} = -100\\text{ kJ}, \\qquad U_2 - U_1 = +20\\text{ kJ}, \\qquad Q_{12} = ?',
    steps: [
      {
        title: 'Durgun kapalı sistem için Birinci Kanunu yazın',
        explanation: 'Sistem üzerine yapılan iş negatif işaret taşır ($W_{12} = -100\\text{ kJ}$).',
        math: 'Q_{12} - W_{12} = U_2 - U_1',
      },
      {
        title: 'İşaretleri dikkatle yerine koyup $Q_{12}$ için çözün',
        explanation: 'Negatif bir değeri çıkarmak sol tarafa $100\\text{ kJ}$ ekler.',
        math: 'Q_{12} - (-100) = 20 \\implies Q_{12} = 20 - 100 = -80\\text{ kJ}',
      },
    ],
    answerMath: 'Q_{12} = -80\\text{ kJ}\\;(\\text{sistemden } 80\\text{ kJ})',
  },
];

export const firstLawIdealGasExamples: WorkedExample[] = [
  {
    id: 'td-4-2',
    source: 'Bölüm 4, Örnek 4.2 (s. 123–124)',
    problem: 'Rijit bir tank ($V = 0.05\\text{ m}^3$), $100\\text{ kPa}$ ve $25^\\circ\\text{C}$ halinde hava içeriyor. Sıcaklığı $50^\\circ\\text{C}$ olana kadar ısıtılıyor. $P_2$, $W_{12}$ ve $Q_{12}$ değerlerini bulun. ($R = 0.287$, $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$.)',
    problemMath: 'V = C = 0.05\\text{ m}^3, \\quad P_1 = 100\\text{ kPa}, \\quad T_1 = 298.15\\text{ K} \\to T_2 = 323.15\\text{ K}',
    steps: [
      {
        title: 'Havanın kütlesini bulun',
        explanation: '1. halde $PV = mRT$ bağıntısını uygulayın.',
        math: 'm = \\frac{100 \\times 0.05}{0.287 \\times 298.15} = 0.05843\\text{ kg}',
      },
      {
        title: 'Son basıncı bulun ($V = \\text{const}$)',
        explanation: 'Kelvin sıcaklıklarla $P_2/P_1 = T_2/T_1$ bağıntısını kullanın.',
        math: 'P_2 = 100 \\times \\frac{323.15}{298.15} = 108.39\\text{ kPa}',
      },
      {
        title: 'İş ve ısı transferini hesaplayın',
        explanation: 'Hacim sabit olduğundan $W_{12} = 0$ ve $Q_{12} = m c_{vo}(T_2 - T_1)$ olur.',
        math: 'W_{12} = 0, \\qquad Q_{12} = 0.05843 \\times 0.7165 \\times (50 - 25) = 1.047\\text{ kJ} \\approx 1.05\\text{ kJ}',
      },
    ],
    answerMath: 'P_2 = 108.39\\text{ kPa}, \\qquad W_{12} = 0, \\qquad Q_{12} = 1.05\\text{ kJ}',
    note: 'Basılı ders kitabı bir aritmetik hatayla $P_2 = 111.76\\text{ kPa}$ yazmaktadır; kesin oran $323.15/298.15 \\times 100$ ise $108.39\\text{ kPa}$ verir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_vo, c_po, k)' },
    ],
  },
  {
    id: 'td-4-3',
    source: 'Bölüm 4, Örnek 4.3 (s. 125–127)',
    problem: 'Stoplu adyabatik bir silindir ($V_2 = 1.1\\text{ m}^3$), $50^\\circ\\text{C}$ sıcaklığında $1\\text{ m}^3$ hava içerir. Bir kanatlı çark havayı $T_3 = 150^\\circ\\text{C}$ sıcaklığına kadar karıştırır. $m_p = 10\\text{ kg}$, $A_p = 100\\text{ cm}^2$, $P_{\\text{atm}} = 100\\text{ kPa}$, $g = 10\\text{ m/s}^2$, $R = 0.287$ ve $c_{vo} = 0.72\\text{ kJ/(kg}\\cdot\\text{K)}$ verildiğine göre; (a) $P_3$, (b) sınır işi dağılımı ve (c) kanatlı çark işini bulun.',
    problemMath: 'V_1 = 1\\text{ m}^3 \\to V_2 = V_3 = 1.1\\text{ m}^3, \\quad T_1 = 323.15\\text{ K} \\to T_3 = 423.15\\text{ K}, \\quad Q = 0',
    steps: [
      {
        title: 'Başlangıç dengesi (1–2: $P = C$) ve kütle',
        explanation: 'Kalkma basıncı $P_1 = P_2$ ve hava kütlesini bulun.',
        math: 'P_1 = 100 + \\frac{10 \\times 10}{0.01 \\times 10^3} = 110\\text{ kPa}, \\qquad m = \\frac{110 \\times 1}{0.287 \\times 323.15} = 1.18\\text{ kg}',
      },
      {
        title: 'Stoplarda 2. hal ve son basınç $P_3$ (2–3: $V = C$)',
        explanation: 'Stoplarda $T_2$ sıcaklığını bulun, ardından $P_3/P_2 = T_3/T_2$ uygulayın.',
        math: 'T_2 = 323.15 \\times \\frac{1.1}{1} = 355.46\\text{ K}, \\qquad P_3 = 110 \\times \\frac{423.15}{355.46} = 130.95\\text{ kPa}',
      },
      {
        title: 'Hareketli sınır işi',
        explanation: 'Yalnızca 1–2 hal değişiminde hacim değişimi vardır; $W_{23,hs} = 0$.',
        math: 'W_{13,hs} = 110(1.1 - 1) = 11\\text{ kJ}\\;(W_{\\text{atm}} = 10\\text{ kJ},\\;W_{\\text{piston}} = 1\\text{ kJ})',
      },
      {
        title: 'Kanatlı çark işi için Birinci Kanun',
        explanation: '$Q_{13} = 0$ ve $W_{13} = W_{hs} + W_{\\text{paddle}}$ ile $W_{\\text{paddle}}$ değerini çözün.',
        math: '0 - (11 + W_{\\text{paddle}}) = 1.18 \\times 0.72(423.15 - 323.15) \\implies W_{\\text{paddle}} = -95.96\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;P_3 = 130.95\\text{ kPa}, \\quad (b)\\;W_{hs} = 11\\text{ kJ}, \\quad (c)\\;W_{\\text{paddle}} = -95.96\\text{ kJ}',
    note: 'Ders kitabı $c_{vo} = 0.72$ basmasına rağmen $-94.8\\text{ kJ}$ sonucunu verir; bu değer $c_{vo} = 0.71\\text{ kJ/(kg}\\cdot\\text{K)}$ kullanımına karşılık gelir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_vo)' },
    ],
  },
  {
    id: 'td-4-4',
    source: 'Bölüm 4, Örnek 4.4 (s. 128–129)',
    problem: 'Bir piston-silindir düzeneğinde $300\\text{ kPa}$ ve $30^\\circ\\text{C}$ halinde $0.1\\text{ kg}$ hava bulunur. Hava sabit basınçta hacmi iki katına çıkana kadar genişler (1–2), ardından izotermal olarak $100\\text{ kPa}$ basıncına genişler (2–3). Her hal değişimi için $W$ ve $Q$ değerlerini bulun ($R = 0.287$, $c_{po} = 1.0035\\text{ kJ/(kg}\\cdot\\text{K)}$).',
    problemMath: 'm = 0.1\\text{ kg}, \\quad (300\\text{ kPa}, 303.15\\text{ K}) \\xrightarrow{P=C} 2V_1 \\xrightarrow{T=C} 100\\text{ kPa}',
    steps: [
      {
        title: '1–2 Hal değişimi ($P = \\text{const}$): 2. hal ve iş',
        explanation: 'Sabit basınçta hacmin iki katına çıkması mutlak sıcaklığı da iki katına çıkarır.',
        math: 'V_1 = \\frac{0.1(0.287)(303.15)}{300} = 0.029\\text{ m}^3, \\quad V_2 = 0.058\\text{ m}^3, \\quad T_2 = 606.3\\text{ K}',
      },
      {
        title: '$W_{12}$ ve $Q_{12}$ değerlerini hesaplayın',
        explanation: 'İzobarik ideal gaz ısıtması için $Q_{12} = m c_{po}(T_2 - T_1)$ olur.',
        math: 'W_{12} = 300(0.058 - 0.029) = 8.70\\text{ kJ}, \\qquad Q_{12} = 0.1(1.0035)(606.3 - 303.15) = 30.42\\text{ kJ}',
      },
      {
        title: '2–3 Hal değişimi ($T = \\text{const}$): $W_{23}$ ve $Q_{23}$',
        explanation: '$V_3/V_2 = P_2/P_3 = 3$ kullanın. $\\Delta U_{23} = 0$ olduğundan $Q_{23} = W_{23}$ olur.',
        math: 'W_{23} = Q_{23} = P_2 V_2 \\ln\\frac{P_2}{P_3} = 300(0.058)\\ln 3 = 19.12\\text{ kJ}',
      },
    ],
    answerMath: 'W_{12} = 8.70\\text{ kJ}, \\quad Q_{12} = 30.42\\text{ kJ}, \\quad W_{23} = Q_{23} = 19.12\\text{ kJ}',
    note: 'Kritik ders kitabı hatası: basılı çözüm $0.1 \\times 1.0035 \\times (606 - 303.15)$ yazdıktan hemen sonra yanlışlıkla $8.7\\text{ kJ}$ değerini $Q_{12}$ olarak kopyalamıştır; gerçek değer $30.42\\text{ kJ}$\'dür.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_po)' },
    ],
  },
  {
    id: 'td-4-5',
    source: 'Bölüm 4, Örnek 4.5 (s. 131)',
    problem: 'Bilinmeyen bir ideal gazın $2\\text{ kg}$ kütlesi, sıcaklık $300^\\circ\\text{C}$\'den $60^\\circ\\text{C}$\'ye düşerken politropik olarak ($PV^n = C$) başlangıç hacminin $3$ katına genişliyor. Kaybedilen ısı $20\\text{ kJ}$ ve yapılan iş $100\\text{ kJ}$ olduğuna göre $n$, $c_{vo}$ ve $c_{po}$ değerlerini bulun.',
    problemMath: 'm = 2\\text{ kg}, \\quad V_2 = 3V_1, \\quad T_1 = 573.15\\text{ K} \\to T_2 = 333.15\\text{ K}, \\quad Q = -20\\text{ kJ}, \\quad W = 100\\text{ kJ}',
    steps: [
      {
        title: 'Politropik üs $n$ değerini bulun',
        explanation: '$T_2/T_1 = (V_1/V_2)^{n-1}$ eşitliğinin doğal logaritmasını alın.',
        math: 'n - 1 = \\frac{\\ln(333.15/573.15)}{\\ln(1/3)} = 0.4939 \\implies n \\approx 1.49',
      },
      {
        title: 'Birinci Kanundan $c_{vo}$ değerini bulun',
        explanation: '$Q_{12} - W_{12} = m c_{vo}(T_2 - T_1)$ bağıntısını uygulayın.',
        math: '-20 - 100 = 2 c_{vo}(60 - 300) \\implies c_{vo} = 0.25\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Mayer bağıntısıyla $R$ ve $c_{po}$ değerlerini bulun',
        explanation: '$R$ için politropik iş formülünü kullanın, ardından $c_{vo}$ ekleyin.',
        math: '100 = \\frac{2 R(60 - 300)}{1 - 1.49} \\implies R = 0.1021\\text{ kJ/(kg}\\cdot\\text{K)}, \\qquad c_{po} = c_{vo} + R = 0.3521\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
    ],
    answerMath: 'n = 1.49, \\qquad c_{vo} = 0.25\\text{ kJ/(kg}\\cdot\\text{K)}, \\qquad c_{po} = 0.3521\\text{ kJ/(kg}\\cdot\\text{K)}',
    note: 'Basılı çözüm fazladan bir sıfır ekleyerek $c_{po} = 0.35021$ yazmaktadır; kesin toplam $0.1021 + 0.25$ değeri $0.3521\\text{ kJ/(kg}\\cdot\\text{K)}$ eder.',
  },
  {
    id: 'td-4-6',
    source: 'Bölüm 4, Örnek 4.6 (s. 132–134)',
    problem: 'Sürtünmesiz ve adyabatik bir pistonla ayrılmış rijit silindir; A bölmesinde hava ($160\\text{ kPa}, 30^\\circ\\text{C}, 0.5\\text{ m}^3$) ve B bölmesinde ıslak buhar ($m_B = 3\\text{ kg}, 160\\text{ kPa}, x_{B1} = 0.5$) içerir. Bir kanatlı çark B\'ye $3000\\text{ kJ}$ iş verir ve verilen ısı her iki tarafı $600\\text{ kPa}$ basıncına çıkarırken hava $PV^{1.5} = C$ hal değişimine uyar. (a) $W_{A12}, Q_{A12}$ ve (b) $Q_{B12}$ değerlerini bulun.',
    problemMath: 'P_1 = 160\\text{ kPa} \\to P_2 = 600\\text{ kPa}, \\quad W_{\\text{paddle},B} = -3000\\text{ kJ}, \\quad PV^{1.5} = C\\;(\\text{A})',
    steps: [
      {
        title: '(a) şıkkı: Hava bölmesi A (politropik)',
        explanation: '$m_A$, $V_{A2}$, $T_{A2}$, iş ve ısı transferini bulun (ders kitabının yuvarladığı $V_{A2} = 0.21\\text{ m}^3$ ile uyumlu).',
        math: 'm_A = 0.92\\text{ kg}, \\quad V_{A2} = 0.21\\text{ m}^3, \\quad T_{A2} = 477.20\\text{ K}\\;(204.05^\\circ\\text{C})',
      },
      {
        title: '$W_{A12}$ ve $Q_{A12}$ değerlerini hesaplayın',
        explanation: 'Politropik iş ve Birinci Kanunu ($c_{vo} = 0.7165$) kullanın.',
        math: 'W_{A12} = \\frac{600(0.21) - 160(0.5)}{1 - 1.5} = -92\\text{ kJ}, \\qquad Q_{A12} = 0.92(0.7165)(204.05 - 30) - 92 = 22.73\\text{ kJ}',
      },
      {
        title: '(b) şıkkı: Buhar bölmesi B halleri',
        explanation: '$160\\text{ kPa}, x=0.5$ halinde: $v_{B1} = 0.546\\text{ m}^3/\\text{kg}$, $h_{B1} = 1585.79\\text{ kJ/kg}$, dolayısıyla $u_{B1} = 1498.43\\text{ kJ/kg}$. Toplam hacim $v_{B2} = 0.6427\\text{ m}^3/\\text{kg}$ değerini sabitler ($600\\text{ kPa}, 560^\\circ\\text{C}$\'de en yakın tablo girişi: $v_{B2} = 0.6386$, $h_{B2} = 3612.7$, $u_{B2} = 3229.54\\text{ kJ/kg}$).',
        math: 'V_{B2} = (0.5 + 1.638) - 0.21 = 1.928\\text{ m}^3 \\implies v_{B2} = 0.6427 \\approx 0.6386\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Buhar bölmesi B için Birinci Kanun',
        explanation: 'Hem hareketli sınır işini $W_{B12,hs} = -W_{A12} = +92\\text{ kJ}$ hem de kanatlı çark işini $W_p = -3000\\text{ kJ}$ dahil edin.',
        math: 'Q_{B12} = 3(3229.54 - 1498.43) + 92 - 3000 = 2285.33\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;W_{A12} = -92\\text{ kJ},\\;Q_{A12} = 22.73\\text{ kJ}, \\qquad (b)\\;Q_{B12} = 2285.33\\text{ kJ}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'A bölmesi: hava sabitleri' },
      { tableId: 'E8.2', highlightKeys: ['160 kPa', '0.6 MPa'], caption: 'B bölmesi: 160 kPa ve 600 kPa doyma' },
      { tableId: 'E8.3-600kPa', highlightKeys: ['560'], caption: 'B bölmesi son hal: 600 kPa, 560 °C' },
    ],
  },
  {
    id: 'td-4-7',
    source: 'Bölüm 4, Örnek 4.7 (s. 134–137)',
    problem: 'Hava ($100\\text{ kPa}, 20^\\circ\\text{C}, V_1 = 0.1\\text{ m}^3$), stoplar üzerindeki bir pistonun altındadır ($P_{\\text{lift}} = 150\\text{ kPa}$). Üstteki lineer yaya ($k = 5000\\text{ N/m}$, $A_p = 0.1\\text{ m}^2$) olan mesafe $V_3 = 0.18\\text{ m}^3$ hacmine karşılık gelir. Yavaşça $T_4 = 800^\\circ\\text{C}$ sıcaklığına ısıtıldığına göre; (a) $P_4, V_4$ ve (b) toplam $W_{14}, Q_{14}$ değerlerini bulun ($c_{vo} = 0.71\\text{ kJ/(kg}\\cdot\\text{K)}$).',
    problemMath: 'V_1 = 0.1 \\to V_3 = 0.18\\text{ m}^3, \\quad P_1 = 100\\text{ kPa}, \\quad P_2 = P_3 = 150\\text{ kPa}, \\quad T_4 = 1073.15\\text{ K}',
    steps: [
      {
        title: '1–2 ($V = C$) ve 2–3 ($P = C$) kademeleri',
        explanation: '$m$ kütlesini, kalkma sıcaklığı $T_2$, yay temas sıcaklığı $T_3$ ve $W_{23}$ işini bulun.',
        math: 'm = 0.118\\text{ kg}, \\quad T_2 = 439.72\\text{ K}, \\quad T_3 = 791.5\\text{ K}, \\quad W_{12} = 0, \\quad W_{23} = 150(0.18 - 0.1) = 12\\text{ kJ}',
      },
      {
        title: '3–4 kademesi (lineer yay): $P_4$ ve $V_4$ için çözüm',
        explanation: '$P_4 = 150 + 500(V_4 - 0.18)$ ifadesini $P_4 V_4 = m R T_4 = 36.34$ ile birleştirin.',
        math: 'P_4^2 - 60 P_4 - 18170 = 0 \\implies P_4 = 168.1\\text{ kPa}, \\qquad V_4 = \\frac{36.34}{168.1} = 0.216\\text{ m}^3',
      },
      {
        title: 'Toplam iş ve Birinci Kanun ısı transferi',
        explanation: 'Üç iş parçasını toplayın, ardından $\\Delta U_{14} = m c_{vo}(T_4 - T_1)$ değerini ekleyin.',
        math: 'W_{34} = \\frac{168.1 + 150}{2}(0.216 - 0.18) = 5.73\\text{ kJ}, \\quad W_{14} = 17.73\\text{ kJ}, \\quad Q_{14} = 0.118(0.71)(800 - 20) + 17.73 = 83.1\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;P_4 = 168.1\\text{ kPa},\\;V_4 = 0.216\\text{ m}^3, \\qquad (b)\\;W_{14} = 17.75\\text{ kJ},\\;Q_{14} = 83.1\\text{ kJ}',
    note: 'Basılı taramada bir satırda $V_4 = 0.216$ değeri $0.261\\text{ m}^3$ olarak yer değiştirmiş, ancak $W_{34}$ hesabında (kitapta $5.75\\text{ kJ}$ olarak yuvarlanarak) doğru $0.216$ değeri kullanılmıştır.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_vo)' },
    ],
  },
];

export const firstLawPureSubstanceExamples: WorkedExample[] = [
  {
    id: 'td-4-8',
    source: 'Bölüm 4, Örnek 4.8 (s. 139–141)',
    problem: '$20\\text{ L}$ hacimli bir buhar radyatörü $150\\text{ kPa}$ basıncında doymuş buharla doldurulup kapatılmıştır. Basınç $50\\text{ kPa}$ değerine düşerken odaya aktarılan ısıyı bulun.',
    problemMath: 'V = C = 0.020\\text{ m}^3, \\qquad P_1 = 150\\text{ kPa}\\;(x_1 = 1) \\to P_2 = 50\\text{ kPa}',
    steps: [
      {
        title: '1. hal ve kütle',
        explanation: '$150\\text{ kPa}$ basıncında doymuş buhar özelliklerini okuyun: $v_1 = 1.159\\text{ m}^3/\\text{kg}$, $h_1 = 2693.4\\text{ kJ/kg}$.',
        math: 'u_1 = 2693.4 - 150(1.159) = 2519.55\\text{ kJ/kg}, \\qquad m = \\frac{0.020}{1.159} = 0.0173\\text{ kg}',
      },
      {
        title: '2. hal ($50\\text{ kPa}$ basıncında $v_2 = v_1 = 1.159\\text{ m}^3/\\text{kg}$)',
        explanation: '$50\\text{ kPa}$\'da $v_s = 0.0010301$ ve $v_b = 3.240\\text{ m}^3/\\text{kg}$. $x_2$, $h_2 = 1164.8\\text{ kJ/kg}$ ve $u_2$ değerlerini bulun.',
        math: 'x_2 = \\frac{1.159 - 0.0010301}{3.240 - 0.0010301} = 0.36, \\qquad u_2 = 1164.8 - 50(1.159) = 1106.8\\text{ kJ/kg}',
      },
      {
        title: 'Birinci Kanun ($W_{12} = 0$)',
        explanation: 'Isı radyatörden odaya aktarılır ($Q_{12} < 0$).',
        math: 'Q_{12} = 0.0173(1106.8 - 2519.55) = -24.4\\text{ kJ} \\implies Q_{\\text{room}} = 24.4\\text{ kJ}',
      },
    ],
    answerMath: 'Q_{\\text{room}} = 24.4\\text{ kJ}\\;(Q_{12} = -24.4\\text{ kJ})',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['140 kPa', '160 kPa', '50 kPa'], caption: '1. hal aralığı (150 kPa) ve 2. hal (50 kPa)' },
    ],
  },
  {
    id: 'td-4-9',
    source: 'Bölüm 4, Örnek 4.9 (s. 141–143)',
    problem: 'Yalıtılmış bir piston-silindir düzeneği $0.5\\text{ MPa}$ ve $x_1 = 0.01$ halinde $m = 0.1\\text{ kg}$ ıslak buhar içerir. Bir kanatlı çark buharı $V_2 = 0.002\\text{ m}^3$ hacmindeki stoplara ulaşana kadar ve ardından doymuş buhar ($x_3 = 1$) olana kadar karıştırır. (a) $x_2, P_3, T_3$, (b) sınır işini ve (c) kanatlı çark işini bulun.',
    problemMath: 'm = 0.1\\text{ kg}, \\quad P_1 = 0.5\\text{ MPa}\\;(x_1=0.01), \\quad V_2 = V_3 = 0.002\\text{ m}^3, \\quad x_3 = 1, \\quad Q = 0',
    steps: [
      {
        title: '1. hal ve 2. hal ($0.5\\text{ MPa}$\'da)',
        explanation: '1. hal $v_1 = 0.00483\\text{ m}^3/\\text{kg}$, $u_1 = 658.8\\text{ kJ/kg}$ verir. Stoplarda $v_2 = 0.002/0.1 = 0.02\\text{ m}^3/\\text{kg}$ olur.',
        math: 'x_2 = \\frac{0.02 - 0.0010928}{0.3747 - 0.0010928} = 0.0506, \\qquad h_2 = 746.75\\text{ kJ/kg}, \\qquad u_2 = 746.75 - 500(0.02) = 736.75\\text{ kJ/kg}',
      },
      {
        title: '3. hal ($v_3 = 0.02\\text{ m}^3/\\text{kg}$, $x_3 = 1$)',
        explanation: 'En yakın doymuş buhar tablo girişi ($v_b = 0.02050\\text{ m}^3/\\text{kg}$) $P_3 = 9\\text{ MPa}$, $T_3 = 303.15^\\circ\\text{C}$, $h_3 = 2744.6\\text{ kJ/kg}$ verir.',
        math: 'u_3 = 2744.6 - 9000(0.02) = 2564.6\\text{ kJ/kg}',
      },
      {
        title: 'Sınır işi ve kanatlı çark işi',
        explanation: '1–2 hal değişimi izobarik, 2–3 ise sabit hacimlidir ($W_{23,hs} = 0$). $Q_{13} = 0$ ile Birinci Kanunu uygulayın.',
        math: 'W_{12,hs} = 500(0.1)(0.02 - 0.00483) = 0.76\\text{ kJ}, \\qquad 0 - (0.76 + W_{\\text{pad}}) = 0.1(2564.6 - 658.8) \\implies W_{\\text{pad}} = -191.3\\text{ kJ}',
      },
    ],
    answerMath: 'x_2 = 0.0506, \\quad P_3 = 9\\text{ MPa}, \\quad T_3 = 303.15^\\circ\\text{C}, \\quad W_{12,hs} = 0.76\\text{ kJ}, \\quad W_{\\text{pad}} = -191.3\\text{ kJ}',
    note: 'Basılı çözümde $u_2$ ve $u_3$ için sembolik satırlarda $-$ yerine $+$ görülmektedir; ancak $736.75$ ve $2564.6$ sayıları doğru $u = h - Pv$ formülüyle hesaplanmıştır.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.5 MPa', '9 MPa'], caption: '1–2 halleri (0.5 MPa) ve 3. hal (9 MPa)' },
    ],
  },
  {
    id: 'td-4-11',
    source: 'Bölüm 4, Örnek 4.11 (s. 145–147)',
    problem: 'Bir piston-silindir düzeneği $50^\\circ\\text{C}$ sıcaklığında $0.01\\text{ m}^3$ doymuş buhar R-12 ($x_1 = 1$) içerir. Politropik olarak ($PV^{1.3} = C$) $V_2 = 0.02\\text{ m}^3$ hacmine genişler. $P_2, T_2, W_{12}$ ve $Q_{12}$ değerlerini bulun.',
    problemMath: 'V_1 = 0.01\\text{ m}^3 \\to V_2 = 0.02\\text{ m}^3, \\quad T_1 = 50^\\circ\\text{C}\\;(x_1=1), \\quad PV^{1.3} = C',
    steps: [
      {
        title: '1. hal ve kütle',
        explanation: '$50^\\circ\\text{C}$\'de: $P_1 = 1221.2\\text{ kPa}$, $v_1 = 0.01428\\text{ m}^3/\\text{kg}$, $u_1 = 190.5\\text{ kJ/kg}$.',
        math: 'm = \\frac{0.01}{0.01428} = 0.7\\text{ kg}',
      },
      {
        title: '2. hal ($P_2$ ve ıslak buhar özellikleri)',
        explanation: '$PV^{1.3} = C$ bağıntısından $P_2$ değerini hesaplayın ve $v_2 = V_2/m$ değerini kontrol edin. $495.96\\text{ kPa}$\'da: $T_d = 15.30^\\circ\\text{C}$, $v_s = 0.000744$, $v_b = 0.03536\\text{ m}^3/\\text{kg}$.',
        math: 'P_2 = 1221.2\\left(\\frac{0.01}{0.02}\\right)^{1.3} = 495.96\\text{ kPa}, \\quad v_2 = 0.02856\\text{ m}^3/\\text{kg}, \\quad x_2 = 0.80, \\quad u_2 = 151.8\\text{ kJ/kg}',
      },
      {
        title: 'Politropik iş ve Birinci Kanun ısı transferi',
        explanation: 'Politropik iş formülünü ve $Q_{12} = W_{12} + m(u_2 - u_1)$ bağıntısını kullanın.',
        math: 'W_{12} = \\frac{495.96(0.02) - 1221.2(0.01)}{1 - 1.3} = 7.64\\text{ kJ}, \\qquad Q_{12} = 7.64 + 0.7(151.8 - 190.5) = -19.45\\text{ kJ}',
      },
    ],
    answerMath: 'P_2 = 495.96\\text{ kPa}, \\quad T_2 = 15.30^\\circ\\text{C}, \\quad W_{12} = 7.64\\text{ kJ}, \\quad Q_{12} = -19.45\\text{ kJ}',
    note: 'Ders kitabı numaralandırma sırasında Örnek 4.10\'u atlamaktadır.',
    tableRefs: [
      { tableId: 'E9', highlightKeys: ['50', '14', '16'], caption: 'R-12 doyma: 50 °C ve 14–16 °C aralığı' },
    ],
  },
];

export const cyclesEfficiencyExamples: WorkedExample[] = [
  {
    id: 'td-4-12',
    source: 'Bölüm 4, Örnek 4.12 (s. 148–151)',
    problem: '$0.1\\text{ kg}$ Argon ($R = 0.20813$, $c_{vo} = 0.3122$, $c_{po} = 0.5203\\text{ kJ/(kg}\\cdot\\text{K)}$), $0.5\\text{ MPa}$ ve $280^\\circ\\text{C}$ halinde başlayıp şu çevrimi gerçekleştirir: (1–2) politropik $PV^{1.5} = C$ ile $1.5V_1$ hacmine; (2–3) izobarik sıkıştırma ile tekrar $V_1$ hacmine; (3–1) izokorik ısıtma ile tekrar 1. hale. Her adım için $W, Q$ değerlerini ve ısıl verim $\\eta_{\\text{th}}$ değerini bulun.',
    problemMath: 'm = 0.1\\text{ kg}\\;(\\text{Ar}), \\quad P_1 = 500\\text{ kPa}, \\quad T_1 = 553.15\\text{ K}',
    steps: [
      {
        title: '1–2 Hal değişimi ($PV^{1.5} = C$)',
        explanation: '$V_1, V_2, P_2, T_2$ değerlerini, ardından iş ve ısıyı bulun.',
        math: 'V_1 = 0.023\\text{ m}^3, \\; V_2 = 0.0345\\text{ m}^3, \\; P_2 = 272.16\\text{ kPa}, \\; T_2 = 451\\text{ K}, \\; W_{12} = 4.22\\text{ kJ}, \\; Q_{12} = 1.03\\text{ kJ}',
      },
      {
        title: '2–3 Hal değişimi ($P = C$)',
        explanation: '$272.16\\text{ kPa}$ basıncında $V_3 = 0.023\\text{ m}^3$ hacmine geri sıkıştırın ($T_3 = 300.76\\text{ K}$).',
        math: 'W_{23} = 272.16(0.023 - 0.0345) = -3.13\\text{ kJ}, \\qquad Q_{23} = 0.1(0.5203)(27.61 - 177.85) = -7.82\\text{ kJ}',
      },
      {
        title: '3–1 Hal değişimi ($V = C$)',
        explanation: 'İş sıfırdır; verilen ısı sıcaklığı tekrar $280^\\circ\\text{C}$ değerine çıkarır.',
        math: 'W_{31} = 0, \\qquad Q_{31} = 0.1(0.3122)(280 - 27.61) = 7.88\\text{ kJ}',
      },
      {
        title: 'Net iş, eklenen ısı ve ısıl verim',
        explanation: '$Q_{\\text{in}} = Q_{12} + Q_{31}$ için yalnızca pozitif ısı transferlerini toplayın.',
        math: 'W_{\\text{net}} = 4.22 - 3.13 = 1.09\\text{ kJ}, \\quad Q_{\\text{in}} = 1.03 + 7.88 = 8.91\\text{ kJ}, \\quad \\eta_{\\text{th}} = \\frac{1.09}{8.91} = 0.122 = 12.2\\%',
      },
    ],
    answerMath: 'W_{\\text{net}} = 1.09\\text{ kJ}, \\qquad Q_{\\text{in}} = 8.91\\text{ kJ}, \\qquad \\eta_{\\text{th}} = 12.2\\%',
    note: 'Basılı ders kitabı $1.09/8.918$ değerini yanlışlıkla $0.11$ olarak hesaplamıştır; kesin bölme $0.1222$ ($12.2\\%$) sonucunu verir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Argon'], caption: 'Argon ideal gaz sabitleri (R, c_po, c_vo, k)' },
    ],
  },
];
