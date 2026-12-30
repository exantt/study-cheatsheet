import type { WorkedExample } from '../../../../../../types/course';

export const secondLawStatementsExamples: WorkedExample[] = [
  {
    id: 'td-5-3',
    source: 'Bölüm 5, Örnek 5.3 (s. 177–178)',
    problem: 'Bir ısı makinesi $T_H = 400^\\circ\\text{C}$ ve $T_L = 10^\\circ\\text{C}$ arasında çalışmaktadır. Makinenin $Q_H = 2000\\text{ kJ}$ ısı çekip $Q_L = 400\\text{ kJ}$ ısı attığı iddia edilmektedir. Böyle bir makinenin mümkün olup olmadığını açıklayın.',
    problemMath: 'T_H = 673.15\\text{ K}, \\quad T_L = 283.15\\text{ K}, \\quad Q_H = 2000\\text{ kJ}, \\quad Q_L = 400\\text{ kJ}',
    steps: [
      {
        title: 'İddia edilen makine verimini hesapla',
        explanation: 'Birinci Kanun gereği $W_m = Q_H - Q_L$ bağıntısı geçerlidir.',
        math: 'W_m = 2000 - 400 = 1600\\text{ kJ}, \\qquad \\eta = \\frac{1600}{2000} = 0.80\\;(80\\%)',
      },
      {
        title: 'Tersinir (Carnot) üst sınırını hesapla',
        explanation: '$\\eta_C = 1 - T_L/T_H$ formülünde Kelvin sıcaklıklarını kullanın.',
        math: '\\eta_C = 1 - \\frac{283.15}{673.15} = 0.5794 \\approx 0.58\\;(58\\%)',
      },
      {
        title: 'Carnot sınırıyla karşılaştır',
        explanation: 'Aynı iki kaynak arasında çalışan hiçbir ısı makinesi tersinir verimi aşamaz.',
        math: '\\eta = 0.80 > \\eta_C = 0.58 \\implies \\text{Imkansiz}',
      },
    ],
    answerMath: '\\text{Imkansiz}\\;(\\eta = 80\\% > \\eta_C = 57.9\\%)',
  },
  {
    id: 'td-5-6',
    source: 'Bölüm 5, Örnek 5.6 (s. 180)',
    problem: 'Bir üretici, $T_L = 0^\\circ\\text{C}$ kaynağından ısı çekip bir odayı $T_H = 25^\\circ\\text{C}$ sıcaklığında tutan bir ısı pompasının ısıtma tesir katsayısının (COP) $15$ olduğunu iddia etmektedir. Bu iddia geçerli midir?',
    problemMath: 'T_L = 273.15\\text{ K}, \\qquad T_H = 298.15\\text{ K}, \\qquad \\text{COP}_{HP,\\text{iddia}} = 15',
    steps: [
      {
        title: 'Maksimum teorik (Carnot) ısıtma COP değerini hesapla',
        explanation: 'Kelvin cinsinden $\\text{COP}_{HP,C} = T_H/(T_H - T_L)$ bağıntısını uygulayın.',
        math: '\\text{COP}_{HP,\\max} = \\frac{298.15}{298.15 - 273.15} = 11.93\\;(\\text{kitap: }11.9)',
      },
      {
        title: 'İddia edilen COP değerini üst sınırla karşılaştır',
        explanation: 'İddia tersinir sınırı aşmakta ve İkinci Kanunu ihlal etmektedir.',
        math: '15 > 11.93 \\implies \\text{Imkansiz}',
      },
    ],
    answerMath: '\\text{Gecersiz / imkansiz}\\;(\\text{COP}_{HP,\\max} = 11.93 < 15)',
  },
];

