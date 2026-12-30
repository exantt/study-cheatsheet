import type { Topic } from '../../../../../../types/course';
import {
  cyclesEfficiencyExamples,
  firstLawClosedExamples,
  firstLawIdealGasExamples,
  firstLawPureSubstanceExamples,
} from '../examples/chapter04';
import { ch4ProblemsExamples } from '../examples/chapter04Problems';

export const ch4Topics: Topic[] = [
  {
    id: 'thermo-first-law-closed',
    branchId: 'thermo-ch4',
    title: 'Birinci Kanun, Enerji ve Özgül Isılar',
    titleEn: 'First Law & Specific Heats',
    totalLectureExamples: firstLawClosedExamples.length,
    generalFormLatex: 'Q_{12} - W_{12} = \\Delta U + \\Delta KE + \\Delta PE',
    previewExampleLatex: 'Q_{12} - W_{12} = U_2 - U_1',
    shortHint: 'Enerjinin korunumu, işaret kuralları, entalpi h = u + Pv, özgül ısılar cv ve cp',
    algorithm: [
      'Durgun kapalı sistem için Birinci Kanunu yazın: **$Q_{12} - W_{12} = U_2 - U_1$** (hız veya yükseklik değişimi yoksa $KE$ ve $PE$ terimlerini ihmal edin).',
      'İşaretleri titizlikle atayın: **sisteme giren $Q > 0$**, **sistemden çıkan $W > 0$** (genişleme), **sisteme giren $W < 0$** (sıkıştırma, kanatlı çark, elektrik işi).',
      'Sınırdan geçen **tüm** işleri dahil edin: $W_{12} = W_{hs} + W_{\\text{paddle}} + W_e$.',
      'Hız (debi/güç) sorularında $dt$ ile bölün: $\\dot{Q} - \\dot{W} = dE/dt$.',
    ],
    theory: [
      {
        heading: 'Hal Değişimleri ve Çevrimler İçin Enerjinin Korunumu',
        body: 'Isı $\\delta Q$ ve iş $\\delta W$ tek başlarına yola bağlıdır. Buna karşın deneyler (Joule), bunların farkı olan $\\delta Q - \\delta W$ değerinin **yalnızca uç hallere** bağlı olduğunu kanıtlar ve toplam enerji özelliği $E = U + KE + PE$ tanımını ortaya koyar. Kapalı herhangi bir çevrim boyunca $\\oint dE = 0$ olduğundan net ısı net işe eşittir.',
        formula: '\\oint \\delta Q = \\oint \\delta W, \\qquad Q_{12} - W_{12} = U_2 - U_1 + m\\frac{V_2^2 - V_1^2}{2} + mg(z_2 - z_1)',
      },
      {
        heading: 'Entalpi ve Özgül Isılar ($c_v, c_p$)',
        body: 'Sabit hacimde ısıtma tüm enerjiyi iç enerjiye aktarır ($\\delta Q = dU$), sabit basınçta ısıtma ise aynı zamanda sınır işi de üretir ve doğal olarak **entalpi** $H = U + PV$ kavramını ortaya çıkarır.',
        formula: 'h = u + Pv, \\qquad c_v = \\left(\\frac{\\partial u}{\\partial T}\\right)_v, \\qquad c_p = \\left(\\frac{\\partial h}{\\partial T}\\right)_p',
        callout: {
          kind: 'warning',
          text: 'Çift negatif işaretlere dikkat edin! Sistem **üzerine** $100\\text{ kJ}$ iş yapıldığında ($W = -100\\text{ kJ}$), $Q - (-100) = Q + 100$ olur.',
        },
      },
    ],
    examples: firstLawClosedExamples,
  },
  {
    id: 'thermo-first-law-ideal-gas',
    branchId: 'thermo-ch4',
    title: 'İdeal Gazlar İçin Birinci Kanun',
    titleEn: 'Ideal Gas First Law',
    totalLectureExamples: firstLawIdealGasExamples.length,
    generalFormLatex: '\\Delta U = m c_{vo}(T_2 - T_1), \\qquad \\Delta H = m c_{po}(T_2 - T_1)',
    previewExampleLatex: 'c_{po} - c_{vo} = R, \\qquad k = \\frac{c_{po}}{c_{vo}}',
    shortHint: 'Mayer bağıntısı, cv/cp oranları, izokorik/izobarik/izotermal/politropik Q ve W',
    algorithm: [
      'Çalışma akışkanının bir **ideal gaz** olduğunu doğrulayın; böylece $u = u(T)$ ve $h = h(T)$ yalnızca sıcaklığa bağlıdır.',
      'Eksik bir özgül ısı varsa **Mayer bağıntısını** $c_{po} - c_{vo} = R$ ve $k = c_{po}/c_{vo}$ kullanın.',
      'Hal değişimini belirleyin ($V=C$, $P=C$, $T=C$, $PV^n=C$ veya denge dışı) ve kesin $W_{12}$ ile $Q_{12}$ bağıntılarını uygulayın.',
      'Çok kademeli stoplu piston veya yay sorularında adım adım çözüm yapın ve toplam $\\Delta U = m c_{vo}(T_{\\text{end}} - T_1)$ değerini kontrol edin.',
    ],
    theory: [
      {
        heading: 'Sıfır Basınç Özgül Isıları ve Mayer Bağıntısı',
        body: 'İdeal gazlar için $du = c_{vo}\\,dT$ ve $dh = c_{po}\\,dT$ bağıntıları **her** hal değişimi için geçerlidir (yalnızca sabit $V$ veya sabit $P$ için değil!). $h = u + RT$ ifadesinin diferansiyelini almak Mayer bağıntısını verir.',
        formula: 'c_{po} - c_{vo} = R, \\qquad k = \\frac{c_{po}}{c_{vo}}, \\qquad c_{vo} = \\frac{R}{k - 1}, \\qquad c_{po} = \\frac{kR}{k - 1}',
      },
      {
        heading: 'Yarı-Dengeli İdeal Gaz Hal Değişimleri Ana Tablosu',
        body: 'Sabit özgül ısılar varsayımıyla kapalı sistemler için iş ve ısı formülleri:',
        table: {
          headers: ['Hal Değişimi', 'İş $W_{12}$', 'Isı Transferi $Q_{12}$'],
          rows: [
            ['İzokorik ($V = C$)', '$0$', '$m c_{vo}(T_2 - T_1)$'],
            ['İzobarik ($P = C$)', '$P(V_2 - V_1)$', '$m c_{po}(T_2 - T_1)$'],
            ['İzotermal ($T = C$)', '$P_1 V_1 \\ln\\frac{V_2}{V_1}$', '$Q_{12} = W_{12}$ ($\\Delta U = 0$)'],
            ['Politropik ($PV^n = C$)', '$\\frac{mR(T_2 - T_1)}{1 - n}$', '$m\\frac{k - n}{1 - n} c_{vo}(T_2 - T_1)$'],
            ['Denge dışı ($P_k = C$)', '$P_k(V_2 - V_1)$', '$W_{12} + m c_{vo}(T_2 - T_1)$'],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'İç enerji bir hal fonksiyonudur: çok adımlı $1 \\to 2 \\to 3 \\to 4$ hal değişiminde toplam ısıyı tek adımda $Q_{14} = m c_{vo}(T_4 - T_1) + W_{14}$ bağıntısıyla bulabilirsiniz.',
        },
      },
    ],
    examples: firstLawIdealGasExamples,
  },
  {
    id: 'thermo-first-law-pure-substance',
    branchId: 'thermo-ch4',
    title: 'Saf Maddeler İçin Birinci Kanun',
    titleEn: 'Pure Substance First Law',
    totalLectureExamples: firstLawPureSubstanceExamples.length,
    generalFormLatex: 'Q_{12} - W_{12} = m(u_2 - u_1), \\qquad u = h - Pv',
    previewExampleLatex: 'Q_{P=C} = m(h_2 - h_1)',
    shortHint: 'Tablo tabanlı u ve h, sabit V/P/T ve politropik buhar ile soğutucu akışkan hal değişimleri',
    algorithm: [
      'Özellik tablolarını kullanarak **1. hali** ve **2. hali** belirleyin ($v, h$ değerlerini bulun; $u$ tabloda yoksa $u = h - Pv$ hesaplayın).',
      'Hal değişimi kısıtına göre hareketli sınır işini $W_{12}$ hesaplayın ($V=C \\to 0$, $P=C \\to mP(v_2 - v_1)$, $PV^n=C \\to \\frac{P_2 V_2 - P_1 V_1}{1-n}$).',
      '$Q_{12} = m(u_2 - u_1) + W_{12}$ bağıntısında (veya $P = \\text{const}$ iken doğrudan $Q_{12} = m(h_2 - h_1)$) yerine koyun.',
      '$Pv$ çarpımının $h$ ve $u$ ile uyumlu $\\text{kJ/kg}$ birimini vermesi için $P$ değerini her zaman $\\text{kPa}$ birimine çevirin.',
    ],
    theory: [
      {
        heading: '$c_v \\Delta T$ Yerine Tablo Özellikleri Kullanılır',
        body: 'İdeal gazlardan farklı olarak buhar ve soğutucu akışkanlar faz değişimine ve güçlü moleküller arası kuvvetlere maruz kalır; bu yüzden saf bir madde için **asla** $\\Delta u = c_v \\Delta T$ yazmayın. Bunun yerine $v$ ve $h$ (veya $u$) değerlerini doğrudan özellik tablolarından okuyun.',
        table: {
          headers: ['Hal Değişimi', 'İş $W_{12}$', 'Isı $Q_{12}$'],
          rows: [
            ['İzokorik ($v_2 = v_1$)', '$0$', '$m(u_2 - u_1)$'],
            ['İzobarik ($P_2 = P_1$)', '$mP_1(v_2 - v_1)$', '$m(h_2 - h_1)$'],
            ['Islak buhar izotermal ($T = C$)', '$mP_d(v_2 - v_1)$', '$m(h_2 - h_1)$'],
            ['Politropik ($PV^n = C$)', '$\\frac{P_2 V_2 - P_1 V_1}{1 - n}$', '$m(u_2 - u_1) + W_{12}$'],
          ],
        },
        callout: {
          kind: 'warning',
          text: '**İzobarik** hal değişimlerinde ($P = C$), $Q = m\\Delta h$ yalnızca **mil veya elektrik işi yoksa** geçerlidir! Kanatlı çark veya ısıtıcı mevcutsa $Q - (W_{hs} + W_{\\text{other}}) = m\\Delta u$ bağıntısını kullanın.',
        },
      },
    ],
    examples: firstLawPureSubstanceExamples,
  },
  {
    id: 'thermo-cycles-efficiency',
    branchId: 'thermo-ch4',
    title: 'Termodinamik Çevrimler ve Verim',
    titleEn: 'Cycles & Thermal Efficiency',
    totalLectureExamples: cyclesEfficiencyExamples.length,
    generalFormLatex: '\\eta_{\\text{th}} = \\frac{W_{\\text{net}}}{Q_{\\text{in}}} = 1 - \\frac{Q_{\\text{out}}}{Q_{\\text{in}}}',
    previewExampleLatex: '\\sum W_i = \\sum Q_i',
    shortHint: 'Net iş = net ısı, P-V kapalı alanı, pozitif ısı girişi Q_in, ısıl verim',
    algorithm: [
      'Her köşe halindeki $(P, V, T)$ değerlerini tablolaştırın ve her hal değişimi kolu için $W_i$ ile $Q_i$ değerlerini hesaplayın.',
      'Kapanış kontrolü yapın: $\\oint dU = 0$ olduğundan (yuvarlama payı içinde) **$\\sum W_i = \\sum Q_i$** eşitliğini doğrulayın.',
      'Toplam ısı girişini bulmak için **yalnızca pozitif** ısı transferlerini toplayın: $Q_{\\text{in}} = \\sum_{Q_i > 0} Q_i$.',
      'Isıl verimi $\\eta_{\\text{th}} = W_{\\text{net}} / Q_{\\text{in}}$ ile hesaplayın ve $0 < \\eta_{\\text{th}} < 1$ olduğunu doğrulayın.',
    ],
    theory: [
      {
        heading: 'Bir Çevrim Boyunca Enerji Dengesinin Kapatılması',
        body: 'Bir çevrimde çalışma akışkanı başlangıç haline geri döner; dolayısıyla iç enerji değişimi sıfırdır ($\\oint dU = 0$). Geometrik olarak $P$-$V$ diyagramında **saat yönünde** dönen bir çevrim, çevrelenen alana eşit pozitif net iş ($W_{\\text{net}} > 0$, güç çevrimi) üretir.',
        formula: 'W_{\\text{net}} = Q_{\\text{net}}, \\qquad \\eta_{\\text{th}} = \\frac{W_{\\text{net}}}{Q_{\\text{in}}}',
        callout: {
          kind: 'tip',
          text: 'Sık yapılan sınav tuzağı: $W_{\\text{net}}$ değerini $Q_{\\text{in}}$ yerine $Q_{\\text{net}}$ değerine bölmek her zaman $100\\%$ verir! $Q_{\\text{in}}$ yalnızca eklenen ısıyı ($Q_i > 0$) içerir, atılan ısıyı asla içermez.',
        },
      },
    ],
    examples: cyclesEfficiencyExamples,
  },
  {
    id: 'thermo-ch4-problems',
    branchId: 'thermo-ch4',
    title: 'Bölüm 4 Soruları ve Çözümleri',
    titleEn: 'Chapter 4 Problems & Solutions',
    totalLectureExamples: ch4ProblemsExamples.length,
    generalFormLatex: 'Q_{12} - W_{12} = m(u_2 - u_1), \\qquad \\eta_{\\text{th}} = \\frac{W_{\\text{net}}}{Q_{\\text{in}}}',
    previewExampleLatex: 'Q_B = m_B(u_{B2} - u_{B1}) - W_A + W_{\\text{other}}',
    shortHint: '19 bölüm sonu sorusu: ideal gaz çevrimleri, stoplar, rijit tanklar, bölünmüş silindirler, yay+stop',
    algorithm: [
      'Önce her sistemi sınıflandırın: **tek gaz** (Tablo E5), **saf madde** (gerçek $u_s = h_s - Pv_s$ ile Tablo E8/E9) veya **bağlı bölünmüş silindir** ($V_A + V_B = C$, $W_{B,hs} = -W_A$).',
      'Her kolda $v_s$ ve $v_b$ değerlerine karşı **faz sınırlarını** kontrol edin — stoplardan kalkan pistonlar (S4.10 gibi) doğrudan kızgın buhar bölgesine geçebilir.',
      'Sınırdan geçen **tüm** işleri dahil edin ($W_{hs}$, $W_{\\text{paddle}}$, $W_e$) ve S4.2 ile S4.4–S4.7 sorularında $\\sum W_i = \\sum Q_i$ çevrim kapanışını doğrulayın.',
      'Aşırı kısıtlanmış veya baskı hatası içeren soru metinlerine (her soru notunda işaretlenmiştir) dikkat edin ve Birinci ile İkinci Kanunlara göre doğrulayın.',
    ],
    theory: [
      {
        heading: 'Soru Haritası ve Bilinen Ders Kitabı Hataları (4.1–4.19)',
        body: 'Bölüm 4\'teki (`4.12`, s. 152–158) tüm 19 bölüm sonu sorusu gerçek $u_s = h_s - Pv_s$ değerleri kullanılarak doğrudan Tablo E5 ve E8\'den çözülmüştür. Aşağıda özetlenen baskı hatalarına dikkat edin.',
        table: {
          headers: ['Sorular', 'Temel Sistem ve Hal Değişimi', 'Dikkat Edilecekler'],
          rows: [
            ['**4.1–4.2**', 'Politropik hava ve 3 kollu hava çevrimi', 'S4.1 çizimi $0.2\\text{ m}^3$ yerine $0.05\\text{ kg}$ ve $89.9^\\circ\\text{C}$ yerine $T_2 = 110^\\circ\\text{C}$ basar'],
            ['**4.3–4.4**', 'Stoplu ıslak buhar soğutma ve 4 kollu çevrim', 'S4.4, $200^\\circ\\text{C}$\'de E8.3-200kPa kullanır (kesin $P_1 = 198.54\\text{ kPa}$ çevrimi kapatır)'],
            ['**4.5–4.7**', 'Ar, $\\text{N}_2$ ve Ne ideal gaz çevrimleri', 'S4.6\'da yuvarlanmış $k = 1.400$ ile $c_{po}/c_{vo} = 1.3985$ kapanışı $0.5\\%$ kaydırır'],
            ['**4.8–4.10**', 'Stoplar (su), kırılan stoplar (hava), ıslak buhar', 'S4.9 2. kanunu ihlal eder ($T_{3s} > T_3$); S4.10\'da Tablo E8.2 $u_s(100\\text{ kPa})$ değerini hatalı basar'],
            ['**4.11–4.13**', 'Rijit hava tankları (kanatlı çark, soğutma, ısıtıcı)', '$P$\'yi $\\text{kPa}$ ve $T$\'yi $\\text{K}$ birimine çevirin; ısıtıcı işi $W_e < 0$ sisteme girer'],
            ['**4.14–4.18**', 'Bölünmüş silindirler (hava/$\\text{N}_2$/$\\text{O}_2$ + buhar)', 'S4.15 A/B etiketlerini değiştirir ve $W_p$\'yi ısı yazar; S4.16 $12\\text{ kg}$ basar ($1.2\\text{ kg}$ gerekir); S4.17–18\'de $n$ vs $k$ farkına dikkat edin'],
            ['**4.19**', 'Yay + üst stoplu buhar silindiri', 'Lineer yay eğimi $dP/dV = k/A_p^2 = 62500\\text{ kPa/m}^3$; kızgın buhar olarak biter'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'Tablo E8.2, $P$ değerini $1000 v_s$ ile çarptığı için $50$ ile $160\\text{ kPa}$ arasındaki birkaç satırda $u_s$ değerini hatalı basar (örn. $100\\text{ kPa}$\'da $417.41\\text{ kJ/kg}$ yerine $313.17$). $v_s$ değerini $\\text{m}^3/\\text{kg}$ olarak alıp her zaman **$u_s = h_s - P v_s$** değerini yeniden hesaplayın!',
        },
      },
    ],
    examples: ch4ProblemsExamples,
  },
];
