// Tarifler: ana yemekler (2) + sebzeli aile yemekleri icin sablonlar.
const L = (t, m, s) => `${t}|${m}|${s.join(' / ')}`;
const out = [];

// ---- Etli / Kiymali / Tavuklu sebze yemekleri (sablon) ----
const VEG = {
  'ıspanak': ['500 g ıspanağı yıkayıp doğra', 15],
  'pırasa': ['3 pırasayı halka doğra, 1 havuç ekle', 25],
  'karnabahar': ['Karnabaharı çiçeklerine ayır', 20],
  'lahana': ['1/4 lahanayı ince doğra', 30],
  'kereviz': ['1 kereviz kökünü küp doğra, 1 havuç ekle', 30],
  'bezelye': ['2 su bardağı bezelye ve 1 havuç ekle', 25],
  'taze fasulye': ['400 g taze fasulyeyi ayıklayıp 3 cm doğra', 30],
  'kabak': ['3 kabağı küp doğra', 20],
  'bamya': ['400 g bamyayı ayıkla, sirkeli suda 10 dk beklet', 25],
  'enginar': ['4 enginarı temizleyip limonlu suda beklet, ekle', 30],
  'semizotu': ['400 g semizotunu yıka, doğra', 15],
  'pazı': ['400 g pazıyı yıka, doğra', 20],
  'barbunya': ['2 su bardağı haşlanmış barbunya ekle', 20],
  'patates': ['4 patatesi küp doğra', 25],
  'mantar': ['300 g mantarı dilimle', 15],
  'bakla': ['2 su bardağı taze bakla ekle', 25],
  'kuşkonmaz': ['1 demet kuşkonmazı doğra', 15],
  'brokoli': ['1 brokoliyi çiçeklerine ayır', 15],
  'biber': ['5 biberi doğra', 15],
  'nohut': ['2 su bardağı haşlanmış nohut ekle', 20],
  'patlıcan': ['3 patlıcanı alacalı soyup küp doğra, tuzlu suda 10 dk beklet', 25],
};
const FAM = {
  'Etli': (v, c) => [
    '250 g kuşbaşı eti 1 soğanla yağda kavur',
    '1 yemek kaşığı salça ve 1 su bardağı su ekle, et yumuşayana kadar 35 dk pişir (düdüklüde 20 dk)',
    `${v}`,
    `Tuz ekle, kapağı kapalı ${c} dk pişir`,
  ],
  'Kıymalı': (v, c) => [
    '1 soğanı yağda kavur, 200 g kıyma ekle, suyunu çekene kadar kavur',
    '1 yemek kaşığı salça ve 1 domates ekle',
    `${v}`,
    `1/2 su bardağı su ve tuz ekle, kapağı kapalı ${c} dk pişir`,
  ],
  'Tavuklu': (v, c) => [
    '1 tavuk göğsünü küp doğra, 1 soğanla yağda kavur',
    '1 domates ve 1 yemek kaşığı salça ekle, 5 dk pişir',
    `${v}`,
    `1/2 su bardağı su ve tuz ekle, kapağı kapalı ${c} dk pişir`,
  ],
};
const TIME = { 'Etli': 55, 'Kıymalı': 25, 'Tavuklu': 25 };
const ALLOW = {
  'Etli': ['ıspanak','pırasa','karnabahar','lahana','kereviz','bezelye','taze fasulye','kabak','bamya','enginar','semizotu','pazı','barbunya','patates','mantar','bakla','kuşkonmaz'],
  'Kıymalı': ['ıspanak','kabak','karnabahar','bezelye','lahana','pırasa','taze fasulye','bamya','mantar','brokoli','pazı','barbunya','biber'],
  'Tavuklu': ['nohut','kabak','karnabahar','ıspanak','bezelye','bamya','patlıcan','taze fasulye','lahana','pırasa','brokoli','enginar','patates'],
};
for (const kind of Object.keys(FAM)) {
  for (const v of ALLOW[kind]) {
    const [prep, cook] = VEG[v];
    const title = `${kind} ${v}`;
    const steps = FAM[kind](prep.replace(/\.$/, ''), cook).map((s, i) => (i === 2 && !/ekle$/.test(s) ? s + ', ekle' : s));
    out.push(L(title, (kind === 'Etli' ? 55 : 20) + cook, steps.map(s => s + '.')));
  }
}

// ---- Pilavlar ----
const PIL = {
  'Mantarlı pilav': '200 g mantarı doğrayıp tereyağında suyunu çekene kadar kavur',
  'Mısırlı pilav': '1 su bardağı mısır ekle',
  'Bezelyeli pilav': '1 su bardağı bezelye ekle',
  'Havuçlu pilav': '2 havucu rendele, yağda 3 dk kavur',
  'Kıymalı pilav': '150 g kıymayı 1 soğanla kavur',
  'Ispanaklı pilav': '300 g ıspanağı doğrayıp 1 soğanla yağda soldur',
  'Pırasalı pilav': '2 pırasayı halka doğrayıp yağda 3 dk kavur',
  'Kabaklı pilav': '2 kabağı küp doğrayıp yağda 3 dk kavur',
  'Patlıcanlı pilav': '2 patlıcanı küp doğrayıp kızart',
};
for (const [t, p] of Object.entries(PIL))
  out.push(L(t, 35, [p + '.', '1.5 su bardağı pirinci yıka, ekleyip 2 dk kavur.', '3 su bardağı sıcak su ve tuz ekle, kapağı kapalı kısık ateşte 15 dk pişir.', '10 dk demle, servis et.']));
