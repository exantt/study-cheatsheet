import type { WorkedExample } from '../../../../../../types/course';

export const systemsPropertiesExamples: WorkedExample[] = [
  {
    id: 'td-1-q3',
    source: 'Bölüm 1, Soru 3 (s. 23)',
    problem: 'Hacmi $2000\\text{ L}$ olan bir tankta $500\\text{ kg}$ akışkan bulunmaktadır. Akışkanın yoğunluğunu ve özgül hacmini hesaplayınız.',
    problemMath: 'V = 2000\\text{ L}, \\qquad m = 500\\text{ kg}, \\qquad \\rho = ?, \\quad v = ?',
    steps: [
      {
        title: 'Hacmi SI birimlerine çevir',
        explanation: 'Yoğunluk ve özgül hacmin standart SI birimlerinde çıkması için hacmi metreküp cinsinden ifade edin.',
        math: 'V = 2000\\text{ L} = 2000 \\times 10^{-3}\\text{ m}^3 = 2\\text{ m}^3',
      },
      {
        title: 'Yoğunluğu hesapla',
        explanation: 'Kütleyi toplam hacme bölün.',
        math: '\\rho = \\frac{m}{V} = \\frac{500\\text{ kg}}{2\\text{ m}^3} = 250\\text{ kg/m}^3',
      },
      {
        title: 'Özgül hacmi hesapla',
        explanation: 'Özgül hacim, yoğunluğun çarpma işlemine göre tersidir.',
        math: 'v = \\frac{1}{\\rho} = \\frac{V}{m} = \\frac{2}{500} = 0.004\\text{ m}^3/\\text{kg}',
      },
    ],
    answerMath: '\\rho = 250\\text{ kg/m}^3, \\qquad v = 0.004\\text{ m}^3/\\text{kg}',
  },
  {
    id: 'td-1-1',
    source: 'Bölüm 1, Örnek 1.1 (s. 12)',
    problem: 'Bir teknik atmosferin ($1\\text{ at}$) kaç $\\text{kPa}$, $\\text{atm}$, $\\text{mmHgS}$, $\\text{mmSS}$ ve $\\text{mSS}$ değerine karşılık geldiğini bulunuz.',
    problemMath: '1\\text{ at} = 1\\text{ kp/cm}^2, \\qquad 1\\text{ kp} = 9.80665\\text{ N}',
    steps: [
      {
        title: 'Teknik atmosferi kilopaskala çevir',
        explanation: '$1\\text{ kp} = 9.80665\\text{ N}$ ve $1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$ eşitliklerini yerine koyun.',
        math: '1\\text{ at} = 1\\,\\frac{\\text{kp}}{\\text{cm}^2} = \\frac{9.80665\\text{ N}}{10^{-4}\\text{ m}^2} = 98066.5\\text{ Pa} = 98.0665\\text{ kPa}',
      },
      {
        title: 'Standart atmosfere çevir',
        explanation: '$1\\text{ atm} = 101.325\\text{ kPa}$ dönüşümünü kullanın.',
        math: '1\\text{ at} = \\frac{98.0665\\text{ kPa}}{101.325\\text{ kPa/atm}} = 0.967841\\text{ atm}',
      },
      {
        title: 'Cıva sütunu yüksekliğine çevir',
        explanation: '$1\\text{ atm} = 760\\text{ mmHgS}$ (milimetre cıva sütunu) eşitliğini kullanın.',
        math: '1\\text{ at} = 0.967841 \\times 760\\text{ mmHgS} = 735.559\\text{ mmHgS}',
      },
      {
        title: 'Su sütunu yüksekliğine çevir',
        explanation: '$1\\text{ mmSS} = 9.80665\\text{ Pa}$ ($\\rho = 1000\\text{ kg/m}^3$, $g = 9.80665\\text{ m/s}^2$) eşitliğini kullanın.',
        math: '1\\text{ at} = \\frac{98066.5}{9.80665} = 10^4\\text{ mmSS} = 10\\text{ mSS}',
      },
    ],
    answerMath: '1\\text{ at} = 98.0665\\text{ kPa} = 0.967841\\text{ atm} = 735.559\\text{ mmHgS} = 10^4\\text{ mmSS} = 10\\text{ mSS}',
    note: 'Basılı ders kitabında ara adımlarda küçük kesir dizgi hataları bulunmakta olup yukarıdaki son dönüştürülmüş değerler kesindir.',
  },
];

