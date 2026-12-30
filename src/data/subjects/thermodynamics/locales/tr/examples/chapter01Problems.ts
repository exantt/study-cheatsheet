import type { WorkedExample } from '../../../../../../types/course';

export const ch1ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-1-p1',
    source: 'Bölüm 1, Soru 1 (s. 22–23)',
    problem: 'Temel termodinamik tanımlarını (sistemler, sınırlar, haller, hal değişimleri, çevrimler, özgül özellikler ve basınç terminolojisi) kapsayan 21 boşluk doldurma ifadesinin (a)–(u) tamamını doldurunuz.',
    problemMath: '\\text{(a)--(u): sistemler, sinirlar, haller, hal degisimleri, ozellikler \\& basinc}',
    steps: [
      {
        title: 'Şıklar (a)–(e): Sistemler, çevre ve sınırlar',
        explanation:
          '**(a)** **Kapalı sistem** (*kontrol kütlesi*): analiz için seçilen sabit miktarda madde; sınırından kütle geçişi olmaz. ' +
          '**(b)** **Çevre** (doğrudan etkileşimde bulunan komşu bölgeye **yakın çevre** denir): sistemin dışındaki kütle veya bölge. ' +
          '**(c)** **Sınır**: sistemi çevresinden ayıran gerçek veya hayali yüzey. ' +
          '**(d)** **Kontrol hacmi** (*açık sistem*): sınırından hem kütle hem de enerjinin geçebildiği, uzayda seçilen bölge. ' +
          '**(e)** **Kontrol yüzeyi**: bir kontrol hacmini çevreleyen gerçek veya hayali sınır.',
      },
      {
        title: 'Şıklar (f)–(i): Sınır gösterimleri, kütle ve özel sistemler',
        explanation:
          '**(f)** **Sürekli çizgiler** kapalı sistem sınırını, **kesikli çizgiler** ise kontrol yüzeyini (açık sistem) temsil eder. ' +
          '**(g)** **Kütle** (**sabit kütle**) kapalı bir sistemin sınırından geçemez; yalnızca enerji (ısı veya iş) geçebilir. ' +
          '**(h)** **Adyabatik sistem**: sınırından ısı geçişi olmayan ($Q = 0$), ısıl olarak yalıtılmış sistem; ancak iş alışverişine izin verilir. ' +
          '**(i)** **İzole sistem**: çevresiyle ne kütle ne de enerji (ısı veya iş) alışverişinde bulunan sistem ($Q = 0, W = 0$).',
      },
      {
        title: 'Şıklar (j)–(n): Hal, hal değişimi ve denge',
        explanation:
          '**(j)** **Hal** ve **özellikler**: bir sistemin belirli bir andaki durumu; makroskopik **özellikleriyle** eksiksiz biçimde tanımlanır. ' +
          '**(k)** **Hal değişimi**: bir sistemin bir denge halinden başka bir denge haline uğradığı herhangi bir dönüşüm. ' +
          '**(l)** **İlk hal**, **son hal** ve **ara haller**: bir hal değişimi yolu boyunca başlangıç noktası, bitiş noktası ve sürekli haller dizisi. ' +
          '**(m)** **Sözde denge** (*quasi-statik*) hal değişimi: sistemin her an dengeye sonsuz küçük ölçüde yakın kalacağı kadar yavaş ilerler (sürekli çizgi ile çizilir). ' +
          '**(n)** **Dengesiz** hal değişimi: dengeden hızlı veya sonlu sapmalar içerir ve ara halleri tanımsız bırakır (kesikli çizgi ile çizilir).',
      },
      {
        title: 'Şıklar (o)–(r): Çevrim, özgül hacim, yoğunluk ve basınç',
        explanation:
          '**(o)** **Çevrim**: sistemi ilk haline geri döndüren hal değişimleri dizisi (herhangi bir $B$ özelliği için $\\oint dB = 0$). ' +
          '**(p)** **Özgül hacim** ($v = V/m$): birim kütle başına toplam hacim; birimi $\\text{m}^3/\\text{kg}$ olan yeğin bir özelliktir. ' +
          '**(q)** **Yoğunluk** ($\\rho = m/V = 1/v$): birim hacim başına kütle; birimi $\\text{kg/m}^3$\'tür. ' +
          '**(r)** **Basınç** ($P = F_n/A$): bir akışkanın birim alana uyguladığı normal kuvvet; SI birimi **paskal**dır ($1\\text{ Pa} = 1\\text{ N/m}^2$).',
      },
      {
        title: 'Şıklar (s)–(u): Efektif, mutlak, vakum ve hidrostatik basınç',
        explanation:
          '**(s)** **Gösterge** (*efektif*) **basıncı** ($P_{\\text{ef}}$) yerel atmosfer basıncına göre okunur; dolayısıyla **mutlak basınç**, atmosfer basıncı ile efektif basıncın toplamına eşittir ($P = P_{\\text{atm}} + P_{\\text{ef}}$). ' +
          '**(t)** **Vakum basıncı** ($P_v = P_{\\text{atm}} - P$), yerel atmosfer basıncının altındaki basıncı ölçer (negatif gösterge basıncına karşılık gelir). ' +
          '**(u)** **Hidrostatik basınç** ($\\Delta P = \\rho g h$), $\\rho$ yoğunluklu ve $h$ düşey yüksekliğindeki durgun bir akışkan sütununun oluşturduğu basınç farkıdır.',
        math: 'v = \\frac{V}{m} = \\frac{1}{\\rho}, \\qquad P = P_{\\text{atm}} + P_{\\text{ef}} = P_{\\text{atm}} - P_v, \\qquad \\Delta P = \\rho g h',
      },
    ],
    answerMath: '\\text{Tum 21 bosluk (a)--(u) 5 kavramsal grup halinde yanitlandi}',
    note: 'Boşluk doldurma maddeleri (a)–(u), Bölüm 1 terminoloji tekrarındaki her temel terimi kapsayacak şekilde tematik olarak gruplandırılmıştır.',
  },
  {
    id: 'td-1-p2',
    source: 'Bölüm 1, Soru 2 (s. 23)',
    problem: 'Termodinamiğin Sıfırıncı Yasasını ifade ediniz ve sıcaklık ölçümündeki pratik rolünü açıklayınız.',
    problemMath: '(A \\text{ eq. } C) \\;\\text{ and }\\; (B \\text{ eq. } C) \\implies (A \\text{ eq. } B)',
    steps: [
      {
        title: 'Isıl dengeyi tanımla',
        explanation: 'Isıl temasa getirilen iki cisim, aralarındaki ısı akışı durduğunda ve gözlenen özellikleri artık değişmediğinde **ısıl dengeye** ulaşır. Bu noktada her iki cisim aynı sıcaklığı paylaşır.',
      },
      {
        title: 'Sıfırıncı Yasayı ifade et (geçişlilik)',
        explanation: '$A$ cismi üçüncü bir $C$ cismi ile ısıl dengedeyse ve $B$ cismi de $C$ cismi ile ısıl dengedeyse, $A$ ve $B$ cisimleri — doğrudan temas ettirilmeseler bile — birbirleriyle ısıl dengededir.',
        math: 'T_A = T_C \\quad \\text{and} \\quad T_B = T_C \\implies T_A = T_B',
      },
      {
        title: 'Termometre ilkesini açıkla',
        explanation: '$C$ cismi bir **termometre** görevi görür. $C$\'nin ölçülebilir bir termometrik özelliğini (cıva sütunu yüksekliği veya elektriksel direnç gibi) sabit referans noktalarına göre kalibre ederek, $A$ ve $B$\'yi birbirine dokundurmadan sıcaklıklarını karşılaştırabiliriz. Bu yasa daha sonra formüle edilmesine rağmen mantıksal olarak Birinci ve İkinci Yasalardan önce geldiği için *Sıfırıncı* Yasa olarak adlandırılır.',
      },
    ],
    answerMath: 'T_A = T_C,\\; T_B = T_C \\implies T_A = T_B',
  },
  {
    id: 'td-1-p3',
    source: 'Bölüm 1, Soru 3 (s. 23)',
    problem: 'Hacmi $2000\\text{ L}$ olan bir tank $500\\text{ kg}$ akışkan almaktadır. Akışkanın yoğunluğunu ($\\rho$) ve özgül hacmini ($v$) bulunuz.',
    problemMath: 'V = 2000\\text{ L}, \\qquad m = 500\\text{ kg}, \\qquad \\rho = ?, \\quad v = ?',
    steps: [
      {
        title: 'Hacmi metreküpe çevir',
        explanation: '$V$\'yi temel SI birimlerinde ifade etmek için $1\\text{ L} = 10^{-3}\\text{ m}^3$ dönüşümünü kullanın.',
        math: 'V = 2000\\text{ L} = 2000 \\times 10^{-3}\\text{ m}^3 = 2\\text{ m}^3',
      },
      {
        title: 'Yoğunluğu hesapla',
        explanation: 'Toplam kütleyi toplam hacme bölün.',
        math: '\\rho = \\frac{m}{V} = \\frac{500\\text{ kg}}{2\\text{ m}^3} = 250\\text{ kg/m}^3',
      },
      {
        title: 'Özgül hacmi hesapla',
        explanation: 'Yoğunluğun çarpmaya göre tersini alın (veya hacmi kütleye bölün).',
        math: 'v = \\frac{1}{\\rho} = \\frac{V}{m} = \\frac{2\\text{ m}^3}{500\\text{ kg}} = 0.004\\text{ m}^3/\\text{kg}',
      },
    ],
    answerMath: '\\rho = 250\\text{ kg/m}^3, \\qquad v = 0.004\\text{ m}^3/\\text{kg}',
  },
  {
    id: 'td-1-p4',
    source: 'Bölüm 1, Soru 4 (s. 23)',
    problem: 'Bir depolama tankı, yoğunluğu $\\rho = 1000\\text{ kg/m}^3$ olan $2\\text{ ton}$ su almaktadır. Tankın hacmini ($V$) belirleyiniz.',
    problemMath: 'm = 2\\text{ ton} = 2000\\text{ kg}, \\qquad \\rho = 1000\\text{ kg/m}^3, \\qquad V = ?',
    steps: [
      {
        title: 'Kütleyi kilograma çevir',
        explanation: 'Bir metrik ton $1000\\text{ kg}$\'a eşittir.',
        math: 'm = 2\\text{ ton} \\times 1000\\text{ kg/ton} = 2000\\text{ kg}',
      },
      {
        title: 'Yoğunluktan hacmi çöz',
        explanation: '$\\rho = m/V$ bağıntısını $V = m/\\rho$ olarak düzenleyin.',
        math: 'V = \\frac{m}{\\rho} = \\frac{2000\\text{ kg}}{1000\\text{ kg/m}^3} = 2\\text{ m}^3 = 2000\\text{ L}',
      },
    ],
    answerMath: 'V = 2\\text{ m}^3 = 2000\\text{ L}',
  },
  {
    id: 'td-1-p5',
    source: 'Bölüm 1, Soru 5 (s. 24)',
    problem: 'Bir kazandaki manometre $16\\text{ atu}$ göstermektedir ve atmosfer basıncı $P_{\\text{atm}} = 1\\text{ at}$\'tır. Kazanın içindeki mutlak basıncı teknik birimlerde ($\\text{ata}$) ve SI birimlerinde ($\\text{kPa}$, $\\text{bar}$) bulunuz.',
    problemMath: 'P_{\\text{ef}} = 16\\text{ atu}, \\qquad P_{\\text{atm}} = 1\\text{ at}',
    steps: [
      {
        title: 'Teknik birimlerde mutlak basıncı hesapla',
        explanation: 'Mutlak teknik atmosfer ($\\text{ata}$) elde etmek için gösterge okumasına atmosfer basıncını ekleyin.',
        math: 'P_m = P_{\\text{ef}} + P_{\\text{atm}} = 16 + 1 = 17\\text{ ata}\\;\\left(\\frac{\\text{kp}}{\\text{cm}^2}\\right)',
      },
      {
        title: 'Kilopaskala çevir',
        explanation: '$1\\text{ at} = 98.0665\\text{ kPa}$ tam dönüşüm çarpanı ile çarpın.',
        math: 'P_m = 17 \\times 98.0665\\text{ kPa} = 1667.1305\\text{ kPa}',
      },
      {
        title: 'Bar birimine çevir',
        explanation: 'Basıncı $\\text{bar}$ cinsinden ifade etmek için $100\\text{ kPa/bar}$\'a bölün.',
        math: 'P_m = \\frac{1667.1305\\text{ kPa}}{100\\text{ kPa/bar}} = 16.6713\\text{ bar} \\approx 16.67\\text{ bar}',
      },
    ],
    answerMath: 'P_m = 17\\text{ ata} = 1667.13\\text{ kPa} \\approx 16.67\\text{ bar}',
    note: 'Standart atmosfer ($1\\text{ atm} = 101.325\\text{ kPa}$) cinsinden bu değer $P_m = 16.45\\text{ atm}$\'ye karşılık gelir.',
  },
  {
    id: 'td-1-p6',
    source: 'Bölüm 1, Soru 6 (s. 24)',
    problem: 'Atmosfer basıncının $P_{\\text{atm}} = 100\\text{ kPa}$ olduğu bir ortamda, bir tank üzerindeki vakummetre $75\\text{ kPa}$ göstermektedir. Tankın içindeki mutlak basıncı belirleyiniz.',
    problemMath: 'P_v = 75\\text{ kPa}, \\qquad P_{\\text{atm}} = 100\\text{ kPa}, \\qquad P_m = ?',
    steps: [
      {
        title: 'Vakum okumasını atmosfer basıncından çıkar',
        explanation: 'Vakum basıncı, mutlak basıncın $P_{\\text{atm}}$\'nin ne kadar altında olduğunu gösterir; bu nedenle $P_m = P_{\\text{atm}} - P_v$ olur.',
        math: 'P_m = P_{\\text{atm}} - P_v = 100\\text{ kPa} - 75\\text{ kPa} = 25\\text{ kPa}',
      },
    ],
    answerMath: 'P_m = 25\\text{ kPa}',
  },
  {
    id: 'td-1-p7',
    source: 'Bölüm 1, Soru 7 (s. 24)',
    problem: 'Su dolu bir U-tüp manometre bir gaz tankına bağlanmıştır ve açık kol tank kolundan $h = 80\\text{ cm}$ daha yüksekte durmaktadır. (a) Mutlak gaz basıncını bulunuz ($P_{\\text{atm}} = 100\\text{ kPa}$, $\\rho_w = 1000\\text{ kg/m}^3$ ve $g = 10\\text{ m/s}^2$ varsayarak; Örnek 1.4 ile uyumlu). (b) Bunun yerine cıva ($\\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3$) kullanılsaydı sütun yükseklik farkı ne olurdu?',
    problemMath: 'h = 0.80\\text{ m}, \\quad P_{\\text{atm}} = 100\\text{ kPa}, \\quad \\rho_w = 1000\\text{ kg/m}^3, \\quad \\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3, \\quad g = 10\\text{ m/s}^2',
    steps: [
      {
        title: 'Şık (a): Hidrostatik gösterge basıncını hesapla',
        explanation: 'Açık kol daha yüksek olduğundan tank gaz basıncı, atmosfer basıncını $\\rho_w g h$ kadar aşar.',
        math: 'P_{\\text{ef}} = \\rho_w g h = 1000 \\times 10 \\times 0.80 = 8000\\text{ Pa} = 8\\text{ kPa}',
      },
      {
        title: 'Şık (a): Atmosfer basıncını ekle',
        explanation: 'Mutlak basıncı elde etmek için efektif ve atmosfer basıncını toplayın.',
        math: 'P_g = P_{\\text{atm}} + P_{\\text{ef}} = 100 + 8 = 108\\text{ kPa}',
      },
      {
        title: 'Şık (b): Eşdeğer cıva sütunu yüksekliğini bul',
        explanation: '$\\rho_{\\text{Hg}} g h_{\\text{Hg}} = P_{\\text{ef}}$ eşitliğini kurun ve $h_{\\text{Hg}}$ için çözün. Sütun yükseklikleri doğrudan karşılaştırıldığında $g$\'nin sadeleştiğine dikkat edin ($h_{\\text{Hg}} = h\\,\\rho_w/\\rho_{\\text{Hg}}$).',
        math: 'h_{\\text{Hg}} = \\frac{P_{\\text{ef}}}{\\rho_{\\text{Hg}} g} = \\frac{8000}{13600 \\times 10} = 0.05882\\text{ m} \\approx 5.88\\text{ cm}\\;(58.82\\text{ mm})',
      },
    ],
    answerMath: 'P_g = 108\\text{ kPa}, \\qquad h_{\\text{Hg}} = 5.88\\text{ cm}\\;(0.0588\\text{ m})',
    note: '$10\\text{ m/s}^2$ yerine $g = 9.81\\text{ m/s}^2$ kullanılırsa $P_{\\text{ef}} = 7.85\\text{ kPa}$ ve $P_g = 107.85\\text{ kPa}$ bulunur; $h_{\\text{Hg}} = 5.88\\text{ cm}$ ise değişmez.',
  },
  {
    id: 'td-1-p8',
    source: 'Bölüm 1, Soru 8 (s. 24)',
    problem: 'Soru 7\'deki aynı su dolu U-tüp manometre düzeneğini kullanarak açık kolun tank kolundan $h = 50\\text{ cm}$ daha yüksekte durduğunu varsayın. (a) Mutlak gaz basıncını bulunuz ($P_{\\text{atm}} = 100\\text{ kPa}$, $\\rho_w = 1000\\text{ kg/m}^3$ ve $g = 10\\text{ m/s}^2$). (b) Eşdeğer cıva sütunu yüksekliğini bulunuz ($\\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3$).',
    problemMath: 'h = 0.50\\text{ m}, \\quad P_{\\text{atm}} = 100\\text{ kPa}, \\quad \\rho_w = 1000\\text{ kg/m}^3, \\quad \\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3, \\quad g = 10\\text{ m/s}^2',
    steps: [
      {
        title: 'Şık (a): Hidrostatik gösterge basıncını hesapla',
        explanation: '$h = 50\\text{ cm} = 0.50\\text{ m}$ dönüşümünü yapın ve $P_{\\text{ef}} = \\rho_w g h$ uygulayın.',
        math: 'P_{\\text{ef}} = \\rho_w g h = 1000 \\times 10 \\times 0.50 = 5000\\text{ Pa} = 5\\text{ kPa}',
      },
      {
        title: 'Şık (a): Atmosfer basıncını ekle',
        explanation: 'Mutlak gaz basıncı için atmosfer ve efektif basınçları toplayın.',
        math: 'P_g = P_{\\text{atm}} + P_{\\text{ef}} = 100 + 5 = 105\\text{ kPa}',
      },
      {
        title: 'Şık (b): Eşdeğer cıva yüksekliğini hesapla',
        explanation: 'Aynı efektif basınç farkını ($P_{\\text{ef}} = 5000\\text{ Pa}$) koruyun ve $\\rho_{\\text{Hg}} g$\'ye bölün.',
        math: 'h_{\\text{Hg}} = \\frac{5000}{13600 \\times 10} = 0.03676\\text{ m} \\approx 3.68\\text{ cm}\\;(36.76\\text{ mm})',
      },
    ],
    answerMath: 'P_g = 105\\text{ kPa}, \\qquad h_{\\text{Hg}} = 3.68\\text{ cm}\\;(0.0368\\text{ m})',
    note: 'Bu bölüm sonu problemi Örnek 1.4 ile aynı sayısal parametrelere sahiptir. $g = 9.81\\text{ m/s}^2$ kullanıldığında $P_g = 104.91\\text{ kPa}$ ve aynı $h_{\\text{Hg}} = 3.68\\text{ cm}$ değeri elde edilir.',
  },
  {
    id: 'td-1-p9',
    source: 'Bölüm 1, Soru 9 (s. 25)',
    problem: 'Ters çevrilmiş düşey ve sürtünmesiz bir piston-silindir düzeneğinde gaz pistonun üzerindedir: gaz basıncı $P_m$ ve piston ağırlık basıncı $P_p$ aşağı doğru etki ederken, atmosfer basıncı $P_{\\text{atm}} = 100\\text{ kPa}$ yukarı doğru iter. $m = 40\\text{ kg}$, $g = 9.8\\text{ m/s}^2$ ve kitapta basılı piston alanı $A_p = 0.0030\\text{ m}^2$ verildiğine göre, $P_m$ değerini hem basılı değerle hem de düzeltilmiş $A_p = 0.030\\text{ m}^2$ alanıyla hesaplayınız.',
    problemMath: 'P_{\\text{atm}} = P_m + P_p, \\qquad m = 40\\text{ kg}, \\qquad g = 9.8\\text{ m/s}^2, \\qquad A_p = 0.0030\\text{ m}^2\\;(\\text{duz. } 0.030\\text{ m}^2)',
    steps: [
      {
        title: 'Düşey kuvvet dengesini yaz',
        explanation: 'Yukarı etki eden atmosfer basıncı, aşağı doğru olan gaz basıncı ve piston ağırlığını dengeler.',
        math: 'P_{\\text{atm}} A_p = P_m A_p + m g \\implies P_m = P_{\\text{atm}} - P_p = P_{\\text{atm}} - \\frac{m g}{A_p}',
      },
      {
        title: 'Basılı $A_p = 0.0030\\text{ m}^2$ değeriyle doğrudan hesapla',
        explanation: 'Kitapta basılı piston alanını yerine koymak, piston ağırlık basıncının atmosfer basıncından büyük çıkmasına yol açar.',
        math: 'P_p = \\frac{40 \\times 9.8}{0.0030} = 130666.7\\text{ Pa} = 130.67\\text{ kPa} > P_{\\text{atm}}',
      },
      {
        title: 'Fiziksel olmayan sonucu göster',
        explanation: '$P_p$ değerini $P_{\\text{atm}}$\'den çıkarmak fiziksel olarak imkansız olan negatif bir mutlak basınç verir.',
        math: 'P_m = 100 - 130.67 = -30.67\\text{ kPa} \\quad (\\text{fiziksel degil})',
      },
      {
        title: 'Düzeltilmiş $A_p = 0.030\\text{ m}^2$ değeriyle yeniden hesapla',
        explanation: 'Ondalık ayracı bir basamak kaydırmak gerçekçi bir piston alanı ve atmosfer altı geçerli bir mutlak gaz basıncı verir.',
        math: 'P_p = \\frac{40 \\times 9.8}{0.030} = 13066.7\\text{ Pa} = 13.07\\text{ kPa} \\implies P_m = 100 - 13.07 = 86.93\\text{ kPa}',
      },
    ],
    answerMath: '\\text{Basili } A_p:\\; P_m = -30.67\\text{ kPa (fiziksel degil)}; \\qquad \\text{Duzeltilmis } A_p = 0.030\\text{ m}^2:\\; P_m = 86.93\\text{ kPa}',
    note: 'Ders kitabında ondalık yazım hatası vardır ($0.030\\text{ m}^2$ yerine $A_p = 0.0030\\text{ m}^2$ basılmıştır). $0.0030\\text{ m}^2$ ile piston ağırlığı $P_{\\text{atm}} = 100\\text{ kPa}$ yukarı kuvvetini aşar; dolayısıyla piston dengeye ulaşmak yerine düşer. $A_p = 0.030\\text{ m}^2$ ile $P_m = 86.93\\text{ kPa}$ ($13.07\\text{ kPa}$ kısmi vakum) elde edilir.',
  },
  {
    id: 'td-1-p10',
    source: 'Bölüm 1, Soru 10 (s. 25)',
    problem: 'Yatay bir piston-silindir düzeneği, alanı $A_p = 0.06\\text{ m}^2$ olan bir pistona etki eden $P_m = 6\\text{ MPa}$ mutlak basıncında gaz içermektedir. Atmosfer basıncı varsayımınızı belirterek denge için gereken net yatay tutma kuvvetini ($F = A_p(P_m - P_{\\text{atm}})$) hesaplayınız.',
    problemMath: 'P_m = 6\\text{ MPa}, \\qquad A_p = 0.06\\text{ m}^2, \\qquad F = A_p(P_m - P_{\\text{atm}})',
    steps: [
      {
        title: 'Basınçları tutarlı birimlere çevir',
        explanation: '$P_{\\text{atm}} = 100\\text{ kPa} = 0.1\\text{ MPa}$ varsayın (Bölüm 1 ders alışkanlığıyla uyumlu) ve her iki basıncı da $\\text{kPa}$ cinsinden ifade edin.',
        math: 'P_m = 6\\text{ MPa} = 6000\\text{ kPa}, \\qquad P_{\\text{atm}} = 100\\text{ kPa}',
      },
      {
        title: 'Yatay kuvvet dengesini uygula',
        explanation: 'Piston yatay hareket ettiği için piston ağırlığı harekete dik etki eder ve kuvvet dengesine girmez. $1\\text{ kPa}\\cdot\\text{m}^2 = 1\\text{ kN}$ olduğunu unutmayın.',
        math: 'F = A_p(P_m - P_{\\text{atm}}) = 0.06\\text{ m}^2 \\times (6000 - 100)\\text{ kPa} = 0.06 \\times 5900\\text{ kN} = 354\\text{ kN}',
      },
    ],
    answerMath: 'F = 354\\text{ kN} = 354000\\text{ N} \\quad (P_{\\text{atm}} = 100\\text{ kPa})',
    note: 'Bunun yerine standart atmosfer basıncı $P_{\\text{atm}} = 101.325\\text{ kPa}$ kullanılırsa $F = 0.06 \\times 5898.675 = 353.92\\text{ kN}$ ($353920.5\\text{ N}$) elde edilir.',
  },
  {
    id: 'td-1-p11',
    source: 'Bölüm 1, Soru 11 (s. 25)',
    problem: 'Dik düşey ve sürtünmesiz bir piston-silindir düzeneğinde toplam piston ve ağırlık kütlesi $m = 400\\text{ kg}$, piston alanı ise $A_p = 0.30\\text{ m}^2$\'dir. $P_{\\text{atm}} = 100\\text{ kPa}$ ve $g = 10\\text{ m/s}^2$ verildiğine göre, silindir içindeki mutlak gaz basıncını ($P$) bulunuz.',
    problemMath: 'm = 400\\text{ kg}, \\qquad A_p = 0.30\\text{ m}^2, \\qquad P_{\\text{atm}} = 100\\text{ kPa}, \\qquad g = 10\\text{ m/s}^2',
    steps: [
      {
        title: 'Piston ağırlık basıncını hesapla',
        explanation: 'Ağırlık kuvvetini ($mg$) piston kesit alanına ($A_p$) bölün ve $\\text{Pa}$\'yı $\\text{kPa}$\'ya çevirin.',
        math: 'P_p = \\frac{m g}{A_p} = \\frac{400 \\times 10}{0.30} = 13333.33\\text{ Pa} = 13.33\\text{ kPa}',
      },
      {
        title: 'Atmosfer basıncını ekle',
        explanation: 'İçerideki gaz hem atmosferi hem de piston ağırlığını taşır.',
        math: 'P = P_{\\text{atm}} + P_p = 100 + 13.33 = 113.33\\text{ kPa}',
      },
    ],
    answerMath: 'P = 113.33\\text{ kPa}',
  },
  {
    id: 'td-1-p12',
    source: 'Bölüm 1, Soru 12 (s. 26)',
    problem: 'Başlangıç hacmi $V_1 = 0.2\\text{ m}^3$ ve piston alanı $A_p = 0.25\\text{ m}^2$ olan düşey bir piston-silindirdeki gaz, başlangıçta yüksüz bir doğrusal yaya ($k = 8 \\times 10^3\\text{ N/m}$) temas eden $m = 20\\text{ kg}$ kütleli bir pistonla sınırlanmıştır. Hacim $V_2 = 0.4\\text{ m}^3$ olana kadar ısı eklenmektedir. $P_{\\text{atm}} = 100\\text{ kPa}$ ve $g = 9.81\\text{ m/s}^2$ verildiğine göre, ilk ve son basınçları ($P_1$ ve $P_2$) bulunuz.',
    problemMath: 'V_1 = 0.2\\text{ m}^3, \\quad V_2 = 0.4\\text{ m}^3, \\quad A_p = 0.25\\text{ m}^2, \\quad k = 8 \\times 10^3\\text{ N/m}, \\quad m = 20\\text{ kg}',
    steps: [
      {
        title: 'Piston ağırlık basıncını ve başlangıç basıncı $P_1$\'i bul',
        explanation: 'Başlangıçta yay sıfır kuvvet uygular ($P_{y1} = 0$); bu nedenle gaza yalnızca atmosfer ve piston ağırlığı etki eder.',
        math: 'P_p = \\frac{m g}{A_p} = \\frac{20 \\times 9.81}{0.25} = 784.8\\text{ Pa} = 0.7848\\text{ kPa}',
      },
      {
        title: 'Başlangıç basınç terimlerini topla',
        explanation: '$P_1$\'i elde etmek için $P_{\\text{atm}}$ ve $P_p$ değerlerini birleştirin.',
        math: 'P_1 = P_{\\text{atm}} + P_p + P_{y1} = 100 + 0.7848 + 0 = 100.7848\\text{ kPa} \\approx 100.78\\text{ kPa}',
      },
      {
        title: 'Yay sıkışmasını ve yay basıncı $P_{y2}$\'yi hesapla',
        explanation: 'Hacim $0.2$\'den $0.4\\text{ m}^3$\'e genişlerken piston $x = (V_2 - V_1)/A_p$ kadar yukarı çıkar; bu da $F_s = kx$ yay kuvvetini ve $P_{y2} = F_s/A_p$ ek basıncını oluşturur.',
        math: 'x = \\frac{0.4 - 0.2}{0.25} = 0.80\\text{ m}, \\qquad F_s = (8 \\times 10^3)(0.80) = 6400\\text{ N}',
      },
      {
        title: 'Yay basıncını çevir ve son basınç $P_2$\'yi bul',
        explanation: '$F_s$\'yi $A_p$\'ye bölün (eşdeğer olarak $P_{y2} = k(V_2 - V_1)/A_p^2$), $\\text{kPa}$\'ya çevirin ve $P_1$\'e ekleyin.',
        math: 'P_{y2} = \\frac{6400}{0.25} = 25600\\text{ Pa} = 25.6\\text{ kPa} \\implies P_2 = 100.7848 + 25.6 = 126.3848\\text{ kPa} \\approx 126.38\\text{ kPa}',
      },
    ],
    answerMath: 'P_1 = 100.78\\text{ kPa}, \\qquad P_2 = 126.38\\text{ kPa}',
    note: 'Bu problemin yanındaki basılı diyagramda yanlışlıkla farklı bir sorunun etiketleri yer almaktadır (Su $120^\\circ\\text{C}$, $10\\text{ lt}$, $1\\text{ kg}$); o şekil etiketlerini dikkate almayın ve verilen parametreleri ($V_1 = 0.2\\text{ m}^3$, $V_2 = 0.4\\text{ m}^3$, $m = 20\\text{ kg}$) kullanarak çözün.',
  },
  {
    id: 'td-1-p13',
    source: 'Bölüm 1, Soru 13 (s. 26)',
    problem: 'Verilen her bir sıcaklığı diğer üç sıcaklık ölçeğine (Celsius, Kelvin, Fahrenheit ve Rankine) çeviriniz: (1) $60^\\circ\\text{C}$, (2) $40^\\circ\\text{F}$ ve (3) $600\\text{ K}$.',
    problemMath: 'T_1 = 60^\\circ\\text{C}, \\qquad T_2 = 40^\\circ\\text{F}, \\qquad T_3 = 600\\text{ K}',
    steps: [
      {
        title: 'Şık (1): $60^\\circ\\text{C}$ değerini $\\text{K}$, $^\\circ\\text{F}$ ve $^\\circ\\text{R}$ birimlerine çevir',
        explanation: '$T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$, $T(^\\circ\\text{F}) = \\frac{9}{5}T(^\\circ\\text{C}) + 32$ ve $T(^\\circ\\text{R}) = T(^\\circ\\text{F}) + 459.67$ formüllerini kullanın (sağlama: $1.8 \\times 333.15 = 599.67$).',
        math: 'T = 60 + 273.15 = 333.15\\text{ K}, \\quad \\frac{9}{5}(60) + 32 = 140^\\circ\\text{F}, \\quad 140 + 459.67 = 599.67^\\circ\\text{R}',
      },
      {
        title: 'Şık (2): $40^\\circ\\text{F}$ değerini $^\\circ\\text{C}$, $^\\circ\\text{R}$ ve $\\text{K}$ birimlerine çevir',
        explanation: 'Celsius için $T(^\\circ\\text{C}) = \\frac{5}{9}[T(^\\circ\\text{F}) - 32]$, Rankine için $+459.67$ ve Kelvin için $T(^\\circ\\text{C}) + 273.15$ kullanın (eşdeğer olarak $T(^\\circ\\text{R})/1.8 = 277.5944\\text{ K}$).',
        math: 'T = \\frac{5}{9}(40 - 32) = 4.44^\\circ\\text{C}, \\quad 40 + 459.67 = 499.67^\\circ\\text{R}, \\quad 4.4444 + 273.15 = 277.59\\text{ K}',
      },
      {
        title: 'Şık (3): $600\\text{ K}$ değerini $^\\circ\\text{C}$, $^\\circ\\text{F}$ ve $^\\circ\\text{R}$ birimlerine çevir',
        explanation: 'Celsius için $273.15$ çıkarın, Rankine için Kelvin değerini $1.8$ ile çarpın ve Fahrenheit için $459.67$ çıkarın.',
        math: 'T = 600 - 273.15 = 326.85^\\circ\\text{C}, \\quad 1.8 \\times 600 = 1080^\\circ\\text{R}, \\quad 1080 - 459.67 = 620.33^\\circ\\text{F}',
      },
    ],
    answerMath: '(1)\\;333.15\\text{ K},\\;140^\\circ\\text{F},\\;599.67^\\circ\\text{R} \\quad (2)\\;4.44^\\circ\\text{C},\\;499.67^\\circ\\text{R},\\;277.59\\text{ K} \\quad (3)\\;326.85^\\circ\\text{C},\\;620.33^\\circ\\text{F},\\;1080^\\circ\\text{R}',
    note: 'Tüm dönüştürülmüş değerler, tam Rankine kaydırması ($459.67$) ve Kelvin kaydırması ($273.15$) kullanılarak kitapta basılı yanıtlarla birebir örtüşür.',
  },
];
