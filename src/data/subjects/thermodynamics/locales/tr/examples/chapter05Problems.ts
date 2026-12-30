import type { WorkedExample } from '../../../../../../types/course';

export const ch5ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-5-p1',
    source: 'Bölüm 5, Soru 1 (s. 184)',
    problem: '$25^\\circ\\text{C}$ sıcaklığındaki bir odaya yerleştirilen buzdolabı, soğutulan hacmi $2^\\circ\\text{C}$ sıcaklığında tutmaktadır. Üretici, soğutma tesir katsayısının $\\text{STK} = 13.5$ olduğunu iddia etmektedir. Bu buzdolabı termodinamik açıdan mümkün müdür?',
    problemMath: 'T_H = 25^\\circ\\text{C} = 298.15\\text{ K}, \\quad T_L = 2^\\circ\\text{C} = 275.15\\text{ K}, \\quad \\text{STK}_{\\text{iddia}} = 13.5',
    steps: [
      {
        title: 'Kaynak sıcaklıklarını Kelvin cinsine çevir',
        explanation: 'Carnot performans formüllerinde her zaman mutlak sıcaklıkları kullanın.',
        math: 'T_H = 25 + 273.15 = 298.15\\text{ K}, \\qquad T_L = 2 + 273.15 = 275.15\\text{ K}',
      },
      {
        title: 'Maksimum tersinir (Carnot) soğutma tesir katsayısını hesapla',
        explanation: 'Aynı iki kaynak arasında $\\text{STK}_C = T_L / (T_H - T_L)$ bağıntısını uygulayın.',
        math: '\\text{STK}_C = \\frac{275.15}{298.15 - 275.15} = \\frac{275.15}{23} = 11.963 \\approx 11.96',
      },
      {
        title: 'İddia edilen STK değerini Carnot sınırı ile karşılaştır',
        explanation: 'Hiçbir buzdolabı aynı ısıl kaynaklar arasında çalışan tersinir STK değerini aşamaz.',
        math: '\\text{STK}_{\\text{iddia}} = 13.5 > \\text{STK}_C = 11.96 \\implies \\text{Imkansiz}',
      },
    ],
    answerMath: '\\text{Imkansiz}\\;(\\text{STK}_C = 11.96 < 13.5)',
    note: 'Bu iddia Termodinamiğin İkinci Kanunu\'na (Clausius/Carnot sınırı) aykırıdır.',
  },
  {
    id: 'td-5-p2',
    source: 'Bölüm 5, Soru 2 (s. 184)',
    problem: 'Dış ortam sıcaklığı $-5^\\circ\\text{C}$ iken bir ısı pompası bir evi $24^\\circ\\text{C}$ sıcaklığında tutmaktadır. Ev $140{,}000\\text{ kJ/h}$ hızla ısı kaybediyorsa gereken minimum güç girişini ($W_{\\min}$, $\\text{kJ/h}$ ve $\\text{kW}$ cinsinden) bulun.',
    problemMath: 'T_H = 24^\\circ\\text{C}, \\quad T_L = -5^\\circ\\text{C}, \\quad \\dot{Q}_H = 140{,}000\\text{ kJ/h}',
    steps: [
      {
        title: 'Kaynak sıcaklıklarını Kelvin cinsine çevir',
        explanation: 'Her iki mutlak sıcaklığı ve sıcaklık farkını ($\\Delta T$) bulun.',
        math: 'T_H = 24 + 273.15 = 297.15\\text{ K}, \\quad T_L = -5 + 273.15 = 268.15\\text{ K}, \\quad T_H - T_L = 29\\text{ K}',
      },
      {
        title: 'Carnot ısıtma tesir katsayısını hesapla',
        explanation: 'Minimum güç, $\\text{ITK}_C = T_H / (T_H - T_L)$ değerine sahip tersinir (Carnot) bir ısı pompasına karşılık gelir.',
        math: '\\text{ITK}_C = \\frac{297.15}{29} = 10.2466 \\approx 10.25',
      },
      {
        title: 'Minimum gücü $\\text{kJ/h}$ ve $\\text{kW}$ cinsinden çöz',
        explanation: 'Ara yuvarlama yapmadan $\\dot{W}_{\\min} = \\dot{Q}_H / \\text{ITK}_C$ bağıntısını kullanın, ardından $3600\\text{ s/h}$ değerine bölün.',
        math: '\\dot{W}_{\\min} = 140{,}000 \\times \\frac{29}{297.15} = 13{,}663.1\\text{ kJ/h} = \\frac{13{,}663.1}{3600} = 3.80\\text{ kW}',
      },
    ],
    answerMath: 'W_{\\min} = 13{,}663.1\\text{ kJ/h} = 3.80\\text{ kW}',
  },
  {
    id: 'td-5-p3',
    source: 'Bölüm 5, Soru 3 (s. 184)',
    problem: 'Bir benzin motoru $800^\\circ\\text{C}$ ve $20^\\circ\\text{C}$ kaynakları arasında çalışmaktadır. Motorun $Q_H = 250\\text{ kJ}$ ısı aldığı ve $W = 200\\text{ kJ}$ iş ürettiği iddia edilmektedir. (a) İddia edilen ısıl verimi ($\\eta$) bulun. (b) Böyle bir motorun mümkün olup olmadığını belirleyin.',
    problemMath: 'T_H = 800^\\circ\\text{C}, \\quad T_L = 20^\\circ\\text{C}, \\quad Q_H = 250\\text{ kJ}, \\quad W = 200\\text{ kJ}',
    steps: [
      {
        title: '(a) Şıkkı: İddia edilen ısıl verimi hesapla',
        explanation: '$\\eta = W / Q_H$ tanımını uygulayın.',
        math: '\\eta = \\frac{W}{Q_H} = \\frac{200}{250} = 0.80 = 80\\%',
      },
      {
        title: 'Kaynak sıcaklıklarını Kelvin cinsine çevir',
        explanation: 'Carnot üst sınırı için mutlak sıcaklıkları hazırlayın.',
        math: 'T_H = 800 + 273.15 = 1073.15\\text{ K}, \\qquad T_L = 20 + 273.15 = 293.15\\text{ K}',
      },
      {
        title: '(b) Şıkkı: Carnot verimini hesapla ve karşılaştır',
        explanation: '$\\eta_C = 1 - T_L / T_H$ değerini bulun ve iddia edilen $80\\%$ ile karşılaştırın.',
        math: '\\eta_C = 1 - \\frac{293.15}{1073.15} = 0.7268 = 72.68\\% < 80\\% \\implies \\text{Imkansiz}',
      },
    ],
    answerMath: '(a)\\;\\eta = 80\\%, \\qquad (b)\\;\\text{Imkansiz}\\;(\\eta_C = 72.68\\% < 80\\%)',
  },
  {
    id: 'td-5-p4',
    source: 'Bölüm 5, Soru 4 (s. 185)',
    problem: 'Bir Carnot ısı makinesi yüksek sıcaklıklı kaynaktan $620\\text{ kJ}$ ısı çekmekte ve $20^\\circ\\text{C}$ sıcaklığındaki soğuk kaynağa $270\\text{ kJ}$ ısı atmaktadır. (a) Carnot verimini ($\\eta_C$) ve (b) sıcak kaynak sıcaklığını ($T_H$, $\\text{K}$ ve $^\\circ\\text{C}$ cinsinden) bulun.',
    problemMath: 'Q_H = 620\\text{ kJ}, \\qquad Q_L = 270\\text{ kJ}, \\qquad T_L = 20^\\circ\\text{C} = 293.15\\text{ K}',
    steps: [
      {
        title: '(a) Şıkkı: Carnot ısıl verimini bul',
        explanation: '$\\eta_C = 1 - Q_L / Q_H$ bağıntısını kullanın (eşdeğer olarak $W_C = 620 - 270 = 350\\text{ kJ}$ ve $\\eta_C = 350/620$).',
        math: '\\eta_C = 1 - \\frac{270}{620} = \\frac{350}{620} = 0.5645 = 56.45\\%',
      },
      {
        title: '(b) Şıkkı: Sıcak kaynak sıcaklığı $T_H$ değerini hesapla',
        explanation: 'Tersinir bir Carnot makinesi için $T_H / T_L = Q_H / Q_L$ geçerlidir. $T_L = 293.15\\text{ K}$ değerini yerine koyun.',
        math: 'T_H = T_L \\frac{Q_H}{Q_L} = 293.15 \\times \\frac{620}{270} = 673.16\\text{ K}',
      },
      {
        title: '$T_H$ değerini Celsius cinsine çevir',
        explanation: 'Sonucu $^\\circ\\text{C}$ cinsinden ifade etmek için $273.15$ çıkarın.',
        math: 'T_H = 673.16 - 273.15 = 400.01^\\circ\\text{C} \\approx 400^\\circ\\text{C}',
      },
    ],
    answerMath: '(a)\\;\\eta_C = 56.45\\%, \\qquad (b)\\;T_H = 673.16\\text{ K}\\;(400.01^\\circ\\text{C})',
  },
  {
    id: 'td-5-p5',
    source: 'Bölüm 5, Soru 5 (s. 185)',
    problem: 'Bir Carnot ısı pompası $T_H = 50^\\circ\\text{C}$ ve $T_L = -10^\\circ\\text{C}$ arasında çalışmakta ve $W_C = 1000\\text{ kJ}$ iş girişi almaktadır. Isıtma tesir katsayısını ($\\text{ITK}_C$) ve verilen ısıyı ($Q_H$) bulun.',
    problemMath: 'T_H = 50^\\circ\\text{C}, \\qquad T_L = -10^\\circ\\text{C}, \\qquad W_C = 1000\\text{ kJ}',
    steps: [
      {
        title: 'Kaynak sıcaklıklarını Kelvin cinsine çevir',
        explanation: '$T_H$, $T_L$ ve sıcaklık farkını hesaplayın.',
        math: 'T_H = 50 + 273.15 = 323.15\\text{ K}, \\quad T_L = -10 + 273.15 = 263.15\\text{ K}, \\quad T_H - T_L = 60\\text{ K}',
      },
      {
        title: 'Carnot ısıtma tesir katsayısını hesapla',
        explanation: '$\\text{ITK}_C = T_H / (T_H - T_L)$ bağıntısını uygulayın.',
        math: '\\text{ITK}_C = \\frac{323.15}{60} = 5.3858 \\approx 5.39',
      },
      {
        title: 'Verilen ısı $Q_H$ değerini belirle',
        explanation: 'Yuvarlanmamış $\\text{ITK}_C$ değerini $W_C$ iş girişi ile çarpın.',
        math: 'Q_H = \\text{ITK}_C \\cdot W_C = \\frac{323.15}{60} \\times 1000 = 5385.8\\text{ kJ} \\approx 5386\\text{ kJ}',
      },
    ],
    answerMath: '\\text{ITK}_C = 5.39, \\qquad Q_H = 5385.8\\text{ kJ}',
    note: 'Bölüm 5, Örnek 5.4 ile aynı çalışma parametreleri; yuvarlanmış $\\text{ITK}_C = 5.39$ kullanıldığında $Q_H = 5390\\text{ kJ}$ elde edilir.',
  },
  {
    id: 'td-5-p6',
    source: 'Bölüm 5, Soru 6 (s. 185)',
    problem: 'Soru 5\'teki aynı Carnot cihazı ($T_H = 50^\\circ\\text{C}$, $T_L = -10^\\circ\\text{C}$, $W_C = 1000\\text{ kJ}$) soğutma makinesi olarak çalıştırılmaktadır. Soğutma tesir katsayısını ($\\text{STK}_C$) ve çekilen ısıyı ($Q_L$) bulun ve $\\text{ITK}_C - \\text{STK}_C = 1$ eşitliğini doğrulayın.',
    problemMath: 'T_H = 323.15\\text{ K}, \\qquad T_L = 263.15\\text{ K}, \\qquad W_C = 1000\\text{ kJ}',
    steps: [
      {
        title: 'Carnot soğutma tesir katsayısını hesapla',
        explanation: '$T_H - T_L = 60\\text{ K}$ ile $\\text{STK}_C = T_L / (T_H - T_L)$ bağıntısını uygulayın.',
        math: '\\text{STK}_C = \\frac{263.15}{60} = 4.3858 \\approx 4.39',
      },
      {
        title: 'Çekilen ısı $Q_L$ değerini belirle',
        explanation: '$Q_L = \\text{STK}_C \\cdot W_C$ bağıntısını kullanın ($Q_L = Q_H - W_C$ ile de tutarlıdır).',
        math: 'Q_L = \\text{STK}_C \\cdot W_C = \\frac{263.15}{60} \\times 1000 = 4385.8\\text{ kJ} \\approx 4386\\text{ kJ}',
      },
      {
        title: 'Evrensel tesir katsayısı özdeşliğini doğrula',
        explanation: 'Soru 5\'te bulunan $\\text{ITK}_C$ değerinden $\\text{STK}_C$ değerini çıkarın.',
        math: '\\text{ITK}_C - \\text{STK}_C = \\frac{323.15}{60} - \\frac{263.15}{60} = \\frac{60}{60} = 1',
      },
    ],
    answerMath: '\\text{STK}_C = 4.39, \\qquad Q_L = 4385.8\\text{ kJ}, \\qquad \\text{ITK}_C - \\text{STK}_C = 1',
  },
  {
    id: 'td-5-p7',
    source: 'Bölüm 5, Soru 7 (s. 185)',
    problem: 'Bir mucit, $T_H = 800^\\circ\\text{C}$ ve $T_L = 25^\\circ\\text{C}$ arasında çalışan ve ısıl verimi $80\\%$ olan bir ısı makinesi geliştirdiğini iddia etmektedir. Bu iddianın termodinamik açıdan mümkün olup olmadığını gösterin.',
    problemMath: 'T_H = 800^\\circ\\text{C}, \\qquad T_L = 25^\\circ\\text{C}, \\qquad \\eta_{\\text{iddia}} = 80\\%',
    steps: [
      {
        title: 'Kaynak sıcaklıklarını Kelvin cinsine çevir',
        explanation: 'Her iki sıcaklığı mutlak Kelvin ölçeğinde ifade edin.',
        math: 'T_H = 800 + 273.15 = 1073.15\\text{ K}, \\qquad T_L = 25 + 273.15 = 298.15\\text{ K}',
      },
      {
        title: 'Tersinir (Carnot) üst sınırını hesapla',
        explanation: 'Verilen kaynaklar için $\\eta_C = 1 - T_L / T_H$ bağıntısını uygulayın.',
        math: '\\eta_C = 1 - \\frac{298.15}{1073.15} = 0.7222 = 72.22\\%',
      },
      {
        title: 'Carnot ilkesi ile yapılabilirliği değerlendir',
        explanation: 'İddia edilen verim, aynı kaynaklar arasındaki herhangi bir tersinir makinenin maksimum verimini aşmaktadır.',
        math: '\\eta_{\\text{iddia}} = 80\\% > \\eta_C = 72.22\\% \\implies \\text{Imkansiz}',
      },
    ],
    answerMath: '\\text{Imkansiz}\\;(\\eta_C = 72.22\\% < 80\\%)',
    note: 'Soru 3 ile karşılaştırın: soğuk kaynak sıcaklığını $20^\\circ\\text{C}$\'den $25^\\circ\\text{C}$\'ye çıkarmak maksimum verimi $72.68\\%$\'den $72.22\\%$\'ye düşürür.',
  },
];