out.push(L('Tereyağlı pilav', 30, ['1.5 su bardağı pirinci yıkayıp 20 dk ılık tuzlu suda beklet.', '2 yemek kaşığı tereyağında 2 dk kavur.', '2.5 su bardağı sıcak su ve tuz ekle, 15 dk pişir.', '10 dk demle.']));
out.push(L('Fırın pilav', 55, ['1.5 su bardağı pirinci tereyağında kavur, tepsiye al.', '4 tavuk budunu tuz ve baharatla yağda mühürle, pilavın üzerine koy.', '3 su bardağı sıcak su ve tuz ekle, folyo ile kapat.', '200 derece fırında 40 dk pişir.']));
out.push(L('İç pilav', 50, ['200 g ciğeri küp doğra, 1 soğanla yağda kavur.', '1.5 su bardağı pirinci ekle, 3 dk kavur.', '3 su bardağı sıcak su, tuz, tarçın, yenibahar, kuş üzümü ve çam fıstığı ekle.', 'Kapağı kapalı 15 dk pişir, 10 dk demle.']));
const BUL = {
  'Sebzeli bulgur pilavı': '1 su bardağı dondurulmuş sebze ekle',
  'Mercimekli bulgur pilavı': '1/2 su bardağı haşlanmış mercimek ekle',
  'Nohutlu bulgur pilavı': '1 su bardağı haşlanmış nohut ekle',
  'Etli bulgur pilavı': '200 g kuşbaşı eti yağda 30 dk haşla',
};
for (const [t, p] of Object.entries(BUL))
  out.push(L(t, 35, ['1 soğanı yağda kavur, 1 yemek kaşığı salça ekle.', p + '.', '1.5 su bardağı bulguru ekle, 2 dk kavur.', '3 su bardağı sıcak su ve tuz ekle, 15 dk pişir, demle.']));
out.push(L('Tavuklu bulgur pilavı', 35, ['1 tavuk göğsünü küp doğra, 1 soğanla yağda kavur.', '1 yemek kaşığı salça ve 1.5 su bardağı bulgur ekle, 2 dk kavur.', '3 su bardağı sıcak su ve tuz ekle, 15 dk pişir, demle.']));
out.push(L('Mercimekli pilav', 40, ['1/2 su bardağı yeşil veya kırmızı mercimeği haşla.', '1 soğanı yağda kavur, 1 su bardağı pirinç ekle.', 'Mercimek, 2.5 su bardağı sıcak su ve tuz ekle, 15 dk pişir.', '10 dk demle.']));
out.push(L('Kuru fasulye pilav', 80, ['Kuru fasulyeyi hazırla (bkz. Kuru fasulye).', 'Tereyağlı pilav pişir (1.5 su bardağı pirinç, 3 su bardağı su).', 'Yanında servis et.']));

// ---- Mucver / kofte ----
const MUC = {
  'Patates mücveri': '3 patatesi haşla, ez veya rendele',
  'Havuç mücveri': '3 havucu rendele',
  'Ispanak mücveri': '300 g ıspanağı doğra, tuzla ovup suyunu sık',
  'Mısır mücveri': '1.5 su bardağı mısır ekle',
  'Brokoli köftesi': '1 brokoliyi haşla, ince doğra',
  'Patates köftesi': '3 patatesi haşla, ez, 100 g beyaz peynir ekle',
  'Sebze köftesi': '1 kabak ve 1 havucu rendele, suyunu sık',
};
for (const [t, p] of Object.entries(MUC))
  out.push(L(t, 30, [p + '.', '2 yumurta, 1/2 su bardağı un, tuz, maydanoz ekle, karıştır.', 'Kaşıkla kızgın yağa al, iki yüzünü kızart.', 'Yoğurtla servis et.']));
out.push(L('Nohut köftesi', 40, ['1.5 su bardağı haşlanmış nohudu ez.', '1 rendelenmiş soğan, 3 yemek kaşığı un, tuz, kimyon ve maydanoz ekle, yoğur.', 'Şekil ver, tavada veya fırında 200 derecede 20 dk pişir.']));
out.push(L('Falafel', 35, ['1.5 su bardağı haşlanmış nohudu 1 soğan, sarımsak, maydanoz, kimyon ve 3 yemek kaşığı unla robottan geçir.', 'Ceviz boyunda toplar yap, bastır.', 'Kızgın yağda altın rengi olana kadar kızart.', 'Lavaş ve yoğurtlu sosla servis et.']));

// ---- Zeytinyagli ----
const ZY = {
  'Zeytinyağlı börülce': ['2 su bardağı haşlanmış börülce ekle', 20],
  'Zeytinyağlı kuru fasulye': ['2 su bardağı haşlanmış kuru fasulye ekle', 30],
  'Zeytinyağlı kereviz': ['1 kereviz kökünü küp doğra, 1 portakal suyu ekle', 35],
  'Zeytinyağlı patlıcan': ['3 patlıcanı alacalı soyup küp doğra, tuzlu suda beklet', 30],
  'Zeytinyağlı kabak': ['4 kabağı küp doğra', 25],
  'Zeytinyağlı bakla': ['2 su bardağı taze bakla ve dereotu ekle', 30],
  'Zeytinyağlı lahana': ['1/4 lahanayı ince doğra', 35],
  'Zeytinyağlı pazı': ['500 g pazıyı doğra, 2 yemek kaşığı pirinç ekle', 25],
};
for (const [t, [p, m]] of Object.entries(ZY))
  out.push(L(t, m + 10, ['1 soğanı 3 yemek kaşığı zeytinyağında kavur, 1 havuç ekle.', p + '.', '1 domates, tuz, 1 çay kaşığı şeker ve 1/2 su bardağı su ekle.', `Kapağı kapalı ${m} dk pişir, soğuyunca servis et.`]));
out.push(L('Zeytinyağlı lahana sarma', 80, ['Lahana yapraklarını haşla.', '1 su bardağı pirinç, soğan, nane, tuz, zeytinyağı ve salçayla harç yap.', 'Yapraklara sar, tencereye diz, 1.5 su bardağı sıcak su ekle.', 'Kısık ateşte 45 dk pişir, soğuk servis et.']));
out.push(L('Zeytinyağlı kabak dolması', 70, ['4 kabağı oyup içini çıkar.', '1 su bardağı pirinç, soğan, domates, nane, tuz ve zeytinyağını karıştır.', 'Kabakları doldur, tencereye diz, 1 su bardağı su ekle.', 'Kapağı kapalı 40 dk pişir.']));
out.push(L('Kabak çiçeği dolması', 60, ['12 kabak çiçeğini yıka, içini temizle.', '1/2 su bardağı pirinç, soğan, nane, maydanoz, zeytinyağı ve tuzla harç yap.', 'Çiçeklerin içine doldur, uçlarını kapat, tencereye diz.', '1 su bardağı su ekle, 30 dk pişir.']));

