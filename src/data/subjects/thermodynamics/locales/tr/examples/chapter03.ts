import type { WorkedExample } from '../../../../../../types/course';

export const boundaryWorkExamples: WorkedExample[] = [
  {
    id: 'td-3-1',
    source: 'Bölüm 3, Örnek 3.1 (s. 78)',
    problem: 'Örnek 2.8\'deki stoplu piston-silindir sistemini kullanarak ($P_1 = 200\\text{ kPa}$, $V_1 = 2.6324\\text{ m}^3$; sabit basınçta stoplara kadar $V_2 = 2.1608\\text{ m}^3$ hacmine soğutuluyor, ardından sabit hacimde 3. hale soğutuluyor), her hal değişimi için iş transferini ve toplam işi bulun.',
    problemMath: 'P_1 = 200\\text{ kPa}, \\qquad V_1 = 2.6324\\text{ m}^3, \\qquad V_2 = V_3 = 2.1608\\text{ m}^3',
    steps: [
      {
        title: '1–2 Hal değişimi (yarı-dengeli $P = \\text{const}$)',
        explanation: '$W_{12} = P_1(V_2 - V_1)$ formülünü uygulayın. Hacim azaldığı için iş negatiftir (sistem üzerine yapılır).',
        math: 'W_{12} = 200(2.1608 - 2.6324) = -94.32\\text{ kJ}',
      },
      {
        title: '2–3 Hal değişimi (yarı-dengeli $V = \\text{const}$)',
        explanation: 'Piston stoplar üzerinde dururken sınır hareketi gerçekleşmez.',
        math: 'W_{23} = 0',
      },
      {
        title: 'Toplam iş',
        explanation: 'Her iki adımdaki iş transferlerini toplayın.',
        math: 'W_T = W_{12} + W_{23} = -94.32 + 0 = -94.32\\text{ kJ}',
      },
    ],
    answerMath: 'W_{12} = -94.32\\text{ kJ}, \\qquad W_{23} = 0, \\qquad W_T = -94.32\\text{ kJ}',
  },
  {
    id: 'td-3-2',
    source: 'Bölüm 3, Örnek 3.2 (s. 79)',
    problem: 'Bir piston-silindir düzeneğinde $P_1 = 100\\text{ kPa}$, $T_1 = 25^\\circ\\text{C}$ ve $V_1 = 0.05\\text{ m}^3$ halinde hava bulunmaktadır. Hava sabit basınçta yarı-dengeli olarak $V_2 = 0.1\\text{ m}^3$ hacmine genişliyor. (a) Son sıcaklığı ve (b) yapılan işi bulun.',
    problemMath: 'P = 100\\text{ kPa}, \\quad T_1 = 298.15\\text{ K}, \\quad V_1 = 0.05\\text{ m}^3 \\to V_2 = 0.1\\text{ m}^3',
    steps: [
      {
        title: '(a) şıkkı: Son sıcaklığı bulun',
        explanation: 'İdeal gaz için sabit basınçta $T_2/T_1 = V_2/V_1$ bağıntısı geçerlidir.',
        math: 'T_2 = 298.15 \\times \\frac{0.1}{0.05} = 596.3\\text{ K}\\;(323.15^\\circ\\text{C})',
      },
      {
        title: '(b) şıkkı: İzobarik sınır işini hesaplayın',
        explanation: '$W_{12} = P(V_2 - V_1)$ formülünü kullanın. Pozitif işaret işin hava tarafından yapıldığını doğrular.',
        math: 'W_{12} = 100(0.1 - 0.05) = 5\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;T_2 = 596.3\\text{ K}, \\qquad (b)\\;W_{12} = 5\\text{ kJ}',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
  {
    id: 'td-3-3',
    source: 'Bölüm 3, Örnek 3.3 (s. 80–81)',
    problem: 'Bir piston-silindir düzeneğinde $P_1 = 100\\text{ kPa}$, $T_1 = 25^\\circ\\text{C}$ ve $V_1 = 0.05\\text{ m}^3$ halinde hava bulunmaktadır. Yarı-dengeli izotermal bir hal değişimiyle basınç $P_2 = 75\\text{ kPa}$ değerine düşüyor. Son hacmi ve iş transferini bulun.',
    problemMath: 'P_1 = 100\\text{ kPa}, \\quad V_1 = 0.05\\text{ m}^3, \\quad T = C, \\quad P_2 = 75\\text{ kPa}',
    steps: [
      {
        title: 'Son hacmi hesaplayın',
        explanation: 'Sabit sıcaklıkta ideal gaz için $P_1 V_1 = P_2 V_2$ bağıntısı geçerlidir.',
        math: 'V_2 = \\frac{100 \\times 0.05}{75} = 0.0667\\text{ m}^3',
      },
      {
        title: 'İzotermal işi hesaplayın',
        explanation: '$W_{12} = P_1 V_1 \\ln(V_2/V_1) = P_1 V_1 \\ln(P_1/P_2)$ formülünü uygulayın.',
        math: 'W_{12} = 100 \\times 0.05 \\times \\ln\\frac{0.0667}{0.05} = 1.44\\text{ kJ}',
      },
    ],
    answerMath: 'V_2 = 0.0667\\text{ m}^3, \\qquad W_{12} = 1.44\\text{ kJ}',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
  {
    id: 'td-3-4',
    source: 'Bölüm 3, Örnek 3.4 (s. 82)',
    problem: 'Sürtünmesiz bir piston-silindirde $P_1 = 160\\text{ kPa}$, $T_1 = 30^\\circ\\text{C}$ ve $V_1 = 0.5\\text{ m}^3$ halinde hava bulunmaktadır. Hava yarı-dengeli politropik bir sıkıştırma ile ($PV^{1.5} = \\text{const}$) $P_2 = 600\\text{ kPa}$ basıncına getiriliyor. (a) Son hacim ve sıcaklığı, (b) iş transferini bulun.',
    problemMath: 'P_1 = 160\\text{ kPa}, \\quad T_1 = 303.15\\text{ K}, \\quad V_1 = 0.5\\text{ m}^3, \\quad n = 1.5, \\quad P_2 = 600\\text{ kPa}',
    steps: [
      {
        title: 'Kütleyi ve son hacmi bulun',
        explanation: '$R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ ve $P_1 V_1^{1.5} = P_2 V_2^{1.5}$ bağıntısını kullanın.',
        math: 'm = \\frac{160 \\times 0.5}{0.287 \\times 303.15} = 0.9195\\text{ kg}, \\qquad V_2 = 0.5\\left(\\frac{160}{600}\\right)^{1/1.5} = 0.2075\\text{ m}^3\\;(\\approx 0.21\\text{ m}^3)',
      },
      {
        title: 'Son sıcaklığı bulun',
        explanation: 'Politropik bağıntı $T_2/T_1 = (P_2/P_1)^{(n-1)/n}$ formülünü kullanın.',
        math: 'T_2 = 303.15\\left(\\frac{600}{160}\\right)^{\\frac{0.5}{1.5}} = 470.98\\text{ K}',
      },
      {
        title: 'Politropik işi hesaplayın',
        explanation: '$W_{12} = (P_2 V_2 - P_1 V_1)/(1 - n)$ formülünü uygulayın.',
        math: 'W_{12} = \\frac{600(0.2075) - 160(0.5)}{1 - 1.5} = -88.95\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;V_2 = 0.2075\\text{ m}^3,\\;T_2 = 471.0\\text{ K}, \\qquad (b)\\;W_{12} = -88.95\\text{ kJ}',
    note: 'Ders kitabı $V_2$ değerini $0.21\\text{ m}^3$ ve $m$ değerini $0.92\\text{ kg}$ olarak yukarı yuvarlar; bu da $T_2$ değerini $477.2\\text{ K}$ (yanlışlıkla $4,77,2$ olarak basılmıştır) ve $W_{12}$ değerini $-92\\text{ kJ}$ olarak kaydırır.',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
];

export const springCoupledWorkExamples: WorkedExample[] = [
  {
    id: 'td-3-5',
    source: 'Bölüm 3, Örnek 3.5 (s. 85–86)',
    problem: '$1\\text{ m}^3$ hacimli rijit bir tank esnek bir balona ($V_{\\text{bal},1} = 0.5\\text{ m}^3$) bağlanmıştır. Birlikte $T_1 = 0^\\circ\\text{C}$ ve $P_1 = 100\\text{ kPa}$ ($P_{\\text{atm}} = 100\\text{ kPa}$) halinde hava içerirler. Basınç hacimle doğru orantılı ($P = cV$) değişecek şekilde hava $T_2 = 100^\\circ\\text{C}$ sıcaklığına ısıtılıyor. (a) $P_2$ ve toplam iş $W_{12}$, (b) çevreye ve balona karşı yapılan işleri bulun.',
    problemMath: 'V_1 = 1.5\\text{ m}^3, \\quad P_1 = 100\\text{ kPa}, \\quad T_1 = 273.15\\text{ K} \\to T_2 = 373.15\\text{ K}, \\quad P = cV',
    steps: [
      {
        title: 'Kütleyi ve $P_2 V_2$ çarpımını bulun',
        explanation: 'Başlangıç halinde $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ değerini kullanın.',
        math: 'm = \\frac{100 \\times 1.5}{0.287 \\times 273.15} = 1.9134\\text{ kg}, \\qquad P_2 V_2 = m R T_2 = 204.91\\text{ kJ}',
      },
      {
        title: '$P_2$ ve $V_2$ için çözüm yapın',
        explanation: '$P_1/V_1 = P_2/V_2$ ve $V_2 = 204.91/P_2$ olduğundan:',
        math: '\\frac{100}{1.5} = \\frac{P_2^2}{204.91} \\implies P_2 = 116.88\\text{ kPa}, \\qquad V_2 = \\frac{204.91}{116.88} = 1.753\\text{ m}^3',
      },
      {
        title: 'Toplam, çevre ve balon işini hesaplayın',
        explanation: '$P = cV$ doğrusunun altındaki alan bir yamuktur.',
        math: 'W_{12} = \\frac{100 + 116.88}{2}(1.753 - 1.5) = 27.44\\text{ kJ}',
      },
      {
        title: 'Atmosfer ve esnek balon arasındaki paylaşım',
        explanation: 'Atmosfer $P_{\\text{atm}}(V_2 - V_1)$ kadar iş soğurur; kalan kısım balonda depolanır.',
        math: 'W_{\\text{env}} = 100(1.753 - 1.5) = 25.30\\text{ kJ}, \\qquad W_{\\text{bal}} = 27.44 - 25.30 = 2.14\\text{ kJ}',
      },
    ],
    answerMath: 'P_2 = 116.88\\text{ kPa}, \\quad W_{12} = 27.44\\text{ kJ}, \\quad W_{\\text{env}} = 25.30\\text{ kJ}, \\quad W_{\\text{bal}} = 2.14\\text{ kJ}',
    note: 'Kritik ders kitabı hatası: basılı çözüm $(100 + 116.88)/2$ ifadesinde parantezleri unutarak $100 + 116.88/2 = 158.44$ hesaplamış ve $W_{12} = 40.08\\text{ kJ}$ ($W_{\\text{bal}} = 14.78\\text{ kJ}$) bulmuştur. $(P_2 V_2 - P_1 V_1)/2 = (204.91 - 150)/2 = 27.46\\text{ kJ}$ çapraz kontrolü $27.44\\text{ kJ}$ değerinin doğru olduğunu onaylar.',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
  {
    id: 'td-3-6',
    source: 'Bölüm 3, Örnek 3.6 (s. 89–91)',
    problem: 'Yaylı bir piston-silindir düzeneği $T_1 = 30^\\circ\\text{C}$ ve $V_1 = 0.1\\text{ m}^3$ halinde hava içerir (yay başlangıçta serbesttir). Hava $V_2 = 0.4\\text{ m}^3$ hacmine genişler. $k = 800\\text{ N/m}$, $A_p = 0.1\\text{ m}^2$, $m_p = 100\\text{ kg}$, $P_{\\text{atm}} = 100\\text{ kPa}$ ve $g = 9.8\\text{ m/s}^2$ verildiğine göre; (a) $P_1, m$, (b) $P_2, T_2$ ve (c) toplam, atmosfer+piston ve yay işini bulun.',
    problemMath: 'V_1 = 0.1\\text{ m}^3 \\to V_2 = 0.4\\text{ m}^3, \\quad k = 800\\text{ N/m}, \\quad A_p = 0.1\\text{ m}^2, \\quad m_p = 100\\text{ kg}',
    steps: [
      {
        title: '(a) şıkkı: Başlangıç basıncı ve kütle',
        explanation: 'Başlangıçta yay kuvveti sıfırdır; piston ağırlığı basıncını $P_{\\text{atm}}$ değerine ekleyin.',
        math: 'P_1 = 100 + \\frac{100 \\times 9.8}{0.1}\\times 10^{-3} = 109.8\\text{ kPa}, \\qquad m = \\frac{109.8 \\times 0.1}{0.287 \\times 303.15} = 0.126\\text{ kg}',
      },
      {
        title: '(b) şıkkı: Son basınç ve sıcaklık',
        explanation: 'Lineer yay basınç artışı $k(V_2 - V_1)/A_p^2$ değerini ekleyin ve $T_2 = P_2 V_2/(mR)$ bağıntısını çözün.',
        math: 'P_2 = 109.8 + \\frac{800(0.4 - 0.1)}{0.1^2}\\times 10^{-3} = 133.8\\text{ kPa}, \\qquad T_2 = \\frac{133.8 \\times 0.4}{0.126 \\times 0.287} = 1480\\text{ K}',
      },
      {
        title: '(c) şıkkı: İş dağılımı (yamuk = dikdörtgen + üçgen)',
        explanation: 'Toplam iş yamuk alanıdır; dikdörtgen atmosfer + pistona, üçgen ise yaya gider.',
        math: 'W_{12} = \\frac{109.8 + 133.8}{2}(0.3) = 36.54\\text{ kJ}, \\qquad W_{\\text{atm+p}} = 109.8(0.3) = 32.94\\text{ kJ}, \\qquad W_y = \\frac{133.8 - 109.8}{2}(0.3) = 3.60\\text{ kJ}',
      },
    ],
    answerMath: 'P_1 = 109.8\\text{ kPa},\\;P_2 = 133.8\\text{ kPa},\\;T_2 = 1480\\text{ K},\\;W_{12} = 36.54\\text{ kJ}\\;(32.94 + 3.60)',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
  {
    id: 'td-3-7',
    source: 'Bölüm 3, Örnek 3.7 (s. 92–94)',
    problem: 'Yalıtılmış rijit bir silindir sürtünmesiz ve adyabatik bir pistonla A tarafına (azot, $V_{A1} = 0.1\\text{ m}^3$, $T_{A1} = 25^\\circ\\text{C}$) ve B tarafına (ıslak buhar, $V_{B1} = 0.1\\text{ m}^3$, $T_{B1} = 120^\\circ\\text{C}$, $x_{B1} = 0.2$) ayrılmıştır. Buhar yavaşça ısıtılarak $\\text{N}_2$ izotermal olarak $V_{A2} = 0.05\\text{ m}^3$ hacmine sıkıştırılıyor. $P_2$, $W_{A12}$, $W_{B12}$ ve $x_{B2}$ değerlerini bulun.',
    problemMath: 'V_{A1} = V_{B1} = 0.1\\text{ m}^3, \\qquad V_{A2} = 0.05\\text{ m}^3, \\qquad T_{A1} = T_{A2} = 25^\\circ\\text{C}',
    steps: [
      {
        title: '$120^\\circ\\text{C}$\'de buharın (B) başlangıç hali',
        explanation: '$120^\\circ\\text{C}$ doyma su tablosundan: $P_d = 198.54\\text{ kPa}$, $v_s = 0.0010606$, $v_b = 0.8915\\text{ m}^3/\\text{kg}$.',
        math: 'v_{B1} = 0.0010606 + 0.2(0.8915 - 0.0010606) = 0.17915\\text{ m}^3/\\text{kg}, \\qquad m_B = \\frac{0.1}{0.17915} = 0.5582\\text{ kg}',
      },
      {
        title: 'İzotermal $\\text{N}_2$ (A) üzerinden son basınç ve iş',
        explanation: 'Kuvvet dengesi $P_{A1} = P_{B1} = 198.54\\text{ kPa}$ ve $P_{A2} = P_{B2}$ verir.',
        math: 'P_2 = \\frac{0.1 \\times 198.54}{0.05} = 397.08\\text{ kPa} \\approx 400\\text{ kPa}',
      },
      {
        title: 'Her iki bölmedeki iş transferleri',
        explanation: 'Sürtünmesiz piston boyunca etki-tepki gereği $W_{B12} = -W_{A12}$ olur.',
        math: 'W_{A12} = 198.54(0.1)\\ln\\frac{0.05}{0.1} = -13.76\\text{ kJ}, \\qquad W_{B12} = +13.76\\text{ kJ}',
      },
      {
        title: '$P_2 \\approx 400\\text{ kPa}$ basıncında buharın (B) son kuruluk derecesi',
        explanation: '$V_{B2} = (0.1 + 0.1) - 0.05 = 0.15\\text{ m}^3$ ve $400\\text{ kPa}$ tablo değerlerini ($v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$) kullanın.',
        math: 'v_{B2} = \\frac{0.15}{0.5582} = 0.2687\\text{ m}^3/\\text{kg} \\implies x_{B2} = \\frac{0.2687 - 0.0010839}{0.4622 - 0.0010839} = 0.58',
      },
    ],
    answerMath: 'P_2 \\approx 397.1\\text{ kPa}\\;(\\approx 400), \\quad W_{A12} = -13.76\\text{ kJ}, \\quad W_{B12} = +13.76\\text{ kJ}, \\quad x_{B2} = 0.58',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: '1. hal: 120 °C' },
      { tableId: 'E8.2', highlightKeys: ['0.40 MPa'], caption: '2. hal: ≈0.40 MPa' },
    ],
  },
];

export const nonequilibriumWorkHeatExamples: WorkedExample[] = [
  {
    id: 'td-3-8',
    source: 'Bölüm 3, Örnek 3.8 (s. 96–97)',
    problem: 'Pimli bir piston-silindir düzeneğinde $h = 5\\text{ cm}$ başlangıç yüksekliğinde, $T_1 = 40^\\circ\\text{C}$ sıcaklığında doymuş sıvı Freon-12 (R-12) ($x_1 = 0$) bulunmaktadır. $m_p = 10.2\\text{ kg}$, $A_p = 20\\text{ cm}^2$, $g = 9.81\\text{ m/s}^2$ ve $P_{\\text{atm}} = 100\\text{ kPa}$ verildiğinde, pim çekiliyor ve R-12 $x_2 = 0.8$ halinde dengeye geliyor. (a) $m, P_2, V_2$ ve (b) yapılan işi bulun.',
    problemMath: 'h = 5\\text{ cm}, \\quad A_p = 20\\text{ cm}^2, \\quad T_1 = 40^\\circ\\text{C}\\;(x_1=0), \\quad x_2 = 0.8',
    steps: [
      {
        title: 'R-12 başlangıç hacmi ve kütlesi',
        explanation: '$40^\\circ\\text{C}$ doymuş sıvı halinde $v_1 = v_s = 0.799\\times 10^{-3}\\text{ m}^3/\\text{kg}$ değerindedir.',
        math: 'V_1 = (20 \\times 10^{-4})(5 \\times 10^{-2}) = 10^{-4}\\text{ m}^3, \\qquad m = \\frac{10^{-4}}{0.799 \\times 10^{-3}} = 0.12512\\text{ kg}',
      },
      {
        title: 'Sabit karşı basınç $P_k = P_2$',
        explanation: 'Pim çekildiğinde piston yalnızca atmosfere ve piston ağırlığına karşı koyar.',
        math: 'P_2 = P_k = 100 + \\frac{10.2 \\times 9.81}{20 \\times 10^{-4}} \\times 10^{-3} = 150\\text{ kPa}',
      },
      {
        title: 'Son özgül ve toplam hacim',
        explanation: '$150\\text{ kPa}$ basıncındaki R-12 tablosundan: $v_s = 0.000685$, $v_b = 0.11004\\text{ m}^3/\\text{kg}$.',
        math: 'v_2 = 0.000685 + 0.8(0.11004 - 0.000685) = 0.08816\\text{ m}^3/\\text{kg}, \\qquad V_2 = m v_2 = 0.011034\\text{ m}^3',
      },
      {
        title: 'Denge dışı hareketli sınır işi',
        explanation: 'İç basıncı değil, karşı basınç $P_k$ değerini kullanın.',
        math: 'W_{12} = P_k(V_2 - V_1) = 150(0.011034 - 0.0001) = 1.6402\\text{ kJ}',
      },
    ],
    answerMath: 'm = 0.12512\\text{ kg}, \\quad P_2 = 150\\text{ kPa}, \\quad V_2 = 0.011034\\text{ m}^3, \\quad W_{12} = 1.6402\\text{ kJ}',
    note: 'Basılı çözümde küçük yazım hataları ($0.779$ ve $0.00685$) yer alır; ancak hesaplamalarda doğru değerler olan $0.799\\times 10^{-3}$ ve $0.000685$ kullanılmıştır.',
    tableRefs: [
      { tableId: 'E9', highlightKeys: ['-20', '40'], caption: '1. hal (40 °C) ve 2. hal (−20 °C\'de ≈150 kPa)' },
    ],
  },
  {
    id: 'td-3-9',
    source: 'Bölüm 3, Örnek 3.9 (s. 98–99)',
    problem: 'Rijit tank A ($V_1 = 0.4\\text{ m}^3$), $250\\text{ kPa}$ ve $30^\\circ\\text{C}$ halinde CO gazı ($R = 0.29693\\text{ kJ/(kg}\\cdot\\text{K)}$) içerir. Bir vana aracılığıyla başlangıçta boş olan sürtünmesiz piston-silindir B düzeneğine ($V_{B1} = 0$) bağlıdır. Vana, $T_2 = 30^\\circ\\text{C}$ ve $P_2 = 125\\text{ kPa}$ halinde denge sağlanana kadar açılıyor. Sistem tarafından yapılan işi bulun.',
    problemMath: 'V_1 = 0.4\\text{ m}^3, \\quad P_1 = 250\\text{ kPa} \\to P_2 = P_k = 125\\text{ kPa}, \\quad T_1 = T_2 = 30^\\circ\\text{C}',
    steps: [
      {
        title: 'Son toplam hacmi bulun',
        explanation: '$T_1 = T_2$ olduğundan ve ideal gaz CO için kütle korunduğundan $P_1 V_1 = P_2 V_2$ olur.',
        math: 'V_2 = \\frac{P_1 V_1}{P_2} = \\frac{250 \\times 0.4}{125} = 0.8\\text{ m}^3',
      },
      {
        title: 'Sabit karşı basınca karşı yapılan işi hesaplayın',
        explanation: 'Tank rijittir ($\\Delta V_A = 0$); dolayısıyla tüm genişleme sabit piston basıncı $P_k = 125\\text{ kPa}$ değerine karşı gerçekleşir.',
        math: 'W_{12} = P_k(V_2 - V_1) = 125(0.8 - 0.4) = 50\\text{ kJ}',
      },
    ],
    answerMath: 'V_2 = 0.8\\text{ m}^3, \\qquad W_{12} = 50\\text{ kJ}',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Karbonmonoksit'], contextRows: 1 }],
  },
];
