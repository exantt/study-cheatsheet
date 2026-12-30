import type { WorkedExample } from '../../../../../../types/course';

export const pureSubstancePhasesExamples: WorkedExample[] = [
  {
    id: 'td-2-2',
    source: 'Bölüm 2, Örnek 2.2 (s. 46)',
    problem: '$P = 150\\text{ kPa}$ ve $T = 120^\\circ\\text{C}$ değerlerindeki suyun fazını belirleyiniz.',
    problemMath: 'P = 150\\text{ kPa} = 0.15\\text{ MPa}, \\qquad T = 120^\\circ\\text{C}',
    steps: [
      {
        title: 'Verilen basınçta doyma sıcaklığına bak',
        explanation: 'Doymuş su basınç tablosundan $P = 0.15\\text{ MPa}$ ($150\\text{ kPa}$) değerine karşılık gelen $T_d$ sıcaklığını okuyun.',
        math: 'T_d = 111.37^\\circ\\text{C}',
      },
      {
        title: '$T$ ile $T_d$ değerlerini karşılaştır',
        explanation: 'Gerçek sıcaklık o basınçtaki kaynama (doyma) sıcaklığından büyük olduğunda madde kızgın buhar bölgesindedir.',
        math: 'T = 120^\\circ\\text{C} > T_d = 111.37^\\circ\\text{C}',
      },
    ],
    answerMath: '\\text{Kizgin buhar bolgesi}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['140 kPa', '160 kPa'], caption: '150 kPa aralığı' },
    ],
  },
  {
    id: 'td-2-3',
    source: 'Bölüm 2, Örnek 2.3 (s. 47)',
    problem: '$P = 200\\text{ kPa}$ ve $T = 100^\\circ\\text{C}$ değerlerindeki suyun fazını belirleyiniz.',
    problemMath: 'P = 200\\text{ kPa} = 0.2\\text{ MPa}, \\qquad T = 100^\\circ\\text{C}',
    steps: [
      {
        title: '$0.2\\text{ MPa}$ basınçta doyma sıcaklığına bak',
        explanation: 'Doymuş su basınç tablosundan $P = 200\\text{ kPa}$ değerine karşılık gelen kaynama sıcaklığını okuyun.',
        math: 'T_d = 120.23^\\circ\\text{C}',
      },
      {
        title: '$T$ ile $T_d$ değerlerini karşılaştır',
        explanation: 'Su, $200\\text{ kPa}$ basınçtaki kaynama sıcaklığından daha soğuk olduğu için henüz kaynamaya başlamamıştır.',
        math: 'T = 100^\\circ\\text{C} < T_d = 120.23^\\circ\\text{C}',
      },
    ],
    answerMath: '\\text{Sikistirilmis (asiri sogutulmus) sivi bolgesi}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'], caption: 'P = 200 kPa' },
    ],
  },
];