// ---- Graten ----
const GRA = {
  'Patlıcan graten': '3 patlıcanı dilimle, kızart veya fırında kavur',
  'Kabak graten': '3 kabağı dilimle, tavada hafifçe kavur',
  'Brokoli graten': '1 brokoliyi 5 dk haşla',
  'Karnabahar graten': '1 karnabaharı çiçeklerine ayırıp 8 dk haşla',
  'Sebze graten': 'Patates, havuç ve kabağı doğrayıp 10 dk haşla',
  'Tavuklu sebze graten': '1 tavuk göğsünü küp doğra, yağda pişir, patatesleri haşla',
};
for (const [t, p] of Object.entries(GRA))
  out.push(L(t, 50, [p + '.', '2 yemek kaşığı tereyağı, 2 yemek kaşığı un ve 2 su bardağı sütle beşamel yap, tuz ekle.', 'Sebzeleri tepsiye diz, beşamel dök, üzerine kaşar serp.', '200 derece fırında 20-25 dk pişir.']));

// ---- Balik ----
const TAVA = ['İstavrit tava', 'Sardalya tava', 'Tekir tava', 'Mezgit tava', 'Kalkan tava', 'Kalamar tava'];
for (const t of TAVA)
  out.push(L(t, 20, ['Balığı temizle, yıka, kurula, tuzla.', 'Mısır unu veya una bula.', 'Kızgın yağda iki yüzünü 3-4 dk kızart.', 'Limon ve roka ile servis et.']));
out.push(L('Fırında levrek', 45, ['2 levreği temizle, tuz ve zeytinyağı sür, karnına limon ve dereotu koy.', 'Tepsiye patates veya soğan diz, balıkları üzerine yerleştir.', '200 derece fırında 30 dk pişir.']));
out.push(L('Çipura fırın', 45, ['2 çipurayı temizle, tuz, zeytinyağı ve limon sür.', 'Tepsiye domates ve biber dilimleri koy, balıkları üzerine yerleştir.', '200 derece fırında 30 dk pişir.']));
out.push(L('Alabalık fırın', 40, ['4 alabalığı temizle, tuzla.', 'İçine limon ve maydanoz koy, zeytinyağı sür.', '200 derece fırında 25 dk pişir.']));
out.push(L('Alabalık ızgara', 25, ['4 alabalığı tuz, zeytinyağı ve limonla marine et.', 'Izgarada veya tavada her yüzünü 6-7 dk pişir.']));
out.push(L('Somon ızgara', 20, ['Somon fileto dilimlerine tuz, karabiber, zeytinyağı ve limon sür.', 'Kızgın ızgarada veya tavada her yüzü 4-5 dk pişir.', 'Limon dilimi ile servis et.']));
out.push(L('Fırında somon', 40, ['Patatesleri dilimleyip tepsiye diz, zeytinyağı ve tuz ekle, 15 dk fırında pişir.', 'Somon filetoları tuz, limon ve zeytinyağıyla marine edip patateslerin üzerine koy.', '200 derece fırında 15 dk pişir.']));
out.push(L('Levrek buğulama', 35, ['Tencerede zeytinyağında 1 soğan ve 2 domatesi kavur.', 'Levrek filetoları üzerine yerleştir.', '1/2 su bardağı su, limon ve tuz ekle, kapağı kapalı 15 dk pişir.']));
out.push(L('Hamsi pilavı', 70, ['500 g hamsiyi temizle, tuzla.', '1 soğan, dolmalık fıstık, kuş üzümü, tarçınla pirinci tereyağında kavur, 3 su bardağı su ekle, 12 dk pişir.', 'Tepsiye hamsi ve pilavı katla diz.', '180 derece fırında 25 dk pişir.']));
out.push(L('Hamsi buğulama', 30, ['Tencereye soğan ve domates dilimleri koy.', 'Temizlenmiş hamsileri üzerine diz, tuz ve zeytinyağı ekle.', '1/2 su bardağı su ekle, kapağı kapalı 15 dk pişir.']));
out.push(L('Balık güveç', 50, ['Balık fileto, 1 soğan, biber ve domatesi güvece diz.', '2 yemek kaşığı zeytinyağı, tuz, karabiber ve 1/2 su bardağı su ekle.', '200 derece fırında 30 dk pişir.']));
out.push(L('Balık köftesi', 40, ['400 g balığı haşla, kılçıklarını ayır, ez.', '2 haşlanmış patates, 1 yumurta, maydanoz, tuz, galeta unu ekle, yoğur.', 'Şekil ver, kızgın yağda kızart.']));
out.push(L('Balık kroket', 45, ['300 g balığı haşla, ayıkla, 2 haşlanmış patatesle ez.', '1 yumurta, maydanoz ve tuz ekle, kroket şekli ver.', 'Una, yumurtaya, galeta ununa bula, kızgın yağda kızart.']));
out.push(L('Karides güveç', 30, ['300 g karidesi temizle.', 'Tereyağında 2 diş sarımsak ve 2 domatesi pişir.', 'Karidesi ekle, 5 dk pişir, tuz ekle.', 'Güvece al, üzerine kaşar serp, fırında 10 dk kızart.']));
out.push(L('Ton balıklı börek', 50, ['1 kutu ton balığı süz, 100 g kaşarla karıştır.', 'Yufkalara harcı koy, sar veya katla.', 'Üzerine yumurta sür, 180 derece fırında 25 dk pişir.']));
out.push(L('Ton balıklı patates', 35, ['3 patatesi haşla, ez.', '1 kutu ton balığı ve 1 soğan, maydanoz, tuz ekle.', 'Sıcak veya soğuk servis et, istersen fırında kızart.']));
out.push(L('Ton balıklı pilav', 35, ['1.5 su bardağı pirinci tereyağında kavur, 3 su bardağı su ile pişir.', '1 kutu ton balığı ve 1/2 su bardağı mısırı ekle.', 'Karıştır, 5 dk demle.']));

