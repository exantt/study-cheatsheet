import type { WorkedExample } from '../../../../../../types/course';

export const ch3ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-3-p1',
    source: 'Bölüm 3, Soru 1 (s. 102)',
    problem:
      'Rijit bir tankta $P_1 = 100\\text{ kPa}$ basıncında $0.5\\text{ kg}$ doymuş sıvı su ($x_1 = 0$) bulunmaktadır. Sıcaklık $T_2 = 140^\\circ\\text{C}$ değerine ulaşana kadar ısıtılıyor. Son hali, özgül hacmi, toplam hacmi ve yapılan sınır işini bulun.',
    problemMath:
      'm = 0.5\\text{ kg}, \\quad P_1 = 100\\text{ kPa}\\;(x_1 = 0), \\quad V = C \\implies T_2 = 140^\\circ\\text{C}',
    steps: [
      {
        title: 'Doymuş su tablosundan başlangıç hali ($100\\text{ kPa}$)',
        explanation:
          '$P_1 = 100\\text{ kPa}$ ve $x_1 = 0$ halinde Tablo E8.2\'den $T_1$ ve $v_s$ değerlerini okuyun.',
        math: 'T_1 = 99.632^\\circ\\text{C}, \\qquad v_1 = v_s = 0.0010434\\text{ m}^3/\\text{kg}, \\qquad V = m v_1 = 0.000522\\text{ m}^3',
      },
      {
        title: '$T_2 = 140^\\circ\\text{C}$ sıcaklığında faz kontrolü',
        explanation:
          'Rijit bir tankta $v_2 = v_1$ olur. $v_2$ değerini $140^\\circ\\text{C}$\'deki doymuş sıvı özgül hacmi $v_s$ ile karşılaştırın (Tablo E8.1: $P_d = 361.4\\text{ kPa}$, $v_s = 0.0010801\\text{ m}^3/\\text{kg}$, $v_b = 0.5085\\text{ m}^3/\\text{kg}$).',
        math: 'v_2 = 0.0010434 < v_s(140^\\circ\\text{C}) = 0.0010801\\text{ m}^3/\\text{kg} \\implies \\text{compressed liquid}',
      },
      {
        title: 'Sınır işi transferi',
        explanation:
          'Tank rijit olduğundan sınır hareket etmez ($dV = 0$).',
        math: 'W_{12} = \\int_1^2 P\\,dV = 0',
      },
    ],
    answerMath:
      'v_2 = 0.0010434\\text{ m}^3/\\text{kg}\\;(\\text{compressed liquid}), \\qquad W_{12} = 0',
    note: 'Ders kitabındaki çizim $140^\\circ\\text{C}$ değerini başlangıç hali etiketiyle karıştırmaktadır; $P_1 = 100\\text{ kPa}$ basıncında doymuş sıvı $99.632^\\circ\\text{C}$\'de başlar.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa'], caption: '1. hal: 100 kPa (x = 0)' },
      { tableId: 'E8.1', highlightKeys: ['140'], caption: '2. hal kontrolü: 140 °C' },
    ],
  },
  {
    id: 'td-3-p2',
    source: 'Bölüm 3, Soru 2 (s. 102)',
    problem:
      'Rijit bir tankta $T_1 = 140^\\circ\\text{C}$ sıcaklığında $2\\text{ kg}$ doymuş su buharı ($x_1 = 1$) bulunmaktadır. Sıcaklık $T_2 = 20^\\circ\\text{C}$ değerine düşene kadar ısı çekiliyor. Son basıncı $P_2$, kuruluk derecesini $x_2$, toplam hacmi $V$ ve yapılan işi $W_{12}$ bulun.',
    problemMath:
      'm = 2\\text{ kg}, \\quad T_1 = 140^\\circ\\text{C}\\;(x_1 = 1), \\quad V = C \\implies T_2 = 20^\\circ\\text{C}',
    steps: [
      {
        title: '$140^\\circ\\text{C}$\'de başlangıç hali',
        explanation:
          'Tablo E8.1\'den $140^\\circ\\text{C}$ için doyma basıncını ve buhar özgül hacmini okuyun.',
        math: 'P_1 = 361.4\\text{ kPa}, \\qquad v_1 = v_b = 0.5085\\text{ m}^3/\\text{kg}, \\qquad V = 2(0.5085) = 1.0170\\text{ m}^3',
      },
      {
        title: '$20^\\circ\\text{C}$\'de son basınç ve kuruluk derecesi',
        explanation:
          'Sabit hacimde $v_2 = v_1 = 0.5085\\text{ m}^3/\\text{kg}$ olur. Tablo E8.1\'den $20^\\circ\\text{C}$ için: $P_d = 2.337\\text{ kPa}$, $v_s = 0.0010017\\text{ m}^3/\\text{kg}$, $v_b = 57.84\\text{ m}^3/\\text{kg}$.',
        math: 'x_2 = \\frac{0.5085 - 0.0010017}{57.84 - 0.0010017} = 0.00877\\;(0.88\\%)',
      },
      {
        title: 'Sınır işi transferi',
        explanation:
          'Rijit bir tank içinde hacim değişimi gerçekleşmez.',
        math: 'W_{12} = 0',
      },
    ],
    answerMath:
      'P_2 = 2.337\\text{ kPa}, \\qquad x_2 = 0.00877, \\qquad V = 1.0170\\text{ m}^3, \\qquad W_{12} = 0',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['20', '140'], caption: '1. hal (140 °C) ve 2. hal (20 °C)' },
    ],
  },
  {
    id: 'td-3-p3',
    source: 'Bölüm 3, Soru 3 (s. 102)',
    problem:
      'Başlangıçta $P_1 = 0.6\\text{ MPa}$ ve $T_1 = 300^\\circ\\text{C}$ halinde olan Neon ($m = 0.2\\text{ kg}$) iki yarı-dengeli hal değişimi geçirir: (1–2) sabit basınçta $V_2 = 3V_1$ hacmine genişleme ve (2–3) sabit hacimde $P_3 = P_1/2$ basıncına soğutma. $W_{12}$, $W_{23}$ ve net iş $W_{\\text{net}}$ değerlerini bulun.',
    problemMath:
      '\\text{Ne},\\;m = 0.2\\text{ kg}, \\quad P_1 = 600\\text{ kPa}, \\quad T_1 = 573.15\\text{ K}, \\quad V_2 = 3V_1, \\quad P_3 = 300\\text{ kPa}',
    steps: [
      {
        title: 'İdeal gaz sabiti ve başlangıç hacmi',
        explanation:
          'Tablo E5\'ten Neon için $R = 0.41195\\text{ kJ/(kg}\\cdot\\text{K)}$ değerini alın. $T_1$ sıcaklığını Kelvin\'e çevirin.',
        math: 'V_1 = \\frac{m R T_1}{P_1} = \\frac{0.2(0.41195)(573.15)}{600} = 0.07870\\text{ m}^3',
      },
      {
        title: '1–2 Hal değişimi ($P = C$ ile $V_2 = 3V_1$)',
        explanation:
          'Sabit basınçta hacim ve Kelvin sıcaklığı üç katına çıkar.',
        math: 'V_2 = 3V_1 = 0.23611\\text{ m}^3, \\qquad T_2 = 1719.45\\text{ K}, \\qquad W_{12} = P_1(V_2 - V_1) = 600(0.23611 - 0.07870) = 94.44\\text{ kJ}',
      },
      {
        title: '2–3 Hal değişimi ($V = C$ ile $P_3 = P_1/2$) ve net iş',
        explanation:
          'İzokorik soğutma kolu sırasında sınır hareketi gerçekleşmez.',
        math: 'T_3 = T_2\\frac{P_3}{P_2} = 859.72\\text{ K}, \\qquad W_{23} = 0, \\qquad W_{\\text{net}} = W_{12} + W_{23} = 94.44\\text{ kJ}',
      },
    ],
    answerMath: 'W_{12} = 94.44\\text{ kJ}, \\qquad W_{23} = 0, \\qquad W_{\\text{net}} = 94.44\\text{ kJ}',
    note: 'Ders kitabı metni bu yolu "çevrim" olarak adlandırmaktadır; ancak yalnızca iki kol belirtilmiş olup 1. hale geri dönülmemektedir ($V_3 = 3V_1$, $P_3 = P_1/2$).',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Neon'], contextRows: 1 }],
  },
  {
    id: 'td-3-p4',
    source: 'Bölüm 3, Soru 4 (s. 103)',
    problem:
      'Azot ($\\text{N}_2$, $m = 0.1\\text{ kg}$), $P_1 = 0.6\\text{ MPa}$ ve $T_1 = 400^\\circ\\text{C}$ halinden başlar. Üç yarı-dengeli kol gerçekleştirir: (1–2) $P = C$ ile $V_2 = 1.5V_1$, (2–3) $V = C$ ile $P_3 = P_1/2$ ve (3–4) $T = C$ ile $V_4 = V_1$. Her kolun işini ve net işi bulun.',
    problemMath:
      '\\text{N}_2,\\;m = 0.1\\text{ kg}, \\quad P_1 = 600\\text{ kPa}, \\quad T_1 = 673.15\\text{ K}',
    steps: [
      {
        title: '$\\text{N}_2$ için Tablo E5 kullanılarak başlangıç hali',
        explanation:
          'Tablo E5\'ten (Azot) $R = 0.29680\\text{ kJ/(kg}\\cdot\\text{K)}$ değerini okuyun.',
        math: 'V_1 = \\frac{0.1(0.29680)(673.15)}{600} = 0.03330\\text{ m}^3',
      },
      {
        title: '1–2 Kolu ($P = C$ ile $1.5V_1$) ve 2–3 Kolu ($V = C$ ile $P_1/2$)',
        explanation:
          'İzobarik genişleme işini hesaplayın ve izokorik soğutmanın sıfır iş yaptığını belirtin.',
        math: 'V_2 = V_3 = 0.04995\\text{ m}^3, \\qquad T_2 = 1009.72\\text{ K}, \\qquad W_{12} = 600(0.04995 - 0.03330) = 9.99\\text{ kJ}, \\qquad W_{23} = 0',
      },
      {
        title: '3–4 Kolu ($T = C$ ile $V_4 = V_1$) ve net iş',
        explanation:
          '3. halde $P_3 = 300\\text{ kPa}$ ve $T_3 = T_2/2 = 504.86\\text{ K}$ ($231.71^\\circ\\text{C}$) olur. İzotermal sıkıştırma işini uygulayın.',
        math: 'P_4 = P_3\\frac{V_3}{V_4} = 450\\text{ kPa}, \\qquad W_{34} = P_3 V_3 \\ln\\frac{V_4}{V_3} = 300(0.04995)\\ln\\frac{1}{1.5} = -6.08\\text{ kJ}',
      },
      {
        title: 'Üç kolun toplamı',
        explanation:
          'Pozitif genişleme ve negatif sıkıştırma işlerini toplayın.',
        math: 'W_{\\text{net}} = 9.99 + 0 - 6.08 = 3.91\\text{ kJ}',
      },
    ],
    answerMath:
      'W_{12} = 9.99\\text{ kJ}, \\quad W_{23} = 0, \\quad W_{34} = -6.08\\text{ kJ}, \\quad W_{\\text{net}} = 3.91\\text{ kJ}',
    note: '4. hal 1. hale kapanmaz: $T_4 = 0.75\\,T_1 = 504.86\\text{ K}$ ve $P_4 = 450\\text{ kPa} \\neq 600\\text{ kPa}$.',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Azot'], contextRows: 1 }],
  },
  {
    id: 'td-3-p5',
    source: 'Bölüm 3, Soru 5 (s. 103)',
    problem:
      'Kapalı bir sistemde $T_1 = 140^\\circ\\text{C}$ ve kuruluk derecesi $x_1 = 0.5$ halinde $10\\text{ kg}$ su bulunmaktadır. Üç yarı-dengeli kol gerçekleştirir: (1–2) $P = C$ ile $T_2 = 220^\\circ\\text{C}$, (2–3) $V = C$ ile $T_3 = 24^\\circ\\text{C}$ ve (3–4) politropik sıkıştırma $PV^{1.2} = C$ ile tekrar $V_4 = V_1$. 1, 2, 3 ve 4. hallerdeki $(V, P, T)$ değerlerini ve her kolun işini belirleyin.',
    problemMath:
      'm = 10\\text{ kg}, \\quad T_1 = 140^\\circ\\text{C}\\;(x_1 = 0.5) \\xrightarrow{P=C} 220^\\circ\\text{C} \\xrightarrow{V=C} 24^\\circ\\text{C} \\xrightarrow{PV^{1.2}=C} V_1',
    steps: [
      {
        title: '1. hal ($140^\\circ\\text{C}$, $x_1 = 0.5$)',
        explanation:
          'Tablo E8.1\'den $140^\\circ\\text{C}$ değerlerini okuyun: $P_1 = 361.4\\text{ kPa}$, $v_s = 0.0010801\\text{ m}^3/\\text{kg}$, $v_b = 0.5085\\text{ m}^3/\\text{kg}$.',
        math: 'v_1 = 0.0010801 + 0.5(0.5085 - 0.0010801) = 0.25479\\text{ m}^3/\\text{kg}, \\qquad V_1 = 2.5479\\text{ m}^3',
      },
      {
        title: '2. hal ve $W_{12}$ ($P = 361.4\\text{ kPa}$, $T_2 = 220^\\circ\\text{C}$)',
        explanation:
          '$220^\\circ\\text{C}$\'deki kızgın buhar Tablo E8.3-200kPa ($v = 1.1280$, $Pv = 225.60$) ve E8.3-400kPa ($v = 0.5589$, $Pv = 223.56$) arasındadır. $Pv$ çarpımını lineer enterpole etmek, $v \\propto 1/P$ eğrilik hatasını önler.',
        math: 'v_2 = \\frac{225.60 + \\frac{361.4 - 200}{200}(223.56 - 225.60)}{361.4} = 0.61968\\text{ m}^3/\\text{kg}, \\quad V_2 = 6.1968\\text{ m}^3, \\quad W_{12} = 361.4(6.1968 - 2.5479) = 1318.7\\text{ kJ}',
      },
      {
        title: '3. hal ve $W_{23}$ ($V_3 = V_2$, $T_3 = 24^\\circ\\text{C}$)',
        explanation:
          'Tablo E8.1\'den $24^\\circ\\text{C}$ için: $P_3 = 2.982\\text{ kPa}$, $v_s = 0.0010026$, $v_b = 45.93\\text{ m}^3/\\text{kg}$.',
        math: 'x_3 = \\frac{0.61968 - 0.0010026}{45.93 - 0.0010026} = 0.01347, \\qquad W_{23} = 0',
      },
      {
        title: '4. hal ve $W_{34}$ ($PV^{1.2} = C$ ile $V_4 = V_1$)',
        explanation:
          'Politropik yasadan $P_4$ değerini hesaplayın, ardından $T_4$ sıcaklığını Tablo E8.1\'de $42^\\circ\\text{C}$ ($8.198\\text{ kPa}$) ve $44^\\circ\\text{C}$ ($9.100\\text{ kPa}$) arasında enterpole edin.',
        math: 'P_4 = 2.982\\left(\\frac{6.1968}{2.5479}\\right)^{1.2} = 8.664\\text{ kPa}, \\quad T_4 = 43.03^\\circ\\text{C}\\;(x_4 = 0.01507), \\quad W_{34} = \\frac{8.664(2.5479) - 2.982(6.1968)}{1 - 1.2} = -17.97\\text{ kJ}',
      },
    ],
    answerMath:
      'W_{12} = 1318.7\\text{ kJ}, \\quad W_{23} = 0, \\quad W_{34} = -17.97\\text{ kJ}, \\quad W_{\\text{net}} = 1300.8\\text{ kJ}',
    note: '$200$ ve $400\\text{ kPa}$ arasında $Pv$ yerine doğrudan $v$ için lineer enterpolasyon yapılırsa $v_2 = 0.6687\\text{ m}^3/\\text{kg}$, $W_{12} = 1496.0\\text{ kJ}$, $P_4 = 9.49\\text{ kPa}$ ($T_4 = 44.8^\\circ\\text{C}$) ve $W_{34} = -21.2\\text{ kJ}$ bulunur. Ayrıca E8.3-200kPa tablosunun basılı $220^\\circ\\text{C}$ satırında bir entalpi yazım hatası ($2810.8$) vardır; bu durum $v$ değerini etkilemez.',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['24', '42', '44', '140'], caption: '1, 3 ve 4. hal aralığı' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['220'], caption: '2. hal alt basınç' },
      { tableId: 'E8.3-400kPa', highlightKeys: ['220'], caption: '2. hal üst basınç' },
    ],
  },
  {
    id: 'td-3-p6',
    source: 'Bölüm 3, Soru 6 (s. 103–104)',
    problem:
      '$V_{\\text{stops}} = 0.5\\text{ m}^3$ hacminde alt stopları bulunan sürtünmesiz bir piston-silindir düzeneği $P_1 = 0.3\\text{ MPa}$ ve $T_1 = 300^\\circ\\text{C}$ halinde $1\\text{ kg}$ kızgın buhar içerir. Buhar, $100^\\circ\\text{C}$ sıcaklığındaki çevreyle ısıl dengeye ulaşana kadar soğutuluyor. Son hali, basıncı $P_3$ ve yapılan toplam işi bulun.',
    problemMath:
      'm = 1\\text{ kg}, \\quad P_1 = 0.3\\text{ MPa}, \\quad T_1 = 300^\\circ\\text{C}, \\quad V_{\\text{stops}} = 0.5\\text{ m}^3, \\quad T_3 = 100^\\circ\\text{C}',
    steps: [
      {
        title: '$0.3\\text{ MPa}$, $300^\\circ\\text{C}$\'de başlangıç hacmi',
        explanation:
          '$300^\\circ\\text{C}$\'de Tablo E8.3-200kPa ($v = 1.3162$, $Pv = 263.24$) ile E8.3-400kPa ($v = 0.6549$, $Pv = 261.96$) arasında $Pv$ enterpolasyonu yapın.',
        math: 'v_1 = \\frac{0.5(263.24 + 261.96)}{300} = 0.8753\\text{ m}^3/\\text{kg}, \\qquad V_1 = 0.8753\\text{ m}^3',
      },
      {
        title: 'Pistonun alt stoplara ne zaman çarptığını kontrol edin',
        explanation:
          'Tablo E8.2\'den $0.30\\text{ MPa}$ için: $T_d = 133.54^\\circ\\text{C}$, $v_s = 0.0010735$, $v_b = 0.6056\\text{ m}^3/\\text{kg}$. $V_{\\text{stops}} = 0.5 < 0.6056$ olduğundan piston stoplara ıslak buhar kubbesi içinde çarpar.',
        math: 'P_2 = 300\\text{ kPa}, \\quad T_2 = 133.54^\\circ\\text{C}, \\quad V_2 = 0.5\\text{ m}^3, \\quad x_2 = \\frac{0.5 - 0.0010735}{0.6056 - 0.0010735} = 0.8253',
      },
      {
        title: '$100^\\circ\\text{C}$\'de son hal ($V_3 = V_2 = 0.5\\text{ m}^3$)',
        explanation:
          'Stoplara ulaşıldıktan sonra soğutma sabit hacimde devam eder. Tablo E8.1\'den $100^\\circ\\text{C}$ için: $P_3 = 101.33\\text{ kPa}$, $v_s = 0.0010437$, $v_b = 1.673\\text{ m}^3/\\text{kg}$.',
        math: 'x_3 = \\frac{0.5 - 0.0010437}{1.673 - 0.0010437} = 0.2984\\;(\\text{wet vapor})',
      },
      {
        title: 'Toplam sınır işi',
        explanation:
          'İş yalnızca piston stoplara oturmadan önceki sabit basınçlı 1–2 kolunda yapılır.',
        math: 'W_{12} = 300(0.5 - 0.8753) = -112.60\\text{ kJ}, \\qquad W_{23} = 0, \\qquad W_T = -112.60\\text{ kJ}',
      },
    ],
    answerMath:
      'P_3 = 101.33\\text{ kPa}, \\qquad x_3 = 0.2984, \\qquad W_T = -112.60\\text{ kJ}',
    note: '2:1 basınç aralığında $v$ değerinin doğrudan lineer enterpolasyonu $v_1 = 0.9856\\text{ m}^3/\\text{kg}$ ve $W_{12} = -145.67\\text{ kJ}$ vererek sıkıştırma işini yaklaşık $29\\%$ fazla hesaplar.',
    tableRefs: [
      { tableId: 'E8.3-200kPa', highlightKeys: ['300'], caption: '1. hal alt basınç' },
      { tableId: 'E8.3-400kPa', highlightKeys: ['300'], caption: '1. hal üst basınç' },
      { tableId: 'E8.2', highlightKeys: ['0.30 MPa'], caption: 'Stop kontrolü: 0.30 MPa' },
      { tableId: 'E8.1', highlightKeys: ['100'], caption: '3. hal: 100 °C' },
    ],
  },
  {
    id: 'td-3-p7',
    source: 'Bölüm 3, Soru 7 (s. 104)',
    problem:
      'Alt stoplar üzerinde oturan bir piston, $P_1 = 200\\text{ kPa}$ ve $x_1 = 0.5$ halinde $10\\text{ kg}$ ıslak buhar tutmaktadır. Pistonun kalkması için $P_2 = 400\\text{ kPa}$ basıncı gerekir. Buhar $V_3 = 2V_1$ hacmine genişleyene kadar ısı veriliyor. $T_1$, $T_3$ ve yapılan toplam işi bulun.',
    problemMath:
      'm = 10\\text{ kg}, \\quad P_1 = 200\\text{ kPa}\\;(x_1 = 0.5), \\quad P_{\\text{lift}} = 400\\text{ kPa}, \\quad V_3 = 2V_1',
    steps: [
      {
        title: 'Stoplar üzerinde başlangıç hali ($200\\text{ kPa}$, $x_1 = 0.5$)',
        explanation:
          'Tablo E8.2\'den $0.20\\text{ MPa}$ için: $T_1 = 120.23^\\circ\\text{C}$, $v_s = 0.0010608$, $v_b = 0.8854\\text{ m}^3/\\text{kg}$.',
        math: 'v_1 = 0.0010608 + 0.5(0.8854 - 0.0010608) = 0.44323\\text{ m}^3/\\text{kg}, \\qquad V_1 = 4.4323\\text{ m}^3',
      },
      {
        title: 'Kalkma hali 2 ($V_2 = V_1$, $P_2 = 400\\text{ kPa}$)',
        explanation:
          'Sabit hacimde ısıtma basıncı $400\\text{ kPa}$ değerine çıkarır ve $W_{12} = 0$ olur. Tablo E8.2\'den $0.40\\text{ MPa}$ için: $T_2 = 143.62^\\circ\\text{C}$, $v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$.',
        math: 'x_2 = \\frac{0.44323 - 0.0010839}{0.4622 - 0.0010839} = 0.9589, \\qquad W_{12} = 0',
      },
      {
        title: 'Son hal 3 ($P_3 = 400\\text{ kPa}$, $V_3 = 2V_1$)',
        explanation:
          '$v_3 = 2v_1 = 0.88646\\text{ m}^3/\\text{kg} > 0.4622$ olduğundan buhar kızgındır. Tablo E8.3-400kPa\'da $480^\\circ\\text{C}$ ($v = 0.8659$) ve $500^\\circ\\text{C}$ ($v = 0.8892$) arasında enterpolasyon yapın.',
        math: 'T_3 = 480 + \\frac{0.88646 - 0.8659}{0.8892 - 0.8659}(20) = 497.65^\\circ\\text{C}',
      },
      {
        title: 'Toplam sınır işi',
        explanation:
          'İş yalnızca $400\\text{ kPa}$\'daki izobarik 2–3 genişlemesi sırasında yapılır.',
        math: 'W_{23} = W_T = 400(8.8646 - 4.4323) = 1772.9\\text{ kJ}',
      },
    ],
    answerMath:
      'T_1 = 120.23^\\circ\\text{C}, \\qquad T_3 = 497.65^\\circ\\text{C}, \\qquad W_T = 1772.9\\text{ kJ}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.40 MPa'], caption: '1. ve 2. haller' },
      { tableId: 'E8.3-400kPa', highlightKeys: ['480', '500'], caption: '3. hal enterpolasyonu' },
    ],
  },
  {
    id: 'td-3-p8',
    source: 'Bölüm 3, Soru 8 (s. 104)',
    problem:
      'Üst stopları olan yaylı bir piston-silindir düzeneğinde $T_1 = 300^\\circ\\text{C}$ ve $V_1 = 10\\text{ L}$ ($0.01\\text{ m}^3$) halinde $1\\text{ kg}$ su bulunur. Piston stoplara $P_2 = 4\\text{ MPa}$ basıncında çarpar, ardından ısıtma sabit hacimde $P_3 = 6\\text{ MPa}$ basıncına kadar sürer. $A_p = 0.04\\text{ m}^2$, $k = 10^5\\text{ N/m}$ ve $P_{\\text{atm}} = 1\\text{ bar}$ verildiğine göre yapılan işi ve hal sıcaklıklarını belirleyin.',
    problemMath:
      'm = 1\\text{ kg}, \\quad V_1 = 0.01\\text{ m}^3, \\quad P_2 = 4\\text{ MPa}, \\quad P_3 = 6\\text{ MPa}, \\quad k = 10^5\\text{ N/m}, \\quad A_p = 0.04\\text{ m}^2',
    steps: [
      {
        title: '$300^\\circ\\text{C}$\'deki ders kitabı sıcaklık baskı hatasını işaretleyin',
        explanation:
          'Tablo E8.1\'de $300^\\circ\\text{C}$ değerini kontrol edin: $v_s = 0.0014041\\text{ m}^3/\\text{kg}$ ve $v_b = 0.02165\\text{ m}^3/\\text{kg}$. $v_1 = 0.01\\text{ m}^3/\\text{kg}$ ile su zaten $P_1 = P_d(300^\\circ\\text{C}) = 8592.7\\text{ kPa} \\approx 8.59\\text{ MPa}$ basıncında ıslak buhar olur.',
        math: 'P_1(300^\\circ\\text{C}) = 8.59\\text{ MPa} > P_2 = 4\\text{ MPa}\\;(\\text{and } > P_3 = 6\\text{ MPa})',
      },
      {
        title: 'Fiziksel olarak tutarlı durumu çözün ($T_1 = 120^\\circ\\text{C}$)',
        explanation:
          'Bölüm 4 Soru 4.19\'daki aynı düzenek $T_1 = 120^\\circ\\text{C}$ kullanır. $120^\\circ\\text{C}$\'de $P_1 = 198.54\\text{ kPa} < 4\\text{ MPa}$ (Tablo E8.1). $4\\text{ MPa}$ basıncına kadar yay sınırlı hacim genişlemesini hesaplayın.',
        math: '\\Delta V = \\frac{(P_2 - P_1)A_p^2}{k} = \\frac{(4000 - 198.54)\\times 10^3(0.04)^2}{10^5} = 0.06082\\text{ m}^3, \\qquad V_2 = V_3 = 0.07082\\text{ m}^3',
      },
      {
        title: '2. hal ($4\\text{ MPa}$) ve 3. hal ($6\\text{ MPa}$) sıcaklıkları',
        explanation:
          '$v_2 = 0.07082 > v_b(4\\text{ MPa}) = 0.04975$ olduğundan her iki hal de kızgındır. Tablo E8.3-4MPa ($380$–$400^\\circ\\text{C}$) ve E8.3-6MPa ($650$–$700^\\circ\\text{C}$) tablolarında enterpolasyon yapın.',
        math: 'T_2 = 381.2^\\circ\\text{C}, \\qquad T_3 = 667.8^\\circ\\text{C}',
      },
      {
        title: 'Toplam sınır işi ($T_1 = 120^\\circ\\text{C}$ için)',
        explanation:
          'Yay 1–2 kolunda lineer bir $P$–$V$ yamuğu oluşturur; 2–3 kolu sabit hacimlidir ($W_{23} = 0$).',
        math: 'W_{12} = \\frac{198.54 + 4000}{2}(0.06082) = 127.69\\text{ kJ}, \\qquad W_{23} = 0',
      },
    ],
    answerMath:
      'T_1 = 300^\\circ\\text{C}\\;(\\text{impossible: }8.59 > 4\\text{ MPa}); \\quad \\text{with }T_1 = 120^\\circ\\text{C}:\\;W_{12} = 127.69\\text{ kJ}',
    note: 'Kritik ders kitabı baskı hatası: $P_{\\text{sat}}(300^\\circ\\text{C}) = 8.59\\text{ MPa}$ hem $4\\text{ MPa}$ stop basıncını hem de $6\\text{ MPa}$ hedef basıncını aşmaktadır. Soru büyük olasılıkla $T_1 = 120^\\circ\\text{C}$ olarak amaçlanmıştır ($V_2 = 0.07082\\text{ m}^3$, $T_2 = 381.2^\\circ\\text{C}$, $T_3 = 667.8^\\circ\\text{C}$, $W = 127.69\\text{ kJ}$). Bunun yerine $P_1 = P_{\\text{atm}} = 100\\text{ kPa}$ kullanılsaydı $V_2 = 0.0724\\text{ m}^3$ ve $W = 127.92\\text{ kJ}$ elde edilirdi.',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120', '300'], caption: '120 °C ve basılı 300 °C karşılaştırması' },
      { tableId: 'E8.2', highlightKeys: ['4.0 MPa', '6 MPa'], caption: 'Stop ve son basınçlar' },
      { tableId: 'E8.3-4MPa', highlightKeys: ['380', '400'], caption: '2. hal (120 °C durumu)' },
      { tableId: 'E8.3-6MPa', highlightKeys: ['650', '700'], caption: '3. hal (120 °C durumu)' },
    ],
  },
  {
    id: 'td-3-p9',
    source: 'Bölüm 3, Soru 9 (s. 105)',
    problem:
      '$V_{\\text{stops}} = 2000\\text{ L}$ ($2\\text{ m}^3$) hacminde üst stoplara sahip sürtünmesiz bir piston-silindir düzeneği $P_1 = 200\\text{ kPa}$ ve $T_1 = 60^\\circ\\text{C}$ halinde $2\\text{ kg}$ hava tutmaktadır. Hava $T_3 = 850\\text{ K}$ sıcaklığına kadar ısıtılıyor. Tüm hallerdeki $(P, V, T)$ değerlerini ve yapılan toplam işi bulun.',
    problemMath:
      '\\text{air},\\;m = 2\\text{ kg}, \\quad P_1 = 200\\text{ kPa}, \\quad T_1 = 333.15\\text{ K}, \\quad V_{\\text{stops}} = 2\\text{ m}^3, \\quad T_3 = 850\\text{ K}',
    steps: [
      {
        title: 'Hava için Tablo E5 kullanarak başlangıç hacmi',
        explanation:
          'Tablo E5\'ten (Hava) $R = 0.28700\\text{ kJ/(kg}\\cdot\\text{K)}$ değerini kullanın.',
        math: 'V_1 = \\frac{m R T_1}{P_1} = \\frac{2(0.28700)(333.15)}{200} = 0.95614\\text{ m}^3',
      },
      {
        title: 'Piston üst stoplara çarptığında 2. hal ($V_2 = 2.0\\text{ m}^3$)',
        explanation:
          'Genişleme sabit $P_2 = 200\\text{ kPa}$ basıncında gerçekleşir. Pistonun stoplara ulaştığını doğrulamak için $T_2 < 850\\text{ K}$ olduğunu kontrol edin.',
        math: 'T_2 = \\frac{P_2 V_2}{m R} = \\frac{200(2.0)}{2(0.28700)} = 696.86\\text{ K}\\;(423.71^\\circ\\text{C}) < 850\\text{ K}',
      },
      {
        title: '3. hal ($V_3 = 2.0\\text{ m}^3$, $T_3 = 850\\text{ K}$) ve toplam iş',
        explanation:
          '2. halden 3. hale hacim sabittir ($W_{23} = 0$) ve basınç $T$ ile doğrusal artar.',
        math: 'P_3 = \\frac{m R T_3}{V_3} = 243.95\\text{ kPa}, \\qquad W_{12} = 200(2.0 - 0.95614) = 208.77\\text{ kJ}, \\qquad W_{23} = 0',
      },
    ],
    answerMath:
      'V_1 = 0.9561\\text{ m}^3,\\;T_2 = 696.86\\text{ K},\\;P_3 = 243.95\\text{ kPa},\\;W_T = 208.77\\text{ kJ}',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Hava'], contextRows: 1 }],
  },
  {
    id: 'td-3-p10',
    source: 'Bölüm 3, Soru 10 (s. 105)',
    problem:
      'Başlangıçta $P_1 = 1\\text{ bar}$ ($100\\text{ kPa}$) ve $T_1 = 120^\\circ\\text{C}$ halinde olan buhar ($m = 2\\text{ kg}$), $PV^{0.5} = C$ yasasına göre $V_2 = 2V_1$ hacmine kadar politropik olarak genişliyor. Son fazı, basıncı $P_2$, sıcaklığı $T_2$ ve yapılan işi $W_{12}$ belirleyin.',
    problemMath:
      'm = 2\\text{ kg}, \\quad P_1 = 100\\text{ kPa}, \\quad T_1 = 120^\\circ\\text{C}, \\quad PV^{0.5} = C \\implies V_2 = 2V_1',
    steps: [
      {
        title: 'Tablo E8.3-100kPa\'dan başlangıç hali',
        explanation:
          '$100\\text{ kPa}$ ve $120^\\circ\\text{C}$\'de buhar kızgındır (Tablo E8.2\'de $T_d = 99.632^\\circ\\text{C}$).',
        math: 'v_1 = 1.793\\text{ m}^3/\\text{kg}, \\qquad V_1 = 2(1.793) = 3.586\\text{ m}^3',
      },
      {
        title: 'Son basınç, özgül hacim ve faz kontrolü',
        explanation:
          '$P_2 = P_1(V_1/V_2)^{0.5}$ kullanın ve $v_2$ değerini Tablo E8.2\'de $70\\text{ kPa}$ ($v_b = 2.365$) ile $80\\text{ kPa}$ ($v_b = 2.087$) arasında karşılaştırın.',
        math: 'P_2 = 100\\left(\\frac{1}{2}\\right)^{0.5} = 70.71\\text{ kPa}, \\quad v_2 = 3.586\\text{ m}^3/\\text{kg} > v_b(70.71\\text{ kPa}) \\approx 2.345 \\implies \\text{superheated}',
      },
      {
        title: '$Pv$ enterpolasyonu ile son sıcaklık $T_2$',
        explanation:
          '$P_2 = 70.71\\text{ kPa}$\'da E8.3-50kPa ve E8.3-100kPa arasında $Pv$ enterpolasyonu yapmak $v(260^\\circ\\text{C}) = 3.4720$ ve $v(280^\\circ\\text{C}) = 3.6035\\text{ m}^3/\\text{kg}$ verir.',
        math: 'T_2 = 260 + \\frac{3.586 - 3.4720}{3.6035 - 3.4720}(20) = 277.3^\\circ\\text{C}',
      },
      {
        title: 'Politropik sınır işi',
        explanation:
          '$n = 0.5$ ile $W_{12} = (P_2 V_2 - P_1 V_1)/(1 - n)$ formülünü uygulayın.',
        math: 'W_{12} = \\frac{70.71(7.172) - 100(3.586)}{1 - 0.5} = 297.07\\text{ kJ}',
      },
    ],
    answerMath:
      '\\text{superheated vapor}, \\quad P_2 = 70.71\\text{ kPa}, \\quad T_2 = 277.3^\\circ\\text{C}, \\quad W_{12} = 297.07\\text{ kJ}',
    note: 'Hızlı bir doğrulama olarak ideal gaz tahmini $T_2 = T_1(P_2 V_2)/(P_1 V_1) = 393.15\\sqrt{2} = 556.0\\text{ K}$ ($282.9^\\circ\\text{C}$), kızgın buhar tablosu sonucuyla oldukça yakındır.',
    tableRefs: [
      { tableId: 'E8.3-100kPa', highlightKeys: ['120', '260', '280'], caption: '1. hal ve üst aralık' },
      { tableId: 'E8.3-50kPa', highlightKeys: ['260', '280'], caption: '2. hal alt aralık' },
      { tableId: 'E8.2', highlightKeys: ['70 kPa', '80 kPa', '100 kPa'], caption: 'Doyma faz kontrolleri' },
    ],
  },
  {
    id: 'td-3-p11',
    source: 'Bölüm 3, Soru 11 (s. 105)',
    problem:
      'Rijit tank A ($V_A = 0.30\\text{ m}^3$), $P_1 = 300\\text{ kPa}$ ve $T_1 = 300\\text{ K}$ halinde Argon içerir. Bir vana aracılığıyla, pistonu $P_k = 160\\text{ kPa}$ basıncında kalkan ve başlangıçta boş olan sürtünmesiz piston-silindir B düzeneğine bağlıdır. Vana, yeniden $T_2 = 300\\text{ K}$ sıcaklığında denge kurulana kadar açılıyor. Argon tarafından yapılan işi bulun.',
    problemMath:
      '\\text{Ar},\\;V_1 = 0.30\\text{ m}^3, \\quad P_1 = 300\\text{ kPa} \\to P_2 = P_k = 160\\text{ kPa}, \\quad T_1 = T_2 = 300\\text{ K}',
    steps: [
      {
        title: 'Tablo E5\'ten Argon kütlesi',
        explanation:
          'Tablo E5\'ten Argon için $R = 0.20813\\text{ kJ/(kg}\\cdot\\text{K)}$ değerini okuyun.',
        math: 'm = \\frac{P_1 V_1}{R T_1} = \\frac{300(0.30)}{0.20813(300)} = 1.4414\\text{ kg}',
      },
      {
        title: 'Dengede son toplam hacim',
        explanation:
          '$T_2 = T_1 = 300\\text{ K}$ ve korunan kütle ile $P_1 V_1 = P_2 V_2$ olur.',
        math: 'V_2 = \\frac{300(0.30)}{160} = 0.5625\\text{ m}^3, \\qquad V_{B2} = V_2 - V_A = 0.2625\\text{ m}^3',
      },
      {
        title: 'Sabit karşı basınca karşı denge dışı iş',
        explanation:
          'Tank A rijittir; tüm genişleme serbest piston B\'yi sabit $P_k = 160\\text{ kPa}$ basıncına karşı iter.',
        math: 'W_{12} = P_k(V_2 - V_1) = 160(0.5625 - 0.30) = 42.00\\text{ kJ}',
      },
    ],
    answerMath: 'V_2 = 0.5625\\text{ m}^3, \\qquad W_{12} = 42.00\\text{ kJ}',
    note: 'Basılı metin $T_1 = 300\\text{ K}$ ($26.85^\\circ\\text{C}$) belirtmesine rağmen "yine $30^\\circ\\text{C}$" demektedir. $T_2 = 300\\text{ K}$ kullanıldığında $W = 42.00\\text{ kJ}$; $T_2 = 30^\\circ\\text{C}$ ($303.15\\text{ K}$) harfiyen alınırsa $V_2 = 0.5684\\text{ m}^3$ ve $W = 42.95\\text{ kJ}$ elde edilir.',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Argon'], contextRows: 1 }],
  },
  {
    id: 'td-3-p12',
    source: 'Bölüm 3, Soru 12 (s. 106)',
    problem:
      'Yalıtılmış rijit bir tank A, $P_1 = 1000\\text{ kPa}$ ve $T_1 = 300^\\circ\\text{C}$ halinde $5\\text{ kg}$ buhar içerir. Bir vana ile başlangıçta boş olan yalıtılmış piston-silindir B düzeneğine ($V_B = 0.3\\text{ m}^3$) bağlanmıştır. Vana, son basınç $P_2 = 200\\text{ kPa}$ olana kadar açılır ($Q = 0$). İş transferi $W_{12}$ değerini hesaplayın.',
    problemMath:
      'm = 5\\text{ kg}, \\quad P_1 = 1\\text{ MPa}, \\quad T_1 = 300^\\circ\\text{C}, \\quad V_B = 0.3\\text{ m}^3, \\quad P_2 = 200\\text{ kPa}, \\quad Q = 0',
    steps: [
      {
        title: 'Tank A içindeki buharın başlangıç hali',
        explanation:
          'Tablo E8.3-1MPa\'dan $300^\\circ\\text{C}$ için: $v_1 = 0.2580\\text{ m}^3/\\text{kg}$, $h_1 = 3052.1\\text{ kJ/kg}$, $u_1 = 2794.1\\text{ kJ/kg}$.',
        math: 'V_A = m v_1 = 5(0.2580) = 1.2900\\text{ m}^3',
      },
      {
        title: 'Silindir hacmi $V_B = 0.3\\text{ m}^3$ kullanılarak iş transferi',
        explanation:
          'Piston B\'nin sabit $P_2 = 200\\text{ kPa}$ karşı basıncına karşı $V_B = 0.3\\text{ m}^3$ süpürdüğü varsayıldığında toplam hacim $V_2 = 1.5900\\text{ m}^3$ olur ($v_2 = 0.3180\\text{ m}^3/\\text{kg}$, Tablo E8.2\'de $x_2 = 0.3584$ ile ıslak buhar).',
        math: 'W_{12} = P_2(V_2 - V_A) = 200(0.3) = 60.0\\text{ kJ}',
      },
    ],
    answerMath: 'W_{12} = P_2 \\Delta V = 60.0\\text{ kJ}',
    note: 'Soru belirsizliği: $P_k = 200\\text{ kPa}$ basıncındaki *serbest yüzen* bir pistona karşı adyabatik ($Q = 0$) bir genişleme $-P_2(V_2 - V_A) = m(u_2 - u_1) \\implies h_2 = u_1 + P_2 v_1 = 2845.7\\text{ kJ/kg}$ bağıntısına uyar; bu da $T_2 \\approx 187.8^\\circ\\text{C}$, $v_2 \\approx 1.0511\\text{ m}^3/\\text{kg}$, $V_B \\approx 3.97\\text{ m}^3$ ve $W \\approx 793.1\\text{ kJ}$ verir (Tablo E8.3-200kPa\'da $180$ ile $200^\\circ\\text{C}$ arası; $220^\\circ\\text{C}$\'deki basılı $h$ hatasına da dikkat edin). $V_B = 0.3\\text{ m}^3$ verilmesi sabit $P_2$ altında $W = 60.0\\text{ kJ}$ değerini sabitleyerek soruyu $Q = 0$ koşuluna göre aşırı kısıtlanmış hale getirir.',
    tableRefs: [
      { tableId: 'E8.3-1MPa', highlightKeys: ['300'], caption: '1. hal: 1 MPa, 300 °C' },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'], caption: '200 kPa ıslak buhar kontrolü' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['180', '200'], caption: 'Sınırsız adyabatik kontrol' },
    ],
  },
  {
    id: 'td-3-p13',
    source: 'Bölüm 3, Soru 13 (s. 106)',
    problem:
      'Lineer yaylı bir piston-silindir düzeneğinde başlangıçta $T_1 = 40^\\circ\\text{C}$ ve $V_1 = 0.2\\text{ m}^3$ halinde Neon bulunmaktadır (yay serbesttir). Gaz $V_2 = 0.4\\text{ m}^3$ hacmine genişler. $k = 1000\\text{ N/m}$, $A_p = 0.1\\text{ m}^2$, $m_p = 120\\text{ kg}$, $P_{\\text{atm}} = 100\\text{ kPa}$ ve $g = 9.8\\text{ m/s}^2$ verildiğine göre; (a) $P_1, m$, (b) $P_2, T_2$ ve (c) toplam, atmosfer+piston ve yay işini bulun.',
    problemMath:
      '\\text{Ne},\\;T_1 = 313.15\\text{ K}, \\quad V_1 = 0.2 \\to 0.4\\text{ m}^3, \\quad k = 1000\\text{ N/m}, \\quad A_p = 0.1\\text{ m}^2, \\quad m_p = 120\\text{ kg}',
    steps: [
      {
        title: '(a) şıkkı: Başlangıç basıncı ve Neon kütlesi',
        explanation:
          'Piston ağırlığı basıncını $P_{\\text{atm}}$ değerine ekleyin, ardından $R = 0.41195\\text{ kJ/(kg}\\cdot\\text{K)}$ (Tablo E5, Neon) ile ideal gaz yasasını uygulayın.',
        math: 'P_1 = 100 + \\frac{120(9.8)}{0.1}\\times 10^{-3} = 111.76\\text{ kPa}, \\qquad m = \\frac{111.76(0.2)}{0.41195(313.15)} = 0.17327\\text{ kg}',
      },
      {
        title: '(b) şıkkı: Son basınç ve sıcaklık',
        explanation:
          'Lineer yay basınç artışı $\\Delta P = k\\Delta V/A_p^2$ değerini ekleyin ve $T_2 = P_2 V_2/(mR)$ eşitliğini çözün.',
        math: 'P_2 = 111.76 + \\frac{1000(0.2)}{0.1^2}\\times 10^{-3} = 131.76\\text{ kPa}, \\qquad T_2 = \\frac{131.76(0.4)}{0.17327(0.41195)} = 738.38\\text{ K}\\;(465.23^\\circ\\text{C})',
      },
      {
        title: '(c) şıkkı: İş dağılımı (yamuk = dikdörtgen + üçgen)',
        explanation:
          'Toplam hareketli sınır işini sabit basınç tabanı ve üçgen yay alanına ayırın.',
        math: 'W_{12} = \\frac{111.76 + 131.76}{2}(0.2) = 24.35\\text{ kJ}, \\qquad W_{\\text{atm+p}} = 111.76(0.2) = 22.35\\text{ kJ}, \\qquad W_y = \\frac{20}{2}(0.2) = 2.00\\text{ kJ}',
      },
    ],
    answerMath:
      'm = 0.17327\\text{ kg}, \\quad P_2 = 131.76\\text{ kPa}, \\quad T_2 = 738.38\\text{ K}, \\quad W_{12} = 24.35\\text{ kJ}\\;(22.35 + 2.00)',
    note: 'Ders kitabının (a) ve (c) şıkları yanlışlıkla Neon yerine "hava" yazmaktadır. Hava ($R = 0.28700$) kullanılması yalnızca kütleyi değiştirir ($m_{\\text{air}} = 0.24870\\text{ kg}$); $P_1$, $P_2$, $T_2$ ve üç iş değeri de aynı kalır.',
    tableRefs: [{ tableId: 'E5', highlightKeys: ['Neon'], contextRows: 1 }],
  },
  {
    id: 'td-3-p14',
    source: 'Bölüm 3, Soru 14 (s. 106–107)',
    problem:
      'Pimli bir piston-silindir düzeneğinde ($V_1 = 0.01\\text{ m}^3$) $T_1 = 50^\\circ\\text{C}$ sıcaklığında doymuş R-134a buharı ($x_1 = 1$) vardır. Üç ayrı hal değişimini değerlendirin: (a) $140^\\circ\\text{C}$\'ye $V = C$ ısıtma ($P_2, W$ bulun); (b) $V_2 = 0.02\\text{ m}^3$ hacmine $P = C$ genişleme ($T_2, W$ bulun); (c) $V_2 = 0.02\\text{ m}^3$ hacmine $PV = C$ genişleme ($P_2, T_2, W$ bulun).',
    problemMath:
      '\\text{R-134a},\\;V_1 = 0.01\\text{ m}^3, \\quad T_1 = 50^\\circ\\text{C}\\;(x_1 = 1)',
    steps: [
      {
        title: 'Tablo E11.1\'den başlangıç hali ve kütle',
        explanation:
          '$50^\\circ\\text{C}$ doymuş buhar halinde: $P_1 = 1317.6\\text{ kPa}$ ve $v_1 = v_b = 0.01503\\text{ m}^3/\\text{kg}$.',
        math: 'm = \\frac{0.01}{0.01503} = 0.66534\\text{ kg}',
      },
      {
        title: '(a) şıkkı: $140^\\circ\\text{C}$\'ye sabit hacim',
        explanation:
          '$140^\\circ\\text{C}$ ve $v_2 = 0.01503\\text{ m}^3/\\text{kg}$ halinde Tablo E11.2-1682kPa ($v = 0.01785$) ile E11.2-2117.7kPa ($v = 0.01369$) arasında enterpolasyon yapın.',
        math: 'P_2 = 1682 + \\frac{0.01503 - 0.01785}{0.01369 - 0.01785}(2117.7 - 1682) = 1977.4\\text{ kPa}, \\qquad W_{12} = 0',
      },
      {
        title: '(b) şıkkı: $V_2 = 0.02\\text{ m}^3$ hacmine sabit basınç',
        explanation:
          'Burada $v_2 = 0.03006\\text{ m}^3/\\text{kg}$ değeri Tablo E11.2-1317.6kPa tablosunun $160^\\circ\\text{C}$ üst sınırının üzerindedir ($150^\\circ\\text{C}$: $0.02417$; $160^\\circ\\text{C}$: $0.02492$). $T_2$ için doğrusal ekstrapolasyon yapıp izobarik işi hesaplayın.',
        math: 'T_2 \\approx 160 + \\frac{0.03006 - 0.02492}{0.02492 - 0.02417}(10) = 228.5^\\circ\\text{C}, \\qquad W_{12} = 1317.6(0.02 - 0.01) = 13.18\\text{ kJ}',
      },
      {
        title: '(c) şıkkı: $V_2 = 0.02\\text{ m}^3$ hacmine $PV = C$',
        explanation:
          '$P_2 = P_1/2 = 658.80\\text{ kPa}$ hesaplayın. Tablo E11.1\'de $24^\\circ\\text{C}$ ($645.10\\text{ kPa}$, $v_b = 0.03171$) ile $26^\\circ\\text{C}$ ($684.70\\text{ kPa}$, $v_b = 0.02986$) arasındaki enterpolasyon $v_2 = 0.03006 < v_b(658.80\\text{ kPa}) = 0.03107$ olduğunu gösterir — **ıslak buhar**!',
        math: 'T_2 = 24.69^\\circ\\text{C}\\;(x_2 = 0.967), \\qquad W_{12} = 1317.6(0.01)\\ln\\frac{0.02}{0.01} = 9.13\\text{ kJ}',
      },
    ],
    answerMath:
      '(a)\\;P_2 \\approx 1977\\text{ kPa},\\;W = 0; \\quad (b)\\;T_2 \\approx 228.5^\\circ\\text{C},\\;W = 13.18\\text{ kJ}; \\quad (c)\\;P_2 = 658.8\\text{ kPa},\\;T_2 = 24.69^\\circ\\text{C}\\;(x = 0.967),\\;W = 9.13\\text{ kJ}',
    note: '(a) şıkkında $Pv$ enterpolasyonu $P_2 = 1954.6\\text{ kPa}$ verir (lineer enterpolasyonun $1.2\\%$ içinde). (c) şıkkında önce doyma kubbesini kontrol etmek şarttır: doğrudan kızgın buhar tablolarında enterpolasyon yapmak 2c halinin ıslak buhar olduğunu gözden kaçırır.',
    tableRefs: [
      { tableId: 'E11.1', highlightKeys: ['24.00', '26.00', '50.00'], caption: '1. hal ve (c) şıkkı ıslak kontrolü' },
      { tableId: 'E11.2-1682kPa', highlightKeys: ['140.00'], caption: '(a) şıkkı alt aralık' },
      { tableId: 'E11.2-2117.7kPa', highlightKeys: ['140.00'], caption: '(a) şıkkı üst aralık' },
      { tableId: 'E11.2-1317.6kPa', highlightKeys: ['150.00', '160.00'], caption: '(b) şıkkı ekstrapolasyonu' },
    ],
  },
  {
    id: 'td-3-p15',
    source: 'Bölüm 3, Soru 15 (s. 107)',
    problem:
      'Pimli bir piston-silindir düzeneğinde ($V_1 = 0.03\\text{ m}^3$) $T_1 = 25^\\circ\\text{C}$ ve kuruluk derecesi $x_1 = 0.80$ halinde R-134a vardır. Piston kütlesi $m_p = 92\\text{ kg}$, kesit alanı $A_p = 0.005\\text{ m}^2$, $P_{\\text{atm}} = 100\\text{ kPa}$ ve $g = 9.81\\text{ m/s}^2$ değerindedir. Pim çekiliyor ve R-134a, $T_2 = 25^\\circ\\text{C}$ sıcaklığında dengeye ulaşıyor. $P_2$, $V_2$ ve yapılan iş $W_{12}$ değerlerini bulun.',
    problemMath:
      '\\text{R-134a},\\;V_1 = 0.03\\text{ m}^3, \\quad T_1 = T_2 = 25^\\circ\\text{C}, \\quad x_1 = 0.80, \\quad m_p = 92\\text{ kg}, \\quad A_p = 0.005\\text{ m}^2',
    steps: [
      {
        title: '$25^\\circ\\text{C}$\'de başlangıç hali ve kütle (Tablo E11.1)',
        explanation:
          'Tablo E11.1\'in $24.00^\\circ\\text{C}$ ve $26.00^\\circ\\text{C}$ satırlarının ortalamasını alın: $P_1 = 664.90\\text{ kPa}$, $v_s = 0.000829\\text{ m}^3/\\text{kg}$, $v_b = 0.03078\\text{ m}^3/\\text{kg}$.',
        math: 'v_1 = 0.000829 + 0.80(0.03078 - 0.000829) = 0.02479\\text{ m}^3/\\text{kg}, \\qquad m = \\frac{0.03}{0.02479} = 1.2100\\text{ kg}',
      },
      {
        title: 'Sabit karşı basınç $P_2 = P_k$',
        explanation:
          'Pim çekildiğinde dış basınç atmosfer ve piston ağırlığının toplamına eşittir. $P_k < P_{\\text{sat}}(25^\\circ\\text{C}) = 664.90\\text{ kPa}$ olduğundan 2. hal kızgın buhardır.',
        math: 'P_2 = P_k = 100 + \\frac{92(9.81)}{0.005}\\times 10^{-3} = 280.50\\text{ kPa}',
      },
      {
        title: 'Son özgül hacim ve toplam hacim',
        explanation:
          'Tablo E11.2-414.1kPa\'dan $25^\\circ\\text{C}$\'de ($20$ ve $30^\\circ\\text{C}$ ortalaması) $v = 0.05322\\text{ m}^3/\\text{kg}$ olup $R = 0.08149\\text{ kJ/(kg}\\cdot\\text{K)}$ ile $Z(414.1) = 0.9072$ verir. $1 - Z$ değerini $280.50\\text{ kPa}$ basıncına lineer ölçeklemek $Z = 0.9371$ verir.',
        math: 'v_2 = Z\\frac{R T_2}{P_2} = 0.9371\\frac{0.08149(298.15)}{280.50} = 0.08117\\text{ m}^3/\\text{kg}, \\qquad V_2 = m v_2 = 0.09821\\text{ m}^3',
      },
      {
        title: 'Denge dışı sınır işi',
        explanation:
          'Sabit karşı basınç ile $W_{12} = P_k(V_2 - V_1)$ formülünü uygulayın.',
        math: 'W_{12} = 280.50(0.09821 - 0.03) = 19.13\\text{ kJ}',
      },
    ],
    answerMath:
      'P_2 = 280.50\\text{ kPa}, \\qquad V_2 = 0.09821\\text{ m}^3, \\qquad W_{12} = 19.13\\text{ kJ}',
    note: 'Ekli R-134a kızgın buhar eki (Tablo E11.2) $414.1\\text{ kPa}$ değerinden başlar ve daha düşük basınç sayfalarını ($243.1$ / $292.5\\text{ kPa}$) içermez; bu nedenle $v_2$, E11.2-414.1kPa\'dan virial sıkıştırılabilirlik ölçeklemesiyle elde edilir. Karşılaştırma için ideal gaz sınırı $v_2 = 0.08662\\text{ m}^3/\\text{kg}$ ($W = 20.98\\text{ kJ}$), $414.1\\text{ kPa}$\'dan doğrudan $Pv$ ölçeklemesi ise $v_2 = 0.07857\\text{ m}^3/\\text{kg}$ ($W = 18.25\\text{ kJ}$) verir.',
    tableRefs: [
      { tableId: 'E11.1', highlightKeys: ['24.00', '26.00'], caption: '1. hal enterpolasyonu (25 °C)' },
      { tableId: 'E11.2-414.1kPa', highlightKeys: ['20.00', '30.00'], caption: 'Sıkıştırılabilirlik referansı' },
    ],
  },
];