export const pressureEquilibriumExamples: WorkedExample[] = [
  {
    id: 'td-1-2',
    source: 'Bölüm 1, Örnek 1.2 (s. 12–13)',
    problem: 'Bir buhar kazanının üzerindeki manometre $10\\text{ atu}$ (efektif teknik atmosfer) göstermektedir. Atmosfer basıncı $1\\text{ at}$ olduğuna göre, kazan içindeki mutlak basıncı hem mühendislik hem de SI birimlerinde hesaplayınız.',
    problemMath: 'P_{\\text{ef}} = 10\\text{ atu}, \\qquad P_{\\text{atm}} = 1\\text{ at}',
    steps: [
      {
        title: 'Mutlak basıncı mühendislik birimlerinde hesapla',
        explanation: 'Mutlak basıncı $\\text{ata}$ (mutlak $\\text{kp/cm}^2$) cinsinden elde etmek için gösterge basıncına atmosfer basıncını ekleyin.',
        math: 'P_m = P_{\\text{ef}} + P_{\\text{atm}} = 10 + 1 = 11\\text{ ata}\\;\\left(\\frac{\\text{kp}}{\\text{cm}^2}\\right)',
      },
      {
        title: 'Kilopaskal ve bar birimlerine çevir',
        explanation: '$1\\text{ at} = 98.0665\\text{ kPa}$ ile çarpın ve $\\text{bar}$ için $100$\'e bölün.',
        math: 'P_m = 11 \\times 98.0665 = 1078.7315\\text{ kPa} = 10.7873\\text{ bar}',
      },
    ],
    answerMath: 'P_m = 11\\text{ ata} = 1078.73\\text{ kPa} \\approx 10.79\\text{ bar}',
    note: 'Ders kitabı yanlışlıkla bir basamak atlayarak $1078.715\\text{ kPa}$ ($10.78715\\text{ bar}$) basmıştır; kesin çarpım $1078.7315\\text{ kPa}$ verir.',
  },
  {
    id: 'td-1-3',
    source: 'Bölüm 1, Örnek 1.3 (s. 13)',
    problem: 'Havası boşaltılmış bir gaz tüpüne bağlı vakummetre $90\\text{ kPa}$ göstermektedir. Atmosfer basıncı $100\\text{ kPa}$ ise tüp içindeki mutlak basıncı hesaplayınız.',
    problemMath: 'P_v = -P_{\\text{ef}} = 90\\text{ kPa}, \\qquad P_{\\text{atm}} = 100\\text{ kPa}',
    steps: [
      {
        title: 'Vakum basıncı bağıntısını uygula',
        explanation: 'Vakum değerleri basıncın atmosfer basıncının ne kadar altında olduğunu ölçer; bu nedenle $P_v$ değerini $P_{\\text{atm}}$\'den çıkarın.',
        math: 'P_m = P_{\\text{atm}} + P_{\\text{ef}} = P_{\\text{atm}} - P_v = 100 - 90 = 10\\text{ kPa}',
      },
    ],
    answerMath: 'P_m = 10\\text{ kPa}',
  },
  {
    id: 'td-1-4',
    source: 'Bölüm 1, Örnek 1.4 (s. 13–14)',
    problem: 'Bir gaz tankına su dolu bir U-tüp manometre bağlanmıştır ve açık uçtaki su sütunu tank tarafına göre $h = 50\\text{ cm}$ daha yükselmiştir. (a) Gazın mutlak basıncını bulunuz. (b) Su yerine cıva kullanılsaydı sütun yükseklik farkı ne olurdu? $P_{\\text{atm}} = 100\\text{ kPa}$, $\\rho_{\\text{w}} = 1000\\text{ kg/m}^3$, $\\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3$ ve $g = 10\\text{ m/s}^2$ alınız.',
    problemMath: 'h = 0.5\\text{ m}, \\qquad P_{\\text{atm}} = 100\\text{ kPa}, \\qquad g = 10\\text{ m/s}^2',
    steps: [
      {
        title: 'Hidrostatik efektif basıncı ve mutlak basıncı bul',
        explanation: 'Açık uçtaki sütun daha yüksek olduğu için tank basıncı atmosfer basıncını $\\rho g h$ kadar aşar.',
        math: 'P_{\\text{ef}} = \\rho_{\\text{w}} g h = 1000 \\times 10 \\times 0.5 = 5000\\text{ Pa} = 5\\text{ kPa}',
      },
      {
        title: 'Atmosfer basıncını ekle',
        explanation: 'Mutlak gaz basıncını bulmak için gösterge basıncı ile atmosfer basıncını toplayın.',
        math: 'P_g = P_{\\text{atm}} + P_{\\text{ef}} = 100 + 5 = 105\\text{ kPa}',
      },
      {
        title: 'Eşdeğer cıva sütunu yüksekliğini hesapla',
        explanation: 'Aynı efektif basıncı ($P_{\\text{ef}} = 5000\\text{ Pa}$) koruyarak $h_{\\text{Hg}}$ için çözün.',
        math: 'h_{\\text{Hg}} = \\frac{P_{\\text{ef}}}{\\rho_{\\text{Hg}} g} = \\frac{5000}{13600 \\times 10} = 0.03676\\text{ m} \\approx 3.68\\text{ cm}',
      },
    ],
    answerMath: 'P_g = 105\\text{ kPa}, \\qquad h_{\\text{Hg}} = 3.68\\text{ cm}\\;(0.0368\\text{ m})',
    note: 'Soru metninde cıva yoğunluğu yanlışlıkla $3600\\text{ kg/m}^3$ basılmıştır; çözüm ise doğru şekilde $13600\\text{ kg/m}^3$ kullanır ve $0.03676\\text{ m}$ değerini $3.67\\text{ cm}$\'ye keser.',
  },
  {
    id: 'td-1-5',
    source: 'Bölüm 1, Örnek 1.5 (s. 15–16)',
    problem: 'Düşey ve sürtünmesiz bir piston-silindir düzeneğinde piston ve ağırlıkların toplam kütlesi $60\\text{ kg}$, piston alanı $0.04\\text{ m}^2$, atmosfer basıncı $100\\text{ kPa}$ ve $g = 10\\text{ m/s}^2$\'dir. İçerideki gazın mutlak basıncını bulunuz.',
    problemMath: 'm = 60\\text{ kg}, \\qquad A_p = 0.04\\text{ m}^2, \\qquad P_{\\text{atm}} = 100\\text{ kPa}',
    steps: [
      {
        title: 'Piston ağırlığından kaynaklanan basıncı hesapla',
        explanation: 'Ağırlık kuvvetini ($F_p = mg$) piston kesit alanına bölün.',
        math: 'P_p = \\frac{m g}{A_p} = \\frac{60 \\times 10}{0.04} = 15000\\text{ Pa} = 15\\text{ kPa}',
      },
      {
        title: 'Düşey kuvvet dengesini yaz',
        explanation: 'Gaz basıncı hem atmosfer basıncını hem de piston ağırlığını dengeler.',
        math: 'P = P_p + P_{\\text{atm}} = 15 + 100 = 115\\text{ kPa}',
      },
    ],
    answerMath: 'P = 115\\text{ kPa}',
  },
  {
    id: 'td-1-6',
    source: 'Bölüm 1, Örnek 1.6 (s. 16)',
    problem: 'Düşey ve sürtünmesiz bir piston-silindir düzeneğinde piston ve ağırlıkların toplam kütlesi $40\\text{ kg}$, piston alanı $0.05\\text{ m}^2$\'dir. $P_{\\text{atm}} = 100\\text{ kPa}$ ve $g = 10\\text{ m/s}^2$ verildiğine göre silindir içindeki mutlak gaz basıncını bulunuz.',
    problemMath: 'm = 40\\text{ kg}, \\qquad A_p = 0.05\\text{ m}^2, \\qquad P_{\\text{atm}} = 100\\text{ kPa}',
    steps: [
      {
        title: 'Piston ağırlık basıncını hesapla',
        explanation: '$P_p = mg/A_p$ bağıntısını uygulayın ve paskalı kilopaskala çevirin.',
        math: 'P_p = \\frac{40 \\times 10}{0.05} = 8000\\text{ Pa} = 8\\text{ kPa}',
      },
      {
        title: 'Atmosfer basıncını ekle',
        explanation: 'Mekanik dengeden piston ve atmosfer basınçlarını toplayın.',
        math: 'P = P_p + P_{\\text{atm}} = 8 + 100 = 108\\text{ kPa}',
      },
    ],
    answerMath: 'P = 108\\text{ kPa}',
  },
  {
    id: 'td-1-7',
    source: 'Bölüm 1, Örnek 1.6 (tekrar) (s. 18)',
    problem: 'Düşey bir piston-silindir içindeki gazın başlangıç hacmi $0.1\\text{ m}^3$ ve piston alanı $0.1\\text{ m}^2$\'dir. Başlangıçta doğrusal bir yay ($k = 10\\times 10^3\\text{ N/m}$) pistona sıfır kuvvetle temas etmektedir. Gaz hacmi $0.2\\text{ m}^3$\'e ulaşana kadar ısı veriliyor. $m = 20\\text{ kg}$, $g = 9.81\\text{ m/s}^2$ ve $P_{\\text{atm}} = 100\\text{ kPa}$ verildiğine göre başlangıç ve son gaz basınçlarını bulunuz.',
    problemMath: 'V_1 = 0.1\\text{ m}^3, \\quad V_2 = 0.2\\text{ m}^3, \\quad A_p = 0.1\\text{ m}^2, \\quad k = 10^4\\text{ N/m}',
    steps: [
      {
        title: 'Başlangıç basıncını bul',
        explanation: '1. halde yay kuvvet uygulamaz ($P_{y1} = 0$), bu nedenle gaza yalnızca atmosfer ve piston ağırlığı etki eder.',
        math: 'P_p = \\frac{m g}{A_p} = \\frac{20 \\times 9.81}{0.1} = 1962\\text{ Pa} \\approx 1.96\\text{ kPa}',
      },
      {
        title: 'Başlangıç basınç bileşenlerini topla',
        explanation: 'Atmosfer basıncı ile piston basıncını toplayın.',
        math: 'P_1 = P_{\\text{atm}} + P_p + P_{y1} = 100 + 1.96 + 0 = 101.96\\text{ kPa}',
      },
      {
        title: 'Yay basıncı artışını hesapla',
        explanation: 'Piston yer değiştirmesi $x = (V_2 - V_1)/A_p$ olup yay basıncını $P_{y2} = k(V_2 - V_1)/A_p^2$ olarak verir.',
        math: 'P_{y2} = 10 \\times 10^3 \\cdot \\frac{0.2 - 0.1}{0.1^2} \\times 10^{-3} = 100\\text{ kPa}',
      },
      {
        title: 'Son gaz basıncını bul',
        explanation: 'Yay basıncı katkısını başlangıç basıncına ekleyin.',
        math: 'P_2 = P_1 + P_{y2} = 101.96 + 100 = 201.96\\text{ kPa}',
      },
    ],
    answerMath: 'P_1 = 101.96\\text{ kPa}, \\qquad P_2 = 201.96\\text{ kPa}',
    note: 'Ders kitabı taramasında bu soru yanlışlıkla ikinci bir Örnek 1.6 olarak numaralandırılmıştır (yuvarlanmamış değerler $101.962\\text{ kPa}$ ve $201.962\\text{ kPa}$\'dır).',
  },
];

