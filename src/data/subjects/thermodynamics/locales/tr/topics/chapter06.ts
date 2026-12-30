import type { Topic } from '../../../../../../types/course';
import {
  entropyClausiusNetExamples,
  entropyIdealGasExamples,
  entropyPureReversibleExamples,
} from '../examples/chapter06';
import { ch6ProblemsExamples } from '../examples/chapter06Problems';

export const ch6Topics: Topic[] = [
  {
    id: 'thermo-entropy-clausius-net',
    branchId: 'thermo-ch6',
    title: 'Clausius Eşitsizliği, Entropi ve Kayıp İş',
    titleEn: 'Clausius & Entropy Balance',
    totalLectureExamples: entropyClausiusNetExamples.length,
    generalFormLatex: '\\oint \\frac{\\delta Q}{T} \\le 0, \\qquad \\Delta S_{\\text{net}} = \\Delta S_{\\text{sis}} - \\frac{Q_{12}}{T_{\\text{cevre}}} \\ge 0',
    previewExampleLatex: 'T\\,dS = dU + P\\,dV = dH - V\\,dP',
    shortHint: 'Clausius eşitsizliği, Gibbs T dS denklemleri, kayıp iş, gerek ve yeter koşullar',
    algorithm: [
      'Hal tablolarını veya ideal gaz formüllerini kullanarak sistem entropi değişimini **$\\Delta S_{12} = S_2 - S_1$** hesaplayın (hem tersinir hem tersinmez yollar için geçerlidir).',
      'Çevre entropi değişimini **$\\Delta S_{\\text{cevre}} = -Q_{12}/T_{\\text{cevre}}$** (Kelvin!) olarak hesaplayın.',
      'İkisini toplayarak **$\\Delta S_{\\text{net}} = \\Delta S_{12} - Q_{12}/T_{\\text{cevre}}$** değerini bulun.',
      '**Gerek** ($\\Delta S_{\\text{net}} \\ge 0$) ve **yeter** ($\\Delta S_{\\text{net}} \\ge \\Delta S_d = Q_{12}(1/T - 1/T_{\\text{cevre}}) \\ge 0$) koşulları kontrol edin.',
    ],
    theory: [
      {
        heading: 'Clausius Eşitsizliği ve Bir Özellik Olarak Entropi',
        body: '**Clausius eşitsizliği** İkinci Kanunun analitik temelidir: eşitlik tersinir çevrimler için, kesin eşitsizlik ($< 0$) ise tersinmez çevrimler için geçerlidir. Herhangi bir tersinir yol boyunca $\\delta Q/T$ ifadesi tam bir diferansiyeldir ve gerçek bir hal fonksiyonu olan **entropiyi** ($S$) tanımlar.',
        formula: 'dS = \\left(\\frac{\\delta Q}{T}\\right)_{\\text{tr}}, \\qquad S_2 - S_1 \\ge \\int_1^2 \\frac{\\delta Q}{T}, \\qquad \\Delta S_{\\text{net}} \\ge 0',
      },
      {
        heading: 'Gibbs ($T\\,dS$) Denklemleri ve Kayıp İş',
        body: 'Birinci ve İkinci Kanunların birleştirilmesi, denge halleri arasındaki **her** hal değişimi için (tersinir veya tersinmez) geçerli iki evrensel özellik denklemi verir.',
        formula: 'T\\,dS = dU + P\\,dV, \\qquad T\\,dS = dH - V\\,dP, \\qquad W_{\\text{ky}} = W_{\\text{tr}} - W_{\\text{tz}} \\ge 0',
        callout: {
          kind: 'warning',
          text: 'Tek başına $\\Delta S_{\\text{net}} > 0$ yalnızca *gerek* koşuldur. Isı sonlu bir $\\Delta T$ farkından geçtiğinde dış entropi üretimi $\\Delta S_d = Q(1/T - 1/T_{\\text{cevre}})$ koşulu da sağlanmalıdır: $\\Delta S_{\\text{net}} \\ge \\Delta S_d \\ge 0$.',
        },
      },
    ],
    examples: entropyClausiusNetExamples,
  },
  {
    id: 'thermo-entropy-ideal-gas',
    branchId: 'thermo-ch6',
    title: 'İdeal Gazlarda Entropi Değişimi ve İzentropik Süreçler',
    titleEn: 'Ideal Gas Entropy & Isentropic',
    totalLectureExamples: entropyIdealGasExamples.length,
    generalFormLatex: 's_2 - s_1 = c_{po}\\ln\\frac{T_2}{T_1} - R\\ln\\frac{P_2}{P_1}, \\qquad PV^k = C',
    previewExampleLatex: '\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}}',
    shortHint: '3 ideal gaz entropi formülü, izentropik bağıntılar (k), T-s eğimleri, tersinmez genleşme',
    algorithm: [
      'Bilinen değişkenlerinize uyan **3 eşdeğer $\\Delta s$ formülünden** birini seçin: $(T, v)$, $(T, P)$ veya $(P, v)$.',
      'Her zaman **özgül** hacimleri ($v_2/v_1$) kullanın — toplam hacimleri yalnızca kütle sabit kaldığında kullanabilirsiniz!',
      '**İzentropik** ($s_2 = s_1$, tersinir adyabatik) hal değişimleri için $k = c_{po}/c_{vo}$ ile $PV^k = C$ bağıntısını uygulayın.',
      '**$T$-$s$ diyagramında** sabit hacim eğrilerinin sabit basınç eğrilerinden **daha dik** olduğunu unutmayın çünkü $T/c_{vo} > T/c_{po}$.',
    ],
    theory: [
      {
        heading: 'Sabit Özgül Isılı Üç Entropi Formülü',
        body: 'Gibbs denklemlerinin bir ideal gaz için integrali alındığında üç kesin formül elde edilir ($\\text{kJ/K}$ cinsinden toplam $\\Delta S$ için $m$ ile çarpın):',
        formula: '\\begin{aligned} s_2 - s_1 &= c_{vo}\\ln\\frac{T_2}{T_1} + R\\ln\\frac{v_2}{v_1} \\\\ s_2 - s_1 &= c_{po}\\ln\\frac{T_2}{T_1} - R\\ln\\frac{P_2}{P_1} \\\\ s_2 - s_1 &= c_{vo}\\ln\\frac{P_2}{P_1} + c_{po}\\ln\\frac{v_2}{v_1} \\end{aligned}',
      },
      {
        heading: 'İzentropik Hal Değişimi Özeti ($s_2 = s_1$)',
        body: '$s_2 - s_1 = 0$ eşitliğini kurmak klasik izentropik ideal gaz bağıntılarını verir:',
        formula: 'P_1 V_1^k = P_2 V_2^k, \\qquad \\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}} = \\left(\\frac{V_1}{V_2}\\right)^{k-1}, \\qquad W_{12} = m c_{vo}(T_1 - T_2)',
        callout: {
          kind: 'warning',
          text: 'İki farklı boyuttaki kap arasında kütle transferi varken $c_{po}\\ln(V_2/V_1)$ ifadesine asla **toplam** hacimleri yazmayın — her zaman **özgül** hacim $v = V/m$ kullanın.',
        },
      },
    ],
    examples: entropyIdealGasExamples,
  },
  {
    id: 'thermo-entropy-pure-reversible',
    branchId: 'thermo-ch6',
    title: 'Saf Maddelerde Entropi ve Tersinir Makineler',
    titleEn: 'Pure Entropy & Rev. Machines',
    totalLectureExamples: entropyPureReversibleExamples.length,
    generalFormLatex: 'Q_{\\text{tr}} = \\int_1^2 T\\,dS, \\qquad \\Delta S_{\\text{net}} = \\sum \\Delta S_i = 0',
    previewExampleLatex: 's = s_s + x(s_b - s_s)',
    shortHint: 'T-s ve Mollier h-s diyagramları, önce izotermal Q, değişken ve çok kaynaklı makineler',
    algorithm: [
      '**Saf maddeler** için $s$ değerini özellik tablolarından okuyun (yaş buhar bölgesinde $s = s_s + x s_{sb}$; sıkıştırılmış sıvı için $s \\approx s_{s@T}$).',
      '**Tersinir izotermal** bir hal değişiminde **ÖNCE $Q_{12} = mT(s_2 - s_1)$** değerini bulun, ardından $W_{12} = Q_{12} - m(u_2 - u_1)$ denklemini çözün.',
      '**İzentropik** bir süreçte $s_2 = s_1$ değerini doğrudan son basınç/sıcaklık tablosuna taşıyın.',
      '**Değişken veya çok kaynaklı tersinir makineler** için toplam entropi değişimini **$\\sum \\Delta S_k = 0$** olarak eşitleyin (makine çevrimi $0$ katkı sağlar).',
    ],
    theory: [
      {
        heading: '$T$-$s$ Diyagramlarında Tersinir Saf Madde Süreçleri',
        body: 'Bir $T$-$s$ diyagramında herhangi bir **tersinir** hal değişimi eğrisinin altındaki alan $Q_{12} = \\int T\\,dS$ ısı transferine eşittir. İzentropik bir süreç ise yalnızca dikey bir doğru parçasıdır ($s = \\text{sabit}$).',
        table: {
          headers: ['Hal Değişimi', 'Temel Denklem', 'Isı $Q_{12}$', 'İş $W_{12}$'],
          rows: [
            ['İzokorik ($v = C$)', '$v_2 = v_1$', '$m(u_2 - u_1)$', '$0$'],
            ['İzobarik ($P = C$)', '$P_2 = P_1$', '$m(h_2 - h_1)$', '$mP(v_2 - v_1)$'],
            ['İzotermal ($T = C$, tr.)', '$T_2 = T_1$', '$mT(s_2 - s_1)$', '$Q_{12} - m(u_2 - u_1)$'],
            ['İzentropik ($s = C$)', '$s_2 = s_1$', '$0$', '$-m(u_2 - u_1)$'],
          ],
        },
        callout: {
          kind: 'tip',
          text: '**3+ kaynakla** veya sonlu ısıl kapasiteli cisimlerle (örneğin soğuyan bir hava tankı) etkileşen tersinir makinelerde bilinmeyen ısıyı veya son sıcaklığı bulmak için her zaman $\\Delta S_{\\text{kyn},1} + \\Delta S_{\\text{kyn},2} + \\dots = 0$ yazın.',
        },
      },
    ],
    examples: entropyPureReversibleExamples,
  },
  {
    id: 'thermo-ch6-problems',
    branchId: 'thermo-ch6',
    title: 'Bölüm 6 Soruları ve Çözümleri',
    titleEn: 'Chapter 6 Problems',
    totalLectureExamples: ch6ProblemsExamples.length,
    generalFormLatex: '\\Delta S_{\\text{net}} = \\Delta S_{\\text{sys}} - \\frac{Q}{T_{\\text{env}}} \\ge 0, \\qquad s_2 - s_1 = c_{po}\\ln\\frac{T_2}{T_1} - R\\ln\\frac{P_2}{P_1}',
    previewExampleLatex: 'W_{\\text{ky}} = W_{\\text{tr}} - W_{\\text{tz}}',
    shortHint: '12 bölüm sonu sorusu: izentropik, çevrimler, karışım tankları, yaylar, durdurucular ve hata notları',
    algorithm: [
      'Çalışma akışkanını belirleyin (Tablo E5\'ten **ideal gaz** veya Tablo E8.1–E8.3\'ten **su/buhar**) ve belirtilen her basınç/sıcaklığı doyma eğrisine karşı kontrol edin.',
      'Her kol için **Birinci Kanun** denklemini dikkatlice yazın (kanatlı karıştırıcı işi, yay işi, piston ağırlığı ve durdurucu hacimlerini izleyin).',
      'Saf maddelerin tersinir izotermal kollarında önce **$Q = mT\\Delta s$**, ardından $W = Q - \\Delta U$ hesaplayın.',
      'İkinci Kanun yapılabilirliğini doğrulamak ve eksik/tutarsız kaynak sıcaklıklarını yakalamak için **$\\Delta S_{\\text{net}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{env}}$** değerini hesaplayın.',
    ],
    theory: [
      {
        heading: 'Dikkat Edilecek Soru Tuzakları ve Ders Kitabı Hataları',
        body: 'Bölüm 6\'daki 12 bölüm sonu sorusu ideal gaz süreçlerini, çok kollu çevrimleri, saf madde faz değişimini, tank doldurmayı ve yaylı/durduruculu pistonları bir araya getirir. Birçok soru ifadesi çözümlerde işaretlenen klasik incelikler veya basım hataları içerir:',
        bullets: [
          '**Tablo E8.2 basım hataları:** her zaman $u_s = h_s - P v_s$ eşitliğini doğrulayın (özellikle $100\\text{ kPa}$ satırı $417.41$ yerine $313.17$, $160\\text{ kPa}$ satırı $475.21$ yerine $306.63$ basmaktadır).',
          '**Fiziksel tutarlılık kontrolleri (S3, S5, S10):** verilen $(T, v)$ değerindeki doyma basıncını, sıkıştırma sırasında $n > k$ iken politropik ısı işaretini ve $T_{\\text{cevre}}$ değerinin $Q > 0$ sağlayacak kadar sıcak olup olmadığını kontrol edin.',
          '**Eksik / belirsiz tanımlar (S8, S12):** $T_H$ üzerindeki alt sınırları açıkça belirtin ve durdurucu hacmi ile hareket mesafesi ifadesini netleştirin.',
        ],
      },
    ],
    examples: ch6ProblemsExamples,
  },
];
