import type { Topic } from '../../../../../../types/course';
import {
  idealGasProcessesExamples,
  propertyTablesQualityExamples,
  pureSubstancePhasesExamples,
  realGasesCompressibilityExamples,
} from '../examples/chapter02';
import { ch2ProblemsExamples } from '../examples/chapter02Problems';

export const ch2Topics: Topic[] = [
  {
    id: 'thermo-pure-substance-phases',
    branchId: 'thermo-ch2',
    title: 'Saf Maddeler ve Faz Diyagramları',
    titleEn: 'Pure Substances & Phases',
    totalLectureExamples: pureSubstancePhasesExamples.length,
    generalFormLatex: 'T < T_d\\;(\\text{sivi}), \\quad T = T_d\\;(\\text{islak}), \\quad T > T_d\\;(\\text{kizgin})',
    previewExampleLatex: 'P = 150\\text{ kPa},\\;T = 120^\\circ\\text{C}',
    shortHint: 'Saf madde, T-v / P-v / P-T diyagramları, kritik ve üçlü nokta, faz belirleme',
    algorithm: [
      'Maddenin tüm fazlarda homojen ve sabit kimyasal bileşime sahip olduğunu doğrulayın (örn. sıvı su + buhar saftır; sıvı + gaz hava değildir).',
      '**$(P, T)$** verildiğinde: $P$\'deki $T_d$ (veya $T$\'deki $P_d$) değerine bakın. $T < T_d$ (**sıkıştırılmış sıvı**); $T = T_d$ (**doymuş/ıslak karışım**); $T > T_d$ (**kızgın buhar**).',
      '**$(P, v)$** veya **$(T, v)$** verildiğinde: $v_s$ ve $v_b$ değerlerine bakın. Bölgeyi belirlemek için $v$\'yi $v_s$ ve $v_b$ ile karşılaştırın.',
      '$P > P_k$ (kritik basınç) ise belirgin bir kaynama oluşmaz — bunun yerine $T$ ile $T_k$ değerlerini karşılaştırın.',
    ],
    theory: [
      {
        heading: 'Saf Madde Nedir?',
        body: '**Saf madde**, her yerinde sabit ve homojen kimyasal bileşime sahip olan maddedir. Su (katı, sıvı, buhar veya bunların herhangi bir karışımı), azot, helyum ve $\\text{CO}_2$ saf maddelerdir. Homojen gaz halindeki hava saf madde olarak kabul edilebilir; **ancak** sıvı hava ile gaz halindeki havanın karışımı saf madde **değildir**, çünkü azot ve oksijen farklı sıcaklıklarda yoğuşur.',
      },
      {
        heading: 'Sabit Basınçta Isıtma Boyunca Beş Hal',
        body: 'Sıvı su sabit basınçta (örn. $1\\text{ atm}$) ısıtıldıkça sıcaklık **doyma sıcaklığına** ($T_d = 100^\\circ\\text{C}$) yükselir, kaynama gizli ısıyı ($1\\text{ atm}$\'de su için $2257.1\\text{ kJ/kg}$) soğururken sabit kalır ve yalnızca buhar kaldığında tekrar yükselmeye başlar.',
        table: {
          headers: ['Faz Bölgesi', '$(P, T)$ Verildiğinde Test', '$(P, v)$ veya $(T, v)$ Verildiğinde Test'],
          rows: [
            ['**Sıkıştırılmış (aşırı soğutulmuş) sıvı**', '$T < T_{d@P}$ veya $P > P_{d@T}$', '$v < v_s$'],
            ['**Doymuş sıvı ($x = 0$)**', '$T = T_{d@P}$ (kaynamanın başlangıcı)', '$v = v_s$'],
            ['**Islak buhar / karışım ($0 < x < 1$)**', '$T = T_{d@P}$ (hali belirlemek için $x$ gerekir)', '$v_s < v < v_b$'],
            ['**Doymuş buhar ($x = 1$)**', '$T = T_{d@P}$ (son damla buharlaşır)', '$v = v_b$'],
            ['**Kızgın buhar**', '$T > T_{d@P}$ veya $P < P_{d@T}$', '$v > v_b$'],
          ],
        },
      },
      {
        heading: 'Kritik Nokta ve Üçlü Nokta',
        body: '$T$-$v$ ve $P$-$v$ diyagramlarında doymuş sıvı eğrisi ($x=0$) ile doymuş buhar eğrisi ($x=1$) **kritik noktada** ($K$) birleşir. $P_k$\'nın üzerinde sıvı ve buhar birbirinden ayırt edilemez. Üç fazın tamamı **üçlü çizgi** ($P$-$T$ diyagramında tek bir nokta) boyunca bir arada bulunur.',
        bullets: [
          '**Suyun kritik noktası:** $T_k = 374.14^\\circ\\text{C}$, $P_k = 22.09\\text{ MPa}$, $v_k = 0.003155\\text{ m}^3/\\text{kg}$.',
          '**Suyun üçlü noktası:** $T_{\\text{tr}} = 0.01^\\circ\\text{C}$ ($273.16\\text{ K}$), $P_{\\text{tr}} = 0.6113\\text{ kPa}$.',
        ],
      },
    ],
    examples: pureSubstancePhasesExamples,
  },
  {
    id: 'thermo-property-tables-quality',
    branchId: 'thermo-ch2',
    title: 'Özellik Tabloları, Kuruluk Derecesi ve İnterpolasyon',
    titleEn: 'Property Tables & Quality',
    totalLectureExamples: propertyTablesQualityExamples.length,
    generalFormLatex: 'y = y_s + x(y_b - y_s), \\qquad x = \\frac{m_b}{m_s + m_b}',
    previewExampleLatex: '\\frac{T - T_1}{T_2 - T_1} = \\frac{v - v_1}{v_2 - v_1}',
    shortHint: 'Türkçe tablo alt indisleri (s, b, sb), kuruluk derecesi x, doğrusal interpolasyon, sıkıştırılmış sıvı kuralı',
    algorithm: [
      'Doğru tabloyu belirleyin: **Doymuş ($T$ veya $P$ tablosu)**, **Kızgın Buhar** veya **Sıkıştırılmış Sıvı**.',
      '**Islak buhar bölgesinde** kuruluk derecesini $x = (v - v_s)/(v_b - v_s)$ (veya $u, h, s$ üzerinden) hesaplayın ve kalan özellikleri bulmak için $y = y_s + x(y_b - y_s)$ uygulayın.',
      'İstenen $T$ veya $P$ değeri tablodaki iki satır arasında kalıyorsa **doğrusal interpolasyon** uygulayın: $y = y_1 + \\frac{x - x_1}{x_2 - x_1}(y_2 - y_1)$.',
      'Sıkıştırılmış sıvı tablosu yoksa $v \\approx v_{s@T}$, $u \\approx u_{s@T}$ ve $h \\approx h_{s@T} + v_{s@T}(P - P_{d@T})$ yaklaşımlarını kullanın.',
    ],
    theory: [
      {
        heading: 'Tablo Alt İndis Gösterimi (Türkçe ve İngilizce)',
        body: 'Alt indislerin Türkçe (*Mühendisler İçin Termodinamiğin Esasları*) ve İngilizce (*Cengel*) tablolar arasındaki eşleşmesini bilmek sınavlarda pahalıya mal olan okuma hatalarını önler.',
        table: {
          headers: ['Türkçe Alt İndis', 'İngilizce Karşılığı', 'Anlamı'],
          rows: [
            ['$s$ (*sıvı*)', '$f$', 'Doymuş sıvı ($x = 0$)'],
            ['$b$ (*buhar*)', '$g$', 'Doymuş buhar ($x = 1$)'],
            ['$sb$', '$fg$', 'Fark: buhar eksi sıvı (örn. $h_{sb} = h_b - h_s$)'],
            ['$d$ (*doyma*)', '$\\text{sat}$', 'Doyma değeri ($T_d, P_d$)'],
            ['$k$ (*kritik*)', '$\\text{cr}$', 'Kritik nokta özelliği ($P_k, T_k, v_k$)'],
          ],
        },
      },
      {
        heading: 'Islak Buhar Bölgesinde Kuruluk Derecesi',
        body: 'Buhar kubbesinin içinde sıcaklık ve basınç birbirine **bağımlıdır** ($T = T_d(P)$); dolayısıyla hem $P$ hem de $T$ değerini bilmek hali tek başına belirlemez! Karışımdaki buharın kütle oranı olan **kuruluk derecesi** $x$ ($0 \\le x \\le 1$) gibi ikinci bir bağımsız özellik gerekir.',
        formula: 'x = \\frac{m_b}{m_s + m_b}, \\qquad v = v_s + x(v_b - v_s), \\qquad h = h_s + x h_{sb}, \\qquad u = u_s + x u_{sb}, \\qquad s = s_s + x s_{sb}',
        callout: {
          kind: 'tip',
          text: 'İnterpolasyon veya kuruluk derecesi uyguladıktan sonra sonucunuzu mutlaka kontrol edin: ıslak bölgede $v_s \\le v \\le v_b$ ve $0 \\le x \\le 1$ olmalıdır; interpolasyonda ise sonuç kesinlikle $y_1$ ile $y_2$ arasında yer almalıdır.',
        },
      },
      {
        heading: 'Entalpi ve Sıkıştırılmış Sıvı Yaklaşımı',
        body: 'Özellik tabloları özgül entalpiyi ($h = u + Pv$) doğrudan listeler. Kapalı sistem Birinci Yasa dengesi için iç enerji $u$ gerektiğinde $u = h - Pv$ bağıntısını kullanın ($Pv$ biriminin $\\text{kJ/kg}$ çıkması için $P$\'yi $\\text{kPa}$ ve $v$\'yi $\\text{m}^3/\\text{kg}$ cinsinden tutun).',
        formula: 'h = u + Pv, \\qquad u = h - Pv, \\qquad h_{\\text{sik}} \\approx h_{s@T} + v_{s@T}(P - P_{d@T})',
      },
    ],
    examples: propertyTablesQualityExamples,
  },
  {
    id: 'thermo-ideal-gas-processes',
    branchId: 'thermo-ch2',
    title: 'İdeal Gaz Yasası ve Politropik Bağıntılar',
    titleEn: 'Ideal Gas Processes',
    totalLectureExamples: idealGasProcessesExamples.length,
    generalFormLatex: 'PV = mRT, \\qquad PV^n = \\text{sabit}',
    previewExampleLatex: '\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{n-1}{n}}',
    shortHint: 'İdeal gaz denklemi, evrensel R, izokorik/izobarik/izotermal/politropik yasalar',
    algorithm: [
      'İdeal gaz modelinin geçerli olması için gazın yoğuşmadan uzak olduğunu (düşük $P$ veya yüksek $T > 2T_k$) doğrulayın.',
      '**$P$\'yi mutlak $\\text{kPa}$**, **$V$\'yi $\\text{m}^3$** ve **$T$\'yi Kelvin** birimine çevirin; ilgili gaz için $R = \\bar{R}/M$ değerine bakın (hava: $0.287$, $\\text{N}_2$: $0.2968$, $\\text{Ar}$: $0.20813\\text{ kJ/(kg}\\cdot\\text{K)}$).',
      'Tamamen bilinen bir halde $m = P_1 V_1/(R T_1)$ kütlesini bir kez hesaplayın; kapalı sistemde $m$ sabit kalır.',
      '1. ve 2. halleri bağlamak için uygun hal değişimi yasasını (izokorik, izobarik, izotermal veya politropik $PV^n = \\text{sabit}$) uygulayın.',
    ],
    theory: [
      {
        heading: 'İdeal Gaz Hal Denklemi',
        body: 'Kritik noktaya göre düşük basınçlarda ve/veya yüksek sıcaklıklarda moleküller birbirinden çok uzaktır ve moleküller arası kuvvetler ihmal edilebilir hale gelir. Bu durumda herhangi bir gaz basit **ideal gaz hal denklemine** uyar.',
        formula: 'Pv = RT, \\qquad PV = mRT, \\qquad P\\bar{v} = \\bar{R}T, \\qquad R = \\frac{\\bar{R}}{M}',
        bullets: [
          'Evrensel gaz sabiti: $\\bar{R} = 8.3144\\text{ kJ/(kmol}\\cdot\\text{K)}$.',
          'Yaygın özgül gaz sabitleri ($\\text{kJ/(kg}\\cdot\\text{K)}$): Hava $0.287$, $\\text{N}_2$ $0.2968$, $\\text{CO}$ $0.29693$, $\\text{Ar}$ $0.20813$.',
          'Birim kontrolü: $[\\text{kPa}]\\cdot[\\text{m}^3] = [\\text{kg}]\\cdot[\\text{kJ/(kg}\\cdot\\text{K)}]\\cdot[\\text{K}] = [\\text{kJ}]$.',
        ],
      },
      {
        heading: 'Sözde Dengeli İdeal Gaz Hal Değişimlerinin Özeti',
        body: '$P_1 V_1/T_1 = P_2 V_2/T_2$ eşitliğinin her bir özel kısıtla birleştirilmesi, dört klasik ideal gaz hal bağıntısını üretir.',
        table: {
          headers: ['Hal Değişimi', 'Üs $n$', 'Kısıt', '$P$-$V$-$T$ Bağıntısı'],
          rows: [
            ['İzobarik ($P = C$)', '$n = 0$', '$P_2 = P_1$', '$\\frac{V_2}{V_1} = \\frac{T_2}{T_1}$'],
            ['İzotermal ($T = C$)', '$n = 1$', '$T_2 = T_1$', '$P_1 V_1 = P_2 V_2$'],
            ['İzentropik (ters. adya.)', '$n = k$', '$s_2 = s_1$', '$\\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}} = \\left(\\frac{V_1}{V_2}\\right)^{k-1}$'],
            ['Politropik', '$n$', '$PV^n = C$', '$\\frac{P_2}{P_1} = \\left(\\frac{V_1}{V_2}\\right)^n, \\; \\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{n-1}{n}}$'],
            ['İzokorik ($V = C$)', '$n = \\pm\\infty$', '$V_2 = V_1$', '$\\frac{P_2}{P_1} = \\frac{T_2}{T_1}$'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'Su buharı veya soğutucu akışkanlar için $PV = \\text{sabit}$ ifadesinin $T = \\text{sabit}$ anlamına geldiğini varsaymayın! Bu eşdeğerlik **yalnızca** ideal gazlar için geçerlidir.',
        },
      },
    ],
    examples: idealGasProcessesExamples,
  },
  {
    id: 'thermo-real-gases-compressibility',
    branchId: 'thermo-ch2',
    title: 'Gerçek Gazlar ve Sıkıştırılabilirlik Çarpanı',
    titleEn: 'Compressibility Factor z',
    totalLectureExamples: realGasesCompressibilityExamples.length,
    generalFormLatex: 'z = \\frac{Pv}{RT}, \\qquad P_i = \\frac{P}{P_k}, \\quad T_i = \\frac{T}{T_k}',
    previewExampleLatex: 'v = z\\,\\frac{RT}{P}',
    shortHint: 'İdeal gazdan sapma, indirgenmiş özellikler, Nelson-Obert diyagramı, van der Waals denklemi',
    algorithm: [
      'Gazın kritik noktasına veya doyma kubbesine yakın olup olmadığını kontrol edin (buralarda ideal gaz hatası $10\\text{-}50\\%$\'yi aşabilir).',
      'Madde için kritik özellikleri ($P_k$ ve **Kelvin** cinsinden $T_k$!) tablodan bulun.',
      'İndirgenmiş basınç $P_i = P/P_k$ ve indirgenmiş sıcaklık $T_i = T/T_k$ değerlerini hesaplayın.',
      'Genelleştirilmiş diyagramdan **sıkıştırılabilirlik çarpanı $z$** değerini okuyun ve $v = z RT/P$ hesaplayın.',
    ],
    theory: [
      {
        heading: 'İdeal Olmama Durumunun $z$ ile Ölçülmesi',
        body: '**Sıkıştırılabilirlik çarpanı** $z$, bir gazın gerçek özgül hacmini aynı $P$ ve $T$ değerlerinde ideal gaz denkleminin öngördüğü değerle karşılaştırır. İdeal bir gaz için $z = 1$\'dir; $z$, $1$\'den ne kadar uzaklaşırsa moleküller arası kuvvetler ve moleküler hacim etkileri o kadar güçlüdür.',
        formula: 'z = \\frac{v_{\\text{gercek}}}{v_{\\text{ideal}}} = \\frac{Pv}{RT}',
        bullets: [
          'Gazlar **$P$ çok düşükken** ($P \\ll P_k$) veya **$T > 2T_k$** ve $P < 5P_k$ iken neredeyse ideal davranır ($z \\approx 1$).',
          'Kritik nokta yakınında su buharı için ideal gaz hataları yaklaşık $290\\%$\'ye ulaşabilir.',
        ],
      },
      {
        heading: 'Karşılık Gelen Haller İlkesi',
        body: 'Basınç ve sıcaklık kritik sabitlerle normalize edildiğinde tüm gazlar benzer davranır — aynı **indirgenmiş koordinatlarda** $(P_i, T_i)$ yaklaşık olarak aynı $z$ değerini paylaşırlar. Bu sayede tek bir **genelleştirilmiş sıkıştırılabilirlik diyagramı** (Nelson-Obert), çoğu gaz için gerçek gaz hacimlerini yaklaşık $5\\%$ hata payıyla tahmin etmeye olanak tanır.',
        formula: 'P_i = \\frac{P}{P_k}, \\qquad T_i = \\frac{T}{T_k}, \\qquad v_i = \\frac{v}{v_k}',
      },
      {
        heading: 'Klasik Gerçek Gaz Hal Denklemleri',
        body: 'Analitik çalışmalar veya yazılım tabloları için daha hassas denklemler, moleküler çekimi ve sonlu moleküler hacmi temsil eden ampirik sabitler ekler.',
        table: {
          headers: ['Hal Denklemi', 'Biçim / Temel Sabitler'],
          rows: [
            ['**Van der Waals** (2 sabit)', '$\\left(P + \\frac{a}{v^2}\\right)(v - b) = RT$, $\\;a = \\frac{27}{64}\\frac{R^2 T_k^2}{P_k}$, $\\;b = \\frac{RT_k}{8P_k}$'],
            ['**Redlich-Kwong** (2 sabit)', '$P = \\frac{RT}{v-b} - \\frac{a}{T^{1/2}v(v+b)}$'],
            ['**Beattie-Bridgeman** (5 sabit)', 'Orta yoğunluklar için $A_0, a, B_0, b, c$ sabitlerini kullanır'],
            ['**Benedict-Webb-Rubin** (8 sabit)', '$e^{-\\gamma/v^2}$ terimli yüksek hassasiyetli denklem'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'İndirgenmiş sıcaklık $T_i = T/T_k$ değerini hesaplarken her zaman **mutlak Kelvin** kullanın ve $P$ ile $P_k$ birimlerini eşleştirin (ikisi de $\\text{MPa}$ veya ikisi de $\\text{kPa}$).',
        },
      },
    ],
    examples: realGasesCompressibilityExamples,
  },
  {
    id: 'thermo-ch2-problems',
    branchId: 'thermo-ch2',
    title: 'Bölüm 2 Problemleri ve Çözümleri',
    titleEn: 'Chapter 2 Problems',
    totalLectureExamples: ch2ProblemsExamples.length,
    generalFormLatex: 'y = y_s + x(y_b - y_s), \\qquad PV = mRT, \\qquad PV^n = C',
    previewExampleLatex: 'x = \\frac{v - v_s}{v_b - v_s}, \\qquad z = \\frac{Pv}{RT}',
    shortHint: '21 bölüm sonu problemi: özellik tabloları, interpolasyon, rijit tanklar, ideal ve politropik piston-silindirler',
    algorithm: [
      'Önce maddeyi belirleyin ve verilen $(P, T)$ değerlerini $(P_d, T_d)$ ile veya $(P, v)$ değerlerini $(v_s, v_b)$ ile karşılaştırarak **faz bölgesini** tespit edin.',
      'İlgili doymuş veya kızgın buhar tablosundan tam satırları okuyun; $P$ veya $T$ iki satır arasında kalıyorsa **doğrusal interpolasyon** uygulayın.',
      '**Rijit tanklarda** özgül hacim $v = V/m$ sabit kalır; ısıtma sonrasındaki tek faz sonucunu tahmin etmek için $v$\'yi $v_k$ ile karşılaştırın.',
      '**Stoperli piston-silindirlerde** işlemi stoperlere çarpana kadar sabit-$P$ hareketi ve ardından sabit-$V$ ısıtma veya soğutma olarak ikiye bölün.',
    ],
    theory: [
      {
        heading: 'Bölüm 2 Bölüm Sonu Problemlerinin Kapsamı',
        body: 'Bu **21 çözümlü problem** (Bölüm 2, Kısım 2.10, s. 67–72), Bölüm 2\'de işlenen tüm özellik belirleme akışlarını ilgili özellik tablosu satırlarına doğrudan bağlantılarla pekiştirir.',
        bullets: [
          '**Problem 2.1–2.7:** Çok maddeli tablo tamamlama ve faz belirleme (su, amonyak, R-12, R-134a, $\\text{N}_2$, $\\text{CO}_2$).',
          '**Problem 2.8–2.16:** Islak karışım kuruluk derecesi, $P$-$T$ ergime eğimi, ideal gaz hata kontrolleri, rijit tanklar, ağırlıklı kapak altında kaynama ve kritik hacim yorumu.',
          '**Problem 2.17–2.21:** Kapalı sistem ideal gaz hal değişimleri (izobarik, izotermal $PV=C$, politropik $PV^n=C$) ve stoperli iki aşamalı piston-silindir işlemleri.',
        ],
      },
      {
        heading: 'Sınav İçin Güvenli Tablo Okuma Kontrol Listesi',
        body: 'Özellik tablosu problemlerindeki hataların çoğu birim uyuşmazlığından veya faz testinin atlanmasından kaynaklanır.',
        table: {
          headers: ['Kontrol', 'Pratik Kural'],
          rows: [
            ['Basınç birimleri', '$\\text{kPa}$ ile $\\text{MPa}$ uyumunu kontrol edin ($1\\text{ MPa} = 1000\\text{ kPa} = 10\\text{ bar}$).'],
            ['Sıvı özgül hacmi', 'Tablolar $v_s \\times 1000$ listeler; $v$ veya $Pv$ kullanmadan önce $1000$\'e bölün!'],
            ['İç enerji sağlama kontrolü', '$u = h - Pv$ eşitliğini doğrulayın ($P$: $\\text{kPa}$, $v$: $\\text{m}^3/\\text{kg}$).'],
            ['Sıkıştırılmış sıvı', 'Tablo satırı yoksa $v \\approx v_{s@T}$ ve $h \\approx h_{s@T} + v_{s@T}(P - P_{d@T})$ kullanın.'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'Doğrudan okuma veya doğrusal interpolasyon için kullanılan vurgulanmış tablo satırlarını görmek için aşağıdaki herhangi bir problemde **Tabloları Göster** düğmesine tıklayın.',
        },
      },
    ],
    examples: ch2ProblemsExamples,
  },
];
