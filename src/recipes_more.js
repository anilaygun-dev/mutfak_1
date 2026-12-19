// Ek yemekler. Bicim: 'Yemek adi|malzeme, malzeme|tur|mevsim'
// tur: k=kahvalti, c=corba, a=ana yemek, t=tatli, y=yan (menude kullanilmaz)
// mevsim harfleri: K=kis (Ara-Sub), I=ilkbahar (Mar-May), Y=yaz (Haz-Agu), S=sonbahar (Eyl-Kas). Bos = her mevsim.
const RAW_MORE = `
Sucuklu menemen|Yumurta, Sucuk, Domates, Biber|k|IYS
Biberli yumurta|Yumurta, Biber, Domates|k|IYS
Patatesli yumurta|Yumurta, Patates|k|
Kaşarlı yumurta|Yumurta, Kaşar|k|
Mantarlı omlet|Yumurta, Mantar|k|
Ispanaklı omlet|Yumurta, Ispanak|k|KI
Domatesli omlet|Yumurta, Domates|k|IYS
Pastırmalı yumurta|Yumurta, Pastırma|k|KS
Kavurmalı yumurta|Yumurta, Kavurma|k|KS
Fırında yumurta|Yumurta, Domates, Kaşar|k|KSI
Yumurtalı ıspanak|Yumurta, Ispanak|k|KI
Simit peynir|Simit, Beyaz peynir, Zeytin|k|
Bal kaymak|Bal, Kaymak, Ekmek|k|
Tereyağlı bal|Bal, Tereyağı, Ekmek|k|
Reçelli ekmek|Reçel, Ekmek, Tereyağı|k|
Peynirli sandviç|Ekmek, Beyaz peynir, Domates|k|
Zeytinli sandviç|Ekmek, Zeytin, Kaşar|k|
Çökelekli gözleme|Un, Çökelek|k|IYS
Ispanaklı gözleme|Un, Ispanak, Beyaz peynir|k|KI
Kıymalı gözleme|Un, Kıyma|k|
Tahin pekmez|Tahin, Pekmez, Ekmek|k|KS
Yulaf lapası|Yulaf, Süt|k|KSI
Meyveli yulaf|Yulaf, Süt, Elma|k|KS
Müsli kasesi|Yulaf, Yoğurt, Bal|k|
Muzlu yoğurt|Yoğurt, Muz|k|
Cevizli yoğurt|Yoğurt, Ceviz, Bal|k|
Sebzeli tost|Ekmek, Kaşar, Domates|k|
Ton balıklı tost|Ekmek, Ton balığı, Kaşar|k|
Tavuklu tost|Ekmek, Tavuk göğsü, Kaşar|k|
Mantarlı tost|Ekmek, Mantar, Kaşar|k|
Peynir tabağı|Beyaz peynir, Kaşar, Zeytin, Domates|k|
Poğaça|Un, Yoğurt, Beyaz peynir|k|
Açma|Un, Süt, Tereyağı|k|
Muzlu pankek|Un, Süt, Yumurta, Muz|k|
Çikolatalı krep|Un, Süt, Yumurta, Çikolata|k|
Kuymak|Mısır unu, Kaşar, Tereyağı|k|KS
Haşlanmış yumurta ve ekmek|Yumurta, Ekmek, Zeytin|k|
Kaymaklı kahvaltı|Kaymak, Bal, Ekmek|k|

Tavuk suyu çorbası|Tavuk göğsü, Şehriye, Havuç|c|KSI
Kremalı mantar çorbası|Mantar, Süt, Un|c|
Brokoli çorbası|Brokoli, Süt, Un, Patates|c|KSI
Kabak çorbası|Kabak, Patates, Süt|c|
Havuç çorbası|Havuç, Patates|c|KSI
Karnabahar çorbası|Karnabahar, Patates, Süt|c|KS
Ispanak çorbası|Ispanak, Pirinç, Yoğurt|c|KI
Pırasa çorbası|Pırasa, Patates, Süt|c|KS
Kereviz çorbası|Kereviz, Patates, Süt|c|KS
Balkabağı çorbası|Balkabağı, Süt|c|KS
Mısır çorbası|Mısır, Süt, Un|c|
Bezelye çorbası|Bezelye, Patates|c|KI
Nohut çorbası|Nohut, Soğan|c|KSI
Kuru fasulye çorbası|Kuru fasulye, Soğan|c|KS
Yeşil mercimek çorbası|Yeşil mercimek, Soğan, Havuç|c|KSI
Limonlu mercimek çorbası|Mercimek, Limon, Havuç|c|KSI
Bulgur çorbası|Bulgur, Soğan, Domates|c|KSI
Arpa şehriye çorbası|Şehriye, Domates|c|
Domatesli şehriye çorbası|Şehriye, Domates|c|
Ayran aşı çorbası|Yoğurt, Pirinç, Nohut|c|IY
İşkembe çorbası|İşkembe, Süt, Yumurta|c|KS
Terbiyeli tavuk çorbası|Tavuk göğsü, Yumurta, Limon|c|KSI
Sebzeli kıymalı çorba|Kıyma, Patates, Havuç|c|KSI
Etli sebze çorbası|Et, Patates, Havuç|c|KSI
Lahana çorbası|Lahana, Patates, Havuç|c|KS
Pancar çorbası|Pancar, Yoğurt|c|KS
Soğan çorbası|Soğan, Kaşar, Ekmek|c|KS
Un çorbası|Un, Süt, Tereyağı|c|KS
Kaşarlı domates çorbası|Domates, Kaşar|c|
Soğuk domates çorbası|Domates, Salatalık, Zeytinyağı|c|Y
Cacık çorbası|Yoğurt, Salatalık|c|Y
Soğuk yoğurt çorbası|Yoğurt, Salatalık, Ceviz|c|Y
Yeşil sebze çorbası|Kabak, Bezelye, Taze fasulye|c|IY
Semizotu çorbası|Semizotu, Yoğurt|c|Y
Tavuklu mantar çorbası|Tavuk göğsü, Mantar, Süt|c|
Tavuklu sebze çorbası|Tavuk göğsü, Dondurulmuş sebze|c|
Patates çorbası|Patates, Süt, Kaşar|c|KS
Kırmızı mercimek çorbası kremalı|Mercimek, Krema|c|KSI
Pirinçli domates çorbası|Domates, Pirinç|c|
Dolmalık fasulye çorbası|Barbunya, Domates|c|KS

Ayva tatlısı|Ayva, Ceviz|t|KS
Elma tatlısı|Elma, Ceviz|t|KS
Fırında elma|Elma, Ceviz|t|KS
Armut tatlısı|Armut, Ceviz|t|KS
Balkabağı tatlısı|Balkabağı, Ceviz|t|KS
Aşure|Buğday, Nohut, Kuru fasulye, Kuru üzüm, Kuru kayısı|t|KS
Keşkül|Süt, Badem, Nişasta|t|
Tavuk göğsü kazandibi|Süt, Tavuk göğsü, Nişasta|t|
Supangle|Süt, Çikolata, Nişasta|t|
Profiterol|Un, Süt, Yumurta, Çikolata|t|
Trileçe|Süt, Un, Yumurta, Krema|t|
Tiramisu|Krema, Bisküvi, Kahve|t|
Cheesecake|Labne, Bisküvi, Krema|t|
Magnolia|Süt, Bisküvi, Muz|t|
Muzlu puding|Süt, Muz, Nişasta|t|
Çikolatalı puding|Süt, Çikolata, Nişasta|t|
Vanilyalı puding|Süt, Nişasta|t|
Meyve salatası|Elma, Muz, Portakal|t|KS
Yaz meyve salatası|Karpuz, Kavun, Şeftali|t|Y
Karpuz|Karpuz|t|Y
Kavun|Kavun|t|Y
Şeftali komposto|Şeftali|t|Y
Vişne komposto|Vişne|t|Y
Kayısı tatlısı|Kayısı, Ceviz|t|Y
Çilekli muhallebi|Çilek, Süt, Nişasta|t|IY
Çilekli bisküvili tatlı|Çilek, Süt, Bisküvi|t|IY
Ev yapımı dondurma|Süt, Krema, Nişasta|t|IY
Portakallı kek|Portakal, Un, Yumurta|t|KS
Elmalı kek|Elma, Un, Yumurta|t|KS
Havuçlu kek|Havuç, Un, Yumurta|t|KS
Muzlu kek|Muz, Un, Yumurta|t|
Limonlu kek|Limon, Un, Yumurta|t|
Cevizli kek|Ceviz, Un, Yumurta|t|KS
Kakaolu kek|Kakao, Un, Yumurta|t|
Islak kek|Kakao, Un, Süt, Yumurta|t|
Brownie|Çikolata, Un, Yumurta|t|
Tahinli kurabiye|Un, Tahin|t|
Cevizli kurabiye|Un, Ceviz, Tereyağı|t|
Şekerpare|İrmik, Un, Yumurta|t|
Lokma|Un, Yoğurt|t|KS
Baklava|Yufka, Ceviz, Tereyağı|t|
Kadayıf|Kadayıf, Ceviz, Tereyağı|t|KS
Künefe|Kadayıf, Peynir|t|KS
Ekmek kadayıfı|Ekmek, Süt, Kaymak|t|
Şambali|İrmik, Yoğurt|t|
Güllaç|Güllaç, Süt, Ceviz|t|KS
Tahinli helva|Tahin, Süt|t|KS
Fırın sütlaç|Süt, Pirinç, Yumurta|t|
Mozaik pasta|Bisküvi, Çikolata, Süt|t|
Bisküvili pasta|Bisküvi, Süt, Krema|t|

Kuzu tandır|Kuzu eti, Patates|a|KS
Kuzu incik|Kuzu incik, Patates|a|KS
Et güveç|Et, Patates, Havuç, Biber, Domates|a|
Etli kuru fasulye|Et, Kuru fasulye|a|KS
Kuru patlıcan dolması|Kuru patlıcan, Kıyma, Pirinç|a|KS
Beyti|Kıyma, Lavaş, Yoğurt|a|
İskender|Et, Ekmek, Yoğurt, Domates|a|
Kasap köfte|Kıyma, Biber, Domates|a|YS
Terbiyeli köfte|Kıyma, Pirinç, Yumurta, Limon|a|KS
Ekşili köfte|Kıyma, Pirinç, Limon|a|KS
Hasanpaşa köfte|Kıyma, Ekmek|a|
Tepsi kebabı|Kıyma, Domates, Biber, Patlıcan|a|YS
Fırın köfte patates|Kıyma, Patates, Domates|a|
Soslu köfte|Kıyma, Domates, Patates|a|
Kağıt kebabı|Et, Patates, Domates, Biber|a|
Güveçte kebap|Et, Patates, Biber|a|
Çökertme|Et, Patates, Yoğurt|a|
Alinazik|Et, Patlıcan, Yoğurt|a|YS
Yoğurtlu kebap|Et, Ekmek, Yoğurt|a|
Yaprak döner|Et, Ekmek, Yoğurt|a|
Dana rosto|Et, Patates, Havuç|a|KS
Kuzu kapama|Kuzu eti, Soğan|a|I
Kuzu haşlama|Kuzu eti, Patates|a|KS
Kuzu fırın|Kuzu eti, Patates|a|KS
Kuzu güveç|Kuzu eti, Patlıcan, Biber|a|
Sac kavurma|Et, Biber, Soğan|a|
Biftek mantar soslu|Biftek, Krema, Mantar|a|
Dana biftek|Biftek, Patates|a|
Kuzu pirzola|Kuzu pirzola, Patates|a|
Şiş köfte|Kıyma, Soğan|a|
Kuzu şiş|Kuzu eti, Biber, Domates|a|
Et şiş|Et, Biber, Domates|a|
Çöp şiş|Et, Soğan|a|
Urfa kebap|Kıyma, Biber|a|YS
Izgara tavuk|Tavuk göğsü, Biber|a|
Tavuk kanat ızgara|Tavuk kanat, Yoğurt|a|
Izgara sebze|Patlıcan, Kabak, Biber|a|YS
Izgara mantar|Mantar, Biber|a|
Tavada köfte|Kıyma, Ekmek, Yumurta|a|

Tavuk haşlama|Tavuk but, Patates, Havuç|a|KS
Tavuk güveç|Tavuk göğsü, Patates, Biber|a|
Tavuk baget fırın|Tavuk baget, Patates|a|
Kremalı tavuk|Tavuk göğsü, Krema, Mantar|a|
Mantarlı tavuk|Tavuk göğsü, Mantar|a|
Tavuk wrap|Tavuk göğsü, Lavaş, Marul|a|IYS
Tavuk tantuni|Tavuk göğsü, Lavaş, Domates|a|
Tavuk kanat fırın|Tavuk kanat, Yoğurt|a|
Tavuk pirzola|Tavuk pirzola, Patates|a|
Çıtır tavuk|Tavuk göğsü, Yumurta, Galeta unu|a|
Tavuk köfte|Tavuk göğsü, Soğan, Ekmek|a|
Limonlu tavuk|Tavuk göğsü, Limon|a|
Ballı tavuk|Tavuk but, Bal|a|
Soslu tavuk|Tavuk göğsü, Domates, Biber|a|
Tavuk kavurma|Tavuk göğsü, Soğan|a|
Tavuk döner|Tavuk göğsü, Lavaş, Yoğurt|a|
Tencerede tavuk|Tavuk but, Pirinç, Havuç|a|
Beşamel soslu tavuk|Tavuk göğsü, Süt, Un|a|
Tavuklu sebze graten|Tavuk göğsü, Süt, Kaşar, Patates|a|KS
Tavuklu tepsi|Tavuk but, Patates, Biber, Domates|a|
Tavuk burger|Tavuk göğsü, Ekmek, Marul|a|
Tavuk sandviç|Tavuk göğsü, Ekmek, Domates|a|
Tavuklu bulgur pilavı|Tavuk göğsü, Bulgur|a|
Tavuklu krema makarna|Makarna, Tavuk göğsü, Krema|a|

Kıymalı börek|Yufka, Kıyma, Yumurta|a|
Kıymalı sigara böreği|Yufka, Kıyma|a|
Sigara böreği|Yufka, Beyaz peynir|a|
Çiğ börek|Un, Kıyma|a|
Talaş böreği|Yufka, Kıyma|a|
Patatesli börek|Yufka, Patates|a|
Mantarlı börek|Yufka, Mantar|a|
Kabaklı börek|Yufka, Kabak|a|YS
Pırasalı börek|Yufka, Pırasa|a|KS
Tepsi böreği|Yufka, Beyaz peynir, Süt|a|
Ispanaklı pide|Un, Ispanak, Beyaz peynir|a|KI
Karışık pizza|Un, Kaşar, Sucuk, Mantar|a|
Sebzeli pizza|Un, Kaşar, Biber, Mantar, Domates|a|
Tavuklu pizza|Un, Tavuk göğsü, Kaşar, Mantar|a|
Kuşbaşılı pide|Un, Et|a|
Kavurmalı pide|Un, Kavurma|a|
Sucuklu pide|Un, Sucuk, Kaşar|a|
Napoliten makarna|Makarna, Domates, Zeytinyağı|a|
Alfredo makarna|Makarna, Krema, Mantar|a|
Bolonez makarna|Makarna, Kıyma, Domates|a|
Karbonara|Makarna, Yumurta, Pastırma|a|
Ispanaklı makarna|Makarna, Ispanak, Beyaz peynir|a|KI
Brokoli makarna|Makarna, Brokoli|a|KS
Kabaklı makarna|Makarna, Kabak|a|YS
Patlıcanlı makarna|Makarna, Patlıcan|a|YS
Fırında kıymalı makarna|Makarna, Kıyma, Süt, Kaşar|a|
Lazanya|Lazanya, Kıyma, Süt, Kaşar|a|
Spagetti köfte|Makarna, Kıyma, Domates|a|
Cevizli erişte|Erişte, Ceviz|a|
Kıymalı erişte|Erişte, Kıyma|a|
Peynirli erişte|Erişte, Beyaz peynir|a|
Mantarlı erişte|Erişte, Mantar|a|
Hamburger|Kıyma, Ekmek, Domates, Marul|a|
Kıymalı lavaş dürüm|Lavaş, Kıyma, Domates|a|
Falafel|Nohut, Soğan, Un|a|
Köfte ekmek|Kıyma, Ekmek, Domates|a|
Sosisli sandviç|Sosis, Ekmek|a|
Sebzeli lavaş dürüm|Lavaş, Marul, Domates, Beyaz peynir|a|IYS
Peynirli börek tepsisi|Yufka, Beyaz peynir, Yumurta|a|
Sucuklu makarna|Makarna, Sucuk, Kaşar|a|
Domates soslu erişte|Erişte, Domates|a|

Sebzeli bulgur pilavı|Bulgur, Dondurulmuş sebze|a|
Mercimekli bulgur pilavı|Bulgur, Mercimek|a|KSI
Nohutlu bulgur pilavı|Bulgur, Nohut|a|
Etli bulgur pilavı|Et, Bulgur|a|
İç pilav|Pirinç, Ciğer, Soğan|a|
Mantarlı pilav|Pirinç, Mantar|a|
Mısırlı pilav|Pirinç, Mısır|a|
Bezelyeli pilav|Pirinç, Bezelye|a|I
Havuçlu pilav|Pirinç, Havuç|a|KS
Tereyağlı pilav|Pirinç, Tereyağı|a|
Kıymalı pilav|Pirinç, Kıyma|a|
Ispanaklı pilav|Pirinç, Ispanak|a|KI
Pırasalı pilav|Pirinç, Pırasa|a|KS
Kabaklı pilav|Pirinç, Kabak|a|YS
Patlıcanlı pilav|Pirinç, Patlıcan|a|YS
Fırın pilav|Pirinç, Tavuk but|a|
Mercimek yemeği|Mercimek, Soğan, Salça|a|KSI
Yeşil mercimek yemeği|Yeşil mercimek, Soğan|a|KSI
Nohutlu ıspanak|Nohut, Ispanak|a|KI
Barbunya pilaki|Barbunya, Havuç, Patates|a|YS
Zeytinyağlı börülce|Börülce, Havuç|a|Y
Zeytinyağlı kuru fasulye|Kuru fasulye, Havuç|a|KS
Zeytinyağlı kereviz|Kereviz, Havuç, Portakal|a|KS
Zeytinyağlı patlıcan|Patlıcan, Domates|a|YS
Zeytinyağlı kabak|Kabak, Domates|a|YS
Zeytinyağlı bakla|Bakla, Havuç|a|I
Zeytinyağlı lahana|Lahana, Havuç|a|KS
Zeytinyağlı pazı|Pazı, Soğan|a|KI
Zeytinyağlı lahana sarma|Lahana, Pirinç|a|KS
Mercimekli pilav|Pirinç, Mercimek|a|KSI
Kuru fasulye pilav|Kuru fasulye, Pirinç|a|KS
Nohutlu domates yemeği|Nohut, Domates|a|

Patlıcan oturtma|Patlıcan, Kıyma, Domates, Biber|a|YS
Patlıcan söğürme|Patlıcan, Domates, Biber|a|YS
Patlıcan kızartması|Patlıcan, Yoğurt|a|YS
Patlıcan graten|Patlıcan, Süt, Kaşar|a|YS
Fırında patlıcan|Patlıcan, Domates, Kaşar|a|YS
Kabak graten|Kabak, Süt, Kaşar|a|YS
Kabak kızartması|Kabak, Yoğurt|a|YS
Kabak sote|Kabak, Biber, Domates|a|YS
Peynirli kabak|Kabak, Beyaz peynir|a|YS
Fırında sebze|Patlıcan, Kabak, Biber, Domates|a|YS
Fırında patates|Patates, Kaşar|a|
Fırında karnabahar|Karnabahar, Kaşar|a|KS
Fırında brokoli|Brokoli, Kaşar|a|KS
Brokoli graten|Brokoli, Süt, Kaşar|a|KS
Brokoli sote|Brokoli, Havuç|a|KS
Karnabahar graten|Karnabahar, Süt, Kaşar|a|KS
Sebze graten|Patates, Havuç, Kabak, Süt, Kaşar|a|
Sebzeli güveç|Patates, Havuç, Bezelye, Biber|a|
Sebze türlüsü|Patates, Patlıcan, Kabak, Biber, Domates, Taze fasulye|a|YS
Ratatuy|Patlıcan, Kabak, Domates, Biber|a|YS
Şakşuka|Patlıcan, Domates, Biber|a|YS
Soslu mantar|Mantar, Domates|a|
Mantar güveç|Mantar, Kaşar, Biber|a|
Mantar kavurma|Mantar, Soğan|a|
Ispanak kavurma|Ispanak, Yumurta|a|KI
Pazı sarma|Pazı, Kıyma, Pirinç|a|KI
Pazı kavurma|Pazı, Yumurta|a|KI
Kereviz yemeği|Kereviz, Havuç, Portakal|a|KS
Enginar dolması|Enginar, Kıyma|a|I
Taze bakla|Bakla, Yoğurt|a|I
Bezelye yemeği|Bezelye, Havuç, Patates|a|I
Kuşkonmaz yumurta|Kuşkonmaz, Yumurta|a|I
Semizotu yemeği|Semizotu, Pirinç|a|Y
Kapuska|Lahana, Kıyma, Pirinç|a|KS
Lahana kavurma|Lahana, Salça|a|KS
Kış türlüsü|Havuç, Patates, Kereviz, Pırasa, Karnabahar|a|KS
Karışık sebze kızartması|Patates, Kabak, Patlıcan, Yoğurt|a|YS
Soğan dolması|Soğan, Kıyma, Pirinç|a|KS
Patates mücveri|Patates, Yumurta, Un|a|
Havuç mücveri|Havuç, Yumurta, Un|a|KS
Ispanak mücveri|Ispanak, Yumurta, Un|a|KI
Mısır mücveri|Mısır, Yumurta, Un|a|YS
Brokoli köftesi|Brokoli, Yumurta, Un|a|KS
Patates köftesi|Patates, Yumurta, Beyaz peynir|a|
Nohut köftesi|Nohut, Soğan, Un|a|
Sebze köftesi|Kabak, Havuç, Yumurta, Un|a|
Peynirli patates|Patates, Kaşar|a|
Kıymalı patates püresi|Patates, Kıyma, Süt|a|
Patates püresi ve köfte|Patates, Kıyma, Süt|a|

Fırında levrek|Levrek, Limon|a|
Çipura fırın|Çipura, Limon|a|
Somon ızgara|Somon, Limon|a|
Fırında somon|Somon, Limon, Patates|a|
Hamsi pilavı|Hamsi, Pirinç|a|KS
Hamsi buğulama|Hamsi, Domates|a|KS
İstavrit tava|İstavrit, Mısır unu|a|YS
Sardalya tava|Sardalya, Limon|a|Y
Tekir tava|Tekir, Un|a|
Mezgit tava|Mezgit, Un|a|KS
Kalkan tava|Kalkan, Un|a|I
Alabalık fırın|Alabalık, Limon|a|
Alabalık ızgara|Alabalık, Limon|a|
Levrek buğulama|Levrek, Limon, Domates|a|
Balık güveç|Balık, Domates, Biber|a|
Balık köftesi|Balık, Patates, Yumurta|a|
Ton balıklı börek|Yufka, Ton balığı, Kaşar|a|
Ton balıklı patates|Patates, Ton balığı|a|
Ton balıklı pilav|Pirinç, Ton balığı, Mısır|a|
Karides güveç|Karides, Kaşar, Domates|a|
Kalamar tava|Kalamar, Un|a|
Balık kroket|Balık, Patates, Yumurta|a|

Patlıcan dolması|Patlıcan, Kıyma, Pirinç|a|YS
Mantar dolması|Mantar, Kaşar|a|
Etli domates dolması|Domates, Kıyma, Pirinç|a|YS
Elma dolması|Elma, Kıyma, Pirinç|a|KS
Ayva dolması|Ayva, Kıyma|a|KS
Patates dolması|Patates, Kıyma|a|
Zeytinyağlı kabak dolması|Kabak, Pirinç, Domates|a|YS
Kabak çiçeği dolması|Kabak çiçeği, Pirinç|a|Y

Çoban salata tabağı|Domates, Salatalık, Biber|y|IYS
Cacık|Yoğurt, Salatalık|y|IY
Ezme|Domates, Biber, Soğan|y|YS
Közlenmiş biber|Biber, Sarımsak|y|YS
Yoğurtlu havuç|Havuç, Yoğurt|y|KS
Turşu tabağı|Turşu|y|KS
`;