export const propertyTablesQualityExamples: WorkedExample[] = [
  {
    id: 'td-2-1',
    source: 'Bölüm 2, Örnek 2.1 (s. 46)',
    problem: '$T = 100^\\circ\\text{C}$ sıcaklığında ve kuruluk derecesi $x = 0.3$ olan $10\\text{ kg}$ ıslak buharın toplam hacmini bulunuz.',
    problemMath: 'm = 10\\text{ kg}, \\qquad T = 100^\\circ\\text{C}, \\qquad x = 0.3, \\qquad V = ?',
    steps: [
      {
        title: 'Doymuş sıvı ve buhar özgül hacimlerini oku',
        explanation: '$100^\\circ\\text{C}$\'deki doymuş su sıcaklık tablosundan:',
        math: 'v_s = 0.001044\\text{ m}^3/\\text{kg}, \\qquad v_b = 1.673\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Karışım özgül hacmini hesapla',
        explanation: '$v = v_s + x(v_b - v_s)$ ıslak buhar kuruluk derecesi bağıntısını uygulayın.',
        math: 'v = 0.001044 + 0.3(1.673 - 0.001044) = 0.50263\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Toplam kütle ile çarp',
        explanation: '$V = m v$ bağıntısını kullanarak özgül hacmi toplam hacme çevirin.',
        math: 'V = 10 \\times 0.50263 = 5.0263\\text{ m}^3',
      },
    ],
    answerMath: 'V = 5.0263\\text{ m}^3',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['100'], caption: '100 °C\'de doymuş su' },
    ],
  },
  {
    id: 'td-2-4',
    source: 'Bölüm 2, Örnek 2.4 (s. 49)',
    problem: '$P = 1\\text{ MPa}$ basınçta ve (a) $T = 200^\\circ\\text{C}$, (b) $T = 270^\\circ\\text{C}$ sıcaklıklarında suyun özgül hacmini bulunuz.',
    problemMath: 'P = 1\\text{ MPa}, \\qquad (a)\\;T = 200^\\circ\\text{C}, \\qquad (b)\\;T = 270^\\circ\\text{C}',
    steps: [
      {
        title: '$1\\text{ MPa}$ basınçta faz bölgesini doğrula',
        explanation: 'Doymuş su basınç tablosundan $1\\text{ MPa}$\'da $T_d = 179.88^\\circ\\text{C}$\'dir. Her iki sıcaklık da $T_d$\'den büyük olduğundan her iki hal de kızgın buhardır.',
        math: '200^\\circ\\text{C} > 179.88^\\circ\\text{C}, \\qquad 270^\\circ\\text{C} > 179.88^\\circ\\text{C}',
      },
      {
        title: 'Şık (a): $1\\text{ MPa}, 200^\\circ\\text{C}$ doğrudan okuma',
        explanation: 'Kızgın su buharı tablosundan $v$ değerini doğrudan okuyun.',
        math: 'v = 0.2060\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Şık (b): $1\\text{ MPa}, 270^\\circ\\text{C}$ doğrusal interpolasyon',
        explanation: '$T_1 = 250^\\circ\\text{C}$ ($v_1 = 0.2327\\text{ m}^3/\\text{kg}$) ve $T_2 = 300^\\circ\\text{C}$ ($v_2 = 0.2580\\text{ m}^3/\\text{kg}$) arasında interpolasyon yapın.',
        math: '\\frac{270 - 250}{300 - 250} = \\frac{v - 0.2327}{0.2580 - 0.2327} \\implies v = 0.2327 + 0.4(0.0253) = 0.2428\\text{ m}^3/\\text{kg}',
      },
    ],
    answerMath: '(a)\\;v = 0.2060\\text{ m}^3/\\text{kg}, \\qquad (b)\\;v = 0.2428\\text{ m}^3/\\text{kg}',
    note: 'Ders kitabı doğru $179.88^\\circ\\text{C}$ değerini yazmadan önce kısa süreliğine yanlışlıkla $T_d = 189.88^\\circ\\text{C}$ basmıştır.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.0 MPa'], caption: '1.0 MPa\'da Td' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['200', '260', '280'], caption: '1.0 MPa kızgın buhar bloğu' },
    ],
  },
  {
    id: 'td-2-5',
    source: 'Bölüm 2, Örnek 2.5 (s. 50)',
    problem: '$P = 1.6\\text{ MPa}$ ve $T = 300^\\circ\\text{C}$ değerlerindeki suyun özgül hacmini bulunuz.',
    problemMath: 'P = 1.6\\text{ MPa}, \\qquad T = 300^\\circ\\text{C}, \\qquad v = ?',
    steps: [
      {
        title: 'Faz bölgesini kontrol et',
        explanation: '$P = 1.6\\text{ MPa}$ basınçta doyma sıcaklığı $T_d = 201.37^\\circ\\text{C}$\'dir. $300^\\circ\\text{C} > 201.37^\\circ\\text{C}$ olduğundan su kızgın buhardır.',
        math: 'T = 300^\\circ\\text{C} > T_d = 201.37^\\circ\\text{C}',
      },
      {
        title: '$300^\\circ\\text{C}$\'de basınca göre interpolasyon yap',
        explanation: 'Kızgın buhar tablosundaki çevreleyen basınç bloklarını okuyun: $P_1 = 1\\text{ MPa}$\'da $v_1 = 0.2580\\text{ m}^3/\\text{kg}$; $P_2 = 2\\text{ MPa}$\'da $v_2 = 0.1255\\text{ m}^3/\\text{kg}$.',
        math: '\\frac{1.6 - 1}{2 - 1} = \\frac{v - 0.2580}{0.1255 - 0.2580} \\implies v = 0.2580 - 0.6(0.1325) = 0.1785\\text{ m}^3/\\text{kg}',
      },
    ],
    answerMath: 'v = 0.1785\\text{ m}^3/\\text{kg}',
    note: '$v$ yaklaşık olarak $1/P$ ile değiştiği için daha sık basınç blokları tabloda verilmediğinde basınçta doğrusal interpolasyon standart bir ders kitabı yaklaşımıdır.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.6 MPa'], caption: '1.6 MPa\'da Td' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['300'], caption: '300 °C\'de 1.0 MPa' },
      { tableId: 'E8.3-2MPa', highlightKeys: ['300'], caption: '300 °C\'de 2.0 MPa' },
    ],
  },
  {
    id: 'td-2-6',
    source: 'Bölüm 2, Örnek 2.6 (s. 51–52)',
    problem: 'Stoperli, sürtünmesiz bir piston-silindir düzeneğinde $200\\text{ kPa}$ ve $300^\\circ\\text{C}$\'de $2\\text{ kg}$ kızgın su buharı bulunmaktadır. Isı yavaşça çekilir: piston $T_2 = 200^\\circ\\text{C}$\'de stoperlere çarpana kadar iner, ardından soğutma sabit hacimde $P_3 = 100\\text{ kPa}$\'ya kadar devam eder. (b) stoperlerdeki hacmi, (c) son kuruluk derecesi $x_3$\'ü ve (d) son sıcaklık $T_3$\'ü bulunuz.',
    problemMath: 'm = 2\\text{ kg}, \\quad (200\\text{ kPa}, 300^\\circ\\text{C}) \\xrightarrow{P=C} 200^\\circ\\text{C} \\xrightarrow{V=C} 100\\text{ kPa}',
    steps: [
      {
        title: '1. hal ve 2. hal (sabit basınçta soğutma)',
        explanation: '$P_1 = P_2 = 200\\text{ kPa}$\'da $T_d = 120.23^\\circ\\text{C}$\'dir. Hem $300^\\circ\\text{C}$ hem de $200^\\circ\\text{C}$ kızgın buhar bölgesindedir. Kızgın buhar tablosundan $v_1$ ve $v_2$ değerlerini okuyun.',
        math: 'v_1 = 1.3162\\text{ m}^3/\\text{kg}, \\qquad v_2 = 1.0804\\text{ m}^3/\\text{kg}, \\qquad V_2 = m v_2 = 2(1.0804) = 2.1608\\text{ m}^3',
      },
      {
        title: '3. hal (stoperler üzerinde sabit hacimde soğutma)',
        explanation: 'Piston stoperlere dayandığı için $v_3 = v_2 = 1.0804\\text{ m}^3/\\text{kg}$ olur. $P_3 = 100\\text{ kPa}$\'daki doyma değerleriyle karşılaştırın ($v_s = 0.0010434$, $v_b = 1.694\\text{ m}^3/\\text{kg}$).',
        math: 'v_s < v_3 < v_b \\implies \\text{Islak buhar bolgesi}',
      },
      {
        title: 'Son kuruluk derecesi $x_3$ ve sıcaklık $T_3$\'ü hesapla',
        explanation: 'Kuruluk derecesi için kaldıraç kuralını uygulayın. Islak buhar bölgesinde $T_3$, $100\\text{ kPa}$\'daki doyma sıcaklığına eşittir.',
        math: 'x_3 = \\frac{1.0804 - 0.0010434}{1.694 - 0.0010434} = 0.6375 \\approx 0.64, \\qquad T_3 = T_{d@100\\text{ kPa}} = 99.63^\\circ\\text{C} \\approx 100^\\circ\\text{C}',
      },
    ],
    answerMath: 'v_2 = 1.0804\\text{ m}^3/\\text{kg}\\;(V_2 = 2.1608\\text{ m}^3), \\qquad x_3 = 0.64, \\qquad T_3 = 99.63^\\circ\\text{C}\\;(\\approx 100^\\circ\\text{C})',
    note: 'Ders kitabı $m = 2\\text{ kg}$ ile çarpmadan $v_2 = 1.0804\\text{ m}^3/\\text{kg}$ özgül hacminde durur ve $T_{d@100\\text{ kPa}} = 99.63^\\circ\\text{C}$ değerini $100^\\circ\\text{C}$\'ye yuvarlar.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '0.20 MPa'], caption: '100 kPa ve 200 kPa doyma değerleri' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['200', '300'], caption: '200 kPa\'da 1 ve 2. haller' },
    ],
  },
];

