import type { Topic } from '../../../../../../types/course';
import {
  pressureEquilibriumExamples,
  systemsPropertiesExamples,
  temperatureZerothLawExamples,
} from '../examples/chapter01';
import { ch1ProblemsExamples } from '../examples/chapter01Problems';

export const ch1Topics: Topic[] = [
  {
    id: 'thermo-systems-properties',
    branchId: 'thermo-ch1',
    title: 'Sistemler, Özellikler ve Birimler',
    titleEn: 'Systems, Properties & Units',
    totalLectureExamples: systemsPropertiesExamples.length,
    generalFormLatex: 'v = \\frac{V}{m} = \\frac{1}{\\rho}, \\qquad \\oint dB = 0',
    previewExampleLatex: '1\\text{ at} = 98.0665\\text{ kPa}',
    shortHint: 'Kapalı ve açık sistemler, yeğin/yaygın özellikler, sözde denge, SI birimleri',
    algorithm: [
      '**Sistem sınırını** çizin: **kapalı sistem** (sabit kütle) için sürekli çizgi, **açık sistem** (kütle sınırı geçer) için kesikli kontrol yüzeyi.',
      'Her büyüklüğü **yeğin** (kütleden bağımsız; $v, u, h, s$ gibi küçük harfler ve $P, T$) veya **yaygın** (kütleyle orantılı; $V, U, H, S$ gibi büyük harfler) olarak sınıflandırın.',
      '**Hal fonksiyonları** ($dB$, tam diferansiyel, $\\oint dB = 0$) ile **yol fonksiyonlarını** ($\\delta Q, \\delta W$, hal değişimi yoluna bağlı) ayırt edin.',
      'Formüllerde yerine koymadan önce her veriyi tutarlı **SI birimlerine** ($\\text{kg}, \\text{m}, \\text{s}, \\text{N}, \\text{kPa}, \\text{kJ}$) çevirin.',
    ],
    theory: [
      {
        heading: 'Termodinamik Sistemler ve Sınırlar',
        body: 'Klasik termodinamik **makroskopik** bir bakış açısı benimser: tek tek molekülleri izlemek yerine seçilen bir madde veya uzay bölgesini çevreler ve basınç, hacim, sıcaklık gibi yığın özellikleri ölçeriz.\n\nDoğru sınırı seçmek her termodinamik probleminin her zaman 1. adımıdır, çünkü enerji ve kütle geçişleri yalnızca o sınırı geçtikleri yerde hesaba katılır.',
        table: {
          headers: ['Sistem Türü', 'Kütle Geçişi?', 'Enerji (Isı / İş)?', 'Sınır Gösterimi'],
          rows: [
            ['**Kapalı sistem** (*kontrol kütlesi*)', 'Hayır', 'Evet ($Q$ ve $W$)', 'Sürekli çizgi'],
            ['**Açık sistem** (*kontrol hacmi*)', 'Evet ($\\dot{m}$)', 'Evet ($\\dot{Q}$ ve $\\dot{W}$)', 'Kesikli kontrol yüzeyi'],
            ['**Adyabatik sistem**', 'Türüne bağlı', 'Yalnızca iş ($Q = 0$)', 'Yalıtılmış duvar'],
            ['**İzole sistem**', 'Hayır', 'Hayır ($Q = 0, W = 0$)', 'Çevreden tamamen yalıtılmış'],
          ],
        },
      },
      {
        heading: 'Yeğin ve Yaygın Özellikler, Hal ve Hal Değişimi',
        body: '**Özellik**, belirli bir halde kesin bir değere sahip olan herhangi bir makroskopik sistem karakteristiğidir. Homojen bir hava tankını ikiye bölerseniz sıcaklık $T$ ve basınç $P$ aynı kalır (**yeğin**), kütle $m$ ve hacim $V$ ise yarıya düşer (**yaygın**). Herhangi bir yaygın özelliği kütleye bölmek **özgül özellik** (her zaman yeğin) verir.',
        formula: 'v = \\frac{V}{m}\\;[\\text{m}^3/\\text{kg}], \\qquad \\rho = \\frac{m}{V}\\;[\\text{kg/m}^3], \\qquad \\bar{v} = M v\\;[\\text{m}^3/\\text{kmol}]',
        bullets: [
          '**Hal ve Tam Diferansiyel:** Her özellik kapalı bir çevrim boyunca $\\int_1^2 dB = B_2 - B_1$ ve $\\oint dB = 0$ eşitliklerini sağlar.',
          '**Sözde denge (quasi-equilibrium) hal değişimi:** Sistem her an dengeden yalnızca sonsuz küçük ölçüde ayrılır; böylece ara haller iyi tanımlıdır (**sürekli çizgi** ile çizilir).',
          '**Dengesiz hal değişimi:** Hızlı veya sonlu sıçramalar (örn. bir pistondaki pimin çekilmesi) ara halleri tanımsız bırakır (**kesikli çizgi** ile çizilir).',
        ],
      },
      {
        heading: 'Birim Sistemleri ve Pratik Dönüşümler',
        body: 'Bu derste **SI birimleri** ($1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2$, $1\\text{ Pa} = 1\\text{ N/m}^2$) kullanılır; ancak eski mühendislik tabloları ve manometrelerde teknik metrik birim olan **kilopond** ($\\text{kp}$) ve teknik atmosfer ($\\text{at} = \\text{kp/cm}^2$) da yer alır.',
        formula: '1\\text{ kp} = 9.80665\\text{ N}, \\qquad 1\\text{ bar} = 100\\text{ kPa}, \\qquad 1\\text{ atm} = 101.325\\text{ kPa}',
        callout: {
          kind: 'tip',
          text: 'Litreleri her zaman derhal metreküpe çevirin: $1\\text{ L} = 10^{-3}\\text{ m}^3$ ve $1000\\text{ L} = 1\\text{ m}^3$. $1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ}$ eşitliği birçok $1000$ katı hatasını önler.',
        },
      },
    ],
    examples: systemsPropertiesExamples,
  },
  {
    id: 'thermo-pressure-equilibrium',
    branchId: 'thermo-ch1',
    title: 'Basınç ve Mekanik Denge',
    titleEn: 'Pressure & Mechanical Equilibrium',
    totalLectureExamples: pressureEquilibriumExamples.length,
    generalFormLatex: 'P = P_{\\text{atm}} + \\frac{m g}{A_p} + k\\,\\frac{V - V_1}{A_p^2}',
    previewExampleLatex: 'P = P_{\\text{atm}} + P_{\\text{ef}}',
    shortHint: 'Mutlak ve efektif/vakum basıncı, U-tüp manometreler, pistonlar ve doğrusal yaylar',
    algorithm: [
      'Herhangi bir termodinamik yasa veya özellik tablosunu kullanmadan önce tüm **efektif** ($P_{\\text{ef}}$ / $\\text{atu}$) veya **vakum** ($P_v$) okumalarını **mutlak basınca** çevirin.',
      '**Hidrostatik sütunlar** (manometreler) için $\\Delta P = \\rho g \\Delta z$ değerini $\\text{Pa}$ cinsinden hesaplayın ve $\\text{kPa}$ için $1000$\'e bölün.',
      '**Piston-silindir düzenekleri** için pistonun serbest cisim diyagramını çizin ve yukarı/aşağı kuvvetleri piston alanı $A_p$\'ye bölerek dengeleyin.',
      '$k$ rijitliğine sahip bir **doğrusal yay** $x = (V_2 - V_1)/A_p$ kadar sıkışıyorsa $P_y = k(V_2 - V_1)/A_p^2$ yay basıncı terimini ekleyin.',
    ],
    theory: [
      {
        heading: 'Mutlak, Efektif (Gösterge) ve Vakum Basıncı',
        body: 'Basınç, birim alana etki eden normal kuvvettir ($P = F_n/A$). Gerçek hayattaki manometrelerin çoğu açık havada sıfır gösterir; yani gerçek sıfır basıncına (**mutlak vakum**) göre değil yerel atmosfere göre **efektif (gösterge) basıncı** raporlar.\n\nTermodinamik tablolar ve ideal gaz yasası **her zaman mutlak basınç** gerektirir.',
        formula: 'P = P_{\\text{atm}} + P_{\\text{ef}}, \\qquad P = P_{\\text{atm}} - P_v\\;(\\text{vakum})',
        table: {
          headers: ['Birim / Kısaltma', 'SI Karşılığı', 'Anlamı'],
          rows: [
            ['$1\\text{ atm}$', '$101.325\\text{ kPa} = 760\\text{ mmHgS}$', 'Standart atmosfer basıncı'],
            ['$1\\text{ bar}$', '$100\\text{ kPa} = 10^5\\text{ Pa}$', 'Yaygın endüstriyel basınç birimi'],
            ['$1\\text{ at}$ ($\\text{ata}$)', '$98.0665\\text{ kPa} = 10\\text{ mSS}$', 'Mutlak teknik atmosfer ($\\text{kp/cm}^2$)'],
            ['$\\text{atu}$', '$\\text{kp/cm}^2$ cinsinden $P_{\\text{ef}}$', 'Efektif teknik atmosfer ($P_{\\text{atm}}$ ekleyin!)'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'Gösterge basıncını (örn. $10\\text{ atu}$) veya vakum değerini (örn. $90\\text{ kPa}$ vakum) önce mutlak basınca çevirmeden asla $PV = mRT$ veya buhar tablolarında doğrudan yerine koymayın.',
        },
      },
      {
        heading: 'Hidrostatik Basınç ve Manometreler',
        body: 'Sabit yoğunluklu ($\\rho$) durgun bir akışkan içinde basınç, derinlik $\\Delta z$ ile doğrusal olarak artar. Aynı sürekli sıvı sütunu içinde **aynı yükseklikteki** iki nokta tamamen aynı basınca sahiptir.',
        formula: '\\Delta P = \\int_{z_1}^{z_2} \\rho g\\,dz \\xrightarrow{\\rho = \\text{sabit}} \\Delta P = \\rho g \\Delta z',
        bullets: [
          'Açık uçtaki sıvı sütunu tank tarafına göre **daha yüksekse**, tank basıncı $P_{\\text{atm}}$\'nin **üzerindedir** ($P = P_{\\text{atm}} + \\rho g h$).',
          'Aynı basınç farkı için su ($\\rho \\approx 1000\\text{ kg/m}^3$), cıvaya ($\\rho \\approx 13600\\text{ kg/m}^3$) kıyasla çok daha yüksek sütunlar oluşturur.',
        ],
      },
      {
        heading: 'Piston-Silindir ve Yay Mekanik Dengesi',
        body: 'Sürtünmesiz ve sızdırmaz bir piston dengede durduğunda, iç gaz basıncı dış atmosfer basıncını, piston (ve ağırlıklar) ağırlık basıncını ($P_p = mg/A_p$) ve pistona bastıran herhangi bir yay kuvvetini dengeler.',
        formula: 'P_1 = P_{\\text{atm}} + \\frac{m g}{A_p} + P_{y1}, \\qquad P_2 = P_{\\text{atm}} + \\frac{m g}{A_p} + k\\,\\frac{V_2 - V_1}{A_p^2}',
        bullets: [
          '**Yay yokken** (serbest piston), ısı eklendikçe ve piston yükseldikçe gaz basıncı sabit kalır ($P = \\text{sabit}$).',
          'Başlangıçta sıfır kuvvetle temas eden bir **doğrusal yay** varken ($P_{y1} = 0$), yay sıkıştıkça basınç hacim $V$ ile doğrusal olarak artar.',
        ],
      },
    ],
    examples: pressureEquilibriumExamples,
  },
  {
    id: 'thermo-temperature-zeroth-law',
    branchId: 'thermo-ch1',
    title: 'Sıcaklık ve Sıfırıncı Yasa',
    titleEn: 'Temperature & Zeroth Law',
    totalLectureExamples: temperatureZerothLawExamples.length,
    generalFormLatex: 'T(\\text{K}) = T(^\\circ\\text{C}) + 273.15',
    previewExampleLatex: 'T(^\\circ\\text{C}) = \\frac{5}{9}\\bigl(T(^\\circ\\text{F}) - 32\\bigr)',
    shortHint: 'Isıl denge, Sıfırıncı Yasa, Kelvin/Celsius/Fahrenheit/Rankine dönüşümleri',
    algorithm: [
      '**Sıfırıncı Yasa**\'nın sıcaklığı ısıl dengenin geçişliliği ile tanımladığını kavrayın ($T_A = T_C$ ve $T_B = T_C \\implies T_A = T_B$).',
      '$T$ bir oranda veya formülde tek başına yer aldığında ($PV = mRT$, Carnot $\\eta_C$, $Q/T$) sıcaklıkları her zaman **mutlak ölçeğe** (SI\'da **Kelvin**, İngiliz birimlerinde **Rankine**) çevirin.',
      '**Sıcaklık farkları** $\\Delta T$ için $1\\text{ K} = 1^\\circ\\text{C}$ ve $1^\\circ\\text{R} = 1^\\circ\\text{F}$ olduğunu unutmayın.',
    ],
    theory: [
      {
        heading: 'Isıl Denge ve Sıfırıncı Yasa',
        body: 'Farklı sıcaklıklardaki iki cisim ısıl temasa getirildiğinde, her ikisi de aynı sıcaklığa — **ısıl dengeye** — ulaşana kadar ısı akışı gerçekleşir. Sıcaklık, ısı transferinin yönünü belirleyen yeğin potansiyeldir.\n\n**Termodinamiğin Sıfırıncı Yasası** şöyle der: $A$ cismi $C$ cismi ile ısıl dengedeyse ve $B$ cismi de $C$ cismi ile ısıl dengedeyse, $A$ ve $B$ cisimleri birbirleriyle ısıl dengededir. Pratikte $C$ cismi bir **termometre** görevi görür.',
      },
      {
        heading: 'Bağıl ve Mutlak Sıcaklık Ölçekleri',
        body: 'Celsius ($^\\circ\\text{C}$) ve Fahrenheit ($^\\circ\\text{F}$) ölçekleri keyfi sıfır noktaları kullanır; bu da $T_2/T_1$ gibi oranları anlamsız kılar. Termodinamik, Kelvin ve Rankine ölçeklerini veren **mutlak sıfır** ($0\\text{ K} = 0^\\circ\\text{R}$) noktasını tanımlar.',
        formula: 'T(\\text{K}) = T(^\\circ\\text{C}) + 273.15, \\qquad T(^\\circ\\text{R}) = T(^\\circ\\text{F}) + 459.67, \\qquad T(^\\circ\\text{R}) = 1.8\\,T(\\text{K})',
        table: {
          headers: ['Referans Noktası', 'Celsius', 'Kelvin', 'Fahrenheit', 'Rankine'],
          rows: [
            ['Suyun kaynama noktası ($1\\text{ atm}$)', '$100^\\circ\\text{C}$', '$373.15\\text{ K}$', '$212^\\circ\\text{F}$', '$671.67^\\circ\\text{R}$'],
            ['Suyun donma noktası ($1\\text{ atm}$)', '$0^\\circ\\text{C}$', '$273.15\\text{ K}$', '$32^\\circ\\text{F}$', '$491.67^\\circ\\text{R}$'],
            ['Mutlak sıfır', '$-273.15^\\circ\\text{C}$', '$0\\text{ K}$', '$-459.67^\\circ\\text{F}$', '$0^\\circ\\text{R}$'],
          ],
        },
        callout: {
          kind: 'warning',
          text: '$\\Delta T = T_2 - T_1$ farkını $^\\circ\\text{C}$ cinsinden yazmak $\\text{K}$ ile aynı sayıyı verir. Ancak $T_2/T_1$ veya $PV/RT$ ifadelerini $^\\circ\\text{C}$ cinsinden yazmak her zaman yanlıştır — mutlaka $\\text{K}$ kullanmalısınız.',
        },
      },
    ],
    examples: temperatureZerothLawExamples,
  },
  {
    id: 'thermo-ch1-problems',
    branchId: 'thermo-ch1',
    title: 'Bölüm 1 Problemleri ve Çözümleri',
    titleEn: 'Chapter 1 Problems & Solutions',
    totalLectureExamples: ch1ProblemsExamples.length,
    generalFormLatex: 'P = P_{\\text{atm}} + \\frac{m g}{A_p} + k\\,\\frac{V - V_1}{A_p^2}, \\qquad T(\\text{K}) = T(^\\circ\\text{C}) + 273.15',
    previewExampleLatex: 'P = P_{\\text{atm}} + \\rho g h',
    shortHint: '13 bölüm sonu problemi: tanımlar, yoğunluk, manometreler, pistonlar, yaylar, sıcaklık ölçekleri',
    algorithm: [
      'Önce tüm girdileri tutarlı **SI birimlerine** çevirin ($1\\text{ L} = 10^{-3}\\text{ m}^3$, $1\\text{ ton} = 1000\\text{ kg}$, $1\\text{ at} = 98.0665\\text{ kPa}$, $1\\text{ bar} = 100\\text{ kPa}$).',
      'Tüm **efektif** ($P_{\\text{ef}}$, $\\text{atu}$) veya **vakum** ($P_v$) okumalarını her zaman **mutlak basınca** çevirin ($P = P_{\\text{atm}} + P_{\\text{ef}} = P_{\\text{atm}} - P_v$).',
      'Pistonlar ve manometreler için bir **serbest cisim diyagramı** çizin; işaret yönünü doğrulayın (dik duran piston $mg/A_p$ ekler, ters piston çıkarır, yatay piston ağırlığı ihmal eder).',
      '**Fiziksel tutarlılığı** kontrol edin (mutlak basınç $P > 0$, diyagram ile yazılı ifade uyumu) ve sıcaklık dönüşümlerinde tam kaydırma değerlerini ($273.15$ ve $459.67$) kullanın.',
    ],
    theory: [
      {
        heading: 'Bölüm 1 Problem Çözme Kontrol Listesi',
        body: '13 bölüm sonu problemi terminolojiyi (Soru 1–2), temel akışkan özelliklerini (Soru 3–4), basınç dönüşümleri ve manometreleri (Soru 5–8), piston ve yayların mekanik dengesini (Soru 9–12) ve sıcaklık ölçeklerini (Soru 13) kapsar.',
        table: {
          headers: ['Problem Grubu', 'Temel Denklem', 'Sık Yapılan Hata'],
          rows: [
            ['**Özellikler** (Soru 3–4)', '$\\rho = m/V,\\quad v = 1/\\rho$', '$1000\\text{ L} = 1\\text{ m}^3$ veya $1\\text{ ton} = 1000\\text{ kg}$ dönüşümünü unutmak'],
            ['**Efektif ve Vakum** (Soru 5–6)', '$P = P_{\\text{atm}} + P_{\\text{ef}} = P_{\\text{atm}} - P_v$', '$\\text{atu}$ (efektif) ile $\\text{ata}$ (mutlak) birimlerini karıştırmak'],
            ['**Manometreler** (Soru 7–8)', '$P_{\\text{ef}} = \\rho g h$', '$\\text{m}$ yerine $\\text{cm}$ kullanmak veya $\\text{kPa}$ için $\\div 1000$ yapmayı unutmak'],
            ['**Piston ve Yaylar** (Soru 9–12)', '$P = P_{\\text{atm}} \\pm mg/A_p + k\\Delta V/A_p^2$', 'Ters pistonda yanlış işaret veya yanlış basılmış alan/diyagram'],
            ['**Sıcaklık** (Soru 13)', '$T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$', 'Rankine için $+459.67$ yerine yuvarlanmış $+460$ kullanmak'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'Hızlı birim kontrolleri için $1\\text{ kPa}\\cdot\\text{m}^2 = 1\\text{ kN}$ (kuvvet dengesi) ve $1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ}$ (enerji) eşitliklerini hatırlayın.',
        },
      },
    ],
    examples: ch1ProblemsExamples,
  },
];
