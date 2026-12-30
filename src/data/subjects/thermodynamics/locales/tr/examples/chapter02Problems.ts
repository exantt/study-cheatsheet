import type { WorkedExample } from '../../../../../../types/course';

export const ch2ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-2-p1',
    source: 'Bölüm 2, Soru 2.1 (s. 67)',
    problem:
      'Farklı maddelere ait beş hal için eksik özellikleri tamamlayınız: (1) $0.3\\text{ MPa}, 200^\\circ\\text{C}$\'de su; (2) $10^\\circ\\text{C}$\'de doymuş su buharı; (3) $x = 1, -32^\\circ\\text{C}$\'de amonyak; (4) $0.1\\text{ MPa}, v = 0.13\\text{ m}^3/\\text{kg}$\'da R-12; (5) $0.5\\text{ MPa}, 10^\\circ\\text{C}$\'de R-134a.',
    problemMath:
      '(1)\\;\\text{H}_2\\text{O}: (0.3\\text{ MPa}, 200^\\circ\\text{C}), \\quad (2)\\;\\text{H}_2\\text{O}: (x=1, 10^\\circ\\text{C}), \\quad (3)\\;\\text{NH}_3: (x=1, -32^\\circ\\text{C})',
    steps: [
      {
        title: 'Satır 1: $0.3\\text{ MPa}$ ve $200^\\circ\\text{C}$\'de su',
        explanation:
          '$0.30\\text{ MPa}$\'da Tablo E8.2 $T_d = 133.54^\\circ\\text{C} < 200^\\circ\\text{C}$ verir; dolayısıyla su **kızgın buhardır**. $200^\\circ\\text{C}$\'de $200\\text{ kPa}$ ve $400\\text{ kPa}$ blokları arasında doğrusal interpolasyon yapın (tam orta nokta):',
        math:
          'v = \\frac{1.0804 + 0.5343}{2} = 0.8074\\text{ m}^3/\\text{kg}, \\quad h = \\frac{2870.5 + 2860.4}{2} = 2865.5\\text{ kJ/kg}, \\quad u = 2650.6\\text{ kJ/kg}, \\quad s = 7.3390\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Satır 2: $10^\\circ\\text{C}$\'de doymuş su buharı ($x = 1$)',
        explanation:
          'Doğrudan $T = 10^\\circ\\text{C}$\'de doymuş su sıcaklık tablosundan (E8.1) okuyun.',
        math:
          'P_d = 1.227\\text{ kPa}, \\quad v_b = 106.4\\text{ m}^3/\\text{kg}, \\quad h_b = 2519.9\\text{ kJ/kg}, \\quad u_b = 2389.3\\text{ kJ/kg}, \\quad s_b = 8.9020\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Satır 3: $-32^\\circ\\text{C}$\'de doymuş amonyak buharı ($x = 1$)',
        explanation:
          'Tablo E10.1\'de $-32^\\circ\\text{C}$, $-34^\\circ\\text{C}$ ile $-30^\\circ\\text{C}$\'nin tam ortasındadır. İki satırın ortalamasını alın.',
        math:
          'P_d = 108.80\\text{ kPa}, \\quad v_b = 1.0616\\text{ m}^3/\\text{kg}, \\quad h_b = 1401.6\\text{ kJ/kg}, \\quad u_b = 1287.1\\text{ kJ/kg}, \\quad s_b = 5.8160\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Satır 4: $0.1\\text{ MPa}$ ($100\\text{ kPa}$) ve $v = 0.13\\text{ m}^3/\\text{kg}$\'da R-12',
        explanation:
          'Tablo E9\'da $-35^\\circ\\text{C}$ ($80.60\\text{ kPa}$) ve $-30^\\circ\\text{C}$ ($100.30\\text{ kPa}$) arasında $P_d = 100\\text{ kPa}$\'ya interpolasyon yapmak $T_d = -30.08^\\circ\\text{C}$, $v_s = 0.000672$, $v_b = 0.16008\\text{ m}^3/\\text{kg}$, $h_s = 172.73$, $h_b = 338.17\\text{ kJ/kg}$ verir. $v_s < 0.13 < v_b$ olduğundan bu bir **ıslak karışımdır**.',
        math:
          'x = \\frac{0.13 - 0.000672}{0.16008 - 0.000672} = 0.8113, \\quad h = 306.95\\text{ kJ/kg}, \\quad u = h - Pv = 293.95\\text{ kJ/kg}, \\quad s = 1.4467\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Satır 5: $0.5\\text{ MPa}$ ($500\\text{ kPa}$) ve $10^\\circ\\text{C}$\'de R-134a',
        explanation:
          'Tablo E11.1\'de $14^\\circ\\text{C}$ ($472.3\\text{ kPa}$) ve $16^\\circ\\text{C}$ ($503.7\\text{ kPa}$) arasında interpolasyon $T_d = 15.76^\\circ\\text{C} > 10^\\circ\\text{C}$ verir; yani R-134a **sıkıştırılmış sıvıdır**. $10^\\circ\\text{C}$\'deki doymuş sıvı değerleriyle ($P_d = 414.1\\text{ kPa}$) yaklaşık hesaplayın.',
        math:
          'v \\approx v_s = 0.000794\\text{ m}^3/\\text{kg}, \\quad h \\approx h_s + v_s(P - P_d) = 213.30 + 0.000794(500 - 414.1) = 213.37\\text{ kJ/kg}',
      },
    ],
    answerMath:
      '(1)\\;0.8074\\text{ m}^3/\\text{kg}\\;(\\text{sup}),\\;(2)\\;1.227\\text{ kPa},\\;106.4\\text{ m}^3/\\text{kg},\\;(3)\\;108.80\\text{ kPa},\\;1.0616\\text{ m}^3/\\text{kg},\\;(4)\\;-30.08^\\circ\\text{C},\\;x=0.811,\\;(5)\\;\\text{comp. liq},\\;v\\approx 0.000794\\text{ m}^3/\\text{kg}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.30 MPa'], caption: '0.30 MPa\'da su Td değeri' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['200'], caption: '200 kPa, 200 °C\'de su' },
      { tableId: 'E8.3-400kPa', highlightKeys: ['200'], caption: '400 kPa, 200 °C\'de su' },
      { tableId: 'E8.1', highlightKeys: ['10'], caption: '10 °C\'de doymuş su' },
      { tableId: 'E10.1', highlightKeys: ['-34', '-30'], caption: '-32 °C amonyak aralığı' },
      { tableId: 'E9', highlightKeys: ['-35', '-30'], caption: '100 kPa R-12 aralığı' },
      { tableId: 'E11.1', highlightKeys: ['10.00', '14.00', '16.00'], caption: '10 °C ve 500 kPa\'da R-134a' },
    ],
  },
  {
    id: 'td-2-p2',
    source: 'Bölüm 2, Soru 2.2 (s. 67)',
    problem:
      'Su için istenen özelliği bulunuz: (a) $P = 1.0\\text{ MPa}$ ve $v = 0.0010335\\text{ m}^3/\\text{kg}$\'da $T$; (b) $T = 220^\\circ\\text{C}$ ve $P = 1.5\\text{ MPa}$\'da $v$; (c) $P = 1.4\\text{ MPa}$ ve $v = 0.2390\\text{ m}^3/\\text{kg}$\'da $T$.',
    problemMath:
      '(a)\\;(1.0\\text{ MPa}, 0.0010335) \\to T, \\quad (b)\\;(220^\\circ\\text{C}, 1.5\\text{ MPa}) \\to v, \\quad (c)\\;(1.4\\text{ MPa}, 0.2390) \\to T',
    steps: [
      {
        title: 'Şık (a): $P = 1.0\\text{ MPa}$, $v = 0.0010335\\text{ m}^3/\\text{kg}$',
        explanation:
          '$1.0\\text{ MPa}$\'da Tablo E8.2 $v_s = 0.0011274\\text{ m}^3/\\text{kg} > 0.0010335$ listeler; yani su **sıkıştırılmış sıvıdır**. Tablo E8.3-1MPa\'nın sıkıştırılmış sıvı satırlarında $80^\\circ\\text{C}$ ($0.001029$) ve $100^\\circ\\text{C}$ ($0.001043$) arasında interpolasyon yapın.',
        math:
          'T = 80 + \\frac{0.0010335 - 0.001029}{0.001043 - 0.001029}(100 - 80) = 86.43^\\circ\\text{C}',
      },
      {
        title: 'Şık (b): $T = 220^\\circ\\text{C}$, $P = 1.5\\text{ MPa}$',
        explanation:
          '$220^\\circ\\text{C}$\'de Tablo E8.1 $P_d = 2319.8\\text{ kPa} > 1500\\text{ kPa}$ verir; yani su **kızgın buhardır**. $220^\\circ\\text{C}$\'de $1.0\\text{ MPa}$ ($v = 0.2169$) ile $2.0\\text{ MPa}$ ($v = 0.1021$) arasında doğrusal interpolasyon yapın.',
        math:
          'v = \\frac{0.2169 + 0.1021}{2} = 0.1595\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Şık (c): $P = 1.4\\text{ MPa}$, $v = 0.2390\\text{ m}^3/\\text{kg}$',
        explanation:
          '$1.4\\text{ MPa}$\'da Tablo E8.2 $v_b = 0.1407\\text{ m}^3/\\text{kg} < 0.2390$ listeler; yani su **kızgın buhardır**. $1.0\\text{ MPa}$ ile $2.0\\text{ MPa}$ arasında basınç interpolasyonu ($f = 0.4$): $380^\\circ\\text{C}$\'de $v = 0.2969 + 0.4(0.1461 - 0.2969) = 0.23658$; $400^\\circ\\text{C}$\'de $v = 0.3065 + 0.4(0.1511 - 0.3065) = 0.24434$.',
        math:
          'T = 380 + \\frac{0.2390 - 0.23658}{0.24434 - 0.23658}(400 - 380) = 386.24^\\circ\\text{C}',
      },
    ],
    answerMath:
      '(a)\\;T = 86.43^\\circ\\text{C}, \\qquad (b)\\;v = 0.1595\\text{ m}^3/\\text{kg}, \\qquad (c)\\;T = 386.24^\\circ\\text{C}',
    note: '(a) şıkkında Tablo E8.1\'deki $86^\\circ\\text{C}$ ($0.0010333$) ve $88^\\circ\\text{C}$ ($0.0010347$) doymuş sıvı $v_s(T)$ değerleriyle yaklaşım yapmak neredeyse aynı olan $T = 86.29^\\circ\\text{C}$ sonucunu verir.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.0 MPa', '1.4 MPa'], caption: '1.0 ve 1.4 MPa doyma değerleri' },
      { tableId: 'E8.1', highlightKeys: ['220'], caption: '220 °C\'de Pd değeri' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['80', '100', '220', '380', '400'], caption: '1.0 MPa tablosu' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['220', '380', '400'], caption: '2.0 MPa tablosu' },
    ],
  },
  {
    id: 'td-2-p3',
    source: 'Bölüm 2, Soru 2.3 (s. 67)',
    problem:
      'Su için eksik veriyi veya faz bölgesini bulunuz: (a) $6\\text{ kPa}, v = 20\\text{ m}^3/\\text{kg} \\to T, x$; (b) $150^\\circ\\text{C}, 1\\text{ MPa} \\to v$; (c) $300^\\circ\\text{C}, x = 0.1 \\to P, v$; (d) $5\\text{ bar}, 200^\\circ\\text{C} \\to$ faz; (e) $v = 0.8\\text{ m}^3/\\text{kg}, x = 0.9 \\to P, T$.',
    problemMath:
      '\\text{Bes bagimsiz su hali (Tablo E8.1, E8.2, E8.3)}',
    steps: [
      {
        title: 'Şık (a): $P = 6\\text{ kPa}$, $v = 20\\text{ m}^3/\\text{kg}$',
        explanation:
          'Tablo E8.2\'de $6\\text{ kPa}$ için $T_d = 36.18^\\circ\\text{C}$, $v_s = 0.0010064$, $v_b = 23.74\\text{ m}^3/\\text{kg}$\'dır. $v_s < 20 < v_b$ olduğundan su **ıslak karışımdır**.',
        math:
          'T = 36.18^\\circ\\text{C}, \\qquad x = \\frac{20 - 0.0010064}{23.74 - 0.0010064} = 0.8425',
      },
      {
        title: 'Şık (b): $T = 150^\\circ\\text{C}$, $P = 1\\text{ MPa}$',
        explanation:
          '$1.0\\text{ MPa}$\'da $T_d = 179.88^\\circ\\text{C} > 150^\\circ\\text{C}$ (**sıkıştırılmış sıvı**). Tablo E8.3-1MPa\'da $140^\\circ\\text{C}$ ($0.001080$) ve $160^\\circ\\text{C}$ ($0.001102$) orta noktası:',
        math: 'v = \\frac{0.001080 + 0.001102}{2} = 0.001091\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Şık (c): $T = 300^\\circ\\text{C}$, $x = 0.1$',
        explanation:
          'Tablo E8.1\'de $300^\\circ\\text{C}$ için: $P_d = 8592.7\\text{ kPa}$, $v_s = 0.0014041$, $v_b = 0.02165\\text{ m}^3/\\text{kg}$.',
        math: 'P = 8592.7\\text{ kPa}, \\qquad v = 0.0014041 + 0.1(0.02165 - 0.0014041) = 0.003429\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Şık (d): $P = 5\\text{ bar} = 0.5\\text{ MPa}$, $T = 200^\\circ\\text{C}$',
        explanation:
          'Tablo E8.2\'de $0.5\\text{ MPa}$ için $T_d = 151.84^\\circ\\text{C}$\'dir. $200^\\circ\\text{C} > 151.84^\\circ\\text{C}$ olduğundan su **kızgın buhardır** (Tablo E8.3-500kPa $v = 0.4250\\text{ m}^3/\\text{kg}$ verir).',
        math: 'T = 200^\\circ\\text{C} > T_d = 151.84^\\circ\\text{C} \\implies \\text{Kizgin buhar}',
      },
      {
        title: 'Şık (e): $v = 0.8\\text{ m}^3/\\text{kg}$, $x = 0.9$',
        explanation:
          'Tablo E8.2\'de $v(x = 0.9) = v_s + 0.9(v_b - v_s)$ değerini hesaplayın: $180\\text{ kPa}$\'da $v = 0.87959$; $0.20\\text{ MPa}$ ($200\\text{ kPa}$)\'da $v = 0.79697$. $v = 0.8$ için doğrusal interpolasyon yapın.',
        math: 'P = 199.27\\text{ kPa}, \\qquad T = 120.11^\\circ\\text{C}',
      },
    ],
    answerMath:
      '(a)\\;36.18^\\circ\\text{C},\\;x=0.8425,\\;(b)\\;0.001091\\text{ m}^3/\\text{kg},\\;(c)\\;8592.7\\text{ kPa},\\;0.003429,\\;(d)\\;\\text{sup. vapor},\\;(e)\\;199.27\\text{ kPa},\\;120.11^\\circ\\text{C}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['6 kPa', '180 kPa', '0.20 MPa', '0.5 MPa'], caption: 'Doymuş su basınç satırları' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['140', '160'], caption: '1 MPa sıkıştırılmış sıvı' },
      { tableId: 'E8.1', highlightKeys: ['300'], caption: '300 °C\'de doymuş su' },
      { tableId: 'E8.3-500kPa', highlightKeys: ['200'], caption: '5 bar\'da kızgın buhar kontrolü' },
    ],
  },
  {
    id: 'td-2-p4',
    source: 'Bölüm 2, Soru 2.4 (s. 68)',
    problem:
      '6 satırlık özellik tablosunu tamamlayınız: (1) Su ($160^\\circ\\text{C}, h = 1682\\text{ kJ/kg}$); (2) Su ($110^\\circ\\text{C}, 600\\text{ kPa}$); (3) R-12 ($320\\text{ kPa}, x = 1$); (4) R-12 ($4^\\circ\\text{C}, x = 0.27$); (5) Amonyak ($30^\\circ\\text{C}, v = 0.30\\text{ m}^3/\\text{kg}$); (6) R-134a ($5^\\circ\\text{C}, 2000\\text{ kPa}$).',
    problemMath: '\\text{H}_2\\text{O, R-12, NH}_3\\text{ ve R-134a icin alti hal}',
    steps: [
      {
        title: 'Satır 1: $160^\\circ\\text{C}$ ve $h = 1682\\text{ kJ/kg}$\'da su',
        explanation:
          'Tablo E8.1\'de $160^\\circ\\text{C}$ için $P_d = 618.1\\text{ kPa}$, $h_s = 675.47$, $h_b = 2756.7\\text{ kJ/kg}$, $v_s = 0.0011022$, $v_b = 0.3068\\text{ m}^3/\\text{kg}$\'dır. Islak karışım:',
        math: 'x = \\frac{1682 - 675.47}{2756.7 - 675.47} = 0.4836, \\qquad v = 0.0011022 + 0.4836(0.3068 - 0.0011022) = 0.1489\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Satır 2: $110^\\circ\\text{C}$ ve $600\\text{ kPa}$\'da su',
        explanation:
          '$0.6\\text{ MPa}$\'da $T_d = 158.84^\\circ\\text{C} > 110^\\circ\\text{C}$ (**sıkıştırılmış sıvı**). Tablo E8.3-600kPa\'da $100^\\circ\\text{C}$ ile $120^\\circ\\text{C}$ arasında interpolasyon:',
        math: 'v = 0.001053\\text{ m}^3/\\text{kg}, \\qquad h = 461.70\\text{ kJ/kg}',
      },
      {
        title: 'Satır 3: $320\\text{ kPa}$ ve $x = 1$\'de R-12',
        explanation:
          'Tablo E9\'da $0^\\circ\\text{C}$ ($308.40\\text{ kPa}$) ve $2^\\circ\\text{C}$ ($329.20\\text{ kPa}$) arasında interpolasyon yapın:',
        math: 'T = 1.12^\\circ\\text{C}, \\qquad v_b = 0.05357\\text{ m}^3/\\text{kg}, \\qquad h_b = 352.00\\text{ kJ/kg}',
      },
      {
        title: 'Satır 4: $4^\\circ\\text{C}$ ve $x = 0.27$\'de R-12',
        explanation:
          'Doğrudan $4^\\circ\\text{C}$\'de Tablo E9\'u okuyun ($P_d = 351.10\\text{ kPa}$, $v_s = 0.000723$, $v_b = 0.04899$, $h_s = 203.70$, $h_b = 353.20$).',
        math: 'P = 351.10\\text{ kPa}, \\qquad v = 0.01376\\text{ m}^3/\\text{kg}, \\qquad h = 244.06\\text{ kJ/kg}',
      },
      {
        title: 'Satır 5: $30^\\circ\\text{C}$ ve $v = 0.30\\text{ m}^3/\\text{kg}$\'da amonyak',
        explanation:
          'Tablo E10.1\'de $30^\\circ\\text{C}$ için $v_b = 0.1106\\text{ m}^3/\\text{kg} < 0.30$ verilir; yani $\\text{NH}_3$ **kızgın buhardır**. $30^\\circ\\text{C}$\'de Tablo E10.2-400kPa ($v = 0.3556, h = 1521.3$) ile E10.2-500kPa ($v = 0.2813, h = 1515.0$) arasında interpolasyon yapın.',
        math: 'P = 474.83\\text{ kPa}, \\qquad h = 1516.59\\text{ kJ/kg}',
      },
      {
        title: 'Satır 6: $5^\\circ\\text{C}$ ve $2000\\text{ kPa}$\'da R-134a',
        explanation:
          'Tablo E11.1\'de $4^\\circ\\text{C}$ ve $6^\\circ\\text{C}$ arasında interpolasyon $P_d = 349.40\\text{ kPa} < 2000\\text{ kPa}$ verir (**sıkıştırılmış sıvı**). $5^\\circ\\text{C}$\'deki doymuş sıvı değerleriyle ($v_s = 0.000783$, $h_s = 206.65\\text{ kJ/kg}$) yaklaşık hesaplayın.',
        math: 'v \\approx 0.000783\\text{ m}^3/\\text{kg}, \\qquad h \\approx 206.65 + 0.000783(2000 - 349.40) = 207.94\\text{ kJ/kg}',
      },
    ],
    answerMath:
      '(1)\\;x=0.484,\\;v=0.1489,\\;(2)\\;v=0.001053,\\;h=461.70,\\;(3)\\;1.12^\\circ\\text{C},\\;0.05357,\\;(4)\\;351.1\\text{ kPa},\\;0.01376,\\;(5)\\;474.83\\text{ kPa},\\;1516.59,\\;(6)\\;\\text{comp. liq},\\;h\\approx 207.94',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['160', '110'], caption: '110 ve 160 °C\'de su' },
      { tableId: 'E8.3-600kPa', highlightKeys: ['100', '120'], caption: '600 kPa sıkıştırılmış sıvı su' },
      { tableId: 'E9', highlightKeys: ['0', '2', '4'], caption: 'Doymuş R-12 satırları' },
      { tableId: 'E10.1', highlightKeys: ['30'], caption: '30 °C\'de doymuş NH3' },
      { tableId: 'E10.2-400kPa', highlightKeys: ['30'], caption: '400 kPa\'da kızgın NH3' },
      { tableId: 'E10.2-500kPa', highlightKeys: ['30'], caption: '500 kPa\'da kızgın NH3' },
      { tableId: 'E11.1', highlightKeys: ['4.00', '6.00'], caption: '5 °C R-134a aralığı' },
    ],
  },
  {
    id: 'td-2-p5',
    source: 'Bölüm 2, Soru 2.5 (s. 68)',
    problem:
      '4 satırlık su özellik tablosunu tamamlayınız: (1) $400\\text{ kPa}, u = 1450\\text{ kJ/kg}$; (2) $220^\\circ\\text{C}, x = 1.0$; (3) $950\\text{ kPa}$, doymuş sıvı; (4) $500^\\circ\\text{C}, v = 0.130\\text{ m}^3/\\text{kg}$.',
    problemMath: '\\text{Su halleri: } u = h - Pv \\text{ dogrulamasi dahil}',
    steps: [
      {
        title: 'Satır 1: $P = 400\\text{ kPa}$, $u = 1450\\text{ kJ/kg}$',
        explanation:
          'Tablo E8.2\'de $0.40\\text{ MPa}$ için $T_d = 143.62^\\circ\\text{C}$, $v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$, $h_s = 604.67$, $h_b = 2737.6\\text{ kJ/kg}$\'dır. $u_s = h_s - Pv_s = 604.24$ ve $u_b = h_b - Pv_b = 2552.72\\text{ kJ/kg}$ değerlerini doğrulayın (tabloyla uyumlu). $u_s < 1450 < u_b$ olduğundan ıslak karışım:',
        math: 'x = \\frac{1450 - 604.24}{2552.72 - 604.24} = 0.4341, \\qquad v = 0.2012\\text{ m}^3/\\text{kg}, \\qquad h = 1530.49\\text{ kJ/kg}',
      },
      {
        title: 'Satır 2: $T = 220^\\circ\\text{C}$, $x = 1.0$',
        explanation: 'Doğrudan $220^\\circ\\text{C}$\'de Tablo E8.1\'den okuyun:',
        math: 'P_d = 2319.8\\text{ kPa}, \\quad v_b = 0.08604\\text{ m}^3/\\text{kg}, \\quad h_b = 2799.9\\text{ kJ/kg}, \\quad u_b = 2600.3\\text{ kJ/kg}, \\quad s_b = 6.2817\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Satır 3: $P = 950\\text{ kPa}$, doymuş sıvı ($x = 0$)',
        explanation:
          'Tablo E8.2\'de $0.9\\text{ MPa}$ ve $1.0\\text{ MPa}$ satırlarının ortalamasını alın:',
        math: 'T_d = 177.62^\\circ\\text{C}, \\quad v_s = 0.0011243\\text{ m}^3/\\text{kg}, \\quad h_s = 752.62\\text{ kJ/kg}, \\quad u_s = h_s - Pv_s = 751.56\\text{ kJ/kg}',
      },
      {
        title: 'Satır 4: $T = 500^\\circ\\text{C}$, $v = 0.130\\text{ m}^3/\\text{kg}$',
        explanation:
          '$500^\\circ\\text{C}$\'de (kızgın buhar) $v = 0.130$, $2.0\\text{ MPa}$ ($v = 0.1756, u = 3116.10, h = 3467.3$) ile $4.0\\text{ MPa}$ ($v = 0.08634, u = 3099.64, h = 3445.0$) arasındadır. Doğrusal interpolasyon yapın:',
        math: 'P = 3.022\\text{ MPa}, \\qquad u = 3107.69\\text{ kJ/kg}, \\qquad h = 3455.91\\text{ kJ/kg}',
      },
    ],
    answerMath:
      '(1)\\;143.62^\\circ\\text{C},\\;x=0.434,\\;h=1530.5,\\;(2)\\;2319.8\\text{ kPa},\\;0.08604,\\;(3)\\;177.62^\\circ\\text{C},\\;752.62,\\;(4)\\;3.022\\text{ MPa},\\;3455.9',
    note: 'Tablo E8.2\'yi kullanırken her zaman $u_s = h_s - P v_s$ eşitliğini doğrulayın: birkaç düşük basınç satırında tabloda basılı $u_s$ sütununda yazım hatası vardır, oysa $0.40\\text{ MPa}$, $0.9\\text{ MPa}$ ve $1.0\\text{ MPa}$ değerleri doğrudur.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.40 MPa', '0.9 MPa', '1.0 MPa'], caption: '0.4, 0.9 ve 1.0 MPa\'da su' },
      { tableId: 'E8.1', highlightKeys: ['220'], caption: '220 °C\'de su' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['500'], caption: '2 MPa, 500 °C\'de su' },
      { tableId: 'E8.3-4MPa', highlightKeys: ['500'], caption: '4 MPa, 500 °C\'de su' },
    ],
  },
  {
    id: 'td-2-p6',
    source: 'Bölüm 2, Soru 2.6 (s. 68)',
    problem:
      'Beş hal için fazı ve temel özellikleri belirleyiniz: (1) Su ($0.6\\text{ MPa}, 400^\\circ\\text{C}$); (2) Su (doymuş buhar, $40^\\circ\\text{C}$); (3) Amonyak ($-22^\\circ\\text{C}, v = 0.8\\text{ m}^3/\\text{kg}$); (4) R-12 ($0.4\\text{ MPa}, v = 0.2\\text{ m}^3/\\text{kg}$); (5) R-134a (doymuş sıvı, $2\\text{ MPa}$).',
    problemMath: '\\text{H}_2\\text{O, NH}_3,\\text{ R-12 ve R-134a icin bes hal}',
    steps: [
      {
        title: 'Satır 1: $0.6\\text{ MPa}$ ve $400^\\circ\\text{C}$\'de su',
        explanation:
          '$T_d = 158.84^\\circ\\text{C} < 400^\\circ\\text{C}$ olduğundan su **kızgın buhardır**. $400^\\circ\\text{C}$\'de Tablo E8.3-600kPa\'dan okuyun:',
        math: 'v = 0.5136\\text{ m}^3/\\text{kg}, \\quad h = 3270.6\\text{ kJ/kg}, \\quad u = 2962.44\\text{ kJ/kg}, \\quad s = 7.7090\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Satır 2: $40^\\circ\\text{C}$\'de doymuş su buharı',
        explanation: '$40^\\circ\\text{C}$\'de Tablo E8.1\'i okuyun ($x = 1$):',
        math: 'P_d = 7.375\\text{ kPa}, \\quad v_b = 19.55\\text{ m}^3/\\text{kg}, \\quad h_b = 2574.4\\text{ kJ/kg}, \\quad u_b = 2430.2\\text{ kJ/kg}, \\quad s_b = 8.2583\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Satır 3: $-22^\\circ\\text{C}$ ve $v = 0.8\\text{ m}^3/\\text{kg}$\'da amonyak',
        explanation:
          'Tablo E10.1\'de $-22^\\circ\\text{C}$ için $P_d = 173.93\\text{ kPa}$ ve $v_b = 0.6783\\text{ m}^3/\\text{kg}$ verilir. $0.8 > v_b$ olduğundan $\\text{NH}_3$ **kızgın buhardır** (tabloda verilen en düşük E10.2 basıncı olan $300\\text{ kPa}$\'nın altında). $R = 0.48819\\text{ kJ/(kg}\\cdot\\text{K)}$ kullanarak ideal gaz tahmini:',
        math: 'P \\approx \\frac{RT}{v} = \\frac{0.48819 \\times 251.15}{0.8} = 153.3\\text{ kPa} < P_d = 173.93\\text{ kPa}',
      },
      {
        title: 'Satır 4: $0.4\\text{ MPa}$ ($400\\text{ kPa}$) ve $v = 0.2\\text{ m}^3/\\text{kg}$\'da R-12',
        explanation:
          '$400\\text{ kPa}$ yakınında ($8^\\circ\\text{C}$: $398.0\\text{ kPa}$) Tablo E9 $v_b = 0.04344\\text{ m}^3/\\text{kg} \\ll 0.2$ gösterir. Bu hal, tabloda verilen en yüksek sıcaklığın ($140^\\circ\\text{C}$, $423.1\\text{ kPa}$\'da $v = 0.0653$) çok ötesinde **kızgın buhar** bölgesindedir. İdeal gaz tahmini ($R = 0.06876$):',
        math: 'T \\approx \\frac{Pv}{R} = \\frac{400 \\times 0.2}{0.06876} = 1163\\text{ K}\\;(890^\\circ\\text{C})',
      },
      {
        title: 'Satır 5: $2\\text{ MPa}$ ($2000\\text{ kPa}$)\'da doymuş sıvı R-134a',
        explanation:
          'Tablo E11.1\'de $66^\\circ\\text{C}$ ($1934.3\\text{ kPa}$) ile $68^\\circ\\text{C}$ ($2024.4\\text{ kPa}$) arasında interpolasyon yapın:',
        math: 'T = 67.46^\\circ\\text{C}, \\quad v_s = 0.000989\\text{ m}^3/\\text{kg}, \\quad h_s = 298.95\\text{ kJ/kg}, \\quad u_s = 296.97\\text{ kJ/kg}, \\quad s_s = 1.3173\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
    ],
    answerMath:
      '(1)\\;\\text{sup.},\\;0.5136,\\;(2)\\;7.375\\text{ kPa},\\;19.55,\\;(3)\\;\\text{sup.}\\;(P\\approx 153\\text{ kPa}),\\;(4)\\;\\text{sup.}\\;(T\\approx 890^\\circ\\text{C}),\\;(5)\\;67.46^\\circ\\text{C},\\;v_s=0.000989',
    tableRefs: [
      { tableId: 'E8.3-600kPa', highlightKeys: ['400'], caption: '600 kPa, 400 °C\'de su' },
      { tableId: 'E8.1', highlightKeys: ['40'], caption: '40 °C\'de doymuş su' },
      { tableId: 'E10.1', highlightKeys: ['-22'], caption: '-22 °C\'de doymuş NH3' },
      { tableId: 'E9', highlightKeys: ['8', '10'], caption: '400 kPa yakınında doymuş R-12' },
      { tableId: 'E10-308.4kPa', highlightKeys: ['130'], caption: '308.4 kPa\'da R-12 üst satırı' },
      { tableId: 'E10-423.1kPa', highlightKeys: ['140'], caption: '423.1 kPa\'da R-12 üst satırı' },
      { tableId: 'E11.1', highlightKeys: ['66.00', '68.00'], caption: '2000 kPa R-134a aralığı' },
      { tableId: 'E5', highlightKeys: ['Amonyak', 'Freon-12'], caption: 'Gaz sabitleri R' },
    ],
  },
  {
    id: 'td-2-p7',
    source: 'Bölüm 2, Soru 2.7 (s. 69)',
    problem:
      'Her madde için bilinmeyen özelliği bulunuz: (a) Su ($v = 0.8\\text{ m}^3/\\text{kg}, x = 1.0 \\to P, T$); (b) Azot ($2\\text{ MPa}, 150\\text{ K} \\to v$); (c) $\\text{CO}_2$ ($1\\text{ MPa}, v = 0.1\\text{ m}^3/\\text{kg} \\to T$); (d) Amonyak ($50^\\circ\\text{C}, v = 0.06\\text{ m}^3/\\text{kg} \\to P$); (e) R-12 ($v = 0.06\\text{ m}^3/\\text{kg}, x = 0.9 \\to P, T$); (f) R-134a ($50^\\circ\\text{C}, v = 0.022\\text{ m}^3/\\text{kg} \\to P$).',
    problemMath: '\\text{Alti sikli cok maddeli tablo okuma}',
    steps: [
      {
        title: '(a) Su: $v = 0.8\\text{ m}^3/\\text{kg}$, $x = 1.0$',
        explanation: 'Tablo E8.2\'de $v_b = 0.8$, $0.20\\text{ MPa}$ ($0.8854$) ile $0.25\\text{ MPa}$ ($0.7184$) arasındadır.',
        math: 'P = 225.57\\text{ kPa}, \\qquad T = 123.91^\\circ\\text{C}',
      },
      {
        title: '(b) Azot ($\\text{N}_2$): $P = 2\\text{ MPa}$, $T = 150\\text{ K}$',
        explanation: '$150\\text{ K}$\'de kızgın azot Tablo E12.2-2MPa\'dan doğrudan okuma:',
        math: 'v = 0.019546\\text{ m}^3/\\text{kg}',
      },
      {
        title: '(c) Karbondioksit ($\\text{CO}_2$): $P = 1\\text{ MPa}$, $v = 0.1\\text{ m}^3/\\text{kg}$',
        explanation: 'Tablo E13.2-1MPa\'da $240^\\circ\\text{C}$ ($0.09634$) ile $260^\\circ\\text{C}$ ($0.10021$) arasında interpolasyon:',
        math: 'T = 240 + \\frac{0.1 - 0.09634}{0.10021 - 0.09634}(260 - 240) = 258.91^\\circ\\text{C}',
      },
      {
        title: '(d) Amonyak ($\\text{NH}_3$): $T = 50^\\circ\\text{C}$, $v = 0.06\\text{ m}^3/\\text{kg}$',
        explanation: 'Tablo E10.1\'de $50^\\circ\\text{C}$ için $v_s = 0.001777$, $v_b = 0.0635\\text{ m}^3/\\text{kg}$ verilir. $v_s < 0.06 < v_b$ olduğundan ıslak karışımdır ($x = 0.9433$):',
        math: 'P = P_{d@50^\\circ\\text{C}} = 2032.62\\text{ kPa}',
      },
      {
        title: '(e) R-12: $v = 0.06\\text{ m}^3/\\text{kg}$, $x = 0.9$',
        explanation: 'Tablo E9\'da $v(x = 0.9)$ değerini hesaplayın: $-6^\\circ\\text{C}$\'de $0.060524$; $-4^\\circ\\text{C}$\'de $0.056726$. $0.06$ için interpolasyon yapın:',
        math: 'T = -5.72^\\circ\\text{C}, \\qquad P = 254.47\\text{ kPa}',
      },
      {
        title: '(f) R-134a: $T = 50^\\circ\\text{C}$, $v = 0.022\\text{ m}^3/\\text{kg}$',
        explanation: 'Kızgın buhardır ($50^\\circ\\text{C}$\'de $v > v_b = 0.01503$). $50.00^\\circ\\text{C}$\'de E11.2-769.5kPa ($v = 0.02980$) ile E11.2-1015.9kPa ($v = 0.02129$) arasında interpolasyon yapın:',
        math: 'P = 769.5 + \\frac{0.022 - 0.02980}{0.02129 - 0.02980}(1015.9 - 769.5) = 995.34\\text{ kPa}',
      },
    ],
    answerMath:
      '(a)\\;225.6\\text{ kPa},\\;123.9^\\circ\\text{C},\\;(b)\\;0.01955,\\;(c)\\;258.9^\\circ\\text{C},\\;(d)\\;2032.6\\text{ kPa},\\;(e)\\;-5.72^\\circ\\text{C},\\;254.5\\text{ kPa},\\;(f)\\;995.3\\text{ kPa}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.25 MPa'], caption: 'Su vb = 0.8 aralığı' },
      { tableId: 'E12.2-2MPa', highlightKeys: ['150'], caption: '2 MPa, 150 K\'de N2' },
      { tableId: 'E13.2-1MPa', highlightKeys: ['240', '260'], caption: '1 MPa\'da CO2 v = 0.1 aralığı' },
      { tableId: 'E10.1', highlightKeys: ['50'], caption: '50 °C\'de NH3' },
      { tableId: 'E9', highlightKeys: ['-6', '-4'], caption: 'R-12 v(0.9) = 0.06 aralığı' },
      { tableId: 'E11.2-769.5kPa', highlightKeys: ['50.00'], caption: '769.5 kPa, 50 °C\'de R-134a' },
      { tableId: 'E11.2-1015.9kPa', highlightKeys: ['50.00'], caption: '1015.9 kPa, 50 °C\'de R-134a' },
    ],
  },
  {
    id: 'td-2-p8',
    source: 'Bölüm 2, Soru 2.8 (s. 69)',
    problem:
      '$T = 120^\\circ\\text{C}$ sıcaklığında ve kuruluk derecesi $x = 0.6$ olan $10\\text{ kg}$ suyun toplam hacmini ($V$) ve toplam iç enerjisini ($U$) bulunuz.',
    problemMath: 'm = 10\\text{ kg}, \\qquad T = 120^\\circ\\text{C}, \\qquad x = 0.6, \\qquad V = ?, \\quad U = ?',
    steps: [
      {
        title: '$120^\\circ\\text{C}$\'de doymuş sıvı ve buhar değerlerini oku',
        explanation: 'Tablo E8.1\'de $120^\\circ\\text{C}$ için ($P_d = 198.54\\text{ kPa}$):',
        math: 'v_s = 0.0010606, \\quad v_b = 0.8915\\text{ m}^3/\\text{kg}, \\quad u_s = 503.5, \\quad u_b = 2529.0\\text{ kJ/kg}',
      },
      {
        title: 'Özgül ve toplam hacmi hesapla',
        explanation: '$v = v_s + x(v_b - v_s)$ uygulayın ve $m = 10\\text{ kg}$ ile çarpın.',
        math: 'v = 0.0010606 + 0.6(0.8915 - 0.0010606) = 0.53532\\text{ m}^3/\\text{kg}, \\qquad V = 10v = 5.353\\text{ m}^3',
      },
      {
        title: 'Özgül ve toplam iç enerjiyi hesapla',
        explanation: '$u = u_s + x(u_b - u_s)$ uygulayın ve $m = 10\\text{ kg}$ ile çarpın.',
        math: 'u = 503.5 + 0.6(2529.0 - 503.5) = 1718.8\\text{ kJ/kg}, \\qquad U = 10u = 17188\\text{ kJ}',
      },
    ],
    answerMath: 'V = 5.353\\text{ m}^3, \\qquad U = 17188\\text{ kJ}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: '120 °C\'de doymuş su' },
    ],
  },
  {
    id: 'td-2-p9',
    source: 'Bölüm 2, Soru 2.9 (s. 69)',
    problem:
      'Suyun $P$-$T$ faz diyagramını kullanarak aşağıdakilerin fazını belirleyiniz: (a) $120^\\circ\\text{C}$ ve $5\\text{ bar}$\'da su; (b) $120^\\circ\\text{C}$ ve $1\\text{ bar}$\'da su; (c) $-5^\\circ\\text{C}$\'de izotermal olarak sıkıştırılan buz.',
    problemMath: 'T_d = 120^\\circ\\text{C} \\iff P_d = 198.54\\text{ kPa} = 1.985\\text{ bar}',
    steps: [
      {
        title: '$120^\\circ\\text{C}$\'de doyma basıncına bak',
        explanation: 'Tablo E8.1\'den su, $T = 120^\\circ\\text{C}$\'de $P_d = 198.54\\text{ kPa} \\approx 1.99\\text{ bar}$ basınçta kaynar.',
        math: 'P_{d@120^\\circ\\text{C}} = 1.985\\text{ bar}',
      },
      {
        title: 'Şık (a) ve (b): $P$ ile $P_d$ değerini karşılaştır',
        explanation: '$5\\text{ bar} > 1.985\\text{ bar}$ değerinde hal, buharlaşma eğrisinin üzerinde yer alır (**sıkıştırılmış sıvı**). $1\\text{ bar} < 1.985\\text{ bar}$ değerinde ise buharlaşma eğrisinin altındadır (**kızgın buhar**).',
        math: '(a)\\;5\\text{ bar} > 1.985\\text{ bar} \\implies \\text{Sivi}, \\qquad (b)\\;1\\text{ bar} < 1.985\\text{ bar} \\implies \\text{Kizgin buhar}',
      },
      {
        title: 'Şık (c): $-5^\\circ\\text{C}$\'de buzun izotermal sıkıştırılması',
        explanation:
          'Çoğu maddenin aksine su donarken genleşir; bu nedenle **katı-sıvı (ergime) eğrisi negatif bir eğime sahiptir** ($dP/dT < 0$). Sabit $T = -5^\\circ\\text{C}$\'de basıncı artırmak, ergime çizgisi boyunca dikey olarak katı buzdan **sıvı suya** geçişe neden olur (buz erir!).',
        math: '\\left(\\frac{dP}{dT}\\right)_{\\text{fusion}} < 0 \\implies \\text{Buz} \\xrightarrow{P\\uparrow,\\;T=-5^\\circ\\text{C}} \\text{Sivi su}',
      },
    ],
    answerMath: '(a)\\;\\text{Sikistirilmis sivi}, \\qquad (b)\\;\\text{Kizgin buhar}, \\qquad (c)\\;\\text{Eriyerek sivi suya donusur}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: '120 °C\'de doyma basıncı' },
    ],
  },
  {
    id: 'td-2-p10',
    source: 'Bölüm 2, Soru 2.10 (s. 69)',
    problem:
      '$80^\\circ\\text{C}$\'deki $5\\text{ kg}$ doymuş su buharı, buhar tabloları kullanılmak yerine ideal gaz olarak kabul edilirse yüzde hatayı bulunuz.',
    problemMath: 'm = 5\\text{ kg}, \\qquad T = 80^\\circ\\text{C} = 353.15\\text{ K}, \\qquad x = 1',
    steps: [
      {
        title: 'Tablo E8.1\'den gerçek özellikleri oku',
        explanation: '$80^\\circ\\text{C}$ doymuş buhar halinde:',
        math: 'P_d = 47.36\\text{ kPa}, \\qquad v_{\\text{real}} = v_b = 3.409\\text{ m}^3/\\text{kg}\\;(V_{\\text{real}} = 17.045\\text{ m}^3)',
      },
      {
        title: 'İdeal gaz özgül hacmini hesapla',
        explanation: 'Tablo E5\'ten $R_{\\text{H}_2\\text{O}} = 0.46152\\text{ kJ/(kg}\\cdot\\text{K)}$ değerini kullanın.',
        math: 'v_{\\text{ideal}} = \\frac{RT}{P_d} = \\frac{0.46152 \\times 353.15}{47.36} = 3.4414\\text{ m}^3/\\text{kg}\\;(V_{\\text{ideal}} = 17.207\\text{ m}^3)',
      },
      {
        title: 'Yüzde hatayı hesapla',
        explanation: 'İdeal hacmi tablodaki gerçek hacimle karşılaştırın.',
        math: '\\text{Error} = \\frac{3.4414 - 3.409}{3.409} \\times 100\\% = 0.95\\%',
      },
    ],
    answerMath: '\\text{Hata} = 0.95\\% \\quad (v_{\\text{ideal}} = 3.4414\\text{ vs. }v_{\\text{real}} = 3.409\\text{ m}^3/\\text{kg})',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['80'], caption: '80 °C\'de doymuş buhar' },
      { tableId: 'E5', highlightKeys: ['Su buharı'], caption: 'Su buharı gaz sabiti' },
    ],
  },
  {
    id: 'td-2-p11',
    source: 'Bölüm 2, Soru 2.11 (s. 69)',
    problem:
      '$100\\text{ L}$ hacimli rijit bir tank, $80^\\circ\\text{C}$\'de $5\\text{ kg}$ su içermektedir. Basıncı ($P$) ve özgül entalpiyi ($h$) bulunuz.',
    problemMath: 'V = 0.1\\text{ m}^3, \\qquad m = 5\\text{ kg}, \\qquad T = 80^\\circ\\text{C}',
    steps: [
      {
        title: 'Özgül hacmi hesapla ve fazı belirle',
        explanation: 'Tank hacmini kütleye bölün ve $80^\\circ\\text{C}$\'deki Tablo E8.1 değerleriyle karşılaştırın ($v_s = 0.0010292$, $v_b = 3.409\\text{ m}^3/\\text{kg}$).',
        math: 'v = \\frac{0.1}{5} = 0.02\\text{ m}^3/\\text{kg} \\implies v_s < v < v_b \\;(\\text{Islak karisim})',
      },
      {
        title: 'Basıncı oku ve kuruluk derecesi $x$\'i hesapla',
        explanation: 'Buhar kubbesinin içinde $P$, $80^\\circ\\text{C}$\'deki $P_d$ değerine eşittir.',
        math: 'P = 47.36\\text{ kPa}, \\qquad x = \\frac{0.02 - 0.0010292}{3.409 - 0.0010292} = 0.005567',
      },
      {
        title: 'Özgül entalpi $h$\'yi hesapla',
        explanation: '$h_s = 334.92$ ve $h_b = 2643.8\\text{ kJ/kg}$ değerlerini kullanın.',
        math: 'h = 334.92 + 0.005567(2643.8 - 334.92) = 347.77\\text{ kJ/kg}',
      },
    ],
    answerMath: 'P = 47.36\\text{ kPa}, \\qquad h = 347.77\\text{ kJ/kg}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['80'], caption: '80 °C\'de doymuş su' },
    ],
  },
  {
    id: 'td-2-p12',
    source: 'Bölüm 2, Soru 2.12 (s. 69)',
    problem:
      '$200\\text{ L}$ hacimli rijit bir tank, $120^\\circ\\text{C}$\'de $15\\text{ kg}$ su içermektedir. Basıncı ($P$) ve özgül entalpiyi ($h$) bulunuz.',
    problemMath: 'V = 0.2\\text{ m}^3, \\qquad m = 15\\text{ kg}, \\qquad T = 120^\\circ\\text{C}',
    steps: [
      {
        title: 'Özgül hacmi hesapla ve $120^\\circ\\text{C}$\'de karşılaştır',
        explanation: 'Tablo E8.1 $P_d = 198.54\\text{ kPa}$, $v_s = 0.0010606$, $v_b = 0.8915\\text{ m}^3/\\text{kg}$ verir.',
        math: 'v = \\frac{0.2}{15} = 0.013333\\text{ m}^3/\\text{kg} \\implies v_s < v < v_b \\;(\\text{Islak karisim})',
      },
      {
        title: 'Kuruluk derecesi $x$ ve entalpi $h$\'yi hesapla',
        explanation: '$h_s = 503.72$ ve $h_b = 2706.0\\text{ kJ/kg}$ ile $h = h_s + x(h_b - h_s)$ uygulayın.',
        math: 'x = \\frac{0.013333 - 0.0010606}{0.8915 - 0.0010606} = 0.013783, \\qquad h = 503.72 + 0.013783(2706.0 - 503.72) = 534.07\\text{ kJ/kg}',
      },
    ],
    answerMath: 'P = 198.54\\text{ kPa}, \\qquad h = 534.07\\text{ kJ/kg}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: '120 °C\'de doymuş su' },
    ],
  },
  {
    id: 'td-2-p13',
    source: 'Bölüm 2, Soru 2.13 (s. 70)',
    problem:
      'Bir tencerenin iç çapı $50\\text{ cm}$ ve kapağının kütlesi $10\\text{ kg}$\'dır. Atmosfer basıncı $P_{\\text{atm}} = 101\\text{ kPa}$ ise tencere içindeki suyun kaynama sıcaklığını belirleyiniz ($g = 9.81\\text{ m/s}^2$).',
    problemMath: 'D = 0.50\\text{ m}, \\qquad m_{\\text{lid}} = 10\\text{ kg}, \\qquad P_{\\text{atm}} = 101\\text{ kPa}',
    steps: [
      {
        title: 'Kapak kesit alanını ve ağırlık basıncını hesapla',
        explanation: '$A = \\pi D^2/4$ değerini bulun ve kapak basıncını ($mg/A$) atmosfer basıncına ekleyin.',
        math: 'A = \\frac{\\pi (0.50)^2}{4} = 0.19635\\text{ m}^2, \\qquad P_{\\text{lid}} = \\frac{10 \\times 9.81}{0.19635} = 499.6\\text{ Pa} = 0.500\\text{ kPa}',
      },
      {
        title: 'Tencere içindeki toplam mutlak basıncı bul',
        explanation: 'Su, buhar basıncı kapağın altındaki kuvvet dengesi basıncına ulaştığında kaynar.',
        math: 'P = 101 + 0.500 = 101.50\\text{ kPa}',
      },
      {
        title: 'Kaynama sıcaklığını interpolasyonla bul',
        explanation: 'Tablo E8.1\'de $100^\\circ\\text{C}$ ($101.33\\text{ kPa}$) ve $102^\\circ\\text{C}$ ($108.78\\text{ kPa}$) arasını kullanarak:',
        math: 'T_d = 100 + \\frac{101.50 - 101.33}{108.78 - 101.33}(102 - 100) = 100.05^\\circ\\text{C}',
      },
    ],
    answerMath: 'P = 101.50\\text{ kPa}, \\qquad T_{\\text{boil}} \\approx 100.05^\\circ\\text{C}',
    note: 'Tablo E8.2\'de $100\\text{ kPa}$ ($99.632^\\circ\\text{C}$) ve $120\\text{ kPa}$ ($104.81^\\circ\\text{C}$) arasında interpolasyon yapmak $100.02^\\circ\\text{C}$ verir; $g = 10\\text{ m/s}^2$ kullanmak $P$\'yi yalnızca çok az değiştirerek $101.51\\text{ kPa}$ yapar.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '120 kPa'], caption: '101.5 kPa doyma aralığı' },
      { tableId: 'E8.1', highlightKeys: ['100', '102'], caption: '100–102 °C hassas aralık' },
    ],
  },
  {
    id: 'td-2-p14',
    source: 'Bölüm 2, Soru 2.14 (s. 70)',
    problem:
      '$P = 100\\text{ kPa}$ basınçtaki ıslak buharın kuruluk derecesi $x = 10\\%$ ($0.10$)\'dur. Buharın ve sıvının kapladığı hacim oranlarını bulunuz.',
    problemMath: 'P = 100\\text{ kPa}, \\qquad x = 0.10',
    steps: [
      {
        title: 'Tablo E8.2\'den özgül hacimleri oku',
        explanation: '$100\\text{ kPa}$\'da:',
        math: 'v_s = 0.0010434\\text{ m}^3/\\text{kg}, \\qquad v_b = 1.694\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Karışımın kg\'ı başına buhar ve sıvı hacimlerini hesapla',
        explanation: 'Buhar kütlesi $x = 0.10$ ve sıvı kütlesi $1 - x = 0.90$\'dır.',
        math: 'v_{\\text{vap}} = x v_b = 0.10(1.694) = 0.1694\\text{ m}^3/\\text{kg}, \\qquad v_{\\text{liq}} = (1-x)v_s = 0.90(0.0010434) = 0.000939\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Hacim yüzdelerini hesapla',
        explanation: 'Toplam özgül hacim $v = 0.1694 + 0.000939 = 0.17034\\text{ m}^3/\\text{kg}$\'dır.',
        math: '\\%V_{\\text{vap}} = \\frac{0.1694}{0.17034} = 99.45\\%, \\qquad \\%V_{\\text{liq}} = \\frac{0.000939}{0.17034} = 0.55\\%',
      },
    ],
    answerMath: '\\%V_{\\text{vap}} = 99.45\\%, \\qquad \\%V_{\\text{liq}} = 0.55\\%',
    note: 'Buhar kütlece yalnızca $10\\%$ olmasına rağmen, çok büyük özgül hacmi nedeniyle kap hacminin $99\\%$\'undan fazlasını kaplar!',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa'], caption: '100 kPa\'da doymuş su' },
    ],
  },
  {
    id: 'td-2-p15',
    source: 'Bölüm 2, Soru 2.15 (s. 70)',
    problem:
      '$4\\text{ L}$ hacimli rijit bir tank, $50^\\circ\\text{C}$\'de $2\\text{ kg}$ ıslak buhar içermektedir. Yalnızca tek bir faz kalana kadar ısıtılmaktadır. (a) Hangi faz kalır? (b) Tank hacmi $400\\text{ L}$ olsaydı hangi faz kalırdı?',
    problemMath: 'm = 2\\text{ kg}, \\quad T_1 = 50^\\circ\\text{C}, \\quad (a)\\;V = 0.004\\text{ m}^3, \\quad (b)\\;V = 0.4\\text{ m}^3',
    steps: [
      {
        title: 'Suyun kritik özgül hacmine bak',
        explanation: 'Rijit bir tankta ısıtma sabit özgül hacimde ($v = V/m$) gerçekleşir. $v$\'yi kritik özgül hacim olan $v_k = 0.003170\\text{ m}^3/\\text{kg}$ (Tablo E4) ile karşılaştırın.',
        math: 'v_k = 0.003170\\text{ m}^3/\\text{kg} \\quad (T_k = 647.3\\text{ K},\\;P_k = 22.119\\text{ MPa})',
      },
      {
        title: 'Şık (a): $4\\text{ L}$ rijit tank',
        explanation: '$v < v_k$ olduğundan $T$-$v$ diyagramındaki düşey sabit-$v$ çizgisi önce **doymuş sıvı çizgisine** ($x = 0$) ulaşır ($v_s = 0.002016$ olan $365^\\circ\\text{C}$ civarında). Tüm buhar yoğuşarak **sıvıya** dönüşür.',
        math: 'v_a = \\frac{0.004}{2} = 0.002\\text{ m}^3/\\text{kg} < v_k = 0.003170 \\implies \\text{Sivi faz}',
      },
      {
        title: 'Şık (b): $400\\text{ L}$ rijit tank',
        explanation: '$v > v_k$ olduğundan sabit-$v$ çizgisi önce **doymuş buhar çizgisine** ($x = 1$) ulaşır ($175^\\circ\\text{C}$ ile $180^\\circ\\text{C}$ arasında). Tüm sıvı buharlaşarak **buhara** dönüşür.',
        math: 'v_b = \\frac{0.4}{2} = 0.2\\text{ m}^3/\\text{kg} > v_k = 0.003170 \\implies \\text{Buhar fazi}',
      },
    ],
    answerMath: '(a)\\;\\text{Sivi faz }(v = 0.002 < v_k), \\qquad (b)\\;\\text{Buhar fazi }(v = 0.2 > v_k)',
    tableRefs: [
      { tableId: 'E4', highlightKeys: ['Su'], caption: 'Suyun kritik noktası' },
      { tableId: 'E8.1', highlightKeys: ['50', '175', '180', '365'], caption: 'Doyma kontrolleri' },
    ],
  },
  {
    id: 'td-2-p16',
    source: 'Bölüm 2, Soru 2.16 (s. 70)',
    problem:
      '$0.1\\text{ m}^3$ hacimli rijit bir tank, $0.8\\text{ MPa}$ ve $60^\\circ\\text{C}$\'de Freon-12 (R-12) içermektedir. $-5^\\circ\\text{C}$\'ye kadar soğutulmaktadır. (a) R-12 kütlesini ve (b) son basıncı bulunuz.',
    problemMath: 'V = 0.1\\text{ m}^3, \\quad (800\\text{ kPa}, 60^\\circ\\text{C}) \\xrightarrow{V=C} -5^\\circ\\text{C}',
    steps: [
      {
        title: 'Şık (a): $800\\text{ kPa}, 60^\\circ\\text{C}$\'de başlangıç özgül hacmini interpolasyonla bul',
        explanation: '$60^\\circ\\text{C}$\'deki kızgın R-12 tablolarında $800\\text{ kPa}$\'yı $744.6\\text{ kPa}$ ($v = 0.02741$) ile $960.3\\text{ kPa}$ ($v = 0.02040$) arasına alın.',
        math: 'v_1 = 0.02741 + \\frac{800 - 744.6}{960.3 - 744.6}(0.02040 - 0.02741) = 0.02561\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'R-12 kütlesini hesapla',
        explanation: 'Rijit tank hacmini $v_1$\'e bölün.',
        math: 'm = \\frac{V}{v_1} = \\frac{0.1}{0.02561} = 3.905\\text{ kg}',
      },
      {
        title: 'Şık (b): $-5^\\circ\\text{C}$\'deki hali kontrol et ($v_2 = v_1$)',
        explanation: '$-5^\\circ\\text{C}$\'deki özellikleri elde etmek için Tablo E9\'da $-6^\\circ\\text{C}$ ve $-4^\\circ\\text{C}$ satırlarının ortalamasını alın: $P_d = 260.95\\text{ kPa}$, $v_s = 0.0007075$, $v_b = 0.06506\\text{ m}^3/\\text{kg}$. $v_s < 0.02561 < v_b$ olduğundan R-12 bir **ıslak karışımdır** ($x_2 = 0.387$).',
        math: 'P_2 = P_{d@-5^\\circ\\text{C}} = 260.95\\text{ kPa}',
      },
    ],
    answerMath: '(a)\\;m = 3.905\\text{ kg}, \\qquad (b)\\;P_2 = 260.95\\text{ kPa}\\;(x_2 = 0.387)',
    tableRefs: [
      { tableId: 'E10-744.6kPa', highlightKeys: ['60'], caption: '744.6 kPa, 60 °C\'de R-12' },
      { tableId: 'E10-960.3kPa', highlightKeys: ['60'], caption: '960.3 kPa, 60 °C\'de R-12' },
      { tableId: 'E9', highlightKeys: ['-6', '-4'], caption: '-5 °C doymuş R-12 aralığı' },
    ],
  },
  {
    id: 'td-2-p17',
    source: 'Bölüm 2, Soru 2.17 (s. 70)',
    problem:
      'Bir piston-silindir düzeneği, $300^\\circ\\text{C}$ ve $100\\text{ kPa}$\'da $0.5\\text{ kg}$ hava içermektedir. Hava, hacmi yarıya inene kadar ($V_2 = V_1/2$) sabit basınçta soğutulmaktadır. $V_1$ ve $T_2$ değerlerini bulunuz.',
    problemMath: 'm = 0.5\\text{ kg}, \\quad T_1 = 300^\\circ\\text{C}, \\quad P = 100\\text{ kPa}, \\quad V_2 = V_1/2',
    steps: [
      {
        title: 'Sıcaklığı çevir ve başlangıç hacmini bul',
        explanation: '$T_1 = 300 + 273.15 = 573.15\\text{ K}$ ve Tablo E5\'ten $R_{\\text{hava}} = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ değerlerini kullanın.',
        math: 'V_1 = \\frac{m R T_1}{P_1} = \\frac{0.5 \\times 0.287 \\times 573.15}{100} = 0.8225\\text{ m}^3',
      },
      {
        title: 'Sabit basınçlı ideal gaz yasasını uygula',
        explanation: '$P_2 = P_1$ olduğundan $T_2/T_1 = V_2/V_1 = 1/2$ olur.',
        math: 'T_2 = \\frac{573.15}{2} = 286.58\\text{ K} = 13.43^\\circ\\text{C}',
      },
    ],
    answerMath: 'V_1 = 0.8225\\text{ m}^3, \\qquad T_2 = 286.58\\text{ K}\\;(13.43^\\circ\\text{C})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava gaz sabiti' },
    ],
  },
  {
    id: 'td-2-p18',
    source: 'Bölüm 2, Soru 2.18 (s. 71)',
    problem:
      'Bir piston-silindir düzeneği, $300\\text{ kPa}$ ve $25^\\circ\\text{C}$\'de $0.08\\text{ m}^3$ hava içermektedir. Hava, basınç $50\\text{ kPa}$\'ya düşene kadar $PV = \\text{sabit}$ yasasına göre genleşmektedir. $m$, $V_2$ ve $T_2$ değerlerini bulunuz.',
    problemMath: 'V_1 = 0.08\\text{ m}^3, \\quad P_1 = 300\\text{ kPa}, \\quad T_1 = 25^\\circ\\text{C}, \\quad PV = C, \\quad P_2 = 50\\text{ kPa}',
    steps: [
      {
        title: 'Havanın kütlesini hesapla',
        explanation: '$T_1 = 25 + 273.15 = 298.15\\text{ K}$ dönüşümünü yapın ve $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ kullanın.',
        math: 'm = \\frac{P_1 V_1}{R T_1} = \\frac{300 \\times 0.08}{0.287 \\times 298.15} = 0.2805\\text{ kg}',
      },
      {
        title: 'Son hacim $V_2$\'yi bul',
        explanation: '$P_1 V_1 = P_2 V_2$ eşitliğini uygulayın.',
        math: 'V_2 = V_1 \\frac{P_1}{P_2} = 0.08 \\times \\frac{300}{50} = 0.48\\text{ m}^3',
      },
      {
        title: 'Son sıcaklık $T_2$\'yi bul',
        explanation: 'İdeal bir gaz için $PV = mRT = \\text{sabit}$ olması sıcaklığın sabit kalmasını zorunlu kılar.',
        math: 'T_2 = T_1 = 298.15\\text{ K}\\;(25^\\circ\\text{C})',
      },
    ],
    answerMath: 'm = 0.2805\\text{ kg}, \\qquad V_2 = 0.48\\text{ m}^3, \\qquad T_2 = 25^\\circ\\text{C}\\;(298.15\\text{ K})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava gaz sabiti' },
    ],
  },
  {
    id: 'td-2-p19',
    source: 'Bölüm 2, Soru 2.19 (s. 71)',
    problem:
      'Bir piston-silindirdeki hava $180\\text{ kPa}$, $30^\\circ\\text{C}$ ve $0.6\\text{ m}^3$ halindedir. $600\\text{ kPa}$ basınca kadar $PV^{1.35} = \\text{sabit}$ politropik sıkıştırmaya uğramaktadır. Son hacim $V_2$ ve son sıcaklık $T_2$ değerlerini bulunuz.',
    problemMath: 'P_1 = 180\\text{ kPa}, \\quad T_1 = 30^\\circ\\text{C}, \\quad V_1 = 0.6\\text{ m}^3, \\quad n = 1.35, \\quad P_2 = 600\\text{ kPa}',
    steps: [
      {
        title: '$T_1$ sıcaklığını çevir ve kütleyi hesapla',
        explanation: '$T_1 = 30 + 273.15 = 303.15\\text{ K}$ ve $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ değerlerini kullanın.',
        math: 'm = \\frac{180 \\times 0.6}{0.287 \\times 303.15} = 1.2413\\text{ kg}',
      },
      {
        title: 'Son hacim $V_2$\'yi bul',
        explanation: '$n = 1.35$ ile $P_1 V_1^n = P_2 V_2^n$ eşitliğini uygulayın.',
        math: 'V_2 = V_1 \\left(\\frac{P_1}{P_2}\\right)^{1/n} = 0.6 \\left(\\frac{180}{600}\\right)^{1/1.35} = 0.2459\\text{ m}^3',
      },
      {
        title: 'Son sıcaklık $T_2$\'yi bul',
        explanation: 'Politropik sıcaklık-basınç bağıntısını uygulayın.',
        math: 'T_2 = T_1 \\left(\\frac{P_2}{P_1}\\right)^{(n-1)/n} = 303.15 \\left(\\frac{600}{180}\\right)^{0.35/1.35} = 414.21\\text{ K} = 141.06^\\circ\\text{C}',
      },
    ],
    answerMath: 'V_2 = 0.2459\\text{ m}^3, \\qquad T_2 = 414.21\\text{ K}\\;(141.06^\\circ\\text{C})',
    note: 'Eşlik eden ders kitabı diyagramında başlangıç hacmi etiketi yanlışlıkla $0.6\\text{ m}^3$ yerine $0.6\\text{ kg}$ basılmıştır; soru metni doğru olarak $0.6\\text{ m}^3$ vermektedir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava gaz sabiti' },
    ],
  },
  {
    id: 'td-2-p20',
    source: 'Bölüm 2, Soru 2.20 (s. 71)',
    problem:
      'Stoperli bir piston-silindir düzeneği, $100\\text{ kPa}$ ve $25^\\circ\\text{C}$\'de $2\\text{ kg}$ su içermektedir. Isı eklenir: piston $V_2 = 0.4\\text{ m}^3$ hacminde stoperlere çarpana kadar sabit basınçta yükselir, ardından ısıtma sabit hacimde $T_3 = 300^\\circ\\text{C}$\'ye kadar devam eder. (a) Stoperlerdeki $T_2$ ve $x_2$ değerlerini, (b) son basınç $P_3$\'ü bulunuz.',
    problemMath: 'm = 2\\text{ kg}, \\quad (100\\text{ kPa}, 25^\\circ\\text{C}) \\xrightarrow{P=C} V_2 = 0.4\\text{ m}^3 \\xrightarrow{V=C} 300^\\circ\\text{C}',
    steps: [
      {
        title: 'Şık (a): 2. hal (stoperlerde, $P_2 = 100\\text{ kPa}$)',
        explanation: 'Stoperlerde $v_2 = 0.4/2 = 0.2\\text{ m}^3/\\text{kg}$\'dır. $100\\text{ kPa}$\'da Tablo E8.2 değerleriyle karşılaştırın ($T_d = 99.63^\\circ\\text{C}$, $v_s = 0.0010434$, $v_b = 1.694\\text{ m}^3/\\text{kg}$). $v_s < v_2 < v_b$ olduğundan su bir **ıslak karışımdır**.',
        math: 'T_2 = 99.63^\\circ\\text{C}, \\qquad x_2 = \\frac{0.2 - 0.0010434}{1.694 - 0.0010434} = 0.1175',
      },
      {
        title: 'Şık (b): 3. hal (stoperler üzerinde sabit hacim, $T_3 = 300^\\circ\\text{C}$)',
        explanation: '$v_3 = v_2 = 0.2\\text{ m}^3/\\text{kg} > v_{b@300^\\circ\\text{C}} = 0.02165$ olduğundan 3. hal **kızgın buhardır**. $300^\\circ\\text{C}$\'de $v_3 = 0.2$ değerini $1.0\\text{ MPa}$ ($v = 0.2580$) ile $2.0\\text{ MPa}$ ($v = 0.1255$) arasına alın.',
        math: 'P_3 = 1.0 + \\frac{0.2 - 0.2580}{0.1255 - 0.2580}(2.0 - 1.0) = 1.438\\text{ MPa}\\;(1438\\text{ kPa})',
      },
    ],
    answerMath: '(a)\\;T_2 = 99.63^\\circ\\text{C},\\;x_2 = 0.1175, \\qquad (b)\\;P_3 \\approx 1.438\\text{ MPa}',
    note: 'Kızgın buhar bölgesinde $v$ yaklaşık olarak $1/P$ ile değiştiği için $1/P$ cinsinden doğrusal interpolasyon yapmak biraz daha düşük (ve fiziksel olarak daha yakın) bir basınç olan $P_3 \\approx 1.28\\text{ MPa}$ verir.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa'], caption: '100 kPa\'da doyma değerleri' },
      { tableId: 'E8.1', highlightKeys: ['300'], caption: '300 °C\'de kızgın buhar doğrulaması' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['300'], caption: '300 °C\'de 1.0 MPa' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['300'], caption: '300 °C\'de 2.0 MPa' },
    ],
  },
  {
    id: 'td-2-p21',
    source: 'Bölüm 2, Soru 2.21 (s. 72)',
    problem:
      'Stoperli, düşey ve sürtünmesiz bir piston-silindir düzeneği, $400^\\circ\\text{C}$ ve $0.4\\text{ MPa}$\'da $0.04\\text{ kg}$ hava içermektedir. Piston başlangıç hacminin yarısında ($V_2 = V_1/2$) stoperlere oturana kadar hava yavaşça soğur. Soğutma, basınç $140\\text{ kPa}$\'ya düşene kadar devam eder. (a) Stoperlerdeki $T_2$ sıcaklığını ve (b) son sıcaklık $T_3$\'ü bulunuz.',
    problemMath: 'm = 0.04\\text{ kg}, \\quad (400\\text{ kPa}, 400^\\circ\\text{C}) \\xrightarrow{P=C} V_1/2 \\xrightarrow{V=C} 140\\text{ kPa}',
    steps: [
      {
        title: '$T_1$ sıcaklığını çevir ve başlangıç hacmini hesapla',
        explanation: '$T_1 = 400 + 273.15 = 673.15\\text{ K}$ ve $R_{\\text{hava}} = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ değerlerini kullanın.',
        math: 'V_1 = \\frac{0.04 \\times 0.287 \\times 673.15}{400} = 0.01932\\text{ m}^3, \\qquad V_2 = 0.00966\\text{ m}^3',
      },
      {
        title: 'Şık (a): Stoperlere kadar sabit basınçta soğutma ($1 \\to 2$)',
        explanation: '$P_2 = P_1 = 400\\text{ kPa}$ olduğundan $T_2/T_1 = V_2/V_1 = 1/2$ olur.',
        math: 'T_2 = \\frac{673.15}{2} = 336.58\\text{ K}\\;(63.43^\\circ\\text{C})',
      },
      {
        title: 'Şık (b): Stoperler üzerinde sabit hacimde soğutma ($2 \\to 3$)',
        explanation: '$V_3 = V_2$ olduğundan $T_3/T_2 = P_3/P_2$ olur.',
        math: 'T_3 = 336.58 \\times \\frac{140}{400} = 117.80\\text{ K}\\;(-155.35^\\circ\\text{C})',
      },
    ],
    answerMath: '(a)\\;T_2 = 336.58\\text{ K}\\;(63.43^\\circ\\text{C}), \\qquad (b)\\;T_3 = 117.80\\text{ K}\\;(-155.35^\\circ\\text{C})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava gaz sabiti' },
    ],
  },
];