export const idealGasProcessesExamples: WorkedExample[] = [
  {
    id: 'td-2-7',
    source: 'Bölüm 2, Örnek 2.7 (s. 54–55)',
    problem: 'Hacmi $120\\text{ m}^3$ olan bir oda $100\\text{ kPa}$ ve $25^\\circ\\text{C}$\'dedir. Odadaki havanın kütlesini bulunuz ($R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$).',
    problemMath: 'V = 120\\text{ m}^3, \\qquad P = 100\\text{ kPa}, \\qquad T = 25^\\circ\\text{C}',
    steps: [
      {
        title: 'Sıcaklığı Kelvin\'e çevir',
        explanation: 'İdeal gaz yasası her zaman mutlak sıcaklık gerektirir.',
        math: 'T = 25 + 273.15 = 298.15\\text{ K}',
      },
      {
        title: '$PV = mRT$ denklemini kütle için çöz',
        explanation: '$1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ}$ olduğundan birimler temiz bir şekilde kilograma sadeleşir.',
        math: 'm = \\frac{PV}{RT} = \\frac{100 \\times 120}{0.287 \\times 298.15} = 140.24\\text{ kg} \\approx 140.3\\text{ kg}',
      },
    ],
    answerMath: 'm \\approx 140.24\\text{ kg}\\;(\\text{kitap: }140.3\\text{ kg})',
    note: '$T = 298\\text{ K}$ kullanıldığında $140.31\\text{ kg}$ elde edilir ve bu değer ders kitabındaki $140.3\\text{ kg}$ yuvarlamasıyla örtüşür.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava gaz sabiti' },
    ],
  },
  {
    id: 'td-2-8',
    source: 'Bölüm 2, Örnek 2.8 (s. 56–57)',
    problem: 'Stoperli, düşey ve sürtünmesiz bir piston-silindir düzeneğinde $600^\\circ\\text{C}$ ve $0.2\\text{ MPa}$\'da $0.05\\text{ kg}$ hava bulunmaktadır. Piston ilk hacmin yarısında stoperlere çarpana kadar hava yavaşça soğur. Soğutma basınç $150\\text{ kPa}$\'ya düşene kadar devam eder. (a) stoperlerdeki sıcaklığı ve (b) son sıcaklığı bulunuz.',
    problemMath: 'm = 0.05\\text{ kg}, \\quad P_1 = 200\\text{ kPa}, \\quad T_1 = 600^\\circ\\text{C}, \\quad V_2 = V_1/2, \\quad P_3 = 150\\text{ kPa}',
    steps: [
      {
        title: '$T_1$ sıcaklığını çevir ve başlangıç hacmini bul',
        explanation: '$R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ ve mutlak sıcaklık kullanın.',
        math: 'T_1 = 600 + 273.15 = 873.15\\text{ K}, \\qquad V_1 = \\frac{0.05 \\times 0.287 \\times 873.15}{200} = 0.0626\\text{ m}^3',
      },
      {
        title: '1–2 hal değişimi ($P = \\text{sabit}$): $T_2$\'yi bul',
        explanation: 'Stoperlere çarpmadan önce basınç sabit kaldığından $T_2/T_1 = V_2/V_1$ olur.',
        math: 'T_2 = T_1 \\frac{V_2}{V_1} = 873.15 \\times \\frac{1}{2} = 436.58\\text{ K}\\;(163.43^\\circ\\text{C})',
      },
      {
        title: '2–3 hal değişimi ($V = \\text{sabit}$): $T_3$\'ü bul',
        explanation: 'Piston stoperlere oturduğunda hacim sabittir; bu nedenle $P_2 = P_1 = 200\\text{ kPa}$ ile $T_3/T_2 = P_3/P_2$ olur.',
        math: 'T_3 = T_2 \\frac{P_3}{P_2} = 436.58 \\times \\frac{150}{200} = 327.44\\text{ K} \\approx 327\\text{ K}\\;(54.3^\\circ\\text{C})',
      },
    ],
    answerMath: '(a)\\;T_2 = 436.58\\text{ K}, \\qquad (b)\\;T_3 = 327.4\\text{ K}\\;(\\approx 327\\text{ K})',
    note: '(a) şıkkında tarama yanlışlıkla $426.58\\text{ K}$ basmıştır, ardından (b) şıkkında doğru değer olan $436.58\\text{ K}$\'yı kullanır.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava gaz sabiti' },
    ],
  },
  {
    id: 'td-2-9',
    source: 'Bölüm 2, Örnek 2.9 (s. 58–59)',
    problem: 'Bir piston-silindir düzeneğinde $100\\text{ kPa}$ ve $25^\\circ\\text{C}$\'de $0.05\\text{ m}^3$ hava bulunmaktadır. Sözde dengeli bir $PV = \\text{sabit}$ hal değişiminin ardından basınç $50\\text{ kPa}$\'ya düşer. Havanın kütlesini, son hacmini ve son sıcaklığını bulunuz.',
    problemMath: 'V_1 = 0.05\\text{ m}^3, \\quad P_1 = 100\\text{ kPa}, \\quad T_1 = 25^\\circ\\text{C}, \\quad PV = C, \\quad P_2 = 50\\text{ kPa}',
    steps: [
      {
        title: 'Havanın kütlesini hesapla',
        explanation: '$T_1 = 298.15\\text{ K}$ ve $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ değerlerini kullanın.',
        math: 'm = \\frac{P_1 V_1}{R T_1} = \\frac{100 \\times 0.05}{0.287 \\times 298.15} = 0.0584\\text{ kg} \\approx 0.058\\text{ kg}',
      },
      {
        title: 'Son hacmi bul',
        explanation: '$P_1 V_1 = P_2 V_2$ eşitliğini uygulayın.',
        math: 'V_2 = \\frac{P_1 V_1}{P_2} = \\frac{100 \\times 0.05}{50} = 0.1\\text{ m}^3',
      },
      {
        title: 'Son sıcaklığı bul',
        explanation: 'İdeal bir gaz için $PV = mRT = \\text{sabit}$ olması sıcaklığın sabit kaldığını gösterir.',
        math: 'T_2 = T_1 = 25^\\circ\\text{C}\\;(298.15\\text{ K})',
      },
    ],
    answerMath: 'm = 0.058\\text{ kg}, \\qquad V_2 = 0.1\\text{ m}^3, \\qquad T_2 = 25^\\circ\\text{C}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava gaz sabiti' },
    ],
  },
  {
    id: 'td-2-10',
    source: 'Bölüm 2, Örnek 2.10 (s. 60)',
    problem: 'Sürtünmesiz bir piston-silindir düzeneğinde $150\\text{ kPa}$, $15^\\circ\\text{C}$ ve $0.2\\text{ m}^3$ hallerinde azot ($\\text{N}_2$, $R = 0.2968\\text{ kJ/(kg}\\cdot\\text{K)}$) bulunmaktadır. Gaz, $600\\text{ kPa}$ basınca kadar sözde dengeli bir $PV^{1.25} = \\text{sabit}$ politropik sıkıştırmaya uğramaktadır. Son hacmi ve sıcaklığı bulunuz.',
    problemMath: 'P_1 = 150\\text{ kPa}, \\quad T_1 = 15^\\circ\\text{C}, \\quad V_1 = 0.2\\text{ m}^3, \\quad n = 1.25, \\quad P_2 = 600\\text{ kPa}',
    steps: [
      {
        title: 'Azot kütlesini bul',
        explanation: '$T_1 = 15 + 273.15 = 288.15\\text{ K}$ dönüşümünü yapın ve ideal gaz yasasını uygulayın.',
        math: 'm = \\frac{150 \\times 0.2}{0.2968 \\times 288.15} = 0.3508\\text{ kg} \\approx 0.35\\text{ kg}',
      },
      {
        title: '$PV^{1.25} = \\text{sabit}$ bağıntısından son hacmi bul',
        explanation: 'Basınç oranının $1/n = 1/1.25 = 0.8$. kuvvetini alın.',
        math: 'V_2 = V_1 \\left(\\frac{P_1}{P_2}\\right)^{1/n} = 0.2 \\left(\\frac{150}{600}\\right)^{0.8} = 0.0660\\text{ m}^3',
      },
      {
        title: 'Son sıcaklığı bul',
        explanation: 'Politropik sıcaklık-basınç bağıntısını uygulayın.',
        math: 'T_2 = T_1 \\left(\\frac{P_2}{P_1}\\right)^{\\frac{n-1}{n}} = 288.15 \\left(\\frac{600}{150}\\right)^{0.2} = 380.22\\text{ K}',
      },
    ],
    answerMath: 'V_2 = 0.066\\text{ m}^3, \\qquad T_2 = 380.2\\text{ K}\\;(\\text{kitap: }381\\text{ K})',
    note: 'Ders kitabı $m$ ifadesinin paydasında yanlışlıkla $R = 0.287$ basmış, ancak cevabı $R_{\\text{N}_2} = 0.2968\\text{ kJ/(kg}\\cdot\\text{K)}$ ile hesaplamıştır.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'], caption: 'Azot gaz sabiti' },
    ],
  },
];

