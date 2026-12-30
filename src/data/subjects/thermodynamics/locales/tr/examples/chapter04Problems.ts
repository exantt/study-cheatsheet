import type { WorkedExample } from '../../../../../../types/course';

export const ch4ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-4-p1',
    source: 'Bölüm 4, Soru 1 (s. 152)',
    problem:
      'Başlangıçta $P_1 = 150\\text{ kPa}$, $T_1 = 15^\\circ\\text{C}$ ve $V_1 = 0.2\\text{ m}^3$ halinde olan hava, politropik olarak ($PV^{1.2} = C$) $P_2 = 0.6\\text{ MPa}$ basıncına sıkıştırılıyor (soru metninde ayrıca $T_2 = 110^\\circ\\text{C}$ yazılıdır ve çizimde $m = 0.05\\text{ kg}$ etiketlidir). $n = 1.2$ ve $V_1 = 0.2\\text{ m}^3$ kullanarak $W_{12}$ ve $Q_{12}$ değerlerini bulun.',
    problemMath:
      '\\text{Air}, \\quad P_1 = 150\\text{ kPa}, \\quad T_1 = 288.15\\text{ K}, \\quad V_1 = 0.2\\text{ m}^3 \\xrightarrow{PV^{1.2}=C} P_2 = 600\\text{ kPa}',
    steps: [
      {
        title: 'Hava sabitleri (Tablo E5) ve başlangıç kütlesi',
        explanation:
          'Hava için $R = 0.28700$, $c_{vo} = 0.7165$, $c_{po} = 1.0035\\text{ kJ/(kg}\\cdot\\text{K)}$ ve $k = 1.400$ değerlerini okuyun, ardından $V_1 = 0.2\\text{ m}^3$ üzerinden $m$ kütlesini çözün.',
        math: 'm = \\frac{P_1 V_1}{R T_1} = \\frac{150 \\times 0.2}{0.287 \\times 288.15} = 0.36276\\text{ kg}',
      },
      {
        title: 'Son hacim ve politropik sıcaklık',
        explanation:
          '$n = 1.2$ ile $P_1 V_1^{1.2} = P_2 V_2^{1.2}$ ve $T_2/T_1 = (P_2/P_1)^{(n-1)/n}$ bağıntılarını kullanın.',
        math: 'V_2 = 0.2\\left(\\frac{150}{600}\\right)^{1/1.2} = 0.06300\\text{ m}^3, \\qquad T_2 = 288.15\\left(\\frac{600}{150}\\right)^{0.2/1.2} = 363.05\\text{ K}\\;(89.90^\\circ\\text{C})',
      },
      {
        title: 'Politropik iş ve ısı transferi',
        explanation:
          '$W_{12} = (P_2 V_2 - P_1 V_1)/(1 - n)$ ve Birinci Kanun $Q_{12} = W_{12} + m c_{vo}(T_2 - T_1)$ bağıntılarını uygulayın.',
        math: 'W_{12} = \\frac{600(0.06300) - 150(0.2)}{1 - 1.2} = -38.99\\text{ kJ}, \\qquad Q_{12} = -38.99 + 0.36276(0.7165)(363.05 - 288.15) = -19.52\\text{ kJ}',
      },
    ],
    answerMath:
      'm = 0.363\\text{ kg}, \\quad V_2 = 0.0630\\text{ m}^3, \\quad T_2 = 89.9^\\circ\\text{C}, \\quad W_{12} = -38.99\\text{ kJ}, \\quad Q_{12} = -19.52\\text{ kJ}',
    note: 'İki ders kitabı baskı hatası ifadeyi aşırı kısıtlı hale getirir: (1) diyagram $V_1 = 0.2\\text{ m}^3$ ile uyuşan kütle yerine $m = 0.05\\text{ kg}$ basar ($m = 0.05\\text{ kg}$ ve $n = 1.2$ ile: $V_1 = 0.02757\\text{ m}^3$, $V_2 = 0.00868\\text{ m}^3$, $W_{12} = -5.37\\text{ kJ}$, $Q_{12} = -2.69\\text{ kJ}$); (2) $P_2 = 600\\text{ kPa}$ ve $n = 1.2$ değerleri $T_2 = 110^\\circ\\text{C}$ değil $89.90^\\circ\\text{C}$ zorunlu kılar ($V_1 = 0.2\\text{ m}^3$ ile $T_2 = 110^\\circ\\text{C}$ zorlanırsa $n = 1.259$, $V_2 = 0.06648\\text{ m}^3$, $W_{12} = -38.23\\text{ kJ}$, $Q_{12} = -13.54\\text{ kJ}$ bulunur).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_po, c_vo, k)' },
    ],
  },
  {
    id: 'td-4-p2',
    source: 'Bölüm 4, Soru 2 (s. 152)',
    problem:
      '$0.05\\text{ kg}$ hava içeren kapalı bir sistem, $T_1 = 300\\text{ K}$ ve $P_1 = 1\\text{ bar}$ halinden başlayarak üç adımlı bir çevrim gerçekleştirir: (1–2) $20\\text{ bar}$ basıncına sabit hacimde ısıtma; (2–3) $1\\text{ bar}$ basıncına izotermal genişleme; (3–1) tekrar $300\\text{ K}$ sıcaklığına sabit basınçta soğutma. Her hal değişimi için $W$ ve $Q$ değerlerini bulun ve çevrim kapanışını doğrulayın.',
    problemMath:
      'm = 0.05\\text{ kg}\\;(\\text{Air}), \\quad (100\\text{ kPa}, 300\\text{ K}) \\xrightarrow{V=C} 2000\\text{ kPa} \\xrightarrow{T=C} 100\\text{ kPa} \\xrightarrow{P=C} 300\\text{ K}',
    steps: [
      {
        title: 'Üç köşe halinin tamamını belirleyin',
        explanation:
          'Tablo E5\'ten $R = 0.28700\\text{ kJ/(kg}\\cdot\\text{K)}$ değerini ve ideal gaz oranlarını kullanın.',
        math: 'V_1 = V_2 = \\frac{0.05(0.287)(300)}{100} = 0.04305\\text{ m}^3, \\quad T_2 = T_3 = 300\\frac{20}{1} = 6000\\text{ K}, \\quad V_3 = 0.86100\\text{ m}^3',
      },
      {
        title: '1–2 Hal değişimi ($V = C$) ve 2–3 Hal değişimi ($T = C$)',
        explanation:
          '$c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$ ile 1–2 kolunda iş sıfırdır; 2–3 kolunda $\\Delta U_{23} = 0$ olduğundan $Q_{23} = W_{23}$ olur.',
        math: 'W_{12} = 0, \\quad Q_{12} = 0.05(0.7165)(6000 - 300) = 204.20\\text{ kJ}, \\qquad W_{23} = Q_{23} = 2000(0.04305)\\ln 20 = 257.93\\text{ kJ}',
      },
      {
        title: '3–1 Hal değişimi ($P = C$) ve çevrim dengesi',
        explanation:
          '$c_{po} = 1.0035\\text{ kJ/(kg}\\cdot\\text{K)}$ kullanın. $\\sum W = \\sum Q$ eşitliğini doğrulayın.',
        math: 'W_{31} = 100(0.04305 - 0.86100) = -81.80\\text{ kJ}, \\qquad Q_{31} = 0.05(1.0035)(300 - 6000) = -286.00\\text{ kJ}',
      },
      {
        title: 'Net iş, eklenen ısı ve ısıl verim',
        explanation:
          'Hem $Q_{12}$ hem de $Q_{23}$ pozitif ısı girişleridir.',
        math: 'W_{\\text{net}} = Q_{\\text{net}} = 176.14\\text{ kJ}, \\qquad Q_{\\text{in}} = 204.20 + 257.93 = 462.14\\text{ kJ}, \\qquad \\eta_{\\text{th}} = 38.11\\%',
      },
    ],
    answerMath:
      'W_{12}=0,\\;Q_{12}=204.20\\text{ kJ}; \\quad W_{23}=Q_{23}=257.93\\text{ kJ}; \\quad W_{31}=-81.80\\text{ kJ},\\;Q_{31}=-286.00\\text{ kJ}',
    note: '$300\\text{ K}$ sıcaklığından itibaren $20:1$ izokorik basınç oranı $T_2$ değerini $6000\\text{ K}$ seviyesine çıkarır; soru, Tablo E5\'ten alınan sabit oda sıcaklığı özgül ısılarına sahip bir ideal gaz varsaymaktadır.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_po, c_vo)' },
    ],
  },
  {
    id: 'td-4-p3',
    source: 'Bölüm 4, Soru 3 (s. 152)',
    problem:
      'Bir piston-silindir düzeneğinde $P_1 = 4\\text{ bar}$ ($0.40\\text{ MPa}$) ve kuruluk derecesi $x_1 = 0.6$ halinde $50\\text{ kg}$ ıslak buhar bulunmaktadır. Hacmi başlangıç hacminin yarısına düşene (alt stoplara ulaşana) kadar sabit basınçta, ardından $T_3 = 20^\\circ\\text{C}$ sıcaklığına kadar sabit hacimde soğutuluyor. $W_{\\text{net}}$ ve toplam ısı transferi $Q_{13}$ değerlerini bulun.',
    problemMath:
      'm = 50\\text{ kg}, \\quad P_1 = 0.40\\text{ MPa}\\;(x_1 = 0.6) \\xrightarrow{P=C} V_2 = V_1/2 \\xrightarrow{V=C} T_3 = 20^\\circ\\text{C}',
    steps: [
      {
        title: '$0.40\\text{ MPa}$, $x_1 = 0.6$ halinde 1. hal (Tablo E8.2)',
        explanation:
          '$T_d = 143.62^\\circ\\text{C}$, $v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$, $h_s = 604.67$, $h_b = 2737.6\\text{ kJ/kg}$ değerlerini okuyun. Gerçek $u_s = h_s - Pv_s = 604.24$ ve $u_b = 2552.72\\text{ kJ/kg}$ değerlerini hesaplayın.',
        math: 'v_1 = 0.27775\\text{ m}^3/\\text{kg}, \\quad V_1 = 13.888\\text{ m}^3, \\quad h_1 = 1884.43\\text{ kJ/kg}, \\quad u_1 = 1773.33\\text{ kJ/kg}',
      },
      {
        title: 'Alt stoplarda 2. hal ($P_2 = 0.40\\text{ MPa}$, $V_2 = V_1/2$)',
        explanation:
          'Özgül hacmi yarıya indirerek $v_2 = 0.13888\\text{ m}^3/\\text{kg}$ yapın ve $x_2$, $h_2$ ile $u_2$ değerlerini bulun.',
        math: 'x_2 = \\frac{0.13888 - 0.0010839}{0.4622 - 0.0010839} = 0.29882, \\qquad h_2 = 1242.04\\text{ kJ/kg}, \\qquad u_2 = 1186.49\\text{ kJ/kg}',
      },
      {
        title: '$T_3 = 20^\\circ\\text{C}$, $v_3 = v_2$ halinde 3. hal (Tablo E8.1)',
        explanation:
          '$20^\\circ\\text{C}$\'de: $P_d = 2.337\\text{ kPa}$, $v_s = 0.0010017$, $v_b = 57.84\\text{ m}^3/\\text{kg}$, $h_s = 83.86$, $h_b = 2538.2\\text{ kJ/kg}$ ($u_s = 83.86$, $u_b = 2403.03\\text{ kJ/kg}$).',
        math: 'x_3 = \\frac{0.13888 - 0.0010017}{57.84 - 0.0010017} = 0.002384, \\qquad u_3 = 89.39\\text{ kJ/kg}',
      },
      {
        title: 'İş ve ısı transferleri',
        explanation:
          'Yalnızca 1–2 kolunda sınır işi vardır ($W_{23} = 0$). $Q_{12} = m(h_2 - h_1)$ ve $Q_{23} = m(u_3 - u_2)$ değerlerini hesaplayın.',
        math: 'W_{\\text{net}} = W_{12} = 400(6.944 - 13.888) = -2777.5\\text{ kJ}, \\quad Q_{12} = -32119\\text{ kJ}, \\quad Q_{23} = -54855\\text{ kJ}',
      },
    ],
    answerMath:
      'W_{\\text{net}} = -2777.5\\text{ kJ}, \\qquad Q_{13} = -86974.6\\text{ kJ}\\;(-86.97\\text{ MJ})',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.40 MPa'], caption: '1. ve 2. haller: 0.40 MPa (4 bar)' },
      { tableId: 'E8.1', highlightKeys: ['20'], caption: '3. hal: 20 °C doyma' },
    ],
  },
  {
    id: 'td-4-p4',
    source: 'Bölüm 4, Soru 4 (s. 153)',
    problem:
      '$T_1 = 120^\\circ\\text{C}$ ve $x_1 = 0.7$ halinde $20\\text{ kg}$ ıslak buhar içeren kapalı bir sistem dört hal değişimli bir çevrim gerçekleştirir: (1–2) $200^\\circ\\text{C}$\'ye sabit basınçta ısıtma; (2–3) $20^\\circ\\text{C}$\'ye sabit hacimde soğutma; (3–4) $PV^{1.2} = C$ politropik sıkıştırma ile tekrar $V_4 = V_1$; (4–1) 1. hale sabit hacimde ısıtma. Her hal değişimi için $W$ ve $Q$ değerlerini bulun.',
    problemMath:
      'm = 20\\text{ kg}, \\quad (120^\\circ\\text{C}, x_1=0.7) \\xrightarrow{P=C} 200^\\circ\\text{C} \\xrightarrow{V=C} 20^\\circ\\text{C} \\xrightarrow{PV^{1.2}=C} V_1 \\xrightarrow{V=C} 1',
    steps: [
      {
        title: '1. ve 2. haller (Tablo E8.1 ve E8.3-200kPa)',
        explanation:
          '$120^\\circ\\text{C}$\'de ($P_1 = 198.54\\text{ kPa} \\approx 200\\text{ kPa}$): $v_s = 0.0010606$, $v_b = 0.8915\\text{ m}^3/\\text{kg}$, $h_s = 503.72$, $h_b = 2706.0\\text{ kJ/kg}$. 2. hal için $200^\\circ\\text{C}$\'de Tablo E8.3-200kPa kullanılır ($v_2 = 1.0804\\text{ m}^3/\\text{kg}$, $h_2 = 2870.5\\text{ kJ/kg}$, $u_2 = 2654.42\\text{ kJ/kg}$).',
        math: 'v_1 = 0.62437\\text{ m}^3/\\text{kg}, \\; V_1 = 12.487\\text{ m}^3, \\; u_1 = 1921.35\\text{ kJ/kg}, \\quad V_2 = 21.608\\text{ m}^3',
      },
      {
        title: '3. ve 4. haller (Tablo E8.1 ve E8.2)',
        explanation:
          '$T_3 = 20^\\circ\\text{C}$\'de ($P_3 = 2.337\\text{ kPa}$), $v_3 = v_2 = 1.0804\\text{ m}^3/\\text{kg}$ değeri $x_3 = 0.01866$ ve $u_3 = 127.14\\text{ kJ/kg}$ verir. $v_4 = v_1$ hacmine politropik sıkıştırma, Tablo E8.2\'de $4$ ve $5\\text{ kPa}$ arasında enterpole edilen $P_4 = 4.513\\text{ kPa}$ değerini verir ($T_4 = 30.99^\\circ\\text{C}$, gerçek $u_s = h_s - Pv_s$ ile).',
        math: 'P_4 = 2.337\\left(\\frac{1.0804}{0.62437}\\right)^{1.2} = 4.513\\text{ kPa}, \\qquad x_4 = 0.01985, \\qquad u_4 = 175.20\\text{ kJ/kg}',
      },
      {
        title: '1–2 ve 2–3 kolları',
        explanation:
          '$W_{12} = P_1(V_2 - V_1)$ ifadesini kesin $P_1 = 198.54\\text{ kPa}$ değerinde hesaplayın ($200\\text{ kPa}$ kullanılması $W_{12} = 1824.1\\text{ kJ}$, $Q_{12} = 16485.5\\text{ kJ}$ verir).',
        math: 'W_{12} = 1810.8\\text{ kJ}, \\quad Q_{12} = 16472.1\\text{ kJ}; \\qquad W_{23} = 0, \\quad Q_{23} = 20(127.14 - 2654.42) = -50545.6\\text{ kJ}',
      },
      {
        title: '3–4, 4–1 kolları ve çevrim kapanışı',
        explanation:
          '3–4 üzerinde politropik işi ve 4–1 üzerinde izokorik ısıyı hesaplayın. $\\sum W = \\sum Q$ kontrolünü yapın.',
        math: 'W_{34} = \\frac{4.513(12.487) - 2.337(21.608)}{1 - 1.2} = -29.27\\text{ kJ}, \\quad Q_{34} = 932.1\\text{ kJ}, \\quad W_{41} = 0, \\quad Q_{41} = 34923.0\\text{ kJ}',
      },
    ],
    answerMath:
      'W_{\\text{net}} = Q_{\\text{net}} = 1781.6\\text{ kJ} \\quad (W_{12}=1810.8,\\;W_{34}=-29.3,\\;W_{23}=W_{41}=0)',
    note: '$P_1 = 198.54\\text{ kPa}$ basıncında Tablo E8.3-200kPa oldukça yakın bir 2. hal eşleşmesi sunar ($0.7\\%$ basınç farkı); kesin $P_1 = 198.54\\text{ kPa}$ değerini korumak tam çevrim kapanışını ($W_{\\text{net}} = Q_{\\text{net}} = 1781.55\\text{ kJ}$) sağlar. Tablo E8.3-200kPa\'nın $220^\\circ\\text{C}$ satırında $h$ için basım hatası vardır, ancak bu $200^\\circ\\text{C}$ değerini etkilemez.',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['20', '120'], caption: '1. hal (120 °C) ve 3. hal (20 °C)' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['200'], caption: '2. hal: 200 kPa, 200 °C' },
      { tableId: 'E8.2', highlightKeys: ['4 kPa', '5 kPa'], caption: '4. hal aralığı (4.51 kPa)' },
    ],
  },
  {
    id: 'td-4-p5',
    source: 'Bölüm 4, Soru 5 (s. 153)',
    problem:
      'Bir piston-silindir düzeneği başlangıçta $P_1 = 0.45\\text{ MPa}$ ve $T_1 = 277^\\circ\\text{C}$ halinde $0.1\\text{ kg}$ Argon içerir. Şu çevrimi gerçekleştirir: (1–2) $V_2 = 1.5V_1$ hacmine politropik genişleme $PV^{1.5} = C$; (2–3) tekrar $V_3 = V_1$ hacmine sabit basınçta sıkıştırma; (3–1) tekrar 1. hale sabit hacimde ısıtma. Her kol için $W, Q$ ve $\\eta_{\\text{th}}$ değerlerini bulun.',
    problemMath:
      '\\text{Ar},\\;m = 0.1\\text{ kg}, \\quad P_1 = 450\\text{ kPa}, \\quad T_1 = 550.15\\text{ K}, \\quad V_2 = 1.5V_1',
    steps: [
      {
        title: 'Argon sabitleri (Tablo E5) ve köşe halleri',
        explanation:
          '$R = 0.20813$, $c_{po} = 0.5203$, $c_{vo} = 0.3122\\text{ kJ/(kg}\\cdot\\text{K)}$ ve $k = 1.667$ kullanın.',
        math: 'V_1 = V_3 = 0.025445\\text{ m}^3, \\quad V_2 = 0.038168\\text{ m}^3, \\quad P_2 = P_3 = 244.95\\text{ kPa}, \\quad T_2 = 449.20\\text{ K}, \\quad T_3 = 299.46\\text{ K}',
      },
      {
        title: '1–2 Hal değişimi ($PV^{1.5} = C$)',
        explanation:
          'Birinci Kanun üzerinden politropik işi ve ısı transferini hesaplayın.',
        math: 'W_{12} = \\frac{244.95(0.038168) - 450(0.025445)}{1 - 1.5} = 4.202\\text{ kJ}, \\qquad Q_{12} = 4.202 + 0.1(0.3122)(449.20 - 550.15) = 1.051\\text{ kJ}',
      },
      {
        title: '2–3 ($P = C$) ve 3–1 ($V = C$) hal değişimleri',
        explanation:
          'İzobarik kol için $c_{po}$, izokorik kol için $c_{vo}$ kullanın.',
        math: 'W_{23} = 244.95(0.025445 - 0.038168) = -3.116\\text{ kJ}, \\quad Q_{23} = -7.791\\text{ kJ}, \\quad W_{31} = 0, \\quad Q_{31} = 7.826\\text{ kJ}',
      },
      {
        title: 'Net iş, ısı girişi ve ısıl verim',
        explanation:
          '$Q_{\\text{in}} = Q_{12} + Q_{31}$ için pozitif ısı transferlerini toplayın.',
        math: 'W_{\\text{net}} = Q_{\\text{net}} = 1.086\\text{ kJ}, \\qquad Q_{\\text{in}} = 1.051 + 7.826 = 8.877\\text{ kJ}, \\qquad \\eta_{\\text{th}} = \\frac{1.086}{8.877} = 12.23\\%',
      },
    ],
    answerMath:
      'W_{\\text{net}} = 1.086\\text{ kJ}, \\qquad Q_{\\text{in}} = 8.877\\text{ kJ}, \\qquad \\eta_{\\text{th}} = 12.23\\%',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Argon'], caption: 'Argon ideal gaz sabitleri (R, c_po, c_vo, k)' },
    ],
  },
  {
    id: 'td-4-p6',
    source: 'Bölüm 4, Soru 6 (s. 153–154)',
    problem:
      'Başlangıçta $P_1 = 10\\text{ bar}$ ve $T_1 = 300\\text{ K}$ halinde olan $15\\text{ kg}$ Azot ($\\text{N}_2$) dört hal değişimli bir çevrim gerçekleştirir: (1–2) $60\\text{ bar}$ basıncına sabit hacimde ısıtma; (2–3) $1\\text{ bar}$ basıncına izentropik genişleme ($n = k$); (3–4) $300\\text{ K}$ sıcaklığına sabit basınçta soğutma; (4–1) tekrar $10\\text{ bar}$ basıncına izotermal sıkıştırma. Her kol için $W, Q$ ve $\\eta_{\\text{th}}$ değerlerini bulun.',
    problemMath:
      '\\text{N}_2,\\;m = 15\\text{ kg}, \\quad (1\\text{ MPa}, 300\\text{ K}) \\xrightarrow{V=C} 6\\text{ MPa} \\xrightarrow{PV^k=C} 0.1\\text{ MPa} \\xrightarrow{P=C} 300\\text{ K} \\xrightarrow{T=C} 1\\text{ MPa}',
    steps: [
      {
        title: 'Azot sabitleri (Tablo E5) ve köşe halleri',
        explanation:
          'Tablo E5 $R = 0.29680$, $c_{po} = 1.0416$, $c_{vo} = 0.7448\\text{ kJ/(kg}\\cdot\\text{K)}$ ve yuvarlanmış $k = 1.400$ değerlerini listeler. Kesin $k = c_{po}/c_{vo} = 1.39850$ kullanılması tam çevrim enerji kapanışını korur.',
        math: 'V_1 = V_2 = 1.3356\\text{ m}^3, \\; T_2 = 1800\\text{ K}, \\; V_3 = 24.955\\text{ m}^3, \\; T_3 = 560.53\\text{ K}, \\; V_4 = 13.356\\text{ m}^3',
      },
      {
        title: '1–2 ($V = C$) ve 2–3 (izentropik, $Q_{23} = 0$) kolları',
        explanation:
          '$Q_{12} = m c_{vo}(T_2 - T_1)$ ve adyabatik genişleme işi $W_{23} = (P_3 V_3 - P_2 V_2)/(1 - k)$ değerlerini hesaplayın.',
        math: 'W_{12} = 0, \\quad Q_{12} = 16758.0\\text{ kJ}; \\qquad W_{23} = 13847.4\\text{ kJ}, \\quad Q_{23} = 0',
      },
      {
        title: '3–4 ($P = C$) ve 4–1 ($T = C$) kolları',
        explanation:
          'Sabit basınçta soğutma ve tekrar $10\\text{ bar}$ basıncına izotermal sıkıştırma değerlerini hesaplayın.',
        math: 'W_{34} = -1159.9\\text{ kJ}, \\quad Q_{34} = -4070.4\\text{ kJ}; \\qquad W_{41} = Q_{41} = 100(13.356)\\ln(0.1) = -3075.3\\text{ kJ}',
      },
      {
        title: 'Çevrim dengesi ve ısıl verim',
        explanation:
          'Yalnızca 1–2 kolu ısı ekler ($Q_{\\text{in}} = Q_{12}$).',
        math: 'W_{\\text{net}} = Q_{\\text{net}} = 9612.2\\text{ kJ}, \\qquad \\eta_{\\text{th}} = \\frac{9612.2}{16758.0} = 57.36\\%',
      },
    ],
    answerMath:
      'W_{\\text{net}} = Q_{\\text{net}} = 9612.2\\text{ kJ}, \\qquad \\eta_{\\text{th}} = 57.36\\%',
    note: '$c_{po}/c_{vo} = 1.3985$ yerine yuvarlanmış tablo değeri $k = 1.400$ kullanılırsa $T_3 = 558.77\\text{ K}$, $W_{23} = 13814.9\\text{ kJ}$, $W_{\\text{net}} = 9587.6\\text{ kJ}$ ve $Q_{\\text{net}} = 9639.7\\text{ kJ}$ ($\\eta_{\\text{th}} = 57.21\\%$) bulunur.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'], caption: 'Azot ideal gaz sabitleri (R, c_po, c_vo, k)' },
    ],
  },
  {
    id: 'td-4-p7',
    source: 'Bölüm 4, Soru 7 (s. 154)',
    problem:
      'Başlangıçta $P_1 = 0.4\\text{ MPa}$ ve $T_1 = 400^\\circ\\text{C}$ halinde olan $0.1\\text{ kg}$ Neon üç hal değişimli bir çevrim geçirir: (1–2) $V_2 = 2V_1$ hacmine sabit basınçta genişleme; (2–3) $P_3 = P_1/2$ basıncına sabit hacimde soğutma; (3–1) tekrar 1. hale izotermal sıkıştırma. Her kol için $W, Q$ ve $\\eta_{\\text{th}}$ değerlerini bulun.',
    problemMath:
      '\\text{Ne},\\;m = 0.1\\text{ kg}, \\quad P_1 = 400\\text{ kPa}, \\quad T_1 = 673.15\\text{ K}, \\quad V_2 = 2V_1, \\quad P_3 = 200\\text{ kPa}',
    steps: [
      {
        title: 'Neon sabitleri (Tablo E5) ve köşe halleri',
        explanation:
          '$R = 0.41195$, $c_{po} = 1.0299$ ve $c_{vo} = 0.6179\\text{ kJ/(kg}\\cdot\\text{K)}$ değerlerini okuyun. $T_3 = T_2(P_3/P_2) = T_1$ ile çevrimin izotermal kapandığını doğrulayın.',
        math: 'V_1 = 0.06933\\text{ m}^3, \\; V_2 = V_3 = 0.13865\\text{ m}^3, \\; T_2 = 1346.30\\text{ K}, \\; T_3 = 673.15\\text{ K}',
      },
      {
        title: 'Her kol için iş ve ısı',
        explanation:
          'Sırasıyla izobarik, izokorik ve izotermal formülleri uygulayın.',
        math: 'W_{12} = 27.73\\text{ kJ}, \\; Q_{12} = 69.33\\text{ kJ}; \\quad W_{23} = 0, \\; Q_{23} = -41.59\\text{ kJ}; \\quad W_{31} = Q_{31} = -19.22\\text{ kJ}',
      },
      {
        title: 'Çevrim net işi ve ısıl verim',
        explanation:
          'Yalnızca 1–2 kolu ısı alır ($Q_{\\text{in}} = Q_{12}$).',
        math: 'W_{\\text{net}} = Q_{\\text{net}} = 8.51\\text{ kJ}, \\qquad \\eta_{\\text{th}} = \\frac{8.51}{69.33} = 12.27\\%',
      },
    ],
    answerMath:
      'W_{\\text{net}} = 8.51\\text{ kJ}, \\qquad Q_{\\text{in}} = 69.33\\text{ kJ}, \\qquad \\eta_{\\text{th}} = 12.27\\%',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Neon'], caption: 'Neon ideal gaz sabitleri (R, c_po, c_vo)' },
    ],
  },
  {
    id: 'td-4-p8',
    source: 'Bölüm 4, Soru 8 (s. 154)',
    problem:
      'Bir piston-silindir düzeneğinde $P_1 = 200\\text{ kPa}$ basıncında $3\\text{ kg}$ doymuş sıvı su bulunmaktadır. Piston $V_2 = 60\\text{ L}$ hacmindeki üst stoplara ulaşana kadar sabit basınçta, ardından $P_3 = 400\\text{ kPa}$ olana kadar sabit hacimde ısıtılıyor. Son sıvı kütlesini $m_{\\text{liq},3}$, toplam işi $W_{13}$ ve toplam ısı transferini $Q_{13}$ bulun.',
    problemMath:
      'm = 3\\text{ kg}, \\quad P_1 = 0.20\\text{ MPa}\\;(x_1=0) \\xrightarrow{P=C} V_2 = 0.06\\text{ m}^3 \\xrightarrow{V=C} P_3 = 0.40\\text{ MPa}',
    steps: [
      {
        title: '$0.20\\text{ MPa}$ basıncında 1. ve 2. haller (Tablo E8.2)',
        explanation:
          '$0.20\\text{ MPa}$\'da: $T_d = 120.23^\\circ\\text{C}$, $v_s = 0.0010608$, $v_b = 0.8854\\text{ m}^3/\\text{kg}$, $h_s = 504.70$, $h_b = 2706.3\\text{ kJ/kg}$ ($u_s = 504.49$, $u_b = 2529.22\\text{ kJ/kg}$). Stoplarda $v_2 = 0.06/3 = 0.0200\\text{ m}^3/\\text{kg}$.',
        math: 'V_1 = 0.003182\\text{ m}^3, \\qquad x_2 = \\frac{0.0200 - 0.0010608}{0.8854 - 0.0010608} = 0.02142, \\qquad h_2 = 551.85\\text{ kJ/kg}, \\qquad u_2 = 547.85\\text{ kJ/kg}',
      },
      {
        title: '$0.40\\text{ MPa}$, $v_3 = 0.0200\\text{ m}^3/\\text{kg}$ halinde 3. hal',
        explanation:
          '$0.40\\text{ MPa}$\'da: $v_s = 0.0010839$, $v_b = 0.4622\\text{ m}^3/\\text{kg}$, gerçek $u_s = 604.24$, $u_b = 2552.72\\text{ kJ/kg}$.',
        math: 'x_3 = \\frac{0.0200 - 0.0010839}{0.4622 - 0.0010839} = 0.04102, \\qquad m_{\\text{liq},3} = 3(1 - 0.04102) = 2.877\\text{ kg}, \\qquad u_3 = 684.17\\text{ kJ/kg}',
      },
      {
        title: 'Toplam sınır işi ve ısı transferi',
        explanation:
          '1–2 kolu izobarik ($Q_{12} = m(h_2 - h_1)$); 2–3 kolu sabit hacimlidir ($W_{23} = 0$, $Q_{23} = m(u_3 - u_2)$).',
        math: 'W_{13} = 200(0.06 - 0.003182) = 11.36\\text{ kJ}, \\qquad Q_{12} = 141.45\\text{ kJ}, \\qquad Q_{23} = 408.95\\text{ kJ}, \\qquad Q_{13} = 550.40\\text{ kJ}',
      },
    ],
    answerMath:
      'm_{\\text{liq},3} = 2.877\\text{ kg}, \\qquad W_{13} = 11.36\\text{ kJ}, \\qquad Q_{13} = 550.40\\text{ kJ}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.40 MPa'], caption: '200 kPa ve 400 kPa doyma' },
    ],
  },
  {
    id: 'td-4-p9',
    source: 'Bölüm 4, Soru 9 (s. 155)',
    problem:
      'Stoplara karşı pimlenmiş bir piston-silindir düzeneği $T_1 = 50^\\circ\\text{C}$ ve $V_1 = 100\\text{ L}$ halinde $1\\text{ kg}$ hava tutmaktadır. Isıtma sabit hacimde stoplar kırılana (2. hal) kadar $Q_{12} = 500\\text{ kJ}$ ısı ekler. Hava ardından adyabatik olarak ($Q_{23} = 0$) $P_3 = 1.5\\text{ bar}$ ve $V_3 = 0.6\\text{ m}^3$ haline genişler. Her üç haldeki $(P, V, T)$ değerlerini ve her kol için $W, Q$ değerlerini bulun.',
    problemMath:
      'm = 1\\text{ kg}\\;(\\text{Air}), \\quad (50^\\circ\\text{C}, 0.1\\text{ m}^3) \\xrightarrow{V=C,\\;Q=500\\text{ kJ}} 2 \\xrightarrow{Q_{23}=0} (150\\text{ kPa}, 0.6\\text{ m}^3)',
    steps: [
      {
        title: '1. ve 2. haller (sabit hacim, $Q_{12} = 500\\text{ kJ}$)',
        explanation:
          'Tablo E5\'ten $R = 0.28700$ ve $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$ kullanarak $W_{12} = 0$ ve $Q_{12} = m c_{vo}(T_2 - T_1)$ uygulayın.',
        math: 'P_1 = 927.44\\text{ kPa}, \\quad T_2 = 323.15 + \\frac{500}{0.7165} = 1020.99\\text{ K}\\;(747.84^\\circ\\text{C}), \\quad P_2 = 2930.23\\text{ kPa}',
      },
      {
        title: '3. hal ve adyabatik iş $W_{23}$',
        explanation:
          'İdeal gaz yasasından $T_3$ değerini bulun, ardından $Q_{23} = 0$ ile $Q_{23} - W_{23} = m c_{vo}(T_3 - T_2)$ uygulayın.',
        math: 'T_3 = \\frac{150 \\times 0.6}{1 \\times 0.287} = 313.59\\text{ K}\\;(40.44^\\circ\\text{C}), \\qquad W_{23} = -1(0.7165)(313.59 - 1020.99) = 506.85\\text{ kJ}',
      },
      {
        title: 'Toplamlar ve İkinci Kanun doğrulaması',
        explanation:
          '2. halden $V_3 = 0.6\\text{ m}^3$ hacmine tersinir adyabatik (izentropik) bir genişlemede sıcaklık $T_{3s}$ değerinin altına düşemez.',
        math: 'W_{13} = 506.85\\text{ kJ}, \\qquad Q_{13} = 500\\text{ kJ}, \\qquad T_{3s} = 1020.99\\left(\\frac{0.1}{0.6}\\right)^{0.4} = 498.61\\text{ K} > T_3 = 313.59\\text{ K}',
      },
    ],
    answerMath:
      'P_1 = 927.4\\text{ kPa}, \\quad P_2 = 2930.2\\text{ kPa}\\;(T_2 = 1021\\text{ K}), \\quad T_3 = 313.6\\text{ K}, \\quad W_{23} = 506.9\\text{ kJ}',
    note: 'İkinci Kanun uyarısı: verilen son hal adyabatik bir hal değişimi için Clausius eşitsizliğini ihlal eder; çünkü $s_3 - s_2 = -0.332\\text{ kJ/(kg}\\cdot\\text{K)} < 0$ ($T_{3s} = 498.6\\text{ K} > T_3 = 313.6\\text{ K}$). Gerçek bir adyabatik genişleme ısı atılmadan $0.6\\text{ m}^3$ hacminde $1.5\\text{ bar}$ basıncına ulaşamaz.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_vo, k)' },
    ],
  },
  {
    id: 'td-4-p10',
    source: 'Bölüm 4, Soru 10 (s. 155)',
    problem:
      'Alt stoplar üzerindeki bir piston-silindir düzeneği $P_1 = 100\\text{ kPa}$ basıncında $10\\text{ kg}$ ıslak buhar ($4\\text{ kg}$ sıvı, $6\\text{ kg}$ buhar) içerir. Isıtma, piston $P_2 = 200\\text{ kPa}$ basıncında kalkana kadar basıncı artırır ve hacim $20\\%$ artana ($V_3 = 1.2V_1$) kadar sabit basınçta devam eder. $T_1, T_3$, 2. haldeki sıvı kütlesini ($m_{\\text{liq},2}$), toplam işi $W_{13}$ ve toplam ısı transferini $Q_{13}$ bulun.',
    problemMath:
      'm = 10\\text{ kg}, \\quad (100\\text{ kPa}, x_1=0.6) \\xrightarrow{V=C} 200\\text{ kPa} \\xrightarrow{P=C} V_3 = 1.2V_1',
    steps: [
      {
        title: '$100\\text{ kPa}$, $x_1 = 0.6$ halinde 1. hal (Tablo E8.2)',
        explanation:
          'Gerçek $u_s = h_s - Pv_s = 417.51 - 100(0.0010434) = 417.41\\text{ kJ/kg}$ değerini hesaplayın (Tablo E8.2 yanlışlıkla $313.17$ basmaktadır!). $v_b = 1.694\\text{ m}^3/\\text{kg}$ ve $u_b = 2506.0\\text{ kJ/kg}$ ile:',
        math: 'T_1 = 99.63^\\circ\\text{C}, \\quad v_1 = 1.0168\\text{ m}^3/\\text{kg}, \\quad V_1 = 10.168\\text{ m}^3, \\quad u_1 = 1670.56\\text{ kJ/kg}',
      },
      {
        title: 'Kalkma anında 2. hal ($P_2 = 200\\text{ kPa}$, $v_2 = v_1$)',
        explanation:
          '$v_2 = 1.0168$ değerini $v_b(200\\text{ kPa}) = 0.8854\\text{ m}^3/\\text{kg}$ ile karşılaştırın: 2. hal zaten **kızgın buhardır** ($m_{\\text{liq},2} = 0$). Tablo E8.3-200kPa\'da $160^\\circ\\text{C}$ ($v = 0.9840$) ile $180^\\circ\\text{C}$ ($v = 1.0325$) arasında enterpolasyon yapın.',
        math: 'm_{\\text{liq},2} = 0\\text{ kg}, \\qquad T_2 = 173.53^\\circ\\text{C}, \\qquad h_2 = 2816.77\\text{ kJ/kg}, \\qquad u_2 = 2613.41\\text{ kJ/kg}',
      },
      {
        title: '3. hal ($P_3 = 200\\text{ kPa}$, $V_3 = 1.2V_1$)',
        explanation:
          '$v_3 = 1.2(1.0168) = 1.2202\\text{ m}^3/\\text{kg}$ hesaplayın ve Tablo E8.3-200kPa\'da $240^\\circ\\text{C}$ ($v = 1.1753$) ile $260^\\circ\\text{C}$ ($v = 1.2224$) arasında enterpolasyon yapın.',
        math: 'V_3 = 12.202\\text{ m}^3, \\qquad T_3 = 259.06^\\circ\\text{C}, \\qquad h_3 = 2989.50\\text{ kJ/kg}, \\qquad u_3 = 2745.47\\text{ kJ/kg}',
      },
      {
        title: 'İş ve ısı transferleri',
        explanation:
          '1–2 kolu sabit hacimli ($W_{12} = 0$); 2–3 kolu izobariktir ($Q_{23} = m(h_3 - h_2)$).',
        math: 'W_{13} = 200(12.202 - 10.168) = 406.73\\text{ kJ}, \\quad Q_{12} = 9428.5\\text{ kJ}, \\quad Q_{23} = 1727.3\\text{ kJ}, \\quad Q_{13} = 11155.8\\text{ kJ}',
      },
    ],
    answerMath:
      'T_1 = 99.6^\\circ\\text{C}, \\quad T_3 = 259.1^\\circ\\text{C}, \\quad m_{\\text{liq},2} = 0, \\quad W_{13} = 406.7\\text{ kJ}, \\quad Q_{13} = 11155.8\\text{ kJ}',
    note: 'Önemli Tablo E8.2 hatası: $100\\text{ kPa}$\'da basılı $u_s$ ($313.17$) yanlışlıkla $100 \\times 0.0010434$ yerine $100 \\times 1.0434$ çıkarmıştır; gerçek değer $u_s = 417.41\\text{ kJ/kg}$\'dır.',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '0.20 MPa'], caption: '100 kPa ve 200 kPa doyma' },
      { tableId: 'E8.3-200kPa', highlightKeys: ['160', '180', '240', '260'], caption: '2. ve 3. hal enterpolasyon aralıkları' },
    ],
  },
  {
    id: 'td-4-p11',
    source: 'Bölüm 4, Soru 11 (s. 155)',
    problem:
      '$10\\text{ L}$ hacimli adyabatik rijit bir tankta $T_1 = 20^\\circ\\text{C}$ sıcaklığında $1\\text{ kg}$ hava bulunmaktadır. Bir kanatlı çark havayı sıcaklığı $T_2 = 300^\\circ\\text{C}$ değerine ulaşana kadar karıştırıyor. $Q_{12}$, kanatlı çark işi $W_{12}$, $P_1$ ve $P_2$ değerlerini bulun.',
    problemMath:
      'V = C = 0.01\\text{ m}^3, \\quad m = 1\\text{ kg}\\;(\\text{Air}), \\quad Q = 0, \\quad T_1 = 293.15\\text{ K} \\to T_2 = 573.15\\text{ K}',
    steps: [
      {
        title: 'Başlangıç ve son basınçlar',
        explanation:
          'Tablo E5\'ten $R = 0.28700\\text{ kJ/(kg}\\cdot\\text{K)}$ ile ideal gaz yasasını ($P = mRT/V$) uygulayın.',
        math: 'P_1 = \\frac{1(0.287)(293.15)}{0.01} = 8413.4\\text{ kPa}, \\qquad P_2 = \\frac{1(0.287)(573.15)}{0.01} = 16449.4\\text{ kPa}',
      },
      {
        title: 'Isı ve kanatlı çark işi',
        explanation:
          'Tank adyabatik ($Q_{12} = 0$) ve rijittir ($W_{hs} = 0$). $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$ ile $0 - W_{\\text{paddle}} = m c_{vo}(T_2 - T_1)$ bağıntısından:',
        math: 'Q_{12} = 0, \\qquad W_{12} = -1(0.7165)(300 - 20) = -200.62\\text{ kJ}',
      },
    ],
    answerMath:
      'Q_{12} = 0, \\quad W_{12} = -200.62\\text{ kJ}, \\quad P_1 = 8.41\\text{ MPa}, \\quad P_2 = 16.45\\text{ MPa}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_vo)' },
    ],
  },
  {
    id: 'td-4-p12',
    source: 'Bölüm 4, Soru 12 (s. 156)',
    problem:
      '$1\\text{ m}^3$ hacimli rijit bir tankta $P_1 = 5\\text{ bar}$ ($500\\text{ kPa}$) ve $T_1 = 300^\\circ\\text{C}$ halinde hava bulunmaktadır. Sıcaklık $T_2 = 300\\text{ K}$ değerine düşene kadar soğutuluyor. $P_2$, $W_{12}$ ve $Q_{12}$ değerlerini bulun.',
    problemMath:
      'V = C = 1\\text{ m}^3, \\quad P_1 = 500\\text{ kPa}, \\quad T_1 = 573.15\\text{ K} \\to T_2 = 300\\text{ K}',
    steps: [
      {
        title: 'Hava kütlesi ve son basınç',
        explanation:
          'Tablo E5\'ten $R = 0.28700\\text{ kJ/(kg}\\cdot\\text{K)}$ kullanarak $m$ kütlesini çözün ve basıncı Kelvin sıcaklığıyla ölçekleyin.',
        math: 'm = \\frac{500 \\times 1}{0.287 \\times 573.15} = 3.0396\\text{ kg}, \\qquad P_2 = 500 \\times \\frac{300}{573.15} = 261.71\\text{ kPa}',
      },
      {
        title: 'İş ve ısı transferi',
        explanation:
          'Rijit tank $W_{12} = 0$ ve $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$ ile $Q_{12} = m c_{vo}(T_2 - T_1)$ anlamına gelir.',
        math: 'W_{12} = 0, \\qquad Q_{12} = 3.0396(0.7165)(300 - 573.15) = -594.89\\text{ kJ}',
      },
    ],
    answerMath:
      'P_2 = 261.71\\text{ kPa}, \\qquad W_{12} = 0, \\qquad Q_{12} = -594.89\\text{ kJ}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_vo)' },
    ],
  },
  {
    id: 'td-4-p13',
    source: 'Bölüm 4, Soru 13 (s. 156)',
    problem:
      'Rijit bir tankta $T_1 = 300\\text{ K}$ ve $P_1 = 2\\text{ bar}$ halinde $3\\text{ kg}$ hava bulunmaktadır. Bir elektrik direnç ısıtıcısı havayı ısıtırken çevreye $150\\text{ kJ}$ ısı kaçar ve basınç $P_2 = 10\\text{ bar}$ değerine ulaşır. $T_2$, elektrik işi $W_e$ ve $Q_{12}$ değerlerini bulun.',
    problemMath:
      'm = 3\\text{ kg}\\;(\\text{Air}), \\quad V = C, \\quad (200\\text{ kPa}, 300\\text{ K}) \\to 1000\\text{ kPa}, \\quad Q_{12} = -150\\text{ kJ}',
    steps: [
      {
        title: 'Son sıcaklık ($V = C$)',
        explanation:
          'Basınç $5$ katına çıktığından mutlak sıcaklık da $5$ katına çıkar.',
        math: 'T_2 = 300 \\times \\frac{10}{2} = 1500\\text{ K}\\;(1226.85^\\circ\\text{C})',
      },
      {
        title: 'Elektrik işi girişi için Birinci Kanun',
        explanation:
          '$W_{hs} = 0$ ve $Q_{12} = -150\\text{ kJ}$ ile, $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$ kullanarak $Q_{12} - W_e = m c_{vo}(T_2 - T_1)$ eşitliğini çözün.',
        math: '\\Delta U = 3(0.7165)(1500 - 300) = 2579.40\\text{ kJ}, \\qquad W_e = -150 - 2579.40 = -2729.40\\text{ kJ}',
      },
    ],
    answerMath:
      'T_2 = 1500\\text{ K}, \\qquad Q_{12} = -150\\text{ kJ}, \\qquad W_e = -2729.4\\text{ kJ}\\;(2729.4\\text{ kJ in})',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabiti (c_vo)' },
    ],
  },
  {
    id: 'td-4-p14',
    source: 'Bölüm 4, Soru 14 (s. 156)',
    problem:
      'Çelik bir zarla ayrılmış silindirde A bölmesinde hava ($m_A = 1.5\\text{ kg}$, $0.2\\text{ MPa}$, $150^\\circ\\text{C}$) ve B bölmesinde ıslak buhar ($V_B = 0.2\\text{ m}^3$, $150^\\circ\\text{C}$, $x_{B1} = 0.8$) vardır. Hava politropik sıkıştırma ($PV^{1.3} = C$) geçirir ve her iki taraf da $400^\\circ\\text{C}$ sıcaklığına ulaşır. $W_A$ ve $P_{B2}$ değerlerini bulun.',
    problemMath:
      'A:\\;1.5\\text{ kg Air}\\;(0.2\\text{ MPa}, 150^\\circ\\text{C}) \\xrightarrow{PV^{1.3}=C} 400^\\circ\\text{C}, \\qquad B:\\;0.2\\text{ m}^3\\;\\text{steam}\\;(150^\\circ\\text{C}, x=0.8) \\to 400^\\circ\\text{C}',
    steps: [
      {
        title: 'Hava bölmesi A (politropik sıkıştırma)',
        explanation:
          'Tablo E5\'ten $R = 0.28700$ ve $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$ kullanarak $V_{A1}, V_{A2}, P_{A2}, W_A$ ve $Q_A$ değerlerini hesaplayın.',
        math: 'V_{A1} = 0.9108\\text{ m}^3, \\quad V_{A2} = 0.1938\\text{ m}^3, \\quad P_{A2} = 1495.2\\text{ kPa}, \\quad W_A = -358.75\\text{ kJ}',
      },
      {
        title: 'Buhar bölmesi B başlangıç hali (Tablo E8.1)',
        explanation:
          '$150^\\circ\\text{C}$\'de: $P_d = 476.0\\text{ kPa}$, $v_s = 0.0010908$, $v_b = 0.3924\\text{ m}^3/\\text{kg}$, $h_s = 632.15$, $h_b = 2745.4\\text{ kJ/kg}$ ($u_s = 631.63$, $u_b = 2558.62\\text{ kJ/kg}$).',
        math: 'v_{B1} = 0.31414\\text{ m}^3/\\text{kg}, \\qquad m_B = \\frac{0.2}{0.31414} = 0.6367\\text{ kg}, \\qquad u_{B1} = 2173.22\\text{ kJ/kg}',
      },
      {
        title: 'Son buhar basıncı $P_{B2}$ (rijit çelik zar, $V_B = C$)',
        explanation:
          'Rijit bir çelik zar $400^\\circ\\text{C}$\'de $v_{B2} = v_{B1} = 0.31414\\text{ m}^3/\\text{kg}$ değerini sabit tutar. Tablo E8.3-800kPa ($v = 0.3842$) ile Tablo E8.3-1MPa ($v = 0.3065$) arasında enterpolasyon yapın.',
        math: 'P_{B2} = 800 + \\frac{0.31414 - 0.3842}{0.3065 - 0.3842}(1000 - 800) = 980.3\\text{ kPa}, \\qquad Q_B = m_B(u_{B2} - u_{B1}) = 499.7\\text{ kJ}',
      },
    ],
    answerMath:
      'W_A = -358.75\\text{ kJ}, \\qquad P_{B2} = 980.3\\text{ kPa}\\;(\\text{rigid membrane})',
    note: 'İfade tuhaflıkları: (1) silindir gevşekçe belirtildiği gibi adyabatik olsaydı, $PV^{1.3} = C$ koşulu $k = 1.4$ ile çelişirdi ($Q_A = -90.1\\text{ kJ}$); (2) çelik zar bunun yerine hareketli sürtünmesiz bir piston gibi ele alınsaydı $V_{B2} = 0.2 + (0.9108 - 0.1938) = 0.9170\\text{ m}^3$ ($v_{B2} = 1.440\\text{ m}^3/\\text{kg}$) olur, bu da $P_{B2} = 228.0\\text{ kPa}$ (E8.3-200kPa ve E8.3-400kPa arasında) ve $Q_B = 863.8\\text{ kJ}$ verirdi.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_vo)' },
      { tableId: 'E8.1', highlightKeys: ['150'], caption: 'Buhar B1 hali: 150 °C' },
      { tableId: 'E8.3-800kPa', highlightKeys: ['400'], caption: 'B2 hali alt aralık (800 kPa, 400 °C)' },
      { tableId: 'E8.3-1MPa', highlightKeys: ['400'], caption: 'B2 hali üst aralık (1 MPa, 400 °C)' },
    ],
  },
  {
    id: 'td-4-p15',
    source: 'Bölüm 4, Soru 15 (s. 156–157)',
    problem:
      'Sürtünmesiz adyabatik bir pistonla bölünmüş bir silindir, A bölmesinde $4\\text{ kg}$ doymuş su buharı (başlangıçta $200\\text{ kPa}$ dengesinde, ısı eklemesine ek olarak $100\\text{ kJ}$ mil işi veren bir kanatlı çarkla karıştırılıyor) ve B bölmesinde $200\\text{ kPa}, 32^\\circ\\text{C}$ halinde $0.8\\text{ m}^3$ hava içerir. Her iki taraf $500\\text{ kPa}$ basıncına ulaşırken hava $PV^{1.6} = C$ yasasına uyar. $W_B, Q_B, T_{A2}$ ve $Q_A$ değerlerini bulun.',
    problemMath:
      'A:\\;4\\text{ kg steam}\\;(200\\text{ kPa}, x=1,\\;W_p=-100\\text{ kJ}), \\quad B:\\;0.8\\text{ m}^3\\;\\text{Air}\\;(200\\text{ kPa}, 32^\\circ\\text{C}) \\xrightarrow{PV^{1.6}=C} 500\\text{ kPa}',
    steps: [
      {
        title: 'Hava bölmesi B ($500\\text{ kPa}$ basıncına politropik sıkıştırma)',
        explanation:
          'Tablo E5 ($R = 0.28700$, $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$) ve $T_{B1} = 305.15\\text{ K}$ kullanarak:',
        math: 'm_B = 1.8269\\text{ kg}, \\quad V_{B2} = 0.4512\\text{ m}^3, \\quad T_{B2} = 430.27\\text{ K}, \\quad W_B = -109.34\\text{ kJ}, \\quad Q_B = 54.44\\text{ kJ}',
      },
      {
        title: 'Buhar bölmesi A halleri (Tablo E8.2 ve E8.3-500kPa)',
        explanation:
          '$0.20\\text{ MPa}$ doymuş buhar halinde: $v_{A1} = 0.8854\\text{ m}^3/\\text{kg}$ ($V_{A1} = 3.5416\\text{ m}^3$), $u_{A1} = 2529.22\\text{ kJ/kg}$. B\'nin sıkışması A\'yı $V_{A2} = 3.5416 + (0.8 - 0.4512) = 3.8904\\text{ m}^3$ ($v_{A2} = 0.97260\\text{ m}^3/\\text{kg}$) hacmine genişletir. Tablo E8.3-500kPa\'da $750^\\circ\\text{C}$ ($v = 0.9532$) ile $800^\\circ\\text{C}$ ($v = 0.9896$) arasında enterpolasyon yapın.',
        math: 'T_{A2} = 776.6^\\circ\\text{C}, \\qquad h_{A2} = 4102.2\\text{ kJ/kg}, \\qquad u_{A2} = 3615.9\\text{ kJ/kg}',
      },
      {
        title: 'Buhar bölmesi A için Birinci Kanun',
        explanation:
          'Hem hareketli sınır işini $W_{A,hs} = -W_B = +109.34\\text{ kJ}$ hem de kanatlı çark mil işini $W_p = -100\\text{ kJ}$ dahil edin.',
        math: 'Q_A = 4(3615.9 - 2529.22) + 109.34 - 100 = 4356.0\\text{ kJ}',
      },
    ],
    answerMath:
      'W_B = -109.3\\text{ kJ}, \\quad Q_B = 54.4\\text{ kJ}, \\quad T_{A2} = 776.6^\\circ\\text{C}, \\quad Q_A = 4356.0\\text{ kJ}',
    note: 'Soru metnindeki üç baskı hatası düzeltildi: (1) metindeki A ve B etiketleri diyagrama göre yer değiştirmiştir; (2) kanatlı çark ısı değil $100\\text{ kJ}$ mil işi ($W_p = -100\\text{ kJ}$) sağlar; (3) $200\\text{ kPa}$ ortak başlangıç denge basıncıdır.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_vo)' },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'], caption: 'Buhar A1 hali: 200 kPa doymuş buhar' },
      { tableId: 'E8.3-500kPa', highlightKeys: ['750', '800'], caption: 'Buhar A2 hali aralığı (500 kPa)' },
    ],
  },
  {
    id: 'td-4-p16',
    source: 'Bölüm 4, Soru 16 (s. 157)',
    problem:
      'Sürtünmesiz adyabatik bir pistonla bölünmüş $1\\text{ m}^3$ rijit silindir; A bölmesinde hava ($T_{A1} = 100^\\circ\\text{C}$, $PV^{1.35} = C$) ve B bölmesinde ıslak buhar ($2\\text{ bar}$, $x_{B1} = 0.8$; metin $12\\text{ kg}$ basar, amaçlanan $m_B = 1.2\\text{ kg}$\'dır) içerir. Buhar tarafına $Q = 500\\text{ kJ}$ ısı eklendiğinde son denge basıncını $P_2$ ve hava halini bulun.',
    problemMath:
      'V_{\\text{tot}} = 1\\text{ m}^3, \\quad A:\\;\\text{Air}\\;(100^\\circ\\text{C},\\;PV^{1.35}=C), \\quad B:\\;1.2\\text{ kg steam}\\;(0.20\\text{ MPa}, x=0.8), \\quad Q_B = 500\\text{ kJ}',
    steps: [
      {
        title: 'Buhar kütlesini düzeltin ve başlangıç hacimlerini kurun (Tablo E8.2)',
        explanation:
          '$0.20\\text{ MPa}$ ve $x_{B1} = 0.8$ halinde: $v_{B1} = 0.70853\\text{ m}^3/\\text{kg}$, $h_{B1} = 2265.98\\text{ kJ/kg}$, $u_{B1} = 2124.27\\text{ kJ/kg}$. $12\\text{ kg}$ kütle $8.50\\text{ m}^3 > 1\\text{ m}^3$ gerektirir; amaçlanan $m_B = 1.2\\text{ kg}$ kullanılarak:',
        math: 'V_{B1} = 1.2(0.70853) = 0.8502\\text{ m}^3, \\qquad V_{A1} = 1 - 0.8502 = 0.1498\\text{ m}^3, \\qquad m_A = \\frac{200(0.1498)}{0.287(373.15)} = 0.2797\\text{ kg}',
      },
      {
        title: 'Buhar tarafı B üzerinde enerji dengesini test edin ($Q_B = 500\\text{ kJ}$)',
        explanation:
          'Buhar sabit hacimde doymuş buhara ($x = 1$) ulaşmak için $1.2(2529.22 - 2124.27) = 485.94\\text{ kJ}$ gerektirir. $V_{A2} = V_{A1}(P_1/P_2)^{1/1.35}$ ile $m_B(u_{B2} - u_{B1}) - W_A = 500\\text{ kJ}$ denkleminin çözümü tam $P_2 \\approx 250\\text{ kPa}$ ($0.25\\text{ MPa}$) noktasında yakınsar.',
        math: 'P_2 \\approx 250\\text{ kPa}, \\quad V_{A2} = 0.1269\\text{ m}^3, \\quad V_{B2} = 0.8731\\text{ m}^3, \\quad v_{B2} = 0.7276\\text{ m}^3/\\text{kg} \\;(\\approx v_b = 0.7184)',
      },
      {
        title: '$250\\text{ kPa}$\'da oluşan hava ve buhar enerji kontrolü',
        explanation:
          '$0.25\\text{ MPa}$\'da $u_b = 2536.8\\text{ kJ/kg}$ değeri $Q_B = 500.1\\text{ kJ}$ verirken hava hafifçe sıkışır.',
        math: 'T_{A2} = 395.4\\text{ K}\\;(122.3^\\circ\\text{C}), \\quad W_A = -5.10\\text{ kJ}, \\quad Q_A = -0.64\\text{ kJ}, \\quad Q_B = 1.2(2536.8 - 2124.27) + 5.10 = 500.1\\text{ kJ}',
      },
    ],
    answerMath:
      'P_2 \\approx 250\\text{ kPa}\\;(\\text{near sat. vapor}), \\quad T_{A2} = 122.3^\\circ\\text{C}, \\quad W_A = -5.10\\text{ kJ}, \\quad Q_A = -0.64\\text{ kJ}',
    note: 'Kritik ders kitabı hataları: (1) $m_B = 12\\text{ kg}$ değeri $1\\text{ m}^3$ içine sığamaz ($8.50\\text{ m}^3$ gerekir) — amaçlanan kütle $1.2\\text{ kg}$\'dır; (2) $PV^{1.35} = C$ ($1 < n < k$) altındaki havaya $Q_A = +500\\text{ kJ}$ eklemek fiziksel olarak imkansızdır, çünkü $Q_A = m_A c_{vo}(k-n)/(1-n)\\,\\Delta T = -0.02863\\,\\Delta T$ bağıntısı $T_{A2} = -17093\\text{ K} < 0$ zorlar. $Q_B = 500\\text{ kJ}$ değerini buhara atamak tam $P_2 \\approx 0.25\\text{ MPa}$ basıncında fiziksel bir denge verir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'], caption: 'Hava ideal gaz sabitleri (R, c_vo, k)' },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.25 MPa'], caption: 'Buhar B1 (200 kPa) ve B2 (250 kPa) halleri' },
    ],
  },
  {
    id: 'td-4-p17',
    source: 'Bölüm 4, Soru 17 (s. 157)',
    problem:
      'Eşit yarımlara bölünmüş ($V_{A1} = V_{B1} = 0.5\\text{ m}^3$) $1\\text{ m}^3$ silindir; A bölmesinde Azot ($\\text{N}_2$, $PV^{1.5} = C$) ve B bölmesinde $80^\\circ\\text{C}$ sıcaklığında $50\\text{ kg}$ su içerir. Su, ortak basınç $P_2 = 20\\text{ bar}$ ($2.0\\text{ MPa}$) değerine ulaşana kadar ısıtılır. $W_A, Q_A$ ve $Q_B$ değerlerini bulun.',
    problemMath:
      'V_{A1} = V_{B1} = 0.5\\text{ m}^3, \\quad A:\\;\\text{N}_2\\;(PV^{1.5}=C), \\quad B:\\;50\\text{ kg water}\\;(80^\\circ\\text{C}) \\to 2.0\\text{ MPa}',
    steps: [
      {
        title: 'Su tarafı B\'den başlangıç dengesi (Tablo E8.1)',
        explanation:
          '$80^\\circ\\text{C}$\'de: $P_d = 47.36\\text{ kPa}$, $v_s = 0.0010292$, $v_b = 3.409\\text{ m}^3/\\text{kg}$, gerçek $u_s = 334.87$, $u_b = 2482.35\\text{ kJ/kg}$. $v_{B1} = 0.5/50 = 0.0100\\text{ m}^3/\\text{kg} > v_s$ olduğundan B bölmesi ıslak buhardır.',
        math: 'x_{B1} = 0.002632, \\qquad u_{B1} = 340.52\\text{ kJ/kg}, \\qquad P_1 = 47.36\\text{ kPa}, \\qquad T_1 = 353.15\\text{ K}',
      },
      {
        title: '$2.0\\text{ MPa}$ basıncına sıkıştırılan Azot bölmesi A ($n = 1.5$)',
        explanation:
          'Tablo E5\'ten ($R = 0.29680$, $c_{vo} = 0.7448\\text{ kJ/(kg}\\cdot\\text{K)}$) $m_A$, son hal, iş ve ısı transferini hesaplayın.',
        math: 'm_A = 0.2259\\text{ kg}, \\quad V_{A2} = 0.04123\\text{ m}^3, \\quad T_{A2} = 1229.8\\text{ K}\\;(956.6^\\circ\\text{C}), \\quad W_A = -117.56\\text{ kJ}, \\quad Q_A = 29.95\\text{ kJ}',
      },
      {
        title: 'Su bölmesi B son hali ve ısı girişi (Tablo E8.2)',
        explanation:
          '$2.0\\text{ MPa}$\'da: $T_d = 212.37^\\circ\\text{C}$, $v_s = 0.0011766$, $v_b = 0.09954\\text{ m}^3/\\text{kg}$, $u_s = 906.24$, $u_b = 2598.12\\text{ kJ/kg}$. $W_{B,hs} = -W_A = +117.56\\text{ kJ}$ ile:',
        math: 'V_{B2} = 0.9588\\text{ m}^3, \\; v_{B2} = 0.01918\\text{ m}^3/\\text{kg}, \\; x_{B2} = 0.1830, \\; u_{B2} = 1215.8\\text{ kJ/kg}, \\; Q_B = 43882\\text{ kJ}',
      },
    ],
    answerMath:
      'W_A = -117.6\\text{ kJ}, \\qquad Q_A = 30.0\\text{ kJ}, \\qquad Q_B = 43.88\\text{ MJ}',
    note: 'Ders kitabı çelişkileri: (1) metin A\'nın adyabatik olduğunu söylemesine rağmen $\\text{N}_2$ için $k = 1.400$ iken $PV^{1.5} = C$ belirtmektedir (gerçek izentropik $k = 1.4$ değeri $V_{A2} = 0.0345\\text{ m}^3$, $T_{A2} = 755.9^\\circ\\text{C}$, $W_A = -113.3\\text{ kJ}$ verir); (2) belirtilen $T_{A2} = 150^\\circ\\text{C}$ değeri $n = 1.5$ altında $P_2 = 20\\text{ bar}$ ile uyumsuzdur ($150^\\circ\\text{C}$ yalnızca $P_{A2} = 81.5\\text{ kPa}$ verirdi).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'], caption: 'Azot ideal gaz sabitleri (R, c_vo, k)' },
      { tableId: 'E8.1', highlightKeys: ['80'], caption: 'Su B1 hali: 80 °C' },
      { tableId: 'E8.2', highlightKeys: ['2.0 MPa'], caption: 'Su B2 hali: 20 bar (2.0 MPa)' },
    ],
  },
  {
    id: 'td-4-p18',
    source: 'Bölüm 4, Soru 18 (s. 158)',
    problem:
      'Sürtünmesiz adyabatik bir pistonla ayrılmış $100\\text{ L}$ ($0.1\\text{ m}^3$) yalıtılmış silindir; A bölmesinde Oksijen ($\\text{O}_2$, $2\\text{ bar}$, $40^\\circ\\text{C}$, $PV^{1.4} = C$) ve B bölmesinde $60^\\circ\\text{C}$ sıcaklığında $5\\text{ kg}$ su içerir. Elektrikli bir ısıtıcı basınç $10\\text{ bar}$ ($1.0\\text{ MPa}$) değerine ulaşana kadar B\'ye iş sağlar. $W_A, Q_A$ ve elektrik işi $W_e$ değerlerini bulun.',
    problemMath:
      'V_{\\text{tot}} = 0.1\\text{ m}^3, \\quad A:\\;\\text{O}_2\\;(0.2\\text{ MPa}, 40^\\circ\\text{C},\\;PV^{1.4}=C), \\quad B:\\;5\\text{ kg water}\\;(60^\\circ\\text{C}) \\xrightarrow{W_e} 1.0\\text{ MPa}',
    steps: [
      {
        title: 'Başlangıç hacimleri ve Oksijen kütlesi (Tablo E8.1 ve E5)',
        explanation:
          '$60^\\circ\\text{C}$ ve $200\\text{ kPa}$\'da su sıkıştırılmış sıvıdır; Tablo E8.1 doymuş sıvı değerleriyle yaklaştırın ($v_{B1} \\approx v_s = 0.0010171\\text{ m}^3/\\text{kg}$, $u_{B1} \\approx 251.07\\text{ kJ/kg}$). $\\text{O}_2$ için: $R = 0.25983$, $c_{vo} = 0.6618\\text{ kJ/(kg}\\cdot\\text{K)}$, $k = 1.393$.',
        math: 'V_{B1} = 0.005085\\text{ m}^3, \\qquad V_{A1} = 0.094915\\text{ m}^3, \\qquad m_A = \\frac{200(0.094915)}{0.25983(313.15)} = 0.2333\\text{ kg}',
      },
      {
        title: '$1.0\\text{ MPa}$\'da Oksijen bölmesi A ($PV^{1.4} = C$)',
        explanation:
          '$k_{\\text{O}_2} = 1.393 \\approx n = 1.4$ olduğundan A tarafındaki ısı transferi neredeyse sıfırdır.',
        math: 'V_{A2} = 0.030065\\text{ m}^3, \\quad T_{A2} = 495.97\\text{ K}\\;(222.8^\\circ\\text{C}), \\quad W_A = -27.71\\text{ kJ}, \\quad Q_A = 0.52\\text{ kJ} \\approx 0',
      },
      {
        title: 'Su bölmesi B son hali ve elektrik işi (Tablo E8.2)',
        explanation:
          '$1.0\\text{ MPa}$\'da: $T_d = 179.88^\\circ\\text{C}$, $v_s = 0.0011274$, $v_b = 0.1943\\text{ m}^3/\\text{kg}$, $u_s = 761.48$, $u_b = 2581.90\\text{ kJ/kg}$. $W_{B,hs} = +27.71\\text{ kJ}$ ile $0 - (W_{B,hs} + W_e) = m_B(u_{B2} - u_{B1})$ uygulayın.',
        math: 'V_{B2} = 0.069935\\text{ m}^3, \\; x_{B2} = 0.06657, \\; u_{B2} = 882.67\\text{ kJ/kg}, \\; W_e = -(3158.0 + 27.7) = -3185.7\\text{ kJ}',
      },
    ],
    answerMath:
      'W_A = -27.71\\text{ kJ}, \\qquad Q_A = 0.52\\text{ kJ}\\;(\\approx 0), \\qquad W_e = -3185.7\\text{ kJ}',
    note: 'Tablo E5\'te $\\text{O}_2$ için $k = 1.393 \\approx 1.400$ olduğundan $PV^{1.4} = C$ politropik yolu neredeyse adyabatiktir ($Q_A = 0.52\\text{ kJ}$).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Oksijen'], caption: 'Oksijen ideal gaz sabitleri (R, c_vo, k)' },
      { tableId: 'E8.1', highlightKeys: ['60'], caption: 'Su B1 hali: 60 °C sıkıştırılmış sıvı yaklaşımı' },
      { tableId: 'E8.2', highlightKeys: ['1.0 MPa'], caption: 'Su B2 hali: 10 bar (1.0 MPa)' },
    ],
  },
  {
    id: 'td-4-p19',
    source: 'Bölüm 4, Soru 19 (s. 158)',
    problem:
      'Lineer bir yayla ($k = 10^5\\text{ N/m}$) yüklenmiş bir piston-silindir düzeneği ($A_p = 0.04\\text{ m}^2$, $P_{\\text{atm}} = 1\\text{ bar}$), $T_1 = 120^\\circ\\text{C}$ ve $V_1 = 10\\text{ L}$ ($0.01\\text{ m}^3$) halinde $1\\text{ kg}$ su içerir. Yavaşça ısıtıldığında piston $P_2 = 4\\text{ MPa}$ basıncında üst stoplara ulaşır, ardından ısıtma sabit hacimde $P_3 = 6\\text{ MPa}$ basıncına kadar sürer. $W_{13}$ ve $Q_{13}$ değerlerini bulun.',
    problemMath:
      'm = 1\\text{ kg}, \\quad (120^\\circ\\text{C}, 0.01\\text{ m}^3) \\xrightarrow{\\text{spring}} 4\\text{ MPa} \\xrightarrow{V=C} 6\\text{ MPa}, \\quad k = 10^5\\text{ N/m}, \\quad A_p = 0.04\\text{ m}^2',
    steps: [
      {
        title: '$120^\\circ\\text{C}$, $v_1 = 0.0100\\text{ m}^3/\\text{kg}$ halinde 1. hal (Tablo E8.1)',
        explanation:
          '$120^\\circ\\text{C}$\'de: $P_1 = 198.54\\text{ kPa}$, $v_s = 0.0010606$, $v_b = 0.8915\\text{ m}^3/\\text{kg}$, $u_s = 503.51$, $u_b = 2529.00\\text{ kJ/kg}$.',
        math: 'x_1 = \\frac{0.0100 - 0.0010606}{0.8915 - 0.0010606} = 0.01004, \\qquad u_1 = 523.84\\text{ kJ/kg}',
      },
      {
        title: 'Lineer yay basınç–hacim eğimi ve 2. hal ($4\\text{ MPa}$)',
        explanation:
          'Yay eğimi $dP/dV = k/A_p^2 = 10^5/0.04^2 = 62500\\text{ kPa/m}^3$ değerindedir. $v_2 = 0.07082\\text{ m}^3/\\text{kg}$ değerini Tablo E8.3-4MPa\'da $380^\\circ\\text{C}$ ($v = 0.07066$) ile $400^\\circ\\text{C}$ ($v = 0.07338$) arasında enterpole edin.',
        math: '\\Delta V = \\frac{4000 - 198.54}{62500} = 0.06082\\text{ m}^3, \\quad V_2 = 0.07082\\text{ m}^3, \\quad T_2 = 381.2^\\circ\\text{C}, \\quad u_2 = 2887.95\\text{ kJ/kg}',
      },
      {
        title: '3. hal ($6\\text{ MPa}$, $v_3 = v_2 = 0.07082\\text{ m}^3/\\text{kg}$)',
        explanation:
          'Tablo E8.3-6MPa\'da $650^\\circ\\text{C}$ ($v = 0.06936$) ile $700^\\circ\\text{C}$ ($v = 0.07348$) arasında enterpolasyon yapın.',
        math: 'T_3 = 667.8^\\circ\\text{C}, \\qquad h_3 = 3815.5\\text{ kJ/kg}, \\qquad u_3 = 3390.54\\text{ kJ/kg}',
      },
      {
        title: 'Toplam sınır işi ve ısı transferi',
        explanation:
          'Lineer yay doğrusu altındaki yamuk alanı $W_{12}$ değerini verir; 2–3 kolu sabit hacimlidir ($W_{23} = 0$). $W_{\\text{atm}} = 100(0.06082) = 6.08\\text{ kJ}$ değerinin $W_{12}$ içine dahil olduğuna dikkat edin.',
        math: 'W_{13} = \\frac{198.54 + 4000}{2}(0.06082) = 127.68\\text{ kJ}, \\quad Q_{12} = 2491.8\\text{ kJ}, \\quad Q_{23} = 502.6\\text{ kJ}, \\quad Q_{13} = 2994.4\\text{ kJ}',
      },
    ],
    answerMath:
      'W_{13} = 127.68\\text{ kJ}, \\qquad Q_{13} = 2994.38\\text{ kJ}\\;(Q_{12} = 2491.8,\\;Q_{23} = 502.6\\text{ kJ})',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['120'], caption: '1. hal: 120 °C doyma' },
      { tableId: 'E8.3-4MPa', highlightKeys: ['380', '400'], caption: '2. hal aralığı: 4 MPa kızgın buhar' },
      { tableId: 'E8.3-6MPa', highlightKeys: ['650', '700'], caption: '3. hal aralığı: 6 MPa kızgın buhar' },
    ],
  },
];