export const temperatureZerothLawExamples: WorkedExample[] = [
  {
    id: 'td-1-q13',
    source: 'Bölüm 1, Soru 13 (s. 26)',
    problem: 'Aşağıdaki sıcaklıkların her birini diğer üç standart sıcaklık ölçeğine (Celsius, Kelvin, Fahrenheit ve Rankine) çeviriniz: (a) $60^\\circ\\text{C}$, (b) $40^\\circ\\text{F}$ ve (c) $600\\text{ K}$.',
    problemMath: 'T_a = 60^\\circ\\text{C}, \\qquad T_b = 40^\\circ\\text{F}, \\qquad T_c = 600\\text{ K}',
    steps: [
      {
        title: 'Şık (a): $60^\\circ\\text{C}$ değerini çevir',
        explanation: '$T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$, $T(^\\circ\\text{F}) = \\frac{9}{5}T(^\\circ\\text{C}) + 32$ ve $T(^\\circ\\text{R}) = T(^\\circ\\text{F}) + 459.67$ bağıntılarını kullanın.',
        math: 'T = 60 + 273.15 = 333.15\\text{ K}, \\quad \\frac{9}{5}(60) + 32 = 140^\\circ\\text{F}, \\quad 140 + 459.67 = 599.67^\\circ\\text{R}',
      },
      {
        title: 'Şık (b): $40^\\circ\\text{F}$ değerini çevir',
        explanation: 'Önce Celsius\'a çevirin, ardından mutlak ölçekler olan Kelvin ve Rankine\'e geçin.',
        math: 'T = \\frac{5}{9}(40 - 32) = 4.44^\\circ\\text{C}, \\quad 4.44 + 273.15 = 277.59\\text{ K}, \\quad 40 + 459.67 = 499.67^\\circ\\text{R}',
      },
      {
        title: 'Şık (c): $600\\text{ K}$ değerini çevir',
        explanation: 'Celsius için $273.15$ çıkarın, Rankine için Kelvin\'i $1.8$ ile çarpın ve Fahrenheit için $459.67$ çıkarın.',
        math: 'T = 600 - 273.15 = 326.85^\\circ\\text{C}, \\quad 1.8 \\times 600 = 1080^\\circ\\text{R}, \\quad 1080 - 459.67 = 620.33^\\circ\\text{F}',
      },
    ],
    answerMath: '(a)\\;333.15\\text{ K},\\;140^\\circ\\text{F},\\;599.67^\\circ\\text{R} \\quad (b)\\;4.44^\\circ\\text{C},\\;277.59\\text{ K},\\;499.67^\\circ\\text{R} \\quad (c)\\;326.85^\\circ\\text{C},\\;620.33^\\circ\\text{F},\\;1080^\\circ\\text{R}',
    note: 'Basılı cevaplar, Denklem 1.19\'da gösterilen yuvarlanmış $+460$ yerine tam Rankine kayması olan $459.67$ değerini kullanmaktadır.',
  },
];