// ---- Tavuk ----
out.push(L('Tavuk haşlama', 45, ['4 tavuk budu, 2 havuç ve 2 patatesi tencereye koy.', 'Üzerini geçecek kadar su ekle, tuz ve karabiber at.', '35 dk haşla, çorbasıyla servis et.']));
out.push(L('Tavuk güveç', 55, ['2 tavuk göğsünü küp doğra, soğanla kavur.', 'Patates, biber, domates ekle, 1 yemek kaşığı salça ve 1 su bardağı su ekle.', 'Güvece al, 180 derece fırında 35 dk pişir.']));
out.push(L('Tavuk baget fırın', 55, ['Bagetlere tuz, salça, yağ ve baharat sür.', 'Patateslerle tepsiye diz, 1/2 su bardağı su ekle.', '200 derece fırında 40 dk pişir.']));
out.push(L('Kremalı tavuk', 30, ['2 tavuk göğsünü küp doğrayıp yağda pişir.', '200 g mantarı ekle, kavur.', '1 su bardağı krema, tuz ve karabiber ekle, 8 dk pişir.']));
out.push(L('Mantarlı tavuk', 30, ['2 tavuk göğsünü küp doğra, yağda kavur.', '250 g mantarı ekle, suyunu çekene kadar pişir.', 'Tuz, karabiber ekle, 5 dk daha pişir.']));
out.push(L('Tavuk wrap', 25, ['2 tavuk göğsünü şerit doğra, baharatla kavur.', 'Lavaşa marul, domates, tavuk ve yoğurtlu sos koy.', 'Sıkıca sar, istersen tavada iki yüzünü ısıt.']));
out.push(L('Tavuk tantuni', 30, ['2 tavuk göğsünü ince doğra, tuz, kimyon ve pul biberle kavur.', 'Domates ve soğan ekle, 5 dk pişir.', 'Lavaşa sarıp servis et.']));
out.push(L('Tavuk kanat fırın', 55, ['1 kg tavuk kanadını yoğurt, salça, tuz, baharatla marine et, 1 saat beklet.', 'Tepsiye diz.', '200 derece fırında 40 dk, bir kez çevirerek pişir.']));
out.push(L('Tavuk pirzola', 40, ['Pirzolalara tuz, karabiber, kekik ve yağ sür.', 'Tavada her yüzünü 7-8 dk pişir.', 'Patates ile servis et.']));
out.push(L('Çıtır tavuk', 35, ['2 tavuk göğsünü ince dilimle, tuzla.', 'Una, yumurtaya, galeta ununa bula.', 'Kızgın yağda altın rengi olana kadar kızart.']));
out.push(L('Tavuk köfte', 35, ['2 tavuk göğsünü robottan geçir veya ince kıy.', '1 soğan, ıslatılmış ekmek içi, yumurta, tuz, baharat ekle, yoğur.', 'Şekil ver, tavada veya fırında 200 derece 20 dk pişir.']));
out.push(L('Limonlu tavuk', 35, ['2 tavuk göğsünü yağda her yüzünü pişir.', '1 limon suyu, 1/2 su bardağı su, tuz ve kekik ekle.', 'Kapağı kapalı 10 dk pişir.']));
out.push(L('Ballı tavuk', 50, ['4 tavuk butuna tuz, hardal, bal ve zeytinyağı sür, 30 dk beklet.', '200 derece fırında 35 dk, bir kez çevirerek pişir.']));
out.push(L('Soslu tavuk', 35, ['2 tavuk göğsünü küp doğra, yağda pişir.', '1 biber ve 2 domates ekle, 1 yemek kaşığı salça ekle.', '1/2 su bardağı su ile 12 dk pişir.']));
out.push(L('Tavuk kavurma', 30, ['2 tavuk göğsünü küp doğra, kendi suyunda pişir.', 'Suyunu çekince 1 soğan ekle, kavur.', 'Tuz, kekik veya pul biber ekle.']));
out.push(L('Tavuk döner', 40, ['2 tavuk göğsünü ince dilimle, yoğurt, salça, sarımsak ve baharatla marine et, 1 saat beklet.', 'Sıcak tavada yüksek ateşte kavur.', 'Lavaş, yoğurt ve domatesle servis et.']));
out.push(L('Tencerede tavuk', 55, ['4 tavuk budunu tencerede yağda mühürle.', '1 su bardağı pirinç, 2 havuç ve 4 su bardağı su, tuz ekle.', 'Kapağı kapalı 30 dk pişir.']));
out.push(L('Beşamel soslu tavuk', 50, ['2 tavuk göğsünü haşla, didikle.', '2 yemek kaşığı tereyağı, 2 yemek kaşığı un ve 2 su bardağı sütle beşamel yap.', 'Tavuğu ekleyip tepsiye dök, üzerine kaşar serp.', '200 derece fırında 20 dk pişir.']));
out.push(L('Tavuklu tepsi', 55, ['4 tavuk but, patates, biber ve domatesi tepsiye diz.', '2 yemek kaşığı salça, yağ, tuz ve baharat karıştırıp üzerine gezdir.', '200 derece fırında 45 dk pişir.']));
out.push(L('Tavuk burger', 30, ['2 tavuk göğsünü küçük doğrayıp ekmek içi, yumurta ve baharatla yoğur, burger şekli ver.', 'Tavada iki yüzünü pişir.', 'Ekmek arasına marul ve domatesle koy.']));
out.push(L('Tavuk sandviç', 25, ['2 tavuk göğsünü haşla veya kavur, didikle.', 'Ekmeğe tavuk, marul, domates ve sos koy.']));
out.push(L('Tavuklu krema makarna', 30, ['2 su bardağı makarnayı haşla.', '2 tavuk göğsünü küp doğra, yağda pişir.', '1 su bardağı krema ve tuz ekle, 5 dk pişir.', 'Makarnayı karıştırıp servis et.']));
out.push(L('Tavuklu nohut', 35, ['1 tavuk göğsünü küp doğra, 1 soğanla kavur.', '1 su bardağı haşlanmış nohut, 1 domates ve 1 yemek kaşığı salça ekle.', '1 su bardağı su ile 15 dk pişir.']));