export const realGasesCompressibilityExamples: WorkedExample[] = [
  {
    id: 'td-2-11',
    source: 'Bölüm 2, Örnek 2.11 (s. 65–66)',
    problem: '$P = 1\\text{ MPa}$ ve $T = 50^\\circ\\text{C}$ değerlerindeki Freon-12 (R-12) gazının özgül hacmini: (a) R-12 özellik tablolarını, (b) ideal gaz denklemini ve (c) genelleştirilmiş sıkıştırılabilirlik diyagramını kullanarak bulunuz. $R = 0.06876\\text{ kJ/(kg}\\cdot\\text{K)}$, $P_k = 4.158\\text{ MPa}$, $T_k = 385.15\\text{ K}$ verilmiştir.',
    problemMath: 'P = 1\\text{ MPa}, \\qquad T = 50^\\circ\\text{C} = 323.15\\text{ K}, \\qquad v = ?',
    steps: [
      {
        title: 'Şık (a): Özellik tablosu (kesin referans)',
        explanation: '$1\\text{ MPa}$ basınçta $T_d = 41.64^\\circ\\text{C} < 50^\\circ\\text{C}$ olduğundan R-12 kızgın buhardır. Doğrudan R-12 kızgın buhar tablosundan okuyun.',
        math: 'v_{\\text{tablo}} = 0.018366\\text{ m}^3/\\text{kg}',
      },
      {
        title: 'Şık (b): İdeal gaz yaklaşımı ve hata',
        explanation: '$v = RT/P$ değerini hesaplayın ve tablo değeriyle karşılaştırın.',
        math: 'v_{\\text{ideal}} = \\frac{0.06876 \\times 323.15}{1000} = 0.02222\\text{ m}^3/\\text{kg}, \\qquad \\text{Hata} = \\frac{0.02222 - 0.018366}{0.018366} \\times 100 = 21\\%',
      },
      {
        title: 'Şık (c): Genelleştirilmiş sıkıştırılabilirlik diyagramı',
        explanation: 'İndirgenmiş basınç ve indirgenmiş sıcaklığı hesaplayın, ardından Nelson-Obert diyagramından $z = 0.83$ değerini okuyun.',
        math: 'P_i = \\frac{1}{4.158} = 0.24, \\qquad T_i = \\frac{323.15}{385.15} = 0.84 \\implies z = 0.83',
      },
      {
        title: 'Düzeltilmiş özgül hacmi ve hatayı hesapla',
        explanation: 'İdeal gaz özgül hacmini $z$ ile çarpın.',
        math: 'v = z\\,\\frac{RT}{P} = 0.83 \\times 0.02222 = 0.01844\\text{ m}^3/\\text{kg}, \\qquad \\text{Hata} = \\frac{0.01844 - 0.018366}{0.018366} \\times 100 = 0.4\\%',
      },
    ],
    answerMath: '(a)\\;0.018366\\text{ m}^3/\\text{kg}, \\qquad (b)\\;0.02222\\;(21\\%\\text{ hata}), \\qquad (c)\\;0.01844\\;(0.4\\%\\text{ hata})',
    note: 'Ders kitabındaki $1\\text{ MPa}, 50^\\circ\\text{C}$ kesin R-12 kızgın buhar değeri $0.018366\\text{ m}^3/\\text{kg}$\'dır. Referans tablolarındaki en yakın kızgın buhar bloğu $P = 960.3\\text{ kPa}$\'dır ve $50^\\circ\\text{C}$\'de $v = 0.0193\\text{ m}^3/\\text{kg}$ değerini listeler.',
    tableRefs: [
      { tableId: 'E4', highlightKeys: ['Freon-12'], caption: 'R-12 kritik sabitleri' },
      { tableId: 'E5', highlightKeys: ['Freon-12'], caption: 'R-12 gaz sabiti' },
      { tableId: 'E9', highlightKeys: ['50'], caption: '50 °C\'de doymuş R-12' },
      { tableId: 'E10-960.3kPa', highlightKeys: ['50'], caption: 'En yakın kızgın blok (960.3 kPa)' },
    ],
  },
];