export const carnotHeatEnginesExamples: WorkedExample[] = [
  {
    id: 'td-5-1',
    source: 'Bölüm 5, Örnek 5.1 (s. 175–176)',
    problem: 'Bir Carnot ısı makinesi $T_H = 652^\\circ\\text{C}$ sıcaklığındaki kaynaktan $Q_H = 500\\text{ kJ}$ ısı çekip $T_L = 30^\\circ\\text{C}$ sıcaklığındaki kaynağa ısı atmaktadır. (a) $\\eta_C$, (b) $Q_L$ ve (c) $W_C$ değerlerini bulun.',
    problemMath: 'Q_H = 500\\text{ kJ}, \\qquad T_H = 925.15\\text{ K}, \\qquad T_L = 303.15\\text{ K}',
    steps: [
      {
        title: '(a) Şıkkı: Carnot ısıl verimi',
        explanation: 'Her iki sıcaklığı Kelvin\'e çevirin ve $\\eta_C = 1 - T_L/T_H$ formülünü uygulayın.',
        math: '\\eta_C = 1 - \\frac{303.15}{925.15} = 0.6723 \\approx 67.2\\%\\;(\\text{kitap: }0.67)',
      },
      {
        title: '(b) Şıkkı: Soğuk kaynağa atılan ısı',
        explanation: 'Tersinir bir çevrim için $Q_H/Q_L = T_H/T_L$ oranı geçerlidir.',
        math: 'Q_L = Q_H \\frac{T_L}{T_H} = 500 \\times \\frac{303.15}{925.15} = 163.8\\text{ kJ}',
      },
      {
        title: '(c) Şıkkı: Elde edilen iş',
        explanation: 'Çekilen ısıdan atılan ısıyı çıkarın (yuvarlanmamış $\\eta_C$ ile eşdeğer olarak $Q_H \\eta_C$).',
        math: 'W_C = Q_H - Q_L = 500 - 163.8 = 336.2\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;\\eta_C = 0.672, \\qquad (b)\\;Q_L = 163.8\\text{ kJ}, \\qquad (c)\\;W_C = 336.2\\text{ kJ}',
  },
  {
    id: 'td-5-2',
    source: 'Bölüm 5, Örnek 5.2 (s. 176–177)',
    problem: 'Verimi $\\eta_C = 0.60$ olan tersinir bir ısı makinesi $T_H = 600^\\circ\\text{C}$ kaynağından $Q_H = 1000\\text{ kJ}$ ısı çekmektedir. (a) Soğuk kaynak sıcaklığı $T_L$ ve (b) $W_C$ ile $Q_L$ değerlerini bulun.',
    problemMath: '\\eta_C = 0.60, \\qquad Q_H = 1000\\text{ kJ}, \\qquad T_H = 873.15\\text{ K}',
    steps: [
      {
        title: '(a) Şıkkı: $T_L$ sıcaklığını çöz',
        explanation: '$\\eta_C = 1 - T_L/T_H$ bağıntısında $\\eta_C = 0.60$ ve $T_H = 873.15\\text{ K}$ değerlerini yerine koyun.',
        math: '0.60 = 1 - \\frac{T_L}{873.15} \\implies T_L = 0.40 \\times 873.15 = 349.26\\text{ K} = 76.11^\\circ\\text{C}',
      },
      {
        title: '(b) Şıkkı: $Q_L$ ve $W_C$ değerlerini bul',
        explanation: '$Q_L/Q_H = T_L/T_H$ oranını ve $W_C = Q_H - Q_L$ enerji dengesini uygulayın.',
        math: 'Q_L = 1000 \\times \\frac{349.26}{873.15} = 400\\text{ kJ}, \\qquad W_C = 1000 - 400 = 600\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;T_L = 349.26\\text{ K}\\;(76.11^\\circ\\text{C}), \\qquad (b)\\;Q_L = 400\\text{ kJ},\\;W_C = 600\\text{ kJ}',
  },
];

export const carnotRefrigeratorsHpExamples: WorkedExample[] = [
  {
    id: 'td-5-4',
    source: 'Bölüm 5, Örnek 5.4 (s. 178–179)',
    problem: 'Bir Carnot ısı pompası $W_C = 1000\\text{ kJ}$ iş almakta ve $T_L = -10^\\circ\\text{C}$ ile $T_H = 50^\\circ\\text{C}$ arasında çalışmaktadır. (a) Isıtma tesir katsayısı ($\\text{ITK}_C$) ve (b) $Q_H$ ile $Q_L$ değerlerini bulun.',
    problemMath: 'W_C = 1000\\text{ kJ}, \\qquad T_H = 323.15\\text{ K}, \\qquad T_L = 263.15\\text{ K}',
    steps: [
      {
        title: '(a) Şıkkı: Carnot ısıtma tesir katsayısı',
        explanation: '$\\text{ITK}_C = T_H/(T_H - T_L)$ bağıntısını uygulayın.',
        math: '\\text{ITK}_C = \\frac{323.15}{323.15 - 263.15} = \\frac{323.15}{60} = 5.386 \\approx 5.39\\;(\\text{kitap: }5.38)',
      },
      {
        title: '(b) Şıkkı: Verilen ve çekilen ısı',
        explanation: '$Q_H = \\text{ITK}_C \\cdot W_C$ ve $Q_L = Q_H - W_C$ bağıntılarını kullanın.',
        math: 'Q_H = 5.386 \\times 1000 = 5386\\text{ kJ}, \\qquad Q_L = 5386 - 1000 = 4386\\text{ kJ}',
      },
    ],
    answerMath: '\\text{ITK}_C = 5.39, \\qquad Q_H = 5386\\text{ kJ}, \\qquad Q_L = 4386\\text{ kJ}',
    note: 'Ders kitabı $5.3858$ değerini $5.38$ olarak kestiği için $Q_H = 5380\\text{ kJ}$ ve $Q_L = 4380\\text{ kJ}$ elde etmektedir.',
  },
  {
    id: 'td-5-5',
    source: 'Bölüm 5, Örnek 5.5 (s. 179–180)',
    problem: 'Tersinir bir soğutma makinesinin soğutma tesir katsayısı $\\text{STK}_C = 5$ olup soğuk ortamdan $Q_L = 500\\text{ kJ}$ ısı çekip $T_H = 40^\\circ\\text{C}$ ortamına ısı atmaktadır. (a) $T_L$ ve (b) $W_C$ ile $Q_H$ değerlerini bulun.',
    problemMath: '\\text{STK}_C = 5, \\qquad Q_L = 500\\text{ kJ}, \\qquad T_H = 313.15\\text{ K}',
    steps: [
      {
        title: '(a) Şıkkı: Soğuk kaynak sıcaklığı $T_L$ değerini bul',
        explanation: '$T_L/(T_H - T_L) = 5$ denklemini çözün.',
        math: '\\frac{T_L}{313.15 - T_L} = 5 \\implies 6 T_L = 5(313.15) \\implies T_L = 260.96\\text{ K} = -12.19^\\circ\\text{C}',
      },
      {
        title: '(b) Şıkkı: İş girişi ve atılan ısı',
        explanation: '$W_C = Q_L/\\text{STK}_C$ ve $Q_H = Q_L + W_C$ bağıntılarını kullanın.',
        math: 'W_C = \\frac{500}{5} = 100\\text{ kJ}, \\qquad Q_H = 500 + 100 = 600\\text{ kJ}',
      },
    ],
    answerMath: '(a)\\;T_L = 260.96\\text{ K}\\;(-12.19^\\circ\\text{C}), \\qquad (b)\\;W_C = 100\\text{ kJ},\\;Q_H = 600\\text{ kJ}',
  },
  {
    id: 'td-5-7',
    source: 'Bölüm 5, Örnek 5.7 (s. 180–181)',
    problem: 'Sıcak kaynak sıcaklığı $T_H$ sabit tutulduğunda bir Carnot ısı pompasının ısıtma tesir katsayısının ($\\text{ITK}_C$) $T_L$ ile nasıl değiştiğini inceleyin ve fiziksel anlamını yorumlayın.',
    problemMath: '\\text{ITK}_C(T_L) = \\frac{T_H}{T_H - T_L}, \\qquad T_H = \\text{sabit}, \\quad T_L < T_H',
    steps: [
      {
        title: '$T_L$ değeri $T_H$\'ye yaklaşırken davranışı değerlendir',
        explanation: '$T_H - T_L$ paydası sıfıra doğru küçüldüğü için $\\text{ITK}_C$ monoton ve hiperbolik olarak artar ($T_L \\to T_H^-$ iken ıraksar).',
        math: '\\frac{d(\\text{ITK}_C)}{dT_L} = \\frac{T_H}{(T_H - T_L)^2} > 0',
      },
      {
        title: 'Fiziksel yorum',
        explanation: 'Sıcaklık farkı $T_H - T_L$ ne kadar küçükse birim ısı transferi için gereken iş o kadar az olur; dolayısıyla ısı pompaları ılıman iklimlerde veya daha sıcak kaynaklarla (ör. jeotermal) çok daha verimlidir.',
      },
    ],
    answerMath: 'T_L \\to T_H \\text{ iken } \\text{ITK}_C \\text{ hiperbolik olarak artar}',
    note: 'Ders kitabındaki çizimde $\\text{ITK}_C$–$T_L$ grafiği yanlışlıkla doğru çizgi olarak gösterilmiştir; matematiksel olarak dışbükey bir hiperboldür.',
  },
  {
    id: 'td-5-8',
    source: 'Bölüm 5, Örnek 5.8 (s. 181–182)',
    problem: '$T_1 = 200^\\circ\\text{C}$ ve $T_2 = 50^\\circ\\text{C}$ arasında çalışan tersinir bir ısı makinesi, $T_4 = 5^\\circ\\text{C}$ kaynağını kullanarak bir odayı $T_3$ sıcaklığında ısıtan tersinir bir ısı pompasını çalıştırmaktadır. $Q_4 = Q_1$ ise maksimum oda sıcaklığı $T_3$ değerini bulun.',
    problemMath: 'T_1 = 473.15\\text{ K}, \\quad T_2 = 323.15\\text{ K}, \\quad T_4 = 278.15\\text{ K}, \\quad Q_4 = Q_1',
    steps: [
      {
        title: 'Carnot makinesinden elde edilen iş',
        explanation: '$W$ değerini $Q_1$ cinsinden ifade edin.',
        math: '\\eta_C = 1 - \\frac{323.15}{473.15} = 0.3170 \\implies W = 0.3170\\,Q_1',
      },
      {
        title: 'Carnot ısı pompasının gerektirdiği iş',
        explanation: '$Q_3/Q_4 = T_3/T_4$ oranını $Q_4 = Q_1$ koşuluyla birlikte kullanın.',
        math: 'W = Q_3 - Q_4 = Q_4\\left(\\frac{T_3}{T_4} - 1\\right) = Q_1\\left(\\frac{T_3}{T_4} - 1\\right)',
      },
      {
        title: 'İşleri eşitleyip $T_3$ için çöz',
        explanation: 'Her iki taraftan $Q_1$ terimini sadeleştirin.',
        math: '0.3170 = \\frac{T_3}{278.15} - 1 \\implies T_3 = 1.3170 \\times 278.15 = 366.32\\text{ K} = 93.17^\\circ\\text{C}',
      },
    ],
    answerMath: 'T_3 = 366.32\\text{ K} = 93.17^\\circ\\text{C}',
    note: 'Önemli kitap basım hatası: s. 182\'de $336.32\\text{ K} = 93.17^\\circ\\text{C}$ yazmaktadır; doğru Kelvin değeri $366.32\\text{ K}$ olmalıdır ($366.32 - 273.15 = 93.17^\\circ\\text{C}$).',
  },
  {
    id: 'td-5-9',
    source: 'Bölüm 5, Örnek 5.9 (s. 182–184)',
    problem: 'Tersinir bir ısı pompası bir evi kışın $T_1 = 20^\\circ\\text{C}$ sıcaklığında tutmakta ve yazın soğutmaktadır. Duvarlardan ısı kaçağı $1^\\circ\\text{C}$ fark başına $q = 1800\\text{ kJ/h}$ değerindedir. (a) Kışın dış ortam $0^\\circ\\text{C}$ iken minimum güç girişini bulun. (b) Yazın aynı gücü kullanarak maksimum dış ortam sıcaklığı $T_{\\text{dis}}$ değerini bulun.',
    problemMath: 'T_1 = 293.15\\text{ K}, \\qquad q = 1800\\text{ kJ/(h}\\cdot^\\circ\\text{C)}',
    steps: [
      {
        title: '(a) Şıkkı: Kışın ısı kaybı ve minimum güç',
        explanation: '$\\Delta T = 20^\\circ\\text{C}$ için $Q_1$ değerini hesaplayın, ardından Carnot ısıtma COP değerine bölün.',
        math: 'Q_1 = 1800(20 - 0) = 36000\\text{ kJ/h} = 10\\text{ kW}',
      },
      {
        title: 'Minimum kış gücü $W$ değerini hesapla',
        explanation: '$\\text{ITK}_C = T_1/(T_1 - T_2) = 293.15/20$ bağıntısını kullanın.',
        math: 'W = \\frac{36000 \\times 20}{293.15} = 2456.1\\text{ kJ/h} = 0.6822\\text{ kW}',
      },
      {
        title: '(b) Şıkkı: Yazın maksimum dış ortam sıcaklığı',
        explanation: 'Soğutma modunda $Q_1 = 1800\\Delta T$ ve $\\text{STK}_C = T_1/\\Delta T = Q_1/W$ olur.',
        math: '\\frac{293.15}{\\Delta T} = \\frac{1800\\,\\Delta T}{2456.1} \\implies \\Delta T^2 = 400 \\implies \\Delta T = 20^\\circ\\text{C} \\implies T_{\\text{dis}} = 20 + 20 = 40^\\circ\\text{C}',
      },
    ],
    answerMath: '(a)\\;W_{\\min} = 2456\\text{ kJ/h} = 0.6822\\text{ kW}, \\qquad (b)\\;T_{\\text{dis},\\max} = 40^\\circ\\text{C}',
    note: 'Ders kitabı bir satırda kısaca $1080$ ve $3600$ yanlış basımını içerse de doğru $W = 2456\\text{ kJ/h}$ sonucunu $36000\\text{ kJ/h}$ üzerinden hesaplamaktadır.',
  },
];