// Aile tarifleri: "<on ek> <sebze>" seklinde uretilir (etli, kiymali, tavuklu).
const FAMILIES = [
  ['Etli', 'Et', [['Ispanak', 'KI'], ['Pırasa', 'KS'], ['Karnabahar', 'KS'], ['Lahana', 'KS'], ['Kereviz', 'KS'], ['Bezelye', 'I'], ['Taze fasulye', 'YS'], ['Kabak', 'YS'], ['Bamya', 'Y'], ['Enginar', 'I'], ['Semizotu', 'Y'], ['Pazı', 'KI'], ['Barbunya', 'YS'], ['Patates', ''], ['Mantar', ''], ['Bakla', 'I'], ['Kuşkonmaz', 'I']]],
  ['Kıymalı', 'Kıyma', [['Ispanak', 'KI'], ['Kabak', 'YS'], ['Karnabahar', 'KS'], ['Bezelye', 'I'], ['Lahana', 'KS'], ['Pırasa', 'KS'], ['Taze fasulye', 'YS'], ['Bamya', 'Y'], ['Mantar', ''], ['Brokoli', 'KS'], ['Pazı', 'KI'], ['Barbunya', 'YS'], ['Biber', 'YS']]],
  ['Tavuklu', 'Tavuk göğsü', [['Nohut', ''], ['Kabak', 'YS'], ['Karnabahar', 'KS'], ['Ispanak', 'KI'], ['Bezelye', 'I'], ['Bamya', 'Y'], ['Patlıcan', 'YS'], ['Taze fasulye', 'YS'], ['Lahana', 'KS'], ['Pırasa', 'KS'], ['Brokoli', 'KS'], ['Enginar', 'I'], ['Patates', '']]]
];

const KIND = { k: 'kahvalti', c: 'corba', a: 'ana', t: 'tatli', y: 'yan' };

export const MORE = RAW_MORE.trim().split('\n').filter((l) => l.trim()).map((l) => {
  const [title, ing, kind, season] = l.split('|');
  return { title: title.trim(), kind: KIND[kind.trim()], season: (season || '').trim(), ing: ing.split(',').map((s) => s.trim()).filter(Boolean) };
});

export const FAMILY_RECIPES = FAMILIES.flatMap(([pre, prot, list]) => list.map(([veg, season]) => ({
  title: pre + ' ' + veg.toLocaleLowerCase('tr-TR'), kind: 'ana', season, ing: [prot, veg]
})));