// ---- Borek / pide / pizza ----
out.push(L('Kıymalı börek', 55, ['200 g kıymayı soğanla kavur.', 'Yufkaları yağ-süt-yumurta karışımına batırıp tepsiye diz, aralara harcı serp.', '180 derece fırında 30 dk pişir.']));
out.push(L('Kıymalı sigara böreği', 45, ['200 g kıymayı soğanla kavur, soğut.', 'Yufkaları üçgen kesip harcı koy, sigara şeklinde sar, ucunu yumurtayla yapıştır.', 'Kızgın yağda veya 200 derece fırında kızart.']));
out.push(L('Sigara böreği', 40, ['200 g beyaz peyniri maydanozla karıştır.', 'Yufka üçgenlere peynirden koy, sar, ucunu yumurtayla yapıştır.', 'Kızgın yağda altın rengi olana kadar kızart.']));
out.push(L('Çiğ börek', 70, ['3 su bardağı un, 1 su bardağı su, tuz ve 1 yemek kaşığı yağla hamur yoğur, 30 dk dinlendir.', '250 g kıymayı soğan, maydanoz, tuz, baharatla yoğur.', 'Hamuru ince aç, yarısına harç koy, kapat, kenarlarını bastır.', 'Kızgın yağda iki yüzünü kızart.']));
out.push(L('Talaş böreği', 55, ['200 g kıymayı soğanla kavur.', 'Yufkaları yağlayarak katla, aralara harç koy.', 'Üzerine yumurta sür, 180 derece fırında 30 dk pişir.']));
out.push(L('Patatesli börek', 55, ['3 patatesi haşla, ez, soğan, tuz ve pul biberle karıştır.', 'Yufkalara harcı koy, katla veya sar.', 'Yumurta sür, 180 derece fırında 30 dk pişir.']));
out.push(L('Mantarlı börek', 55, ['300 g mantarı doğrayıp yağda suyunu çekene kadar kavur.', 'Yufkaları yağlayıp katla, harcı aralara koy.', 'Yumurta sür, 180 derece fırında 30 dk pişir.']));
out.push(L('Kabaklı börek', 55, ['3 kabağı rendele, suyunu sık, tuzla.', 'Beyaz peynir ve dereotu ekle.', 'Yufkalara harcı koyup katla, yumurta sür.', '180 derece fırında 30 dk pişir.']));
out.push(L('Pırasalı börek', 55, ['3 pırasayı ince doğra, yağda soldur, tuzla.', 'Yufkalara harcı koyup katla.', 'Yumurta sür, 180 derece fırında 30 dk pişir.']));
out.push(L('Tepsi böreği', 55, ['Yufkaları 1 su bardağı süt, 2 yumurta ve 1/2 su bardağı yağ karışımına batır.', 'Tepsiye 3 kat yufka, ardından beyaz peynir, tekrar kat diz.', 'Üzerine karışımı gezdir, 180 derece fırında 35 dk pişir.']));
out.push(L('Peynirli börek tepsisi', 55, ['250 g beyaz peyniri maydanozla karıştır.', 'Yufkaları süt-yumurta-yağ karışımına batır, tepsiye aralarına peynir koyarak diz.', '180 derece fırında 35 dk pişir.']));
out.push(L('Ispanaklı pide', 55, ['Pide hamurunu yoğur, 30 dk mayalandır.', '300 g ıspanağı doğra, beyaz peynirle karıştır.', 'Hamuru oval aç, harcı koy, kenarlarını kıvır.', '220 derece fırında 12 dk pişir.']));
out.push(L('Kuşbaşılı pide', 70, ['Pide hamurunu yoğur, 30 dk mayalandır.', '250 g kuşbaşı eti soğanla suyunu çekene kadar pişir.', 'Hamuru aç, eti koy, kenarlarını kapat.', '220 derece fırında 12 dk pişir.']));
out.push(L('Kavurmalı pide', 50, ['Pide hamurunu yoğur, 30 dk mayalandır.', 'Hamuru oval aç, üzerine kavurma koy.', 'Kenarlarını kıvır, 220 derece fırında 10 dk pişir.']));
out.push(L('Sucuklu pide', 50, ['Pide hamurunu yoğur, 30 dk mayalandır.', 'Hamuru oval aç, sucuk dilimleri ve rendelenmiş kaşar koy.', '220 derece fırında 10-12 dk pişir.']));
out.push(L('Karışık pizza', 60, ['Pizza hamurunu yoğur, 30 dk mayalandır, aç.', 'Üzerine domates sosu sür, kaşar, sucuk ve mantar serp.', '220 derece fırında 12-15 dk pişir.']));
out.push(L('Sebzeli pizza', 60, ['Pizza hamurunu yoğur, 30 dk mayalandır, aç.', 'Domates sosu sür, biber, mantar, domates ve kaşar serp.', '220 derece fırında 12-15 dk pişir.']));
out.push(L('Tavuklu pizza', 60, ['Pizza hamurunu yoğur, 30 dk mayalandır, aç.', 'Domates sosu sür, kavrulmuş tavuk, mantar ve kaşar serp.', '220 derece fırında 12-15 dk pişir.']));

