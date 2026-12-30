import type { WorkedExample } from '../../../../../../types/course';

export const ch6ProblemsExamples: WorkedExample[] = [
  {
    id: 'td-6-p1',
    source: 'Bölüm 6, Soru 1 (s. 243)',
    problem: '$180\\text{ kPa}$ ve $35^\\circ\\text{C}$ durumundaki $0.15\\text{ kg}$ hava tersinir ve adyabatik (izentropik) olarak $100\\text{ kPa}$ basıncına genleşmektedir. Son hacim $V_2$, son sıcaklık $T_2$ ve yapılan iş $W_{12}$ değerlerini bulun.',
    problemMath: 'm = 0.15\\text{ kg}, \\quad P_1 = 180\\text{ kPa} \\to P_2 = 100\\text{ kPa}, \\quad T_1 = 308.15\\text{ K}, \\quad s_2 = s_1',
    steps: [
      {
        title: 'Hava özellikleri ve başlangıç hacmi $V_1$',
        explanation: 'Tablo E5\'ten $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $c_{vo} = 0.7165\\text{ kJ/(kg}\\cdot\\text{K)}$ ve $k = 1.400$ değerlerini okuyun, ardından ideal gaz yasasından $V_1$ değerini hesaplayın.',
        math: 'V_1 = \\frac{m R T_1}{P_1} = \\frac{0.15(0.287)(308.15)}{180} = 0.07370\\text{ m}^3',
      },
      {
        title: 'İzentropik son hal ($T_2, V_2$)',
        explanation: '$s_2 = s_1$ ile sabit özgül ısılı izentropik bağıntıları uygulayın.',
        math: 'T_2 = 308.15\\left(\\frac{100}{180}\\right)^{0.4/1.4} = 260.51\\text{ K}\\;(-12.64^\\circ\\text{C}), \\qquad V_2 = 0.07370\\left(\\frac{180}{100}\\right)^{1/1.4} = 0.11215\\text{ m}^3',
      },
      {
        title: 'İzentropik genleşme işi $W_{12}$',
        explanation: '$Q_{12} = 0$ olduğundan Birinci Kanun $W_{12} = -m c_{vo}(T_2 - T_1)$ verir.',
        math: 'W_{12} = -0.15(0.7165)(260.51 - 308.15) = +5.12\\text{ kJ}',
      },
    ],
    answerMath: 'V_2 = 0.1122\\text{ m}^3, \\qquad T_2 = 260.5\\text{ K}\\;(-12.6^\\circ\\text{C}), \\qquad W_{12} = 5.12\\text{ kJ}',
    note: 'Soru metni açıkça adyabatik (izentropik) bir genleşme ($Q_{12} = 0$) belirtmesine rağmen ders kitabındaki çizimde silindir duvarında genel bir $Q$ oku gösterilmiştir. Tablo E5\'teki $c_{vo}$ yuvarlaması nedeniyle $mR(T_2 - T_1)/(1 - k)$ ifadesi $5.13\\text{ kJ}$ verir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-p2',
    source: 'Bölüm 6, Soru 2 (s. 243)',
    problem: '$200\\text{ kPa}$ ve $x_1 = 0.6$ kuruluk derecesindeki $3.5\\text{ kg}$ yaş buhar (1–2) $500\\text{ kPa}$ basıncına izentropik sıkıştırma ve ardından (2–3) $200\\text{ kPa}$ basıncına tersinir izotermal genleşme süreçlerinden geçmektedir. Her hal değişimi için $W$, $Q$ ve $\\Delta S$ değerlerini bulun.',
    problemMath: 'm = 3.5\\text{ kg}, \\quad (200\\text{ kPa}, x_1 = 0.6) \\xrightarrow{s=C} 500\\text{ kPa} \\xrightarrow{T=C,\\;\\text{rev.}} 200\\text{ kPa}',
    steps: [
      {
        title: '1. hal ($200\\text{ kPa}, x_1 = 0.6$)',
        explanation: 'Tablo E8.2\'den $0.20\\text{ MPa}$ ($T_1 = 120.23^\\circ\\text{C}$) doymuş özelliklerini okuyun ve $u_s = h_s - P v_s$ değerini hesaplayın.',
        math: 'u_1 = 504.49 + 0.6(2529.22 - 504.49) = 1719.33\\text{ kJ/kg}, \\qquad s_1 = 1.5301 + 0.6(7.1268 - 1.5301) = 4.8881\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: '1–2 hal değişimi: $500\\text{ kPa}$ basıncına izentropik sıkıştırma',
        explanation: '$s_2 = s_1 = 4.8881\\text{ kJ/(kg}\\cdot\\text{K)}$ değerini Tablo E8.2\'de $0.5\\text{ MPa}$ ($T_2 = 151.84^\\circ\\text{C} = 424.99\\text{ K}$) satırına taşıyın.',
        math: 'x_2 = \\frac{4.8881 - 1.8604}{6.8192 - 1.8604} = 0.6106, \\qquad u_2 = 1812.23\\text{ kJ/kg}',
      },
      {
        title: '1–2 kolu için iş, ısı ve entropi',
        explanation: 'İzentropik sıkıştırma $Q_{12} = 0$ ve $\\Delta S_{12} = 0$ anlamına gelir.',
        math: 'W_{12} = -3.5(1812.23 - 1719.33) = -325.16\\text{ kJ}, \\qquad Q_{12} = 0, \\qquad \\Delta S_{12} = 0',
      },
      {
        title: '3. hal ($200\\text{ kPa}, T_3 = 151.84^\\circ\\text{C}$) ve 2–3 kolu',
        explanation: '$u_3 = 2579.53\\text{ kJ/kg}$ ve $s_3 = 7.2876\\text{ kJ/(kg}\\cdot\\text{K)}$ değerlerini elde etmek için Tablo E8.3\'te $200\\text{ kPa}$ basıncında $140^\\circ\\text{C}$ ile $160^\\circ\\text{C}$ arasında interpolasyon ($f = 0.5920$) yapın. Tersinir izotermal adımda önce $Q_{23}$ değerini hesaplayın.',
        math: '\\Delta S_{23} = 3.5(7.2876 - 4.8881) = +8.398\\text{ kJ/K}, \\quad Q_{23} = 424.99(8.3983) = 3569.2\\text{ kJ}, \\quad W_{23} = 3569.2 - 3.5(2579.53 - 1812.23) = 883.7\\text{ kJ}',
      },
    ],
    answerMath: '1\\text{--}2:\\;W = -325.2\\text{ kJ},\\;Q = 0,\\;\\Delta S = 0; \\qquad 2\\text{--}3:\\;W = 883.7\\text{ kJ},\\;Q = 3569.2\\text{ kJ},\\;\\Delta S = 8.40\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '0.5 MPa'] },
      { tableId: 'E8.3-200kPa', highlightKeys: ['140', '160'] },
    ],
  },
  {
    id: 'td-6-p3',
    source: 'Bölüm 6, Soru 3 (s. 243–244)',
    problem: 'Üst durdurucuları $V_2 = 250\\text{ L}$ hacminde olan düşey bir piston-silindir düzeneğinde $20^\\circ\\text{C}$ ve $1\\text{ bar}$ durumunda $20\\text{ L}$ sıvı su bulunmaktadır. $500^\\circ\\text{C}$ sıcaklığındaki bir kaynaktan ısı verilmektedir; soruda basıncın $160\\text{ kPa}$ ve son sıcaklığın $240^\\circ\\text{C}$ değerine ulaştığı belirtilmiştir. $W_{13}$, $Q_{13}$ ve $\\Delta S_{\\text{net}}$ değerlerini değerlendirin.',
    problemMath: 'V_1 = 0.020\\text{ m}^3\\;(20^\\circ\\text{C}, 100\\text{ kPa}), \\quad V_{\\text{stops}} = 0.250\\text{ m}^3, \\quad T_{\\text{src}} = 773.15\\text{ K}, \\quad T_3 = 240^\\circ\\text{C}',
    steps: [
      {
        title: 'Kütle ve 1. hal özellikleri',
        explanation: '$20^\\circ\\text{C}$ sıkıştırılmış sıvı halini Tablo E8.1\'deki doymuş sıvı özellikleriyle yaklaşık olarak alın ($v_1 = 0.0010017\\text{ m}^3/\\text{kg}$, $u_1 = 83.86\\text{ kJ/kg}$, $s_1 = 0.2963\\text{ kJ/(kg}\\cdot\\text{K)}$).',
        math: 'm = \\frac{0.020}{0.0010017} = 19.966\\text{ kg}, \\qquad v_{\\text{stops}} = \\frac{0.250}{19.966} = 0.01252\\text{ m}^3/\\text{kg}',
      },
      {
        title: '3. halde ($240^\\circ\\text{C}$) fiziksel tutarlılık kontrolü',
        explanation: '$240^\\circ\\text{C}$ sıcaklığında (Tablo E8.1) $v_s = 0.0012291$ ve $v_b = 0.05965\\text{ m}^3/\\text{kg}$ değerlerindedir. $v_3 = 0.01252\\text{ m}^3/\\text{kg}$ yaş buhar bölgesinde yer aldığından gerçek doyma basıncı $160\\text{ kPa}$ değil $3347.8\\text{ kPa}$ olur.',
        math: 'x_3 = \\frac{0.01252 - 0.0012291}{0.05965 - 0.0012291} = 0.1933, \\quad P_3 = 3347.8\\text{ kPa}, \\quad u_3 = 1336.76\\text{ kJ/kg}, \\quad s_3 = 3.3666\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Tutarlı iş, ısı ve net entropi (durduruculara $P_2 = 160\\text{ kPa}$ basıncında ulaşılırsa)',
        explanation: 'Piston durduruculara $P_2 = 160\\text{ kPa}$ basıncında ulaşıp ($T_2 = 113.32^\\circ\\text{C}, x_2 = 0.0105$) ardından sabit hacimde $240^\\circ\\text{C}$ ($P_3 = 3347.8\\text{ kPa}$) sıcaklığına ısıtılırsa gerçek $u_s = h_s - P v_s$ değerini kullanın (Tablo E8.2\'de $100\\text{ kPa}$ ve $160\\text{ kPa}$ satırlarındaki $u_s$ basım hatalarına dikkat edin).',
        math: 'W_{13} = 160(0.250 - 0.020) = 36.8\\text{ kJ}, \\qquad Q_{13} = 36.8 + 19.966(1336.76 - 83.86) = 25052.3\\text{ kJ}',
      },
      {
        title: '$500^\\circ\\text{C}$ kaynağı ile net entropi değişimi',
        explanation: 'Sistemin entropi artışı ile ısı kaynağının entropi kaybını toplayın.',
        math: '\\Delta S_{\\text{net}} = 19.966(3.3666 - 0.2963) - \\frac{25052.3}{773.15} = 61.30 - 32.40 = +28.90\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'W_{13} = 36.8\\text{ kJ}, \\qquad Q_{13} = 25052\\text{ kJ}, \\qquad P_3 = 3347.8\\text{ kPa}, \\qquad \\Delta S_{\\text{net}} = +28.90\\text{ kJ/K}',
    note: 'Kaynak soru metnindeki fiziksel tutarsızlık: $240^\\circ\\text{C}$ ve $V = 250\\text{ L}$ durumunda $v = 0.01252\\text{ m}^3/\\text{kg}$ değeri $P_{\\text{doy}} = 3347.8\\text{ kPa}$ basıncında yaş buhar verir ($160\\text{ kPa}$ değil). Yukarıda, $240^\\circ\\text{C}$ sıcaklığına sabit hacimli ısıtma devam etmeden önce durduruculara $P_2 = 160\\text{ kPa}$ basıncında ulaşıldığı varsayılmıştır. Piston bunun yerine $P_1 = 100\\text{ kPa}$ basıncında hareket etseydi $W_{13} = 23.0\\text{ kJ}$, $Q_{13} = 25038.5\\text{ kJ}$ ve $\\Delta S_{\\text{net}} = +28.92\\text{ kJ/K}$ bulunurdu. Ayrıca Tablo E8.2\'de $100\\text{ kPa}$ ($313.17$, gerçek değer $417.41$) ve $160\\text{ kPa}$ ($306.63$, gerçek değer $475.21$) için hatalı $u_s$ değerleri basılmıştır.',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['20', '240'] },
      { tableId: 'E8.2', highlightKeys: ['100 kPa', '160 kPa'] },
      { tableId: 'E8.3-100kPa', highlightKeys: ['20', '240'] },
    ],
  },
  {
    id: 'td-6-p4',
    source: 'Bölüm 6, Soru 4 (s. 244)',
    problem: '$200^\\circ\\text{C}$ sıcaklığındaki $3\\text{ kg}$ doymuş sıvı su sırasıyla (1–2) $1\\text{ MPa}$ basıncına tersinir izotermal genleşme, (2–3) $4\\text{ MPa}$ basıncına izentropik sıkıştırma ve (3–4) $1500\\text{ kJ}$ izobarik ısı atma süreçlerinden geçmektedir. Her kol için $W$ ve $Q$ değerlerini ve yapılabilirlik için gereken kaynak sıcaklıklarını bulun.',
    problemMath: 'm = 3\\text{ kg}, \\quad (200^\\circ\\text{C}, x_1=0) \\xrightarrow{T=C} 1\\text{ MPa} \\xrightarrow{s=C} 4\\text{ MPa} \\xrightarrow{P=C,\\;Q_{34}=-1500\\text{ kJ}} 4',
    steps: [
      {
        title: '1–2 hal değişimi: $200^\\circ\\text{C}$ ($473.15\\text{ K}$) sıcaklığında tersinir izotermal genleşme',
        explanation: '1. hal Tablo E8.1\'den ($200^\\circ\\text{C}, x=0$): $u_1 = 850.57\\text{ kJ/kg}, s_1 = 2.3307\\text{ kJ/(kg}\\cdot\\text{K)}$. 2. hal Tablo E8.3\'ten $1\\text{ MPa}, 200^\\circ\\text{C}$: $u_2 = 2620.9\\text{ kJ/kg}, s_2 = 6.6922\\text{ kJ/(kg}\\cdot\\text{K)}$.',
        math: '\\Delta S_{12} = 3(6.6922 - 2.3307) = 13.085\\text{ kJ/K}, \\quad Q_{12} = 473.15(13.0845) = 6190.9\\text{ kJ}, \\quad W_{12} = 6190.9 - 3(2620.9 - 850.57) = 880.0\\text{ kJ}',
      },
      {
        title: '2–3 hal değişimi: $4\\text{ MPa}$ basıncına izentropik sıkıştırma',
        explanation: '$s_3 = 6.6922\\text{ kJ/(kg}\\cdot\\text{K)}$ için Tablo E8.3\'te $4\\text{ MPa}$ basıncında $360^\\circ\\text{C}$ ($s = 6.6265$) ile $380^\\circ\\text{C}$ ($s = 6.7019$) arasında interpolasyon ($f = 0.8714$) yapın.',
        math: 'T_3 = 377.4^\\circ\\text{C}, \\; v_3 = 0.07030, \\; h_3 = 3162.16, \\; u_3 = 2880.96, \\quad Q_{23} = 0, \\quad W_{23} = -3(2880.96 - 2620.9) = -780.2\\text{ kJ}',
      },
      {
        title: '3–4 hal değişimi: izobarik soğutma ($Q_{34} = -1500\\text{ kJ}$)',
        explanation: '$h_4 = h_3 + Q_{34}/m = 3162.16 - 500 = 2662.16\\text{ kJ/kg}$ kullanın. $4\\text{ MPa}$ basıncında (Tablo E8.2) $h_s = 1087.4, h_b = 2800.3\\text{ kJ/kg}$ olduğundan 4. hal yaş buhardır ($T_4 = 250.33^\\circ\\text{C}$).',
        math: 'x_4 = 0.9194, \\; v_4 = 0.04584, \\; s_4 = 5.8046, \\quad W_{34} = 3(4000)(0.04584 - 0.07030) = -293.6\\text{ kJ}, \\quad \\Delta S_{34} = -2.663\\text{ kJ/K}',
      },
      {
        title: 'İkinci Kanun yapılabilirliği için gerekli kaynak sıcaklıkları',
        explanation: 'Her ısı transferi kolu için (ve $Q_{\\text{net}} = 4690.9\\text{ kJ}$, $\\Delta S_{14} = 10.422\\text{ kJ/K}$ ile çalışan varsayımsal tek bir kaynak için) $\\Delta S_{\\text{net}} \\ge 0$ koşulunu değerlendirin.',
        math: 'T_{H,\\text{leg 1--2}} \\ge 473.15\\text{ K}\\;(200^\\circ\\text{C}), \\qquad T_{L,\\text{leg 3--4}} \\le 563.3\\text{ K}\\;(T_L \\le T_4 = 250.3^\\circ\\text{C}), \\qquad T_{\\text{single}} \\ge \\frac{4690.9}{10.422} = 450.1\\text{ K}',
      },
    ],
    answerMath: 'W_{12}=880.0,\\;Q_{12}=6190.9;\\quad W_{23}=-780.2,\\;Q_{23}=0;\\quad W_{34}=-293.6,\\;Q_{34}=-1500\\text{ kJ};\\quad T_H \\ge 200^\\circ\\text{C}',
    tableRefs: [
      { tableId: 'E8.1', highlightKeys: ['200'] },
      { tableId: 'E8.2', highlightKeys: ['4.0 MPa'] },
      { tableId: 'E8.3-1MPa', highlightKeys: ['200'] },
      { tableId: 'E8.3-4MPa', highlightKeys: ['360', '380'] },
    ],
  },
  {
    id: 'td-6-p5',
    source: 'Bölüm 6, Soru 5 (s. 244)',
    problem: 'Sabit hacimli yalıtılmış bir silindir hareketli bir çelik membranla ayrılmıştır: A tarafında politropik sıkıştırma ($n = 1.6$) geçiren $0.4\\text{ MPa}, 150^\\circ\\text{C}$ durumundaki $3\\text{ kg}$ hava, B tarafında ise $150^\\circ\\text{C}$ sıcaklığında $0.4\\text{ m}^3$ kuru doymuş buhar ($x = 1$) bulunmaktadır. Her iki taraf da $400^\\circ\\text{C}$ sıcaklığında sonlanmaktadır. $P_{B2}$, $W_A$ ve $\\Delta S_{\\text{net}}$ değerlerini bulun.',
    problemMath: 'm_A = 3\\text{ kg}\\;(0.4\\text{ MPa}, 150^\\circ\\text{C}, n=1.6), \\quad V_{B1} = 0.4\\text{ m}^3\\;(150^\\circ\\text{C}, x=1), \\quad T_{A2} = T_{B2} = 400^\\circ\\text{C}',
    steps: [
      {
        title: 'Havanın politropik sıkıştırılması (A tarafı)',
        explanation: '$T_{A1} = 423.15\\text{ K}$ ve $T_{A2} = 673.15\\text{ K}$ ($R = 0.287, c_{vo} = 0.7165, c_{po} = 1.0035$) ile hacimleri, son basıncı, işi ve entropi değişimini bulun.',
        math: 'V_{A1} = 0.9108\\text{ m}^3, \\; V_{A2} = 0.9108\\left(\\frac{423.15}{673.15}\\right)^{1/0.6} = 0.4202\\text{ m}^3, \\; P_{A2} = 1379.5\\text{ kPa}',
      },
      {
        title: 'İş $W_A$, ısı $Q_A$ ve $\\Delta S_A$',
        explanation: 'Politropik işi hesaplayın ve havaya aktarılan ısıyı kontrol edin.',
        math: 'W_A = \\frac{3(0.287)(673.15 - 423.15)}{1 - 1.6} = -358.8\\text{ kJ}, \\qquad Q_A = W_A + \\Delta U_A = +178.6\\text{ kJ}, \\qquad \\Delta S_A = +0.3317\\text{ kJ/K}',
      },
      {
        title: 'Son buhar hali (B tarafı) ve basınç $P_{B2}$',
        explanation: 'Tablo E8.1\'den $150^\\circ\\text{C}$ ($v_b = 0.3924, s_b = 6.8358$) değerleriyle $m_B = 1.0194\\text{ kg}$ bulunur. Sabit dış duvar $V_{B2} = V_{B1} - \\Delta V_A = 0.8907\\text{ m}^3$ verir, dolayısıyla $v_{B2} = 0.8738\\text{ m}^3/\\text{kg}$ olur. $400^\\circ\\text{C}$ sıcaklığında Tablo E8.3 ($200\\text{ kPa}$, $v = 1.5492$) ile ($400\\text{ kPa}$, $v = 0.7725$) arasında interpolasyon yapın.',
        math: 'f = 0.8696 \\implies P_{B2} = 373.9\\text{ kPa}, \\qquad s_{B2} = 7.9415\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Buhar ve toplam sistem entropi değişimi',
        explanation: '$\\Delta S_A$ ve $\\Delta S_B$ değerlerini toplayın (silindir içi).',
        math: '\\Delta S_B = 1.0194(7.9415 - 6.8358) = +1.1271\\text{ kJ/K}, \\qquad \\Delta S_{\\text{net}} = 0.3317 + 1.1271 = +1.459\\text{ kJ/K}',
      },
    ],
    answerMath: 'P_{B2} = 373.9\\text{ kPa}, \\qquad W_A = -358.8\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = +1.459\\text{ kJ/K}',
    note: 'Önemli termodinamik çelişki: hava $n = 1.6 > k = 1.4$ ile sıkıştırıldığı ($T_{A2} > T_{A1}$) için politropik ısı bağıntısı $Q_A = +178.6\\text{ kJ} > 0$ verir (A\'ya ısı girmelidir). Dolayısıyla A adyabatik olamaz! Ayrıca membran serbestçe durmadan veya direnç göstermeden hareket ettiyse son basınçlar uyuşmaz ($P_{A2} = 1379.5\\text{ kPa}$ ve $P_{B2} = 373.9\\text{ kPa}$).',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
      { tableId: 'E8.1', highlightKeys: ['150'] },
      { tableId: 'E8.3-200kPa', highlightKeys: ['400'] },
      { tableId: 'E8.3-400kPa', highlightKeys: ['400'] },
    ],
  },
  {
    id: 'td-6-p6',
    source: 'Bölüm 6, Soru 6 (s. 244–245)',
    problem: 'Sabit hacimli $1\\text{ m}^3$\'lük bir silindir bir pistonla ikiye ayrılmıştır: A tarafında $1\\text{ kg}$ hava ($2\\text{ bar}, 280\\text{ K}$, izentropik), B tarafında ise başlangıçta $2\\text{ bar}$ basıncında dengede $10\\text{ kg}$ su bulunmaktadır. B tarafına basınç $10\\text{ bar}$ olana kadar $600\\text{ K}$ sıcaklığındaki bir kaynaktan ısı verilmektedir. $W$, $Q_B$ ve $\\Delta S_{\\text{net}}$ değerlerini bulun.',
    problemMath: 'V_{\\text{tot}} = 1\\text{ m}^3, \\quad m_A = 1\\text{ kg}\\;(2\\text{ bar}, 280\\text{ K}, s=C), \\quad m_B = 10\\text{ kg}\\;(\\text{H}_2\\text{O}, 2 \\to 10\\text{ bar}), \\quad T_{\\text{res}} = 600\\text{ K}',
    steps: [
      {
        title: 'Havanın (A) ve suyun (B) başlangıç halleri',
        explanation: '$V_{A1}$ değerini ve ardından $V_{B1} = 1 - V_{A1}$ hacmini bulun. Yaş buhar B1 halini bulmak için Tablo E8.2\'de $0.20\\text{ MPa}$ ($T_1 = 120.23^\\circ\\text{C}$) satırını kullanın.',
        math: 'V_{A1} = \\frac{1(0.287)(280)}{200} = 0.4018\\text{ m}^3, \\quad v_{B1} = 0.05982\\text{ m}^3/\\text{kg} \\implies x_{B1} = 0.0664, \\quad u_{B1} = 639.02, \\quad s_{B1} = 1.9020',
      },
      {
        title: '$P_2 = 10\\text{ bar}$ ($1.0\\text{ MPa}$) basıncında son denge',
        explanation: 'Hava $200$ kPa\'dan $1000\\text{ kPa}$\'a izentropik sıkışır; buradan $V_{A2}$, $V_{B2} = 1 - V_{A2}$ ve Tablo E8.2\'de $1.0\\text{ MPa}$ ($T_2 = 179.88^\\circ\\text{C}$) satırından B2 su hali bulunur.',
        math: 'T_{A2} = 280(5)^{0.4/1.4} = 443.47\\text{ K}, \\; V_{A2} = 0.1273\\text{ m}^3, \\; v_{B2} = 0.08727 \\implies x_{B2} = 0.4460, \\; u_{B2} = 1573.29, \\; s_{B2} = 4.1203',
      },
      {
        title: 'İş ve ısı transferi',
        explanation: 'A izentropik olduğundan $W_A = -m_A c_{vo}(T_{A2} - T_{A1})$ ve $W_B = -W_A$ (suyun hava üzerine yaptığı piston işi) yazılır.',
        math: 'W_A = -1(0.7165)(443.47 - 280) = -117.1\\text{ kJ}, \\quad W_B = +117.1\\text{ kJ}, \\quad Q_B = 117.1 + 10(1573.29 - 639.02) = 9459.9\\text{ kJ}',
      },
      {
        title: 'Net entropi üretimi',
        explanation: '$\\Delta S_A = 0$. Suyun entropi artışı ile $600\\text{ K}$ kaynağının entropi kaybını birleştirin.',
        math: '\\Delta S_{\\text{net}} = 10(4.1203 - 1.9020) - \\frac{9459.9}{600} = 22.183 - 15.767 = +6.416\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'W_B = 117.1\\text{ kJ}, \\qquad Q_B = 9459.9\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = +6.42\\text{ kJ/K}',
    note: 'Şekildeki basım hatası notu: ders kitabındaki şekil B bölmesi içinde "$600\\text{ K}$" yazdırmaktadır; bu aslında dış ısı kaynağının sıcaklığını ifade eder. B bölmesi başlangıçta $2\\text{ bar}$ ($120.23^\\circ\\text{C}$) basıncında dengede yaş buhar içermektedir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa', '1.0 MPa'] },
      { tableId: 'E8.3-1MPa', highlightKeys: ['180'] },
    ],
  },
  {
    id: 'td-6-p7',
    source: 'Bölüm 6, Soru 7 (s. 245)',
    problem: 'Yalıtılmış sabit hacimli A tankı ($240\\text{ L}$, $10\\text{ bar}$ basıncında $12\\text{ kg}$ su), bir vana üzerinden boşaltılmış sabit hacimli B tankını ($500\\text{ L}$) $P_B = 5\\text{ bar}$ ve $T_B = 160^\\circ\\text{C}$ olana kadar beslemektedir. Süreç adyabatiktir ($T_{\\text{cevre}} = 300\\text{ K}$). $m_{A2}, m_{B2}$, $T_{A2}$ ve $\\Delta S_{\\text{net}}$ değerlerini bulun.',
    problemMath: 'V_A = 0.240\\text{ m}^3\\;(12\\text{ kg}, 1\\text{ MPa}), \\quad V_B = 0.500\\text{ m}^3\\;(\\text{vac.}) \\to (0.5\\text{ MPa}, 160^\\circ\\text{C}), \\quad Q = 0',
    steps: [
      {
        title: 'A tankının başlangıç hali ($1.0\\text{ MPa}$)',
        explanation: '$v_{A1} = 0.240/12 = 0.0200\\text{ m}^3/\\text{kg}$ değerini hesaplayın ve Tablo E8.2\'de $1.0\\text{ MPa}$ ($T_{A1} = 179.88^\\circ\\text{C}$) satırını okuyun.',
        math: 'x_{A1} = \\frac{0.0200 - 0.0011274}{0.1943 - 0.0011274} = 0.0977, \\qquad u_{A1} = 939.33\\text{ kJ/kg}, \\qquad s_{A1} = 2.5724\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'B tankındaki son kütle ve A tankında kalan kütle',
        explanation: 'Tablo E8.3\'ten $500\\text{ kPa}, 160^\\circ\\text{C}$ kızgın buhar değerlerini okuyun ($v_{B2} = 0.3835, u_{B2} = 2574.65, s_{B2} = 6.8631$).',
        math: 'm_{B2} = \\frac{0.500}{0.3835} = 1.304\\text{ kg}, \\qquad m_{A2} = 12 - 1.304 = 10.696\\text{ kg}, \\qquad v_{A2} = \\frac{0.240}{10.696} = 0.02244\\text{ m}^3/\\text{kg}',
      },
      {
        title: '$u_{A2}$ ve $T_{A2}$ için enerji dengesi',
        explanation: 'Birleşik sistem (A+B) sabit hacimli ve adyabatik ($Q = W = 0$) olduğundan toplam iç enerji korunur: $m_{A1} u_{A1} = m_{A2} u_{A2} + m_{B2} u_{B2}$.',
        math: 'u_{A2} = \\frac{12(939.33) - 1.3038(2574.65)}{10.6962} = 740.00\\text{ kJ/kg}',
      },
      {
        title: 'A2 halini Tablo E8.1\'de bul ve $\\Delta S_{\\text{net}}$ değerini hesapla',
        explanation: '$v_{A2} = 0.02244\\text{ m}^3/\\text{kg}$ değerinde Tablo E8.1\'de $150^\\circ\\text{C}$ ($u = 736.75$) ile $155^\\circ\\text{C}$ ($u = 772.36$) arasında interpolasyon ($f = 0.0913$) yapın. $Q = 0$ olduğundan $\\Delta S_{\\text{cevre}} = 0$ olur.',
        math: 'T_{A2} = 150.5^\\circ\\text{C}, \\; x_{A2} = 0.0553, \\; s_{A2} = 2.1217, \\quad \\Delta S_{\\text{net}} = 10.696(2.1217) + 1.304(6.8631) - 12(2.5724) = +0.773\\text{ kJ/K}',
      },
    ],
    answerMath: 'm_{A2} = 10.70\\text{ kg}, \\quad m_{B2} = 1.30\\text{ kg}, \\quad T_{A2} = 150.5^\\circ\\text{C}, \\quad \\Delta S_{\\text{net}} = +0.773\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E8.2', highlightKeys: ['1.0 MPa', '0.5 MPa'] },
      { tableId: 'E8.1', highlightKeys: ['150', '155'] },
      { tableId: 'E8.3-500kPa', highlightKeys: ['160'] },
    ],
  },
  {
    id: 'td-6-p8',
    source: 'Bölüm 6, Soru 8 (s. 245–246)',
    problem: 'Oksijen ($V_1 = 500\\text{ L}$, $T_1 = 300\\text{ K}$, $P_1 = 100\\text{ kPa}$) tersinir bir çevrim gerçekleştirmektedir: (1–2) $10\\text{ bar}$ basıncına izotermal sıkıştırma; (2–3) $600\\text{ K}$ sıcaklığına izobarik ısıtma; (3–4) $1\\text{ bar}$ basıncına izentropik genleşme; (4–1) $300\\text{ K}$ sıcaklığına izobarik soğutma ($T_{\\text{cevre}} = 300\\text{ K}$). Her kol için $W, Q$, verim $\\eta$ ve $\\Delta S_{\\text{net}}$ değerlerini bulun.',
    problemMath: 'V_1 = 0.5\\text{ m}^3\\;(\\text{O}_2, 100\\text{ kPa}, 300\\text{ K}) \\xrightarrow{T=C} 10\\text{ bar} \\xrightarrow{P=C} 600\\text{ K} \\xrightarrow{s=C} 1\\text{ bar} \\xrightarrow{P=C} 1',
    steps: [
      {
        title: 'Oksijen özellikleri (Tablo E5) ve hal noktaları',
        explanation: '$R = 0.25983$, $c_{po} = 0.9216$, $c_{vo} = 0.6618$, $k = 1.393$ değerlerini okuyun ve $m = P_1 V_1 / (R T_1) = 0.6414\\text{ kg}$ kütlesini bulun.',
        math: 'V_2 = 0.0500\\text{ m}^3, \\qquad V_3 = 0.1000\\text{ m}^3, \\qquad T_4 = 600(0.1)^{0.393/1.393} = 313.35\\text{ K}, \\qquad V_4 = 0.5222\\text{ m}^3',
      },
      {
        title: '1–2 ($T=C$) ve 2–3 ($P=C$) kolları',
        explanation: 'İzotermal sıkıştırma ısı atar; izobarik ısıtma $Q_{\\text{giren}} = Q_{23}$ sağlar.',
        math: 'W_{12} = Q_{12} = 50\\ln(0.1) = -115.13\\text{ kJ}, \\qquad W_{23} = 1000(0.05) = +50.00\\text{ kJ}, \\qquad Q_{23} = 0.6414(0.9216)(300) = +177.35\\text{ kJ}',
      },
      {
        title: '3–4 ($s=C$) ve 4–1 ($P=C$) kolları',
        explanation: 'Genleşme işini ve $300\\text{ K}$ sıcaklığına dönüşteki izobarik ısı atımını hesaplayın.',
        math: 'W_{34} = -0.6414(0.6618)(313.35 - 600) = +121.69\\text{ kJ}, \\; Q_{34} = 0, \\quad W_{41} = -2.22\\text{ kJ}, \\; Q_{41} = -7.89\\text{ kJ}',
      },
      {
        title: 'Isıl verim ve entropi kontrolü',
        explanation: '$\\sum W = \\sum Q = 54.33\\text{ kJ}$ ve $\\Delta S_{\\text{cycle}} = 0$ olduğunu doğrulayın. Dış entropi dengesi için sıcak kaynak sıcaklığının ($T_H \\ge 600\\text{ K}$) belirtilmediğine dikkat edin.',
        math: '\\eta = \\frac{54.33}{177.35} = 30.6\\%, \\qquad \\Delta S_{\\text{net}}(T_H = 600\\text{ K}) = -\\frac{177.35}{600} + \\frac{115.13 + 7.89}{300} = +0.115\\text{ kJ/K}',
      },
    ],
    answerMath: 'W_{\\text{net}} = 54.33\\text{ kJ}, \\qquad Q_{\\text{in}} = 177.35\\text{ kJ}, \\qquad \\eta = 30.6\\%, \\qquad \\Delta S_{\\text{net}} \\ge +0.115\\text{ kJ/K}',
    note: 'Soru metni sıcak kaynak sıcaklığını $T_H$ ($T_H \\ge T_3 = 600\\text{ K}$ olmalıdır) belirtmemektedir. Alt sınır olan $T_H = 600\\text{ K}$ değerinde hesaplandığında $\\Delta S_{\\text{net}} = +0.115\\text{ kJ/K}$ elde edilir; daha yüksek herhangi bir $T_H$ daha büyük pozitif $\\Delta S_{\\text{net}}$ verir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Oksijen'] },
    ],
  },
  {
    id: 'td-6-p9',
    source: 'Bölüm 6, Soru 9 (s. 246)',
    problem: '$10\\text{ kg}$ $\\text{N}_2$ ($1\\text{ bar}, 300\\text{ K}$) tersinir bir çevrimden geçmektedir: (1–2) $20\\text{ bar}$ basıncına izotermal sıkıştırma; (2–3) $2100\\text{ K}$ sıcaklığındaki bir kaynaktan $2100\\text{ K}$ sıcaklığına izobarik ısıtma; (3–4) $1\\text{ bar}$ basıncına izentropik genleşme; (4–1) $300\\text{ K}$ sıcaklığına izobarik soğutma ($T_{\\text{cevre}} = 300\\text{ K}$). $\\eta$ ve $\\Delta S_{\\text{net}}$ değerlerini bulun.',
    problemMath: 'm = 10\\text{ kg}\\;(\\text{N}_2), \\quad (1\\text{ bar}, 300\\text{ K}) \\xrightarrow{T=C} 20\\text{ bar} \\xrightarrow{P=C} 2100\\text{ K} \\xrightarrow{s=C} 1\\text{ bar} \\xrightarrow{P=C} 1',
    steps: [
      {
        title: 'Azot özellikleri (Tablo E5) ve $T_4$',
        explanation: 'Türbin çıkışı sıcaklığı $T_4$ değerini bulmak için $R = 0.2968$, $c_{po} = 1.0416$, $c_{vo} = 0.7448$ ve $k = 1.400$ değerlerini kullanın.',
        math: 'T_4 = 2100\\left(\\frac{1}{20}\\right)^{0.4/1.4} = 892.27\\text{ K}',
      },
      {
        title: 'Her kol için iş ve ısı',
        explanation: 'Dört tersinir kolun tamamı için $W$ ve $Q$ değerlerini hesaplayın.',
        math: '\\begin{aligned} W_{12} &= Q_{12} = 10(0.2968)(300)\\ln\\tfrac{1}{20} = -2667.4\\text{ kJ} \\\\ Q_{23} &= 10(1.0416)(1800) = 18748.8\\text{ kJ}, \\; W_{23} = 5342.4\\text{ kJ} \\\\ W_{34} &= -10(0.7448)(892.27 - 2100) = 8995.2\\text{ kJ}, \\; Q_{34} = 0 \\\\ Q_{41} &= 10(1.0416)(300 - 892.27) = -6169.1\\text{ kJ}, \\; W_{41} = -1757.9\\text{ kJ} \\end{aligned}',
      },
      {
        title: 'Isıl verim ve net entropi üretimi',
        explanation: 'Çevrim kapanışını ($W_{\\text{net}} = \\sum Q = 9912.3\\text{ kJ}$) kontrol edin, ardından $T_H = 2100\\text{ K}$ ve $T_{\\text{cevre}} = 300\\text{ K}$ ile dış entropi alışverişini değerlendirin.',
        math: '\\eta = \\frac{9912.3}{18748.8} = 52.9\\%, \\qquad \\Delta S_{\\text{net}} = -\\frac{18748.8}{2100} + \\frac{2667.4 + 6169.1}{300} = -8.928 + 29.455 = +20.53\\text{ kJ/K}',
      },
    ],
    answerMath: 'W_{\\text{net}} = 9912.3\\text{ kJ}, \\qquad \\eta = 52.9\\%, \\qquad \\Delta S_{\\text{net}} = +20.53\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Azot'] },
    ],
  },
  {
    id: 'td-6-p10',
    source: 'Bölüm 6, Soru 10 (s. 246)',
    problem: 'Tabanı yalıtımsız düşey yalıtılmış bir silindir bir piston ($m_p = 100\\text{ kg}$, $A = 100\\text{ cm}^2$) ile ayrılmıştır. Üst A bölmesinde $0.5\\text{ kg}$ hava ($20^\\circ\\text{C}$, izentropik) vardır. Alt B bölmesindeki $1\\text{ kg}$ hava ($20^\\circ\\text{C}, 1.5\\text{ bar}$), $P_B = 3\\text{ bar}$ olana kadar bir kanatlı karıştırıcı ($W_p = 200\\text{ kJ}$) ile karıştırılmaktadır. $P_{A1}$, $P_{A2}$, piston ve A üzerinde yapılan işleri ve $\\Delta S_T$ değerini bulun.',
    problemMath: 'm_A = 0.5\\text{ kg}, \\quad m_B = 1\\text{ kg}\\;(1.5 \\to 3\\text{ bar}, W_p = 200\\text{ kJ}), \\quad m_p = 100\\text{ kg}, \\quad A = 0.01\\text{ m}^2',
    steps: [
      {
        title: '$P_{A1}$ ve $P_{A2}$ basınçları için kuvvet dengesi',
        explanation: 'Piston ağırlığı aşağı doğru $\\Delta P_p = m_p g / A = 100(9.81)/0.01 = 98.10\\text{ kPa}$ basınç uygular, yani $P_A = P_B - \\Delta P_p$ olur.',
        math: 'P_{A1} = 150 - 98.10 = 51.90\\text{ kPa}, \\qquad P_{A2} = 300 - 98.10 = 201.90\\text{ kPa}',
      },
      {
        title: 'Üstteki havanın (A) izentropik sıkıştırılması',
        explanation: '$T_{A1} = 293.15\\text{ K}$ başlangıcıyla hava için Tablo E5 değerlerini ($R = 0.287, c_{vo} = 0.7165, k = 1.400$) kullanın.',
        math: 'T_{A2} = 293.15\\left(\\frac{201.90}{51.90}\\right)^{0.4/1.4} = 432.17\\text{ K}, \\quad V_{A1} = 0.8105\\text{ m}^3, \\quad V_{A2} = 0.3072\\text{ m}^3, \\quad \\Delta V = 0.5034\\text{ m}^3',
      },
      {
        title: 'A havası üzerinde yapılan iş ve pistonu kaldırma işi',
        explanation: 'Her iki iş transferini $\\Delta U_A$ ve $\\Delta P_p \\Delta V$ üzerinden hesaplayın.',
        math: 'W_{\\text{on }A} = 0.5(0.7165)(432.17 - 293.15) = 49.80\\text{ kJ}, \\qquad W_{\\text{piston}} = 98.10(0.5034) = 49.38\\text{ kJ}',
      },
      {
        title: 'B bölmesinin son hali, ısı transferi $Q_B$ ve $\\Delta S_T$',
        explanation: '$V_{B1} = 0.5609\\text{ m}^3$, $V_{B2} = V_{B1} + \\Delta V = 1.0643\\text{ m}^3$ ve $T_{B2} = 300(1.0643)/0.287 = 1112.5\\text{ K}$ değerlerini bulun. B\'ye Birinci Kanunu uygulayın (mil işi $W_p = 200\\text{ kJ}$ B\'ye girmektedir).',
        math: 'Q_B = 1(0.7165)(1112.48 - 293.15) + (49.80 + 49.38) - 200 = +486.23\\text{ kJ}, \\qquad \\Delta S_B = +1.1394\\text{ kJ/K}',
      },
    ],
    answerMath: 'P_{A1} = 51.90\\text{ kPa}, \\quad P_{A2} = 201.90\\text{ kPa}, \\quad W_{\\text{on }A} = 49.80\\text{ kJ}, \\quad W_{\\text{piston}} = 49.38\\text{ kJ}, \\quad \\Delta S_T = -0.519\\text{ kJ/K}\\;(\\text{at }T_{\\text{env}}=20^\\circ\\text{C})',
    note: 'İkinci Kanun kontrolü: $\\Delta S_A = 0$ olur ve $+486.23\\text{ kJ}$ ısı B\'ye $20^\\circ\\text{C}$ ($293.15\\text{ K}$) ortamından girdiyse $\\Delta S_T = 1.1394 - 486.23/293.15 = -0.519\\text{ kJ/K} < 0$ (imkânsız) bulunur. Sürecin mümkün olabilmesi için yalıtımsız tabanın en az $T_{\\text{res}} \\ge 486.23/1.1394 = 426.7\\text{ K}$ (ve fiziksel olarak $T_{B2}$ değerine ulaşmak için $\\ge 1112.5\\text{ K}$) sıcaklığında bir kaynakla temas etmesi gerekir.',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-p11',
    source: 'Bölüm 6, Soru 11 (s. 247)',
    problem: 'Başlangıçta boş olan yaylı A silindiri ($A = 0.07\\text{ m}^2$, $m_p = 45\\text{ kg}$, $k_y = 18\\text{ kN/m}$, $P_{\\text{atm}} = 95\\text{ kPa}$), bir vana aracılığıyla $800\\text{ kPa}$ ve $40^\\circ\\text{C}$ durumundaki $1\\text{ kg}$ hava içeren sabit hacimli B tankına bağlıdır. Tüm sistem adyabatiktir. Son $P_2$, $T_2$, $m_{A2}$, $m_{B2}$ ve $\\Delta S_T$ değerlerini bulun.',
    problemMath: 'A = 0.07\\text{ m}^2, \\quad m_p = 45\\text{ kg}, \\quad k_y = 18\\text{ kN/m}, \\quad P_{\\text{atm}} = 95\\text{ kPa}, \\quad m_{B1} = 1\\text{ kg}\\;(800\\text{ kPa}, 313.15\\text{ K})',
    steps: [
      {
        title: 'Tank hacmi $V_B$ ve doğrusal yay-piston basınç yasası',
        explanation: 'Tablo E5\'ten hava özelliklerini ($R = 0.287, c_{vo} = 0.7165, c_{po} = 1.0035$) kullanın. Taban basıncı $P_0$ ve birim hacim başına yay sabitini $\\alpha = k_y / A^2$ hesaplayın.',
        math: 'V_B = \\frac{1(0.287)(313.15)}{800} = 0.11234\\text{ m}^3, \\quad P_0 = 95 + \\frac{45(9.81)}{0.07\\times 1000} = 101.31\\text{ kPa}, \\quad \\alpha = \\frac{18}{0.07^2} = 3673.5\\text{ kPa/m}^3',
      },
      {
        title: 'Doğrusal yay sınır işi ile adyabatik Birinci Kanun',
        explanation: '$V_{A2} = (P_2 - P_0)/\\alpha$ ile atmosfere, piston ağırlığına ve yaya karşı yapılan iş $W_{12} = \\frac{1}{2}(P_0 + P_2)V_{A2} = (P_2^2 - P_0^2)/(2\\alpha)$ olur. $T_2 = P_2(V_B + V_{A2})/(m R)$ ifadesini $W_{12} + m c_{vo}(T_2 - T_{B1}) = 0$ denkleminde yerine koyun.',
        math: '\\left(\\frac{0.5 + c_{vo}/R}{\\alpha}\\right)P_2^2 + \\frac{c_{vo}}{R}\\left(V_B - \\frac{P_0}{\\alpha}\\right)P_2 - \\frac{P_0^2}{2\\alpha} - m c_{vo} T_{B1} = 0',
      },
      {
        title: '$P_2$, $T_2$ ve son kütleler için ikinci derece denklemi çöz',
        explanation: 'Sayısal katsayıları yerine koyun: $8.157\\times 10^{-4} P_2^2 + 0.2116 P_2 - 225.77 = 0$.',
        math: 'P_2 = 412.1\\text{ kPa}, \\quad V_{A2} = 0.08461\\text{ m}^3, \\quad T_2 = 282.8\\text{ K}\\;(9.7^\\circ\\text{C}), \\quad m_{A2} = 0.430\\text{ kg}, \\quad m_{B2} = 0.570\\text{ kg}',
      },
      {
        title: 'Toplam entropi üretimi $\\Delta S_T$',
        explanation: 'Birleşik sistem adyabatik ($Q = 0$) olduğundan $\\Delta S_T$ havanın entropi değişimine eşittir.',
        math: '\\Delta S_T = 1\\left[1.0035\\ln\\frac{282.83}{313.15} - 0.287\\ln\\frac{412.14}{800}\\right] = +0.0882\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'P_2 = 412.1\\text{ kPa}, \\quad T_2 = 282.8\\text{ K}, \\quad m_{A2} = 0.430\\text{ kg}, \\quad m_{B2} = 0.570\\text{ kg}, \\quad \\Delta S_T = +0.0882\\text{ kJ/K}',
    tableRefs: [
      { tableId: 'E5', highlightKeys: ['Hava'] },
    ],
  },
  {
    id: 'td-6-p12',
    source: 'Bölüm 6, Soru 12 (s. 247)',
    problem: 'Alt durdurucuları olan düşey bir piston-silindir düzeneğinde $800\\text{ kPa}$ ve $250^\\circ\\text{C}$ durumundaki $1000\\text{ L}$ buhar bulunmaktadır. Piston $200\\text{ kPa}$ basıncında hareket etmektedir ve alt durdurucu hacmi $400\\text{ L}$ değerindedir. Buhar $50^\\circ\\text{C}$ sıcaklığındaki çevreye soğutulmaktadır. $W$, $Q$ ve $\\Delta S_{\\text{net}}$ değerlerini bulun.',
    problemMath: 'V_1 = 1.000\\text{ m}^3\\;(800\\text{ kPa}, 250^\\circ\\text{C}), \\quad P_{\\text{mov}} = 200\\text{ kPa}, \\quad V_{\\text{stops}} = 0.400\\text{ m}^3, \\quad T_{\\text{env}} = 50^\\circ\\text{C}',
    steps: [
      {
        title: '1. başlangıç hali ($800\\text{ kPa}, 250^\\circ\\text{C}$) ve buhar kütlesi',
        explanation: 'Tablo E8.3\'te $800\\text{ kPa}$ basıncında $240^\\circ\\text{C}$ ile $260^\\circ\\text{C}$ arasında interpolasyon ($f = 0.5$) yapın.',
        math: 'v_1 = 0.29320\\text{ m}^3/\\text{kg}, \\quad u_1 = 2715.79\\text{ kJ/kg}, \\quad s_1 = 7.0392\\text{ kJ/(kg}\\cdot\\text{K)}, \\quad m = \\frac{1.000}{0.29320} = 3.4106\\text{ kg}',
      },
      {
        title: '3. son denge hali ($T_3 = 50^\\circ\\text{C}$, $V_3 = 400\\text{ L}$)',
        explanation: 'Önce buhar sabit hacimde $200\\text{ kPa}$ basıncına soğur, ardından piston $200\\text{ kPa}$ basıncında durduruculara iner (Tablo E8.2\'den $x_2 = 0.1314$) ve son olarak $V_3 = 0.400\\text{ m}^3$ hacminde $50^\\circ\\text{C}$ sıcaklığına soğur (Tablo E8.1\'den $P_3 = 12.335\\text{ kPa}$).',
        math: 'v_3 = \\frac{0.400}{3.4106} = 0.11728\\text{ m}^3/\\text{kg} \\implies x_3 = 0.00965, \\quad u_3 = 230.81\\text{ kJ/kg}, \\quad s_3 = 0.7747\\text{ kJ/(kg}\\cdot\\text{K)}',
      },
      {
        title: 'Sınır işi $W$ ve ısı transferi $Q$',
        explanation: 'İş yalnızca piston $P_{\\text{mov}} = 200\\text{ kPa}$ sabit basıncında $1000\\text{ L}$ hacminden $400\\text{ L}$ hacmine inerken yapılır.',
        math: 'W = 200(0.400 - 1.000) = -120.0\\text{ kJ}, \\qquad Q = -120.0 + 3.4106(230.81 - 2715.79) = -8595.4\\text{ kJ}',
      },
      {
        title: 'Net entropi üretimi',
        explanation: '$8595.4\\text{ kJ}$ ısı alan $50^\\circ\\text{C}$ ($323.15\\text{ K}$) ortamını dahil edin.',
        math: '\\Delta S_{\\text{net}} = 3.4106(0.7747 - 7.0392) - \\frac{-8595.4}{323.15} = -21.366 + 26.599 = +5.233\\text{ kJ/K} > 0',
      },
    ],
    answerMath: 'W = -120.0\\text{ kJ}, \\qquad Q = -8595.4\\text{ kJ}, \\qquad \\Delta S_{\\text{net}} = +5.233\\text{ kJ/K}',
    note: 'Durdurucu hacmi yorumu: yukarıdaki çözüm $400\\text{ L}$ değerini son alt durdurucu hacmi ($V_{\\text{stops}} = 400\\text{ L}$) olarak yorumlamaktadır. Eğer $400\\text{ L}$ pistonun hareket mesafesi hacmi anlamına gelseydi ($V_{\\text{stops}} = 1000 - 400 = 600\\text{ L}$), $x_3 = 0.0145$, $W = -80.0\\text{ kJ}$, $Q = -8518.3\\text{ kJ}$ ve $\\Delta S_{\\text{net}} = +5.117\\text{ kJ/K}$ elde edilirdi.',
    tableRefs: [
      { tableId: 'E8.3-800kPa', highlightKeys: ['240', '260'] },
      { tableId: 'E8.2', highlightKeys: ['0.20 MPa'] },
      { tableId: 'E8.1', highlightKeys: ['50'] },
    ],
  },
];
