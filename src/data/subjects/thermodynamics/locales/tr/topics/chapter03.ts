import type { Topic } from '../../../../../../types/course';
import {
  boundaryWorkExamples,
  nonequilibriumWorkHeatExamples,
  springCoupledWorkExamples,
} from '../examples/chapter03';
import { ch3ProblemsExamples } from '../examples/chapter03Problems';

export const ch3Topics: Topic[] = [
  {
    id: 'thermo-boundary-work',
    branchId: 'thermo-ch3',
    title: 'Hareketli Sınır İşi (Yarı-Dengeli)',
    titleEn: 'Moving Boundary Work',
    totalLectureExamples: boundaryWorkExamples.length,
    generalFormLatex: 'W_{12} = \\int_1^2 P\\,dV',
    previewExampleLatex: 'W_{12} = P_1 V_1 \\ln\\frac{V_2}{V_1}',
    shortHint: 'İşaret kuralı, P-V alanı, izokorik, izobarik, izotermal ve politropik iş',
    algorithm: [
      'Hal değişiminin **yarı-dengeli** olduğunu doğrulayın (yavaş ve sürtünmesiz piston sayesinde iç basınç $P$ her an sınır basıncına eşittir).',
      '$P$ ile $V$ arasındaki hal değişimi yasasını belirleyin ($V=C$, $P=C$, $PV=C$ veya $PV^n=C$).',
      'Başlangıç ve son halleri ilgili kesin integral formülünde yerine koyun — **$\\text{kPa}$ cinsinden $P$** ve **$\\text{m}^3$ cinsinden $V$** doğrudan **$\\text{kJ}$ cinsinden $W$** verir.',
      'İşareti kontrol edin: **genişleme** ($V_2 > V_1$) durumunda $W > 0$; **sıkıştırma** ($V_2 < V_1$) durumunda $W < 0$ olur.',
    ],
    theory: [
      {
        heading: 'Termodinamik Tanım ve Klasik İşaret Kuralı',
        body: 'İş bir **yol fonksiyonudur** (tam olmayan diferansiyel $\\delta W$): madde işi *depolayamaz*; iş yalnızca sistem sınırından geçen enerji olarak vardır. Bir $P$-$V$ diyagramında hareketli sınır işi, **hal değişimi eğrisinin altındaki alana** eşittir.',
        formula: 'W_T = W_{hs} + W_{\\text{shaft}} + W_e, \\qquad W_{hs} = \\int_1^2 P\\,dV',
        bullets: [
          '**Sistem tarafından çevreye yapılan iş** (genişleme): **$W > 0$ (+)**.',
          '**Çevre tarafından sistem üzerine yapılan iş** (sıkıştırma, kanatlı çark, elektrikli ısıtıcı): **$W < 0$ (−)**.',
        ],
      },
      {
        heading: 'Klasik Hal Değişimleri İçin Sınır İşi Formülleri',
        body: 'Bu tabloyu ezberlemek, her sınav sorusunda $\\int P\\,dV$ integralini yeniden alma ihtiyacını ortadan kaldırır.',
        table: {
          headers: ['Hal Değişimi', '$W_{12}$ Formülü', 'Not'],
          rows: [
            ['İzokorik ($V = C$)', '$W_{12} = 0$', '$P$-$V$ üzerinde düşey doğru'],
            ['İzobarik ($P = C$)', '$W_{12} = P(V_2 - V_1)$', 'Dikdörtgen alanı'],
            ['$PV = C$ (İdeal gaz $T = C$)', '$W_{12} = P_1 V_1 \\ln\\frac{V_2}{V_1} = P_1 V_1 \\ln\\frac{P_1}{P_2}$', 'Hiperbol alanı'],
            ['Politropik ($PV^n = C,\\;n \\neq 1$)', '$W_{12} = \\frac{P_2 V_2 - P_1 V_1}{1 - n}$', 'İdeal gaz: $\\frac{mR(T_2 - T_1)}{1 - n}$'],
            ['Doğrusal ($P = cV,\\;n = -1$)', '$W_{12} = \\frac{P_1 + P_2}{2}(V_2 - V_1)$', 'Yamuk alanı'],
          ],
        },
        callout: {
          kind: 'warning',
          text: '**Islak buhar kubbesi içindeki saf bir madde** için izotermal bir hal değişimi ($T = C$) aynı zamanda izobariktir ($P = P_{d@T} = C$); dolayısıyla $W_{12} = P_d(V_2 - V_1)$ alınır — logaritmik ideal gaz formülünü **kullanmayın**!',
        },
      },
    ],
    examples: boundaryWorkExamples,
  },
  {
    id: 'thermo-spring-coupled-work',
    branchId: 'thermo-ch3',
    title: 'Lineer Yaylar ve Bağlı Sistemler',
    titleEn: 'Spring & Coupled Work',
    totalLectureExamples: springCoupledWorkExamples.length,
    generalFormLatex: 'W_{12} = \\frac{P_1 + P_2}{2}(V_2 - V_1), \\qquad W_A = -W_B',
    previewExampleLatex: 'W_y = \\frac{P_2 - P_1}{2}(V_2 - V_1)',
    shortHint: 'Doğrusal P-V yamukları, yay + atmosfer ayrımı, iki bölmeli piston-silindirler',
    algorithm: [
      '**Lineer yaylı pistonlarda** $P_1 = P_{\\text{atm}} + mg/A_p$ (varsa başlangıç yay sıkışması eklenerek) ve $P_2 = P_1 + k(V_2 - V_1)/A_p^2$ değerlerini bulun.',
      'Toplam sınır işini **yamuk alanı** olarak hesaplayın: $\\frac{P_1 + P_2}{2}(V_2 - V_1)$.',
      'Toplam işi sabit basınçlı taban (**atmosfer + piston**) $P_1(V_2 - V_1)$ ve üst üçgen (**yay**) $\\frac{P_2 - P_1}{2}(V_2 - V_1)$ şeklinde ikiye ayırın.',
      '**İki bölmeli rijit silindirlerde** ($V_T = V_A + V_B$), $P_A = P_B$ ve $W_{A12} = -W_{B12}$ koşullarını uygulayın.',
    ],
    theory: [
      {
        heading: 'Yaylı Bir Pistonda İşin Ayrıştırılması',
        body: 'Lineer bir yay, basıncı piston yer değiştirmesiyle tam orantılı biçimde artırdığından ($\\Delta P = k\\Delta V/A_p^2$), $P$-$V$ diyagramındaki hal değişimi yolu $(V_1, P_1)$ noktasından başlayıp $(V_2, P_2)$ noktasında biten **eğimli bir doğru** olur. Altındaki alan doğal olarak bir dikdörtgen ve bir dik üçgene ayrılır.',
        formula: 'W_{12} = \\underbrace{P_1(V_2 - V_1)}_{W_{\\text{atm+piston}}} + \\underbrace{\\frac{P_2 - P_1}{2}(V_2 - V_1)}_{W_{\\text{spring}}}',
        callout: {
          kind: 'tip',
          text: 'Hesap makinesine $\\frac{P_1 + P_2}{2}(V_2 - V_1)$ yazarken $(P_1 + P_2)$ ifadesini her zaman parantez içine alın. Eksik bir parantez çifti ders kitabındaki Örnek 3.5\'te bilinen bir hataya yol açmıştır!',
        },
      },
      {
        heading: 'İki Bölmeli Piston-Silindir Sistemleri',
        body: 'Rijit bir tank sürtünmesiz serbest bir pistonla $A$ ve $B$ bölmelerine ayrıldığında toplam hacim sabittir ($V_{A1} + V_{B1} = V_{A2} + V_{B2}$), her denge halinde basınçlar eşittir ($P_A = P_B$) ve bir tarafın yaptığı iş diğer tarafın yaptığı işin ters işaretlisine eşittir.',
        formula: 'V_T = V_A + V_B = \\text{const}, \\qquad P_A = P_B, \\qquad W_{A12,hs} = -W_{B12,hs}',
      },
    ],
    examples: springCoupledWorkExamples,
  },
  {
    id: 'thermo-nonequilibrium-work-heat',
    branchId: 'thermo-ch3',
    title: 'Denge Dışı İş, Isı ve Güç',
    titleEn: 'Non-Equilibrium Work & Heat',
    totalLectureExamples: nonequilibriumWorkHeatExamples.length,
    generalFormLatex: 'W_{12} = \\int_1^2 P_k\\,dV, \\qquad \\dot{W} = \\frac{\\delta W}{dt}, \\quad \\dot{Q} = \\frac{\\delta Q}{dt}',
    previewExampleLatex: 'W_{12} = P_k(V_2 - V_1)',
    shortHint: 'Pimli pistonlar, vakuma serbest genişleme, ısı işaret kuralı, enerji/güç birimleri',
    algorithm: [
      'Denge aniden bozulduğunda (pim çekilmesi, vana açılması, zar yırtılması), gaz yasası eğrisi olan $\\int P\\,dV$ integralini **kullanmayın**.',
      'Hareketli sınıra etki eden dış **karşı basınç $P_k$** değerini belirleyin (mutlak vakum için $P_k = 0$).',
      '$P_k$ sabit olduğunda (örneğin atmosfer + piston ağırlığı) $W_{12} = P_k(V_2 - V_1)$ bağıntısını uygulayın.',
      '**Isı işaretini** kontrol edin: sisteme **giren** ısı $Q > 0$ (+); sistemden **çıkan** ısı $Q < 0$ (−); adyabatik hal değişiminde $Q = 0$ olur.',
    ],
    theory: [
      {
        heading: 'Üç Klasik Denge Dışı Genişleme Durumu',
        body: 'Hızlı bir genişleme sırasında akışkan içindeki basınç düzgün dağılmaz; bu yüzden ara hallerde iç basınç $P$ tanımsızdır. İş yalnızca sınır hareketine direnç gösteren **karşı basınç $P_k$** tarafından belirlenir.',
        table: {
          headers: ['Senaryo', 'Karşı Basınç $P_k$', 'İş Formülü'],
          rows: [
            ['**Vakuma serbest genişleme**', '$P_k = 0$', '$W_{12} = 0$'],
            ['**Pimi çekilen piston**', '$P_k = P_{\\text{atm}} + mg/A_p$', '$W_{12} = P_k(V_2 - V_1)$'],
            ['**Tank + boş piston-silindir**', '$P_k = P_2$ (piston kalkma basıncı)', '$W_{12} = P_k(V_2 - V_1)$'],
          ],
        },
      },
      {
        heading: 'Isı ($Q$) ve Temel Enerji / Güç Birimleri',
        body: 'Isı, yalnızca bir **sıcaklık farkı** nedeniyle aktarılan enerjidir (iletim, taşınım veya ışınım yoluyla). İş gibi bir **yol fonksiyonudur** ($\\delta Q$) ve maddede depolanan bir özellik değildir.',
        table: {
          headers: ['Enerji Dönüşümleri', 'Güç Dönüşümleri'],
          rows: [
            ['$1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$, $\\;1\\text{ kJ} = 1000\\text{ J}$', '$1\\text{ W} = 1\\text{ J/s}$, $\\;1\\text{ kW} = 1\\text{ kJ/s}$'],
            ['$1\\text{ kcal} = 4.1855 \\approx 4.18\\text{ kJ}$', '$1\\text{ kW} = 3600\\text{ kJ/h} = 860\\text{ kcal/h}$'],
            ['$1\\text{ kWh} = 3600\\text{ kJ} = 860\\text{ kcal}$', '$1\\text{ BG (hp)} = 0.736\\text{ kW} = 632\\text{ kcal/h}$'],
          ],
        },
      },
    ],
    examples: nonequilibriumWorkHeatExamples,
  },
  {
    id: 'thermo-ch3-problems',
    branchId: 'thermo-ch3',
    title: 'Bölüm 3 Soruları ve Çözümleri',
    titleEn: 'Chapter 3 Problems & Solutions',
    totalLectureExamples: ch3ProblemsExamples.length,
    generalFormLatex: 'W_{12} = \\int_1^2 P\\,dV, \\qquad W_{12,\\text{noneq}} = P_k(V_2 - V_1)',
    previewExampleLatex: 'W_{12} = \\frac{P_1 + P_2}{2}(V_2 - V_1)',
    shortHint: '15 bölüm sonu sorusu: rijit tanklar, ideal gaz çevrimleri, stoplar, yaylar, pimli pistonlar, R-134a',
    algorithm: [
      'Önce sınır tipini sınıflandırın: **rijit** ($W = 0$), **yarı-dengeli** ($P = C$, $PV = C$, $PV^n = C$ veya lineer yay) ya da **denge dışı** ($W = P_k \\Delta V$).',
      'Doyma veya kızgın buhar tablosu seçmeden önce $v$ değerini $v_s$ ve $v_b$ ile karşılaştırarak saf maddelerin (su veya R-134a) **fazını** kesinleştirin.',
      '**Stoplu piston** ve **yaylı** sorularda, pistonun gerçekten stoplara ulaşıp ulaşmadığını veya ıslak kubbe içinde kalıp kalmadığını doğrulamak için basınç sınırlarını dikkatle kontrol edin.',
      'Birimleri her seferinde çapraz kontrol edin: **$\\text{kPa}$ cinsinden $P$**, **$\\text{m}^3$ cinsinden $V$** ve **$\\text{kJ/(kg}\\cdot\\text{K)}$ cinsinden $R$** doğrudan **$\\text{kJ}$ cinsinden $W$** verir.',
    ],
    theory: [
      {
        heading: 'Soru Haritası ve Bilinen Ders Kitabı Tuhaflıkları (3.1–3.15)',
        body: 'Bölüm 3\'teki (`3.6`, s. 102–107) tüm 15 bölüm sonu sorusu Tablo E5, E8 ve E11\'den alınan kesin değerlerle çözülmüştür. Sınav hazırlığında şu basım hatalarına dikkat edin.',
        table: {
          headers: ['Sorular', 'Temel Sistem ve Hal Değişimi', 'Dikkat Edilecekler'],
          rows: [
            ['**3.1–3.2**', 'Rijit tankta su ısıtma ve soğutma', 'S3.1 çizimi $140^\\circ\\text{C}$ değerini 1. hale yazar; son hal sıkıştırılmış sıvıdır'],
            ['**3.3–3.4**', 'İdeal gaz çok kollu yollar (Ne, $\\text{N}_2$)', 'İki yol da 1. hale geri kapanmaz (S3.4\'te $T_4 = 0.75T_1$)'],
            ['**3.5–3.7**', 'Çok kollu su ve alt stoplu piston', '$200$–$400\\text{ kPa}$ kızgın buhar aralığında $Pv$ enterpolasyonu kullanın'],
            ['**3.8–3.9**', 'Yay+stop (su) ve üst stoplu (hava)', 'S3.8 yanlışlıkla $300^\\circ\\text{C}$ basar ($8.59\\text{ MPa} > 4\\text{ MPa}$); muhtemelen $120^\\circ\\text{C}$ amaçlanmıştır'],
            ['**3.10–3.13**', 'Politropik buhar, vana+tank, yaylı Ne', 'S3.11 $300\\text{ K}$/$30^\\circ\\text{C}$ karıştırır; S3.12 $V_B$\'yi aşırı kısıtlar; S3.13 "hava" basar'],
            ['**3.14–3.15**', 'Pimli R-134a piston-silindirleri', 'S3.14(c) ıslak kubbe içine düşer; S3.15 kızgın buhara genişler'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'Geniş basınç aralıklarını sınırlandırırken kızgın buhar ve R-134a hal noktalarını ham lineer $v$ enterpolasyonu yerine her zaman **$P \\cdot v$ enterpolasyonu** ile test edin.',
        },
      },
    ],
    examples: ch3ProblemsExamples,
  },
];