// ---- Makarna / erişte ----
out.push(L('Napoliten makarna', 25, ['2 su bardağı makarnayı haşla.', '3 diş sarımsağı zeytinyağında kavur, 3 rendelenmiş domates ekle, 10 dk pişir.', 'Tuz, fesleğen veya kekik ekle, makarnayla karıştır.']));
out.push(L('Alfredo makarna', 25, ['2 su bardağı makarnayı haşla.', '200 g mantarı tereyağında kavur, 1 su bardağı krema ve tuz ekle, 5 dk pişir.', 'Makarnayı sosla karıştır, kaşar serp.']));
out.push(L('Bolonez makarna', 35, ['250 g kıymayı soğanla kavur.', '2 domates, 1 yemek kaşığı salça ve 1/2 su bardağı su ekle, 15 dk pişir.', 'Haşlanmış makarnaya sosu dök.']));
out.push(L('Karbonara', 25, ['Makarnayı haşla.', 'Pastırmayı kuru tavada kızart.', '2 yumurta sarısını çırpıp sıcak makarnaya ekle, hızla karıştır.', 'Pastırma ve karabiber ekle.']));
out.push(L('Ispanaklı makarna', 25, ['Makarnayı haşla.', '300 g ıspanağı sarımsakla yağda soldur.', 'Makarnayla karıştır, üzerine beyaz peynir ufala.']));
out.push(L('Brokoli makarna', 25, ['Makarnayı haşla, son 3 dk brokoliyi aynı suya ekle.', 'Sarımsağı zeytinyağında kavur, makarna ve brokoliyi ekle.', 'Tuz, pul biber ekle.']));
out.push(L('Kabaklı makarna', 25, ['Makarnayı haşla.', '2 kabağı küp doğrayıp zeytinyağında sarımsakla kavur.', 'Makarnayla karıştır.']));
out.push(L('Patlıcanlı makarna', 30, ['Makarnayı haşla.', '2 patlıcanı küp doğrayıp kızart.', '2 rendelenmiş domates ve sarımsakla sos yap, patlıcan ve makarnayı ekle.']));
out.push(L('Fırında kıymalı makarna', 55, ['Makarnayı haşla, kıymalı domates sosuyla karıştır.', 'Tepsiye al, üzerine 1.5 su bardağı beşamel dök, kaşar serp.', '200 derece fırında 20 dk pişir.']));
out.push(L('Lazanya', 70, ['250 g kıymayı soğan ve domatesle sos olacak şekilde pişir.', '2 su bardağı beşamel hazırla.', 'Tepsiye lazanya yaprağı, kıymalı sos, beşamel, kaşar, tekrar kat diz.', '200 derece fırında 30 dk pişir.']));
out.push(L('Spagetti köfte', 40, ['300 g kıymayı soğan, ekmek, tuz ve baharatla yoğur, küçük köfteler yap, tavada pişir.', '2 domates, 1 yemek kaşığı salça ve 1 su bardağı suyla sos yap, köfteleri ekle.', 'Haşlanmış spagettiyle servis et.']));
out.push(L('Sucuklu makarna', 25, ['Makarnayı haşla.', 'Sucuk dilimlerini kavur.', 'Makarnayla karıştır, kaşar ekle, eriyene kadar çevir.']));
out.push(L('Cevizli erişte', 25, ['Erişteyi tuzlu suda haşla, süz.', 'Tereyağında ceviz ve pul biberi kavur.', 'Erişteyle karıştır.']));
out.push(L('Kıymalı erişte', 30, ['Erişteyi haşla.', '200 g kıymayı soğanla kavur.', 'Eriştede harmanla.']));
out.push(L('Peynirli erişte', 25, ['Erişteyi haşla, süz.', 'Tereyağı ve ufalanmış beyaz peynirle karıştır.']));
out.push(L('Mantarlı erişte', 25, ['Erişteyi haşla.', '250 g mantarı tereyağında kavur.', 'Eriştede harmanla.']));
out.push(L('Domates soslu erişte', 25, ['Erişteyi haşla.', '3 rendelenmiş domates ve sarımsağı yağda 10 dk pişir.', 'Eriştede karıştır.']));

