import type { Topic } from '../../../../../../types/course';
import {
  carnotHeatEnginesExamples,
  carnotRefrigeratorsHpExamples,
  secondLawStatementsExamples,
} from '../examples/chapter05';
import { ch5ProblemsExamples } from '../examples/chapter05Problems';

export const ch5Topics: Topic[] = [
  {
    id: 'thermo-second-law-statements',
    branchId: 'thermo-ch5',
    title: 'İkinci Kanun ve Tersinmezlik',
    titleEn: 'Second Law & Irreversibility',
    totalLectureExamples: secondLawStatementsExamples.length,
    generalFormLatex: '\\eta < \\eta_{\\max} = 1 - \\frac{T_L}{T_H}, \\qquad \\text{COP} < \\text{COP}_{\\max}',
    previewExampleLatex: '\\eta = 0.80 > \\eta_C = 0.58',
    shortHint: 'Kelvin-Planck ve Clausius ifadeleri, tersinmezlik nedenleri, yapılabilirlik testi',
    algorithm: [
      '**İddia edilen performansı** hesaplayın (ısı makinesi için $\\eta = W/Q_H$, ısı pompası için $\\text{COP}_{HP} = Q_H/W$ veya soğutucu için $\\text{COP}_R = Q_L/W$).',
      'Her iki kaynak sıcaklığını da **Kelvin** cinsine çevirin ($T_H$ ve $T_L$).',
      'Aynı iki kaynak arasındaki **tersinir (Carnot) üst sınırını** hesaplayın.',
      'Karar verin: iddia $>$ Carnot ise **imkânsız**; eşit ise **tersinir**; küçük ise **tersinmez (mümkün)**.',
    ],
    theory: [
      {
        heading: 'Birinci Kanun Neden Yeterli Değildir?',
        body: 'Birinci Kanun enerjinin *ne kadar* yer değiştirdiğini izler, ancak doğal olarak *hangi yönde* akabileceğini söylemez. Sıcak bir kahve fincanı, kendiliğinden kaynamak için serin bir odadan ısı çekmez. **İkinci Kanun**, her enerji dönüşümünün yönünü ve kalite sınırını belirler.',
        bullets: [
          '**Kelvin-Planck İfadesi:** Çevrimsel olarak çalışan bir ısı makinesinin **tek** bir ısıl kaynaktan ısı çekip bunun tamamını işe dönüştürmesi imkânsızdır ($\\eta = 100\\%$ olamaz).',
          '**Clausius İfadesi:** Çevrimsel olarak çalışan bir cihazın dışarıdan **hiç iş** almadan **soğuk** bir cisimden **sıcak** bir cisme ısı aktarması imkânsızdır.',
        ],
      },
      {
        heading: 'Tersinir ve Tersinmez Hal Değişimleri',
        body: 'Hem sistem hem de çevre hiçbir net değişiklik kalmadan başlangıç durumlarına döndürülebiliyorsa bir hal değişimi **tersinirdir**. Gerçekteki her süreç aşağıdaki nedenlerden biri veya birkaçı nedeniyle **tersinmezdir**:',
        bullets: [
          '1. Sürtünme',
          '2. Sonlu bir basınç farkına karşı genleşme (veya vakuma serbest genleşme)',
          '3. Sonlu bir sıcaklık farkı $\\Delta T$ üzerinden ısı transferi',
          '4. Farklı maddelerin karışması / difüzyon',
          '5. Yanma / kimyasal reaksiyonlar',
        ],
        callout: {
          kind: 'tip',
          text: 'İç ve dış tersinmezlik: çok daha sıcak bir alevden ısı alan kaynar bir akışkan *içten tersinirdir* (düzgün $T$), ancak sınır boyunca sonlu $\\Delta T$ bulunduğundan *dıştan tersinmezdir*.',
        },
      },
    ],
    examples: secondLawStatementsExamples,
  },
  {
    id: 'thermo-carnot-heat-engines',
    branchId: 'thermo-ch5',
    title: 'Carnot Çevrimi ve Isı Makineleri',
    titleEn: 'Carnot Heat Engines',
    totalLectureExamples: carnotHeatEnginesExamples.length,
    generalFormLatex: '\\eta_C = 1 - \\frac{T_L}{T_H}, \\qquad \\frac{Q_H}{Q_L} = \\frac{T_H}{T_L}',
    previewExampleLatex: 'W_C = Q_H - Q_L',
    shortHint: '4 Carnot aşaması, Carnot ilkeleri, termodinamik sıcaklık ölçeği, büyüklük kuralı',
    algorithm: [
      'Bölüm 5\'te $Q_H, Q_L$ ve $W_{\\text{net}}$ için **mutlak büyüklükler** kullanıldığını unutmayın (atılan ısıda eksi işareti yok).',
      '$T_H$ ve $T_L$ sıcaklıklarını hemen **Kelvin** cinsine çevirin ($T + 273.15$).',
      '**Carnot verimini** $\\eta_C = 1 - T_L/T_H$ ile hesaplayın ve tersinir makineler için $Q_H/Q_L = T_H/T_L$ oranını kullanın.',
      'İşi $W_C = Q_H - Q_L = \\eta_C \\cdot Q_H$ bağıntısından bulun.',
    ],
    theory: [
      {
        heading: 'Carnot Çevriminin 4 Tersinir Süreci',
        body: 'Sadi Carnot tarafından önerilen Carnot çevrimi, tüm güç çevrimleri için teorik ölçüttür. **Yalnızca iki kaynak sıcaklığına** bağlı olduğundan çalışma akışkanından tamamen bağımsızdır.',
        table: {
          headers: ['Kol', 'Hal Değişimi Türü', 'Isı / İş'],
          rows: [
            ['$1 \\to 2$', 'Tersinir izotermal genleşme', '$T_H$ sıcaklığında $Q_H$ çeker'],
            ['$2 \\to 3$', 'Tersinir adyabatik genleşme', '$Q = 0$, $T$ sıcaklığı $T_H \\to T_L$ düşer'],
            ['$3 \\to 4$', 'Tersinir izotermal sıkıştırma', '$T_L$ sıcaklığında $Q_L$ atar'],
            ['$4 \\to 1$', 'Tersinir adyabatik sıkıştırma', '$Q = 0$, $T$ sıcaklığı $T_L \\to T_H$ yükselir'],
          ],
        },
      },
      {
        heading: 'Carnot İlkeleri ve Kelvin Sıcaklık Oranı',
        body: '$T_H$ ve $T_L$ arasında çalışan her makineyi iki sonuç yönetir: (a) hiçbir makine tersinir bir makineyi geçemez ve (b) tüm tersinir makineler tam olarak aynı verime sahiptir. Kelvin\'in doğrusal ölçeği $f(T) = T$ seçildiğinde:',
        formula: '\\frac{Q_H}{Q_L} = \\frac{T_H}{T_L}, \\qquad \\eta_C = 1 - \\frac{T_L}{T_H}',
        callout: {
          kind: 'warning',
          text: '$1 - T_L/T_H$ formülüne asla Celsius değeri yazmayın. Negatif bir Celsius $T_L$ değeri, $100\\%$\'ün üzerinde saçma bir verim verir!',
        },
      },
    ],
    examples: carnotHeatEnginesExamples,
  },
  {
    id: 'thermo-carnot-refrigerators-hp',
    branchId: 'thermo-ch5',
    title: 'Soğutma Makineleri ve Isı Pompaları (COP)',
    titleEn: 'Refrigerators & Heat Pumps',
    totalLectureExamples: carnotRefrigeratorsHpExamples.length,
    generalFormLatex: '\\text{STK}_C = \\frac{T_L}{T_H - T_L}, \\quad \\text{ITK}_C = 1 + \\text{STK}_C',
    previewExampleLatex: '\\text{COP}_{HP} = \\frac{Q_H}{W_{\\text{net}}}',
    shortHint: 'Carnot soğutma tesir katsayısı (STK), ısıtma (ITK), bağlı makine + ısı pompası, mevsimlik sistemler',
    algorithm: [
      '**İstenen enerjiyi** belirleyin: **soğutma** ($Q_L$, soğutma makinesi / $\\text{STK}$) veya **ısıtma** ($Q_H$, ısı pompası / $\\text{ITK}$).',
      'Her zaman **büyüklük dengesini** $W = Q_H - Q_L$ ve **Kelvin** sıcaklıklarını kullanın.',
      'Tersinir (Carnot) cihazlar için $\\text{STK}_C = \\frac{T_L}{T_H - T_L}$ ve $\\text{ITK}_C = \\frac{T_H}{T_H - T_L}$ bağıntılarını uygulayın.',
      'Evrensel özdeşlikle kontrol edin: **$\\text{ITK} = \\text{STK} + 1$** (bir ısı pompası için her zaman $> 1$!).',
    ],
    theory: [
      {
        heading: 'Aynı Ters Çevrim, İki Farklı Amaç',
        body: 'Hem soğutma makineleri hem de ısı pompaları aynı ters çevrimi çalıştırır ve soğuk ortamdan ($T_L$) sıcak ortama ($T_H$) ısı pompalamak için $W$ iş girişi kullanır. Tesir katsayıları (COP) genellikle **$1$\'den büyük** olduğu için buna asla "verim" demeyiz.',
        table: {
          headers: ['Cihaz', 'İstenen Çıktı', 'Genel Formül', 'Carnot (Tersinir) Formülü'],
          rows: [
            ['**Soğutma Makinesi** ($\\text{STK} / \\text{COP}_R$)', '$Q_L$ (soğutma)', '$\\frac{Q_L}{W} = \\frac{Q_L}{Q_H - Q_L}$', '$\\frac{T_L}{T_H - T_L}$'],
            ['**Isı Pompası** ($\\text{ITK} / \\text{COP}_{HP}$)', '$Q_H$ (ısıtma)', '$\\frac{Q_H}{W} = \\frac{Q_H}{Q_H - Q_L}$', '$\\frac{T_H}{T_H - T_L}$'],
          ],
        },
        formula: '\\text{ITK} = \\frac{Q_H}{W} = \\frac{Q_L + W}{W} = 1 + \\text{STK}',
        callout: {
          kind: 'tip',
          text: '$T_L$ ve $T_H$ birbirine ne kadar yakınsa her iki COP değeri de o kadar yükselir. Sıcaklık farkını yarıya indirmek COP değerini iki katına çıkarır!',
        },
      },
    ],
    examples: carnotRefrigeratorsHpExamples,
  },
  {
    id: 'thermo-ch5-problems',
    branchId: 'thermo-ch5',
    title: 'Bölüm 5 Soruları ve Çözümleri',
    titleEn: 'Chapter 5 Problems & Solutions',
    totalLectureExamples: ch5ProblemsExamples.length,
    generalFormLatex: '\\eta_C = 1 - \\frac{T_L}{T_H}, \\qquad \\text{STK}_C = \\frac{T_L}{T_H - T_L}',
    previewExampleLatex: '\\text{ITK}_C - \\text{STK}_C = 1',
    shortHint: '7 bölüm sonu sorusu: yapılabilirlik kontrolleri, Carnot makineleri, ısı pompaları, soğutucular',
    algorithm: [
      'Herhangi bir Carnot bağıntısına yerleştirmeden önce her iki kaynak sıcaklığını **Kelvin** cinsine ($T + 273.15$) çevirin.',
      'Cihaz türünü belirleyin: **ısı makinesi** ($\\eta_C$), **ısı pompası** ($\\text{ITK}_C$) veya **soğutma makinesi** ($\\text{STK}_C$).',
      '$Q$, $W$ veya $T$ çözerken yuvarlama sapmasını önlemek için **kesin oranlar** ($T_H/T_L = Q_H/Q_L$ ve yuvarlanmamış tesir katsayıları) kullanın.',
      'Yapılabilirlik iddialarını Carnot sınırı ile karşılaştırın ve her iki katsayı aynı kaynakları paylaştığında **$\\text{ITK}_C - \\text{STK}_C = 1$** eşitliğini doğrulayın.',
    ],
    theory: [
      {
        heading: 'Hızlı Başvuru: Carnot Sınırları ve Bağıntılar',
        body: 'Bölüm 5\'teki 7 sorunun tamamı mutlak enerji büyüklüklerini ($W = Q_H - Q_L$) kullanır ve Kelvin kaynak sıcaklıkları gerektirir. Özellik tablolarına gerek yoktur.',
        table: {
          headers: ['Cihaz', 'Performans Ölçütü', 'Carnot (Maksimum) Sınırı'],
          rows: [
            ['**Isı Makinesi**', '$\\eta = W/Q_H = 1 - Q_L/Q_H$', '$\\eta_C = 1 - T_L/T_H$'],
            ['**Isı Pompası**', '$\\text{ITK} = Q_H/W$', '$\\text{ITK}_C = T_H/(T_H - T_L)$'],
            ['**Soğutma Makinesi**', '$\\text{STK} = Q_L/W$', '$\\text{STK}_C = T_L/(T_H - T_L)$'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'Daha yüksek bir soğuk kaynak sıcaklığı $T_L$, $\\eta_C$ değerini düşürür; daha geniş bir sıcaklık farkı $T_H - T_L$ ise hem $\\text{ITK}_C$ hem de $\\text{STK}_C$ değerlerini keskin biçimde düşürür.',
        },
      },
    ],
    examples: ch5ProblemsExamples,
  },
];