// ---- Diger ----
out.push(L('Hamburger', 30, ['400 g kıymayı tuz, karabiber ve soğanla yoğur, köfte şekli ver.', 'Tavada iki yüzünü 4-5 dk pişir.', 'Ekmeğe marul, domates ve köfteyi koy.']));
out.push(L('Kıymalı lavaş dürüm', 25, ['250 g kıymayı soğanla kavur, tuz ve baharat ekle.', 'Lavaşa kıyma, domates koy.', 'Sıkıca sar, tavada iki yüzünü ısıt.']));
out.push(L('Köfte ekmek', 30, ['400 g kıymayı soğan, ekmek içi, tuz, baharatla yoğur, köfteler yap, pişir.', 'Ekmeğin içine köfte, domates ve soğan koy.']));
out.push(L('Sosisli sandviç', 10, ['Sosisleri tavada çevirerek pişir.', 'Ekmeğin arasına koy, ketçap veya hardal sür.']));
out.push(L('Sebzeli lavaş dürüm', 15, ['Lavaşa marul, domates, salatalık ve beyaz peynir koy.', 'Sıkıca sar.']));
out.push(L('Mercimek yemeği', 40, ['1 soğanı yağda kavur, 1 yemek kaşığı salça ekle.', '1.5 su bardağı yeşil/kahverengi mercimek ve 4 su bardağı su ekle.', 'Mercimek yumuşayana kadar 30 dk pişir, tuzla.']));
out.push(L('Yeşil mercimek yemeği', 45, ['1 soğanı yağda kavur.', '1.5 su bardağı yeşil mercimek ve 4 su bardağı su ekle.', '35 dk pişir, tuz ve kimyon ekle.']));
out.push(L('Nohutlu ıspanak', 35, ['1 soğanı yağda kavur.', '500 g ıspanağı doğrayıp ekle, 5 dk pişir.', '1.5 su bardağı haşlanmış nohut ve tuz ekle, 15 dk pişir.']));
out.push(L('Barbunya pilaki', 50, ['1 soğan, 1 havuç, 1 patatesi zeytinyağında kavur.', '2 su bardağı haşlanmış barbunya, 1 yemek kaşığı salça ve 1 su bardağı su ekle.', '25 dk pişir, soğuk servis et.']));
out.push(L('Nohutlu domates yemeği', 35, ['1 soğanı yağda kavur.', '3 rendelenmiş domates ekle, 5 dk pişir.', '2 su bardağı haşlanmış nohut ve tuz ekle, 15 dk pişir.']));
out.push(L('Patlıcan oturtma', 60, ['3 patlıcanı alacalı soy, kızart.', '250 g kıymayı soğan ve domatesle kavur.', 'Patlıcanları tepsiye diz, kıymayı üzerine koy, biber ve domates dilimi ekle.', '1 su bardağı salçalı su ekle, 180 derece fırında 30 dk pişir.']));
out.push(L('Patlıcan söğürme', 40, ['3 patlıcanı közle, soy, ince kıy.', 'Domates ve biberi zeytinyağında pişir, patlıcanı ekle.', 'Sarımsak, tuz ekle, 10 dk pişir.']));
out.push(L('Patlıcan kızartması', 35, ['3 patlıcanı alacalı soy, dilimle, tuzlu suda 15 dk beklet.', 'Kurulayıp kızgın yağda kızart.', 'Sarımsaklı yoğurtla servis et.']));
out.push(L('Fırında patlıcan', 50, ['3 patlıcanı dilimle, tuzlayıp 10 dk beklet.', 'Tepsiye diz, zeytinyağı gezdir, 20 dk fırında pişir.', 'Üzerine domates dilimi ve kaşar koy, 10 dk daha pişir.']));
out.push(L('Kabak kızartması', 30, ['4 kabağı dilimle, tuzla, una bula.', 'Kızgın yağda iki yüzünü kızart.', 'Sarımsaklı yoğurtla servis et.']));
out.push(L('Kabak sote', 25, ['3 kabağı küp doğra.', '1 biber ve 1 domatesle yağda kavur.', 'Tuz ve karabiber ekle, 10 dk pişir.']));
out.push(L('Peynirli kabak', 30, ['3 kabağı küp doğrayıp yağda pişir.', 'Üzerine ufalanmış beyaz peynir ve dereotu ekle.', '3 dk daha pişir.']));
out.push(L('Fırında sebze', 55, ['Patlıcan, kabak, biber ve domatesi iri doğra.', 'Zeytinyağı, tuz, kekik ve sarımsakla karıştır, tepsiye diz.', '200 derece fırında 40 dk pişir.']));
out.push(L('Fırında patates', 50, ['4 patatesi dilimle veya dörde böl.', 'Zeytinyağı, tuz, baharatla karıştır, tepsiye diz.', '200 derece fırında 35 dk pişir, son 5 dk kaşar serp.']));
out.push(L('Fırında karnabahar', 45, ['Karnabaharı çiçeklerine ayır, 5 dk haşla.', 'Zeytinyağı, tuz ve baharatla karıştır, tepsiye diz.', 'Kaşar serp, 200 derece fırında 25 dk pişir.']));
out.push(L('Fırında brokoli', 35, ['Brokoliyi çiçeklerine ayır, 3 dk haşla.', 'Zeytinyağı ve tuzla karıştır, kaşar serp.', '200 derece fırında 15 dk pişir.']));
out.push(L('Brokoli sote', 20, ['Brokoli ve havucu doğra.', 'Sarımsağı yağda kavur, sebzeleri ekle.', 'Tuz ekle, 8-10 dk çevirerek pişir.']));
out.push(L('Sebzeli güveç', 60, ['Patates, havuç ve biberi doğra, bezelyeyle güvece diz.', '1 yemek kaşığı salça, yağ, tuz ve 1 su bardağı su ekle.', '180 derece fırında 40 dk pişir.']));
out.push(L('Sebze türlüsü', 60, ['Patates, patlıcan, kabak, biber, domates ve taze fasulyeyi iri doğra.', '1 soğanı yağda kavur, sebzeleri ve salçayı ekle.', '1 su bardağı su, tuz ekle, 35 dk pişir.']));
out.push(L('Ratatuy', 60, ['Patlıcan, kabak, domates ve biberi dilimle.', 'Salça-sarımsak-yağ sosunu tepsiye yay.', 'Sebzeleri sırayla yan yana diz, zeytinyağı gezdir.', '180 derece fırında 40 dk pişir.']));
out.push(L('Şakşuka', 45, ['3 patlıcanı küp doğrayıp kızart.', '1 biber, 3 domates ve sarımsakla sos yap.', 'Patlıcanı sosa ekle, 10 dk pişir, soğuk veya sıcak servis et.']));
out.push(L('Soslu mantar', 30, ['400 g mantarı doğrayıp yağda kavur.', '2 rendelenmiş domates ve sarımsak ekle, 10 dk pişir.', 'Tuz ve baharat ekle.']));
out.push(L('Mantar güveç', 35, ['300 g mantarı ve 1 biberi doğra, yağda kavur.', 'Güvece al, üzerine kaşar serp.', '200 derece fırında 12 dk pişir.']));
out.push(L('Mantar kavurma', 20, ['400 g mantarı doğra.', '1 soğanı yağda kavur, mantarı ekle.', 'Suyu çekene kadar kavur, tuz ve karabiber ekle.']));
out.push(L('Ispanak kavurma', 20, ['500 g ıspanağı doğra, 1 soğanla yağda soldur.', 'Üzerine yumurtaları kır.', 'Kapağı kapalı pişir.']));
out.push(L('Pazı sarma', 70, ['Pazı yapraklarını haşla.', '200 g kıyma, 1/2 su bardağı pirinç, soğan, tuz ve baharatı yoğur.', 'Yapraklara sar, tencereye diz, 1.5 su bardağı su ekle.', '35 dk kısık ateşte pişir.']));
out.push(L('Pazı kavurma', 20, ['500 g pazıyı doğra, 1 soğanla yağda soldur.', 'Üzerine yumurtaları kır, kapağı kapat.', 'Yumurta tutana kadar pişir.']));
out.push(L('Kereviz yemeği', 45, ['1 soğanı zeytinyağında kavur, 2 havuçla ekle.', '1 kereviz kökünü küp doğrayıp ekle.', '1 portakal suyu, tuz, 1/2 su bardağı su ekle.', 'Kapağı kapalı 30 dk pişir.']));
out.push(L('Enginar dolması', 60, ['4 enginarı temizle.', '200 g kıymayı soğanla kavur, enginarlara doldur.', 'Tencereye diz, 1 su bardağı su ve limon ekle.', 'Kapağı kapalı 35 dk pişir.']));
out.push(L('Taze bakla', 40, ['500 g taze baklayı ayıkla.', '1 soğanı zeytinyağında kavur, baklayı ekle.', '1/2 su bardağı su, tuz ve dereotu ekle, 25 dk pişir.', 'Yoğurtla servis et.']));
out.push(L('Bezelye yemeği', 40, ['1 soğanı yağda kavur.', '1 havuç, 1 patates ve 2 su bardağı bezelye ekle.', '1 yemek kaşığı salça, tuz ve 1 su bardağı su ekle, 25 dk pişir.']));
out.push(L('Kuşkonmaz yumurta', 20, ['1 demet kuşkonmazı doğra, yağda soldur.', 'Üzerine yumurtaları kır.', 'Kapağı kapalı yumurtalar tutana kadar pişir.']));
out.push(L('Semizotu yemeği', 30, ['1 soğanı zeytinyağında kavur.', '500 g semizotunu doğrayıp ekle.', '1/4 su bardağı pirinç, tuz ve 1/2 su bardağı su ekle, 20 dk pişir.']));
out.push(L('Kapuska', 50, ['150 g kıymayı soğanla kavur.', '1/2 lahanayı doğrayıp ekle, 1 yemek kaşığı salça ekle.', '1/4 su bardağı pirinç ve 1.5 su bardağı su, tuz ekle.', 'Kapağı kapalı 30 dk pişir.']));
out.push(L('Lahana kavurma', 35, ['1/2 lahanayı ince doğra.', '1 soğanı yağda kavur, 1 yemek kaşığı salça ekle.', 'Lahanayı ekle, tuz ve kapağı kapalı 25 dk pişir.']));
out.push(L('Kış türlüsü', 60, ['Havuç, patates, kereviz, pırasa ve karnabaharı iri doğra.', '1 soğanı zeytinyağında kavur, sebzeleri ekle.', '1 su bardağı su, tuz ve 1 yemek kaşığı salça ekle.', 'Kapağı kapalı 35 dk pişir.']));
out.push(L('Karışık sebze kızartması', 40, ['Patates, kabak, patlıcanı dilimle.', 'Kızgın yağda tek tek kızart.', 'Sarımsaklı yoğurtla servis et.']));
out.push(L('Soğan dolması', 80, ['4 büyük soğanı haşla, katlarını ayır.', '200 g kıyma, 1/2 su bardağı pirinç ve baharatla harç yap.', 'Soğan katlarına sar.', 'Tencereye diz, 1.5 su bardağı su ekle, 40 dk pişir.']));
out.push(L('Peynirli patates', 45, ['4 patatesi haşla, dilimle veya ez.', 'Tepsiye diz, üzerine rendelenmiş kaşar serp.', '200 derece fırında 15 dk pişir.']));
out.push(L('Kıymalı patates püresi', 50, ['4 patatesi haşla, süt ve tereyağıyla püre yap.', '200 g kıymayı soğanla kavur.', 'Püreyi tepsiye yay, kıymayı üzerine koy.', '200 derece fırında 15 dk pişir.']));
out.push(L('Patates püresi ve köfte', 45, ['4 patatesi haşla, süt, tereyağı ve tuzla ez.', '300 g kıymayı soğan, ekmek ve baharatla yoğurup köfte yap, tavada pişir.', 'Püre ile servis et.']));
out.push(L('Patlıcan dolması', 70, ['3 patlıcanı oyup içlerini boşalt, ön kızart.', '200 g kıyma, 1/2 su bardağı pirinç, soğan, domatesle harç yap.', 'Patlıcanları doldur, tencereye diz, 1 su bardağı salçalı su ekle.', 'Kapağı kapalı 35 dk pişir.']));
out.push(L('Mantar dolması', 35, ['300 g büyük mantarın saplarını çıkar.', 'Kaşar, biber ve maydanozla doldur.', '200 derece fırında 15 dk pişir.']));
out.push(L('Etli domates dolması', 70, ['6 domatesin içini oy.', '200 g kıyma, 1 su bardağı pirinç, soğan, tuz ve baharatla harç yap.', 'Domatesleri doldur, tencereye veya tepsiye diz.', '180 derece fırında 40 dk pişir.']));
out.push(L('Elma dolması', 65, ['4 elmanın içini oy.', '200 g kıyma, 1/2 su bardağı pirinç, soğan ve baharatla harç yap.', 'Elmaları doldur, tencereye diz, 1 su bardağı su ekle.', '35 dk pişir.']));
out.push(L('Ayva dolması', 75, ['4 ayvanın içini oy.', '200 g kıyma, 1/2 su bardağı pirinç, soğan ve baharatla harç yap.', 'Ayvaları doldur, tencereye diz, 1 su bardağı su ekle.', 'Kapağı kapalı 45 dk pişir.']));
out.push(L('Patates dolması', 70, ['4 patatesi soyup içini oy.', '200 g kıymayı soğan, tuz, baharatla kavur.', 'Patateslere doldur, tencereye diz.', '1 su bardağı salçalı su ekle, kapağı kapalı 35 dk pişir.']));

export const TARIF_C = out.join('\n');
