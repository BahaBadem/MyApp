// Curated recommendations. Category activities are editorial suggestions,
// supported by the linked venue/municipal descriptions, not live availability.
export type Bilingual = { tr: string; en: string };
const l = (tr: string, en: string): Bilingual => ({ tr, en });
export const researchDate = "2026-12-03";
export type ContentSource = { title: string; url: string };
export const contentSources: Record<string, ContentSource> = {
  moda: {
    title: "Kadıköy Belediyesi · Moda İskelesi ve sahili",
    url: "https://www.kadikoy.bel.tr/tr/haber-detay/30-agustos-zafer-bayrami-kadikoyde-cosku-ile-kutlandi-5312",
  },
  yogurtcu: {
    title: "Kadıköy Belediyesi · Yoğurtçu Parkı",
    url: "https://www.kadikoy.bel.tr/tr/haber-detay/yogurtcu-parki-yenilenen-haliyle-hizmete-acildi-5649",
  },
  ozgurluk: {
    title: "Kadıköy Belediyesi · Özgürlük Parkı",
    url: "https://buzzfest.kadikoy.bel.tr/Genel/TesisBilgi/ozgurluk-parki-spor-merkez",
  },
  cycling: {
    title: "İBB · İstanbul’un En Güzel Bisiklet Rotaları (2022)",
    url: "https://istanbulseninhaber.ibb.istanbul/haber-detay/istanbulun-en-guzel-bisiklet-rotalari",
  },
  cycleMap: {
    title: "İBB · İstanbul Bisiklet Haritası",
    url: "https://bisiklet.ibb.istanbul/haritalar/istanbul-bisiklet-haritasi",
  },
  manco: {
    title: "Kadıköy Belediyesi · Barış Manço Evi",
    url: "https://barismanco.kadikoy.bel.tr/iletisim",
  },
  gazhane: {
    title: "Müze Gazhane · Mekânlar",
    url: "https://muzegazhane.istanbul/mekanlar/",
  },
  toy: {
    title: "İstanbul Oyuncak Müzesi · Ziyaret ve iletişim",
    url: "https://istanbuloyuncakmuzesi.com/pages/iletisim",
  },
  kadikoyMuseums: {
    title: "Kadıköy Belediyesi · Kütüphane ve Müze Müdürlüğü",
    url: "https://www.kadikoy.bel.tr/tr/kutuphane-ve-muze-mudurlugu",
  },
  uskudar: {
    title: "Üsküdar Belediyesi · Turizm Rehberi",
    url: "https://www.uskudar.bel.tr/userfiles/files/Turzm_Rehberi.pdf",
  },
  coasts: {
    title: "İBB · İstanbul’un Kıyıları Yenileniyor (2026)",
    url: "https://istanbulseninhaber.ibb.istanbul/haber-detay/istanbulun-kiyilari-yenileniyor",
  },
  ortakoy: {
    title: "Beşiktaş Belediyesi · Ortaköy kıyısı ve Büyük Mecidiye Camii",
    url: "https://besiktas.bel.tr/merkezler/zabita-karakollari/ortakoy-zabita-karakol-amirligi/",
  },
  nakkastepe: {
    title: "Üsküdar Belediyesi · Nakkaştepe Millet Bahçesi",
    url: "https://www.uskudar.bel.tr/tr/main/pages/nakkastepe-millet-bahcesi/476",
  },
  beylerbeyi: {
    title: "Millî Saraylar · Beylerbeyi Sarayı",
    url: "https://www.millisaraylar.gov.tr/Lokasyon/4/Beylerbeyi-Sarayi",
  },
  islam: {
    title: "Millî Saraylar · İslam Medeniyetleri Müzesi",
    url: "https://www.millisaraylar.gov.tr/Lokasyon/13/Islam-Medeniyetleri-Muzesi",
  },
  fishing: {
    title: "İBB · İstanbul’da Balık Tutulacak Yerler (2025)",
    url: "https://istanbulseninhaber.ibb.istanbul/haber-detay/istanbulda-balik-tutulacak-yerle",
  },
  fishingInspection: {
    title: "İl Tarım ve Orman Müdürlüğü · Galata ve Unkapanı denetimi (2026)",
    url: "https://istanbul.tarimorman.gov.tr/Haber/3125/",
  },
  fishingRules: {
    title: "Resmî Gazete · 6/2 Amatör Avcılık Tebliği",
    url: "https://www.resmigazete.gov.tr/eskiler/2024/08/20240811-4.htm",
  },
  fishingUpdate: {
    title: "Tarım ve Orman Bakanlığı · 2026/26 değişikliği",
    url: "https://rize.tarimorman.gov.tr/Lists/Duyuru/Attachments/361/20260916-5.pdf",
  },
  cityParks: {
    title: "İstanbul İl Millî Eğitim Müdürlüğü · Gülhane ve Yıldız parkları",
    url: "https://istanbul.meb.gov.tr/dergi/Kesfet_Istanbul_Okul_Oncesi_Dergisi_Korular_ve_Parklar/files/basic-html/page26.html",
  },
  navy: {
    title: "Kültür ve Turizm Bakanlığı · İstanbul Deniz Müzesi",
    url: "https://turkishmuseums.kprod.kultur.gov.tr/museum/detail/22321-istanbul-deniz-muzesi/22321/1",
  },
  dolmabahce: {
    title: "Millî Saraylar · Dolmabahçe Sarayı",
    url: "https://www.millisaraylar.gov.tr/Lokasyon/3/Dolmabahce-Sarayi",
  },
  ihlamur: {
    title: "Millî Saraylar · Ihlamur Kasrı",
    url: "https://www.millisaraylar.gov.tr/Lokasyon/7/Ihlamur-Kasri",
  },
  yildiz: {
    title: "Millî Saraylar · Yıldız Sarayı",
    url: "https://www.millisaraylar.gov.tr/Lokasyon/5/Yildiz-Sarayi",
  },
  painting: {
    title: "Millî Saraylar · Resim Müzesi",
    url: "https://www.millisaraylar.gov.tr/Lokasyon/11/Resim-Muzesi",
  },
  tarabya: {
    title: "Sarıyer Belediyesi · Sarıyer Yaşam Rehberi (2021)",
    url: "https://sariyer.bel.tr/ckuploads/ckfiles/Sariyer%20Yasam%20Rehberi%202021.pdf",
  },
  suleymaniye: {
    title: "Kültür Portalı · Süleymaniye Camii",
    url: "https://www.kulturportali.gov.tr/turkiye/istanbul/gezilecekyer/suleymaniye-camii",
  },
  balat: {
    title: "Fatih Belediyesi · Balat Sahil",
    url: "https://www.fatih.bel.tr/tr/main/fotograflarlafatih/balat-sahil/10",
  },
  archeology: {
    title: "Kültür ve Turizm Bakanlığı · İstanbul Arkeoloji Müzeleri",
    url: "https://muze.gov.tr/muze-detay?DistId=IAR&SectionId=IAR01",
  },
  yenikapi: {
    title: "Fatih Belediyesi · Yenikapı sahilinde bisiklet turu",
    url: "https://www.fatih.bel.tr/tr/main/news/fatih-belediyesinin-bisiklet-turlari-kocamust/7755",
  },
  topkapi: {
    title: "Millî Saraylar · Topkapı Sarayı",
    url: "https://www.millisaraylar.gov.tr/Lokasyon/2/Topkapi-Sarayi",
  },
  historic: {
    title: "Kültür Portalı · İstanbul’un Tarihi Alanları",
    url: "https://www.kulturportali.gov.tr/portal/istanbuluntarihialanlari-1",
  },
  galata: {
    title: "Kültür ve Turizm Bakanlığı · Galata Kulesi",
    url: "https://turkishmuseums.kprod.kultur.gov.tr/museum/detail/22341-istanbul-galata-kulesi/22341/1",
  },
  modern: {
    title: "İstanbul Modern · Müze ziyareti",
    url: "https://www.istanbulmodern.org/ziyaret/muze",
  },
  pera: {
    title: "Pera Müzesi · Ziyaret",
    url: "https://www.peramuzesi.org.tr/ziyaret",
  },
  koc: {
    title: "Rahmi M. Koç Müzesi · İstanbul ziyaret planı",
    url: "https://www.rmk-museum.org.tr/istanbul/ziyaret-plani/iletisim",
  },
  aynalikavak: {
    title: "Millî Saraylar · Aynalıkavak Kasrı",
    url: "https://www.millisaraylar.gov.tr/Lokasyon/9/Aynalikavak-Kasri",
  },
  emirgan: {
    title: "İBB Ulaşım Yönetim Merkezi · Doğa / Emirgan Korusu",
    url: "https://cdn-uym.ibb.gov.tr/uym2021/kesfet/doga",
  },
  belgrad: {
    title: "DKMP · Neşetsuyu Tabiat Parkı",
    url: "https://ekotaban.tarimorman.gov.tr/alan/403",
  },
  rumeli: {
    title: "Kültür ve Turizm Bakanlığı · Rumeli Hisarı",
    url: "https://muze.gov.tr/muze-detay?distId=MRK&sectionId=HIS01",
  },
  sabanci: {
    title: "Sakıp Sabancı Müzesi · Atlı Köşk",
    url: "https://www.sakipsabancimuzesi.org/sayfa/atli-kosk-acildi",
  },
  arboretum: {
    title: "Millî Eğitim Bakanlığı · Atatürk Arboretumu",
    url: "https://okuldisiogrenme.eba.gov.tr/mekan-detay/ataturk-arboretumu-2712",
  },
  ibbMuseums: {
    title: "İBB · Müze ziyaret bilgileri / Aşiyan ve Anadolu Hisarı",
    url: "https://ataturkkitapligi.ibb.gov.tr/tr/Kitaplik/Kullanici-Hizmetleri/Kutuphane-Calisma-Saatleri/20",
  },
  mihrabat: {
    title: "DKMP · Mihrabat Tabiat Parkı",
    url: "https://ekotaban.tarimorman.gov.tr/alan/402",
  },
  hidiv: {
    title: "Beykoz Belediyesi · Hıdiv Kasrı",
    url: "https://www.beykoz.bel.tr/tarihi-yerler/hidiv-kasri",
  },
  anadoluhisari: {
    title: "Millî Eğitim Bakanlığı · Anadolu Hisarı",
    url: "https://okuldisiogrenme.eba.gov.tr/mekan-detay/anadolu-hisari-8565",
  },
  beykozParks: {
    title: "Beykoz Belediyesi · Parklar / Çubuklu İskele Parkı",
    url: "https://www.beykoz.bel.tr/tesislerimiz/parklar",
  },
  polonez: {
    title: "DKMP · Polonezköy Tabiat Parkı",
    url: "https://ekotaban.tarimorman.gov.tr/alan/384",
  },
  glass: {
    title: "Millî Saraylar · Beykoz Cam ve Billur Müzesi",
    url: "https://www.millisaraylar.gov.tr/Lokasyon/12/Beykoz-Cam-ve-Billur-Muzesi",
  },
  kucuksu: {
    title: "Millî Saraylar · Küçüksu Kasrı",
    url: "https://www.millisaraylar.gov.tr/Lokasyon/6/Kucuksu-Kasri",
  },
  islandMaps: {
    title: "Adalar Belediyesi · Ada haritaları",
    url: "https://adalar.bel.tr/haritalar/",
  },
  dilburnu: {
    title: "DKMP · Dilburnu Tabiat Parkı",
    url: "https://ekotaban.tarimorman.gov.tr/alan/391",
  },
  degirmen: {
    title: "DKMP · Değirmenburnu Tabiat Parkı",
    url: "https://ekotaban.tarimorman.gov.tr/alan/390",
  },
  islandsMuseum: {
    title: "Adalar Müzesi · Ziyaret ve iletişim",
    url: "https://adalarmuzesi.org/cms/iletisim/ziyaret-ve-iletisim-bilgileri/",
  },
  saitfaik: {
    title: "Darüşşafaka · Sait Faik Abasıyanık Müzesi",
    url: "https://saitfaikmuzesi.org/",
  },
  islandMuseums: {
    title: "Adalar Kaymakamlığı · İlçemizde bulunan müzeler",
    url: "https://adalar.gov.tr/adalar-ilcemizde-bulunan-muzelerimiz",
  },
};

const notes = {
  museum: l(
    "Güncel bilet, kapalı gün ve sergi bilgilerini ziyaret öncesi resmî sayfadan kontrol et. İç mekân fotoğrafı için müze kuralları geçerlidir.",
    "Check the official page for tickets, closure days and exhibitions before visiting. Indoor photography follows the museum’s rules.",
  ),
  garden: l(
    "Bahçe ve yapı içi ziyareti farklı bilet veya erişim koşullarına bağlı olabilir. Park önerisi piknik ya da mangal izni anlamına gelmez.",
    "Gardens and interiors may have different ticket or access conditions. A park recommendation does not imply permission for picnics or barbecues.",
  ),
  urban: l(
    "Burası kent içi bir yeşil alan; orman trekking parkuru değildir. Parkta dinlenme önerisi, mangal veya her alanda piknik izni anlamına gelmez.",
    "This is an urban green space, not a forest trekking trail. Resting in the park does not imply permission for barbecues or picnics everywhere.",
  ),
  forest: l(
    "İşaretli yürüyüş yollarını kullan. Mevsimsel orman giriş kısıtlamalarını ve parkın güncel kullanım koşullarını kontrol et; ateş yakma.",
    "Use marked walking paths. Check seasonal forest access restrictions and current park conditions; do not light fires.",
  ),
  coast: l(
    "Yalnızca halka açık kıyı ve yaya alanlarını kullan; iskele trafiği ve geçici kıyı çalışmalarına ait işaretleri takip et.",
    "Use public waterfront and pedestrian areas; follow signs around ferry operations and temporary coastal works.",
  ),
  bike: l(
    "Bisiklet önerisi kesintisiz, araçlardan ayrılmış şerit garantisi vermez. İBB haritasında mevcut yolları kontrol et; planlanan yolları açık kabul etme. Kask kullan, yayalara öncelik ver.",
    "A cycling suggestion does not guarantee a continuous segregated lane. Check existing paths on the İBB map; planned paths may not be open. Wear a helmet and give pedestrians priority.",
  ),
  fishing: l(
    "Bu kayıt bir balıkçılık bölgesidir; kesin atış noktası veya av izni değildir. Güncel 6/2 Tebliği ve değişikliklerini, yerel yasakları ve kıyı erişimini kontrol et. İskelelerden, tekne trafiğinden ve yayalardan uzak, izinli alanları seç.",
    "This identifies a fishing area, not an exact casting spot or fishing permit. Check the current 6/2 rules, amendments, local restrictions and shore access. Choose permitted areas away from piers, boats and pedestrians.",
  ),
  mosque: l(
    "İbadet saatlerini ve ziyaret kurallarını gözet; ibadet eden kişileri izin almadan fotoğraflama.",
    "Respect worship times and visitor rules; ask permission before photographing people at prayer.",
  ),
  arboretum: l(
    "Burası bitki koleksiyonlarının korunduğu bir araştırma alanı; piknik önerisi değildir. Giriş ve çekim kurallarını OGM’den kontrol et.",
    "This is a research site protecting plant collections, not a picnic recommendation. Check OGM admission and photography rules.",
  ),
  archeology: l(
    "Resmî sayfa bazı salonların kapalı olduğunu bildiriyor. Tüm kompleksin gezilebileceğini varsayma; açık bölümleri ve güncel bileti kontrol et.",
    "The official page reports closures in some galleries. Do not assume the entire complex is accessible; check open sections and current tickets.",
  ),
  galata: l(
    "Resmî müze sayfasına göre 18 yaş altı ziyaretçiler yasal sorumlularıyla girebilir. Bilet, teras erişimi ve ziyaret koşullarını kontrol et.",
    "The official museum page requires visitors under 18 to be accompanied by their legal guardian. Check tickets, terrace access and visitor conditions.",
  ),
};
type Pair = [string, string];
export type ResearchedPlace = {
  id: string;
  districtId: string;
  name: string;
  latitude: number;
  longitude: number;
  description: Bilingual;
  categoryIds: string[];
  activities: Record<string, Bilingual>;
  note: Bilingual;
  sourceIds: string[];
  checkedAt: string;
  coordinateAccuracy: "approximate";
};
function p(
  id: string,
  districtId: string,
  name: string,
  latitude: number,
  longitude: number,
  description: Pair,
  sourceIds: string[],
  activities: Record<string, Pair>,
  note: keyof typeof notes = "coast",
): ResearchedPlace {
  return {
    id,
    districtId,
    name,
    latitude,
    longitude,
    description: l(...description),
    sourceIds,
    categoryIds: Object.keys(activities),
    activities: Object.fromEntries(
      Object.entries(activities).map(([key, value]) => [key, l(...value)]),
    ),
    note: notes[note],
    checkedAt: researchDate,
    coordinateAccuracy: "approximate",
  };
}

export const researchedPlaces: ResearchedPlace[] = [
  // Kadıköy
  p(
    "moda",
    "kadikoy",
    "Moda Sahili",
    40.978,
    29.0253,
    [
      "Moda İskelesi çevresinde deniz havası ve Marmara manzarasıyla kısa bir mola.",
      "A seaside pause around Moda Pier with views over the Marmara Sea.",
    ],
    ["moda"],
    {
      coast: [
        "Moda İskelesi çevresindeki kıyı yolunda yürü.",
        "Walk along the waterfront around Moda Pier.",
      ],
      views: [
        "Kıyıdaki oturma alanlarından Marmara’yı izle.",
        "Watch the Marmara Sea from waterfront seating areas.",
      ],
      photography: [
        "İskeleyi ve deniz siluetini kıyıdan kadraja al.",
        "Frame the pier and the sea skyline from the shore.",
      ],
    },
  ),
  p(
    "yogurtcu",
    "kadikoy",
    "Yoğurtçu Parkı",
    40.9846,
    29.0315,
    [
      "Kurbağalıdere yanındaki parkta kent içinde hareket ve yeşil alan molası.",
      "An active break in an urban park beside Kurbağalıdere.",
    ],
    ["yogurtcu"],
    {
      cycling: [
        "Parkın bisiklet parkurunda kısa bir sürüş yap.",
        "Take a short ride on the park’s cycling track.",
      ],
      hiking: [
        "Ağaçlar arasında kent parkı yürüyüşü yap.",
        "Take an urban nature walk among the trees.",
      ],
      picnic: [
        "Yürüyüş sonrası parkta oturup dinlen.",
        "Rest in the park after your walk.",
      ],
    },
    "urban",
  ),
  p(
    "caddebostan",
    "kadikoy",
    "Caddebostan Sahili",
    40.962,
    29.0603,
    [
      "Marmara kıyısında bisiklet ve yürüyüşü bir araya getiren sahil alanı.",
      "A Marmara waterfront combining cycling and coastal walking.",
    ],
    ["cycling", "cycleMap"],
    {
      cycling: [
        "Mevcut sahil bisiklet yolunda kendi tempona göre sür.",
        "Ride at your own pace on the existing coastal cycle path.",
      ],
      coast: [
        "Yaya bölümünden sahil boyunca yürü.",
        "Follow the pedestrian section along the coast.",
      ],
      views: [
        "Denize bakan açık alanlarda manzara molası ver.",
        "Pause in an open waterfront area for the sea view.",
      ],
    },
    "bike",
  ),
  p(
    "barismanco",
    "kadikoy",
    "Barış Manço Evi",
    40.9788,
    29.0235,
    [
      "Moda’daki müze evde Barış Manço’nun yaşamına ve müziğine yaklaş.",
      "Explore Barış Manço’s life and music in his former home in Moda.",
    ],
    ["manco"],
    {
      museums: [
        "Sanatçının eşyalarını ve müzik yaşamının izlerini incele.",
        "Explore the artist’s belongings and musical legacy.",
      ],
      historic: [
        "Bir sanatçının yaşadığı ev üzerinden Moda’nın kültür belleğini keşfet.",
        "Discover Moda’s cultural memory through an artist’s home.",
      ],
    },
    "museum",
  ),
  p(
    "ozgurluk",
    "kadikoy",
    "Özgürlük Parkı",
    40.9789,
    29.0586,
    [
      "Selamiçeşme’de yürüyüş ve bisiklet parkurları olan geniş kent parkı.",
      "A spacious urban park in Selamiçeşme with walking and cycling tracks.",
    ],
    ["ozgurluk"],
    {
      cycling: [
        "Parkın bisiklet parkurunda tur at.",
        "Ride laps on the park’s cycling track.",
      ],
      hiking: [
        "Yürüyüş parkurunda ağaçlar arasında dolaş.",
        "Follow the walking track through the trees.",
      ],
      picnic: [
        "Yeşil alanlarda sakin bir park molası ver.",
        "Take a quiet break in the green spaces.",
      ],
    },
    "urban",
  ),
  p(
    "gazhane",
    "kadikoy",
    "Müze Gazhane",
    40.9923,
    29.0421,
    [
      "Hasanpaşa’nın endüstri mirasında iklim, bilim ve sanatla tanış.",
      "Explore climate, science and art at Hasanpaşa’s industrial heritage site.",
    ],
    ["gazhane"],
    {
      museums: [
        "İklim ve karikatür müzelerinin açık bölümlerini gez.",
        "Visit the open sections of the climate and cartoon museums.",
      ],
      historic: [
        "Eski gazhane yapılarının kültür alanına dönüşümünü incele.",
        "Observe how the former gasworks became a cultural space.",
      ],
      photography: [
        "Avluda endüstriyel yapıların dış cephelerini fotoğrafla.",
        "Photograph the industrial exteriors from the courtyard.",
      ],
    },
    "museum",
  ),
  p(
    "oyuncak",
    "kadikoy",
    "İstanbul Oyuncak Müzesi",
    40.9762,
    29.0701,
    [
      "Göztepe’de farklı dönemlerin oyuncaklarını bir köşk içinde keşfet.",
      "Discover toys from different eras inside a mansion in Göztepe.",
    ],
    ["toy"],
    {
      museums: [
        "Tematik odalarda oyuncakların değişimini karşılaştır.",
        "Compare toys across the museum’s themed rooms.",
      ],
      photography: [
        "Müzenin izin verdiği alanlarda flaşsız çekim yap.",
        "Take non-flash photographs where the museum permits.",
      ],
    },
    "museum",
  ),
  p(
    "halduntaner",
    "kadikoy",
    "Haldun Taner Müze Evi",
    40.9712,
    29.0379,
    [
      "Fenerbahçe’de Haldun Taner’in edebiyat dünyasını tanıtan müze ev.",
      "A museum house in Fenerbahçe introducing Haldun Taner’s literary world.",
    ],
    ["kadikoyMuseums"],
    {
      museums: [
        "Yazarın yaşamını ve eserlerini anlatan müze evi ziyaret et.",
        "Visit the museum house dedicated to the writer’s life and work.",
      ],
      historic: [
        "Kadıköy’ün edebiyat belleğine bir durak ayır.",
        "Make time for Kadıköy’s literary heritage.",
      ],
    },
    "museum",
  ),
  // Üsküdar
  p(
    "salacak",
    "uskudar",
    "Salacak Sahili",
    41.0136,
    29.0104,
    [
      "Kız Kulesi’ni karşı kıyıdan izleyebileceğin Üsküdar sahili.",
      "Üsküdar’s waterfront facing the Maiden’s Tower.",
    ],
    ["coasts", "uskudar"],
    {
      coast: [
        "Halka açık sahil yürüyüş alanını takip et.",
        "Follow the public waterfront promenade.",
      ],
      views: [
        "Kız Kulesi ve tarihî yarımada siluetini izle.",
        "Enjoy views of the Maiden’s Tower and historic peninsula.",
      ],
      photography: [
        "Kız Kulesi’ni kıyıdan fotoğrafla.",
        "Photograph the Maiden’s Tower from the shore.",
      ],
    },
  ),
  p(
    "fethipasa",
    "uskudar",
    "Fethi Paşa Korusu",
    41.0321,
    29.0276,
    [
      "Kuzguncuk sırtlarında ağaçlık yollar ve Boğaz’a açılan manzaralar.",
      "Wooded paths and Bosphorus views on the slopes above Kuzguncuk.",
    ],
    ["uskudar"],
    {
      hiking: [
        "Korunun yürüyüş yollarında yokuşlu bir doğa molası ver.",
        "Explore the grove’s sloping walking paths.",
      ],
      views: [
        "Açık seyir noktalarından Boğaz’a bak.",
        "Look over the Bosphorus from open viewpoints.",
      ],
      picnic: [
        "Koruda kısa bir dinlenme molası planla.",
        "Plan a short rest in the grove.",
      ],
    },
    "garden",
  ),
  p(
    "kuzguncuk",
    "uskudar",
    "Kuzguncuk",
    41.0375,
    29.0304,
    [
      "Mahalle sokaklarıyla kıyıyı birleştiren kısa bir kent keşfi.",
      "A neighbourhood visit combining local streets and the waterfront.",
    ],
    ["uskudar", "coasts"],
    {
      historic: [
        "İcadiye Caddesi çevresindeki mahalle dokusunu keşfet.",
        "Explore the neighbourhood around İcadiye Street.",
      ],
      photography: [
        "Sokak cephelerini, özel yaşamı gözeterek fotoğrafla.",
        "Photograph street façades while respecting residents’ privacy.",
      ],
      coast: [
        "Mahalle gezisinin ardından kıyıda yürü.",
        "Continue your neighbourhood visit with a waterfront walk.",
      ],
    },
  ),
  p(
    "beylerbeyi",
    "uskudar",
    "Beylerbeyi Sarayı",
    41.0424,
    29.0401,
    [
      "Boğaz kıyısındaki sarayda tarihî iç mekânlar ve bahçe ziyareti.",
      "Historic interiors and gardens at a palace beside the Bosphorus.",
    ],
    ["beylerbeyi"],
    {
      historic: [
        "Sarayın ziyarete açık bölümlerinde mimariyi incele.",
        "Explore the architecture in the palace’s open sections.",
      ],
      museums: [
        "Sarayın sergilenen tefrişatını ve yaşam alanlarını gör.",
        "Discover the palace’s displayed furnishings and living spaces.",
      ],
      views: [
        "Ziyarete açık bahçe alanından Boğaz’ı izle.",
        "Enjoy the Bosphorus from the accessible garden area.",
      ],
    },
    "garden",
  ),
  p(
    "nakkastepe",
    "uskudar",
    "Nakkaştepe Millet Bahçesi",
    41.038,
    29.0443,
    [
      "Boğaz manzaralı teraslar, yürüyüş yolları ve ayrılmış piknik alanları.",
      "Bosphorus terraces, walking paths and designated picnic areas.",
    ],
    ["nakkastepe"],
    {
      hiking: [
        "Bahçenin yürüyüş yollarında yeşil alan turu yap.",
        "Follow the garden’s paths for a green-space walk.",
      ],
      views: [
        "Seyir teraslarında Boğaz manzarasına zaman ayır.",
        "Spend time at the Bosphorus viewing terraces.",
      ],
      photography: [
        "Köprü ve Boğaz’ı terastan kadraja al.",
        "Frame the bridge and Bosphorus from a terrace.",
      ],
      picnic: [
        "Yalnızca ayrılmış piknik alanlarında mola ver.",
        "Take a break in the designated picnic areas.",
      ],
    },
    "garden",
  ),
  p(
    "buyukcamlica",
    "uskudar",
    "Büyük Çamlıca Tepesi",
    41.0274,
    29.0688,
    [
      "Şehri yüksekten görmek ve koru çevresinde dolaşmak için seyir durağı.",
      "A hilltop stop for city views and a walk around the grove.",
    ],
    ["uskudar"],
    {
      views: [
        "Açık havada İstanbul panoramasını izle.",
        "Enjoy Istanbul’s panorama in clear weather.",
      ],
      photography: [
        "Seyir alanından geniş şehir kadrajları dene.",
        "Try wide city compositions from the viewing area.",
      ],
      hiking: [
        "Korunun yaya yollarında kısa bir yürüyüş yap.",
        "Take a short walk on the grove’s pedestrian paths.",
      ],
      picnic: [
        "Koru içinde park molası ver.",
        "Pause for a rest in the grove.",
      ],
    },
    "garden",
  ),
  p(
    "kuleli",
    "uskudar",
    "Kuleli Kıyısı",
    41.0585,
    29.0521,
    [
      "İBB rehberinde adı geçen kıyı balıkçılığı bölgelerinden biri.",
      "A shore-fishing area mentioned in İBB’s city guide.",
    ],
    ["fishing", "fishingRules", "fishingUpdate"],
    {
      fishing: [
        "Erişime açık ve izinli kıyı bölümünde olta için uygunluğu yerinde kontrol et.",
        "Check shore access and local permission before choosing a casting area.",
      ],
      views: [
        "Halka açık kıyıdan Boğaz’ı izle.",
        "Watch the Bosphorus from the public waterfront.",
      ],
    },
    "fishing",
  ),
  p(
    "islammuzesi",
    "uskudar",
    "İslam Medeniyetleri Müzesi",
    41.0357,
    29.0703,
    [
      "Büyük Çamlıca Camii yerleşkesindeki sanat ve kültür koleksiyonları.",
      "Art and cultural collections at the Büyük Çamlıca Mosque complex.",
    ],
    ["islam"],
    {
      museums: [
        "İslam medeniyetlerinin sanat ve kültür eserlerini incele.",
        "Explore works of art and cultural objects from Islamic civilisations.",
      ],
    },
    "museum",
  ),
  // Beşiktaş
  p(
    "ortakoy",
    "besiktas",
    "Ortaköy Meydanı",
    41.0473,
    29.0269,
    [
      "Cami, köprü ve Boğaz’ın aynı manzarada buluştuğu kıyı meydanı.",
      "A waterfront square bringing together the mosque, bridge and Bosphorus.",
    ],
    ["coasts", "ortakoy"],
    {
      views: [
        "Meydandan köprü ve Boğaz manzarasını izle.",
        "Watch the bridge and Bosphorus from the square.",
      ],
      photography: [
        "Ortaköy Camii’nin dış cephesini kıyıdan fotoğrafla.",
        "Photograph Ortaköy Mosque’s exterior from the waterfront.",
      ],
      coast: [
        "Meydanın halka açık kıyı bölümünde gez.",
        "Explore the square’s public waterfront area.",
      ],
    },
  ),
  p(
    "yildiz",
    "besiktas",
    "Yıldız Parkı",
    41.0491,
    29.0156,
    [
      "Ağaçlık yollar ve tarihî köşklerin çevresinde kentten kısa bir uzaklaşma.",
      "An urban green escape around wooded paths and historic pavilions.",
    ],
    ["cityParks"],
    {
      hiking: [
        "Parkın yaya yollarında yeşil alan yürüyüşü yap.",
        "Take a green-space walk along the park’s paths.",
      ],
      picnic: [
        "Parkın uygun dinlenme alanlarında mola ver.",
        "Rest in the park’s suitable recreation areas.",
      ],
      photography: [
        "Göletleri ve ağaçlı yolları fotoğrafla.",
        "Photograph the ponds and tree-lined paths.",
      ],
    },
    "garden",
  ),
  p(
    "deniz",
    "besiktas",
    "İstanbul Deniz Müzesi",
    41.0415,
    29.0046,
    [
      "Beşiktaş’ta denizcilik tarihini ve tarihî kayıkları keşfet.",
      "Discover maritime history and historic boats in Beşiktaş.",
    ],
    ["navy"],
    {
      museums: [
        "Saltanat kayıkları ve denizcilik koleksiyonlarına zaman ayır.",
        "Spend time with the imperial boats and maritime collections.",
      ],
      historic: [
        "Denizcilik tarihini sergilenen nesneler üzerinden incele.",
        "Explore maritime history through the displayed objects.",
      ],
    },
    "museum",
  ),
  p(
    "bebek",
    "besiktas",
    "Bebek Sahili",
    41.0763,
    29.0431,
    [
      "Boğaz kıyısında yürüyüş, manzara ve koşullara bağlı olta seçeneği.",
      "A Bosphorus waterfront for walking, views and conditional shore fishing.",
    ],
    ["cycling", "cycleMap", "fishing", "fishingRules", "fishingUpdate"],
    {
      cycling: [
        "İBB haritasındaki mevcut bağlantıları kontrol ederek kısa kıyı sürüşü planla.",
        "Plan a short waterfront ride after checking existing connections on İBB’s map.",
      ],
      coast: [
        "Bebek’in halka açık sahil bölümünde yürü.",
        "Walk along Bebek’s public waterfront.",
      ],
      views: [
        "Koy ve Boğaz manzarasına mola ver.",
        "Pause for views across the bay and Bosphorus.",
      ],
      fishing: [
        "İskele dışındaki izinli kıyı alanlarının uygunluğunu kontrol et.",
        "Check suitable permitted shore areas away from the pier.",
      ],
    },
    "fishing",
  ),
  p(
    "dolmabahce",
    "besiktas",
    "Dolmabahçe Sarayı",
    41.0392,
    29.0005,
    [
      "Boğaz kıyısında saray mimarisi ve koleksiyonlarına ayrılabilecek bir kültür molası.",
      "A cultural stop for palace architecture and collections beside the Bosphorus.",
    ],
    ["dolmabahce"],
    {
      historic: [
        "Sarayın açık ziyaret bölümlerinde mimari ayrıntıları incele.",
        "Explore architectural details in the palace’s open visitor sections.",
      ],
      museums: [
        "Saray yaşamını anlatan iç mekân ve koleksiyonları gez.",
        "Visit the interiors and collections illustrating palace life.",
      ],
      views: [
        "İzin verilen bahçe ve rıhtım bölümlerinden manzarayı izle.",
        "Enjoy the view from permitted garden and waterfront sections.",
      ],
    },
    "garden",
  ),
  p(
    "ihlamur",
    "besiktas",
    "Ihlamur Kasırları",
    41.0534,
    29.0021,
    [
      "Beşiktaş içinde tarihî kasır ve bahçe gezisi için sakin bir durak.",
      "A quiet stop in Beşiktaş for a historic pavilion and garden visit.",
    ],
    ["ihlamur"],
    {
      historic: [
        "Kasrın ziyarete açık bölümündeki mimariyi incele.",
        "Explore the architecture in the pavilion’s accessible section.",
      ],
      picnic: [
        "Bahçede kısa bir park molası ver; burayı piknik alanı sayma.",
        "Rest in the garden; do not treat it as a picnic site.",
      ],
      photography: [
        "İzin verilen dış alanlarda kasır ve bahçeyi fotoğrafla.",
        "Photograph the pavilion and garden in permitted outdoor areas.",
      ],
    },
    "garden",
  ),
  p(
    "yildizsarayi",
    "besiktas",
    "Yıldız Sarayı",
    41.0508,
    29.0117,
    [
      "Saray yapıları ve koleksiyonlarıyla Osmanlı’nın son dönemine bir bakış.",
      "A look at the late Ottoman era through palace buildings and collections.",
    ],
    ["yildiz"],
    {
      historic: [
        "Açık saray yapılarını ve mimari ayrıntıları keşfet.",
        "Explore the open palace buildings and architectural details.",
      ],
      museums: [
        "Ziyaret güzergâhındaki koleksiyonları incele.",
        "Discover collections along the visitor circuit.",
      ],
    },
    "museum",
  ),
  p(
    "resimmuzesi",
    "besiktas",
    "Millî Saraylar Resim Müzesi",
    41.0417,
    29.0032,
    [
      "Dolmabahçe yerleşkesinde resim sanatına ayrılan müze durağı.",
      "A painting museum stop within the Dolmabahçe complex.",
    ],
    ["painting"],
    {
      museums: [
        "Resim koleksiyonunun ziyarete açık bölümlerini gez.",
        "Visit the open sections of the painting collection.",
      ],
    },
    "museum",
  ),
  // Fatih
  p(
    "suleymaniye",
    "fatih",
    "Süleymaniye Camii Ve Çevresi",
    41.0162,
    28.9638,
    [
      "Mimar Sinan’ın külliyesi çevresinde mimari ve Haliç manzarası.",
      "Architecture and Golden Horn views around Mimar Sinan’s mosque complex.",
    ],
    ["suleymaniye"],
    {
      historic: [
        "Cami avlusu ve külliyenin mimari düzenini incele.",
        "Explore the courtyard and architectural layout of the complex.",
      ],
      views: [
        "Halka açık manzara noktalarından Haliç’e bak.",
        "Look over the Golden Horn from public viewpoints.",
      ],
      photography: [
        "Avlu ve dış mimariyi ziyaret kurallarına uyarak fotoğrafla.",
        "Photograph the courtyard and exterior while respecting visitor rules.",
      ],
    },
    "mosque",
  ),
  p(
    "balat",
    "fatih",
    "Balat Sahili",
    41.0295,
    28.9495,
    [
      "Haliç kıyısında yürüyüş ve kıyı manzarası için açık alan.",
      "An open waterfront area for walking and Golden Horn views.",
    ],
    ["balat", "cycling", "cycleMap"],
    {
      coast: [
        "Haliç boyunca açık yaya alanlarında yürü.",
        "Walk through the open pedestrian areas along the Golden Horn.",
      ],
      cycling: [
        "Mevcut kıyı bağlantılarını haritadan kontrol ederek kısa sürüş yap.",
        "Take a short ride after checking existing waterfront connections on the map.",
      ],
      views: [
        "Karşı kıyıyı izleyebileceğin bir mola ver.",
        "Pause for a view of the opposite shore.",
      ],
      photography: [
        "Haliç’in kıyı çizgisini ve şehir siluetini fotoğrafla.",
        "Photograph the Golden Horn waterfront and city skyline.",
      ],
    },
    "bike",
  ),
  p(
    "gulhane",
    "fatih",
    "Gülhane Parkı",
    41.0135,
    28.9815,
    [
      "Tarihî yarımadada ağaçlı yollarla kent içi bir yeşil alan molası.",
      "A green urban pause on tree-lined paths in the historic peninsula.",
    ],
    ["cityParks"],
    {
      hiking: [
        "Parkın ağaçlı yaya yollarında kent içi doğa yürüyüşü yap.",
        "Take an urban nature walk on the tree-lined paths.",
      ],
      picnic: [
        "Banklarda dinlenip yeşil alanın keyfini çıkar.",
        "Rest on a bench and enjoy the greenery.",
      ],
      photography: [
        "Ağaçlı yolların mevsimsel renklerini kadraja al.",
        "Capture the seasonal colours of the tree-lined paths.",
      ],
    },
    "urban",
  ),
  p(
    "arkeoloji",
    "fatih",
    "İstanbul Arkeoloji Müzeleri",
    41.0117,
    28.9813,
    [
      "Gülhane yakınında arkeoloji koleksiyonları ve müzecilik tarihi.",
      "Archaeological collections and museum history near Gülhane.",
    ],
    ["archeology"],
    {
      museums: [
        "Açık salonlardaki arkeolojik eserleri ve lahitleri incele.",
        "Explore archaeological objects and sarcophagi in the open galleries.",
      ],
      historic: [
        "Farklı uygarlıkların izlerini koleksiyon üzerinden karşılaştır.",
        "Compare traces of different civilisations through the collection.",
      ],
    },
    "archeology",
  ),
  p(
    "yenikapi",
    "fatih",
    "Yenikapı Sahili",
    40.9987,
    28.9515,
    [
      "Sahil alanında bisiklet ve yürüyüş için bir başlangıç bölgesi.",
      "A waterfront starting area for cycling and walking.",
    ],
    ["yenikapi", "cycleMap"],
    {
      cycling: [
        "Yenikapı kıyısındaki mevcut bisiklet alanlarını kullan.",
        "Use existing cycling areas on the Yenikapı waterfront.",
      ],
      coast: [
        "Sahil yaya alanında Marmara’ya karşı yürü.",
        "Walk along the coastal pedestrian area facing the Marmara Sea.",
      ],
    },
    "bike",
  ),
  p(
    "galataeminonu",
    "fatih",
    "Galata Köprüsü · Eminönü",
    41.0188,
    28.9706,
    [
      "Galata Köprüsü’nün Fatih tarafında manzara ve koşullu olta durağı.",
      "A view and conditional shore-fishing stop on the Fatih side of Galata Bridge.",
    ],
    ["fishingInspection", "fishingRules", "fishingUpdate"],
    {
      fishing: [
        "Güncel yasakları kontrol ederek izinli üst kot kıyı/köprü alanını değerlendir.",
        "Check current restrictions before considering a permitted upper-level shore or bridge area.",
      ],
      views: [
        "Yaya alanından Haliç ve Karaköy siluetini izle.",
        "Enjoy Golden Horn and Karaköy views from the pedestrian area.",
      ],
      photography: [
        "Köprü ve Haliç’i yaya geçişini kapatmadan fotoğrafla.",
        "Photograph the bridge and Golden Horn without blocking pedestrians.",
      ],
    },
    "fishing",
  ),
  p(
    "topkapi",
    "fatih",
    "Topkapı Sarayı",
    41.0115,
    28.9834,
    [
      "Saray avluları ve koleksiyonlarıyla tarihî yarımadanın kültür durağı.",
      "A historic peninsula cultural stop with palace courtyards and collections.",
    ],
    ["topkapi"],
    {
      historic: [
        "Açık avlular ve saray yapıları üzerinden saray düzenini keşfet.",
        "Explore the palace layout through its open courtyards and buildings.",
      ],
      museums: [
        "Biletine dâhil olan koleksiyon ve bölümleri gez.",
        "Visit the collections and sections included in your ticket.",
      ],
      views: [
        "Ziyarete açık seyir alanlarından Boğaz’a bak.",
        "Enjoy the Bosphorus from accessible viewing areas.",
      ],
    },
    "museum",
  ),
  p(
    "sultanahmet",
    "fatih",
    "Sultanahmet Meydanı",
    41.0053,
    28.9769,
    [
      "Tarihî yarımadanın anıtlarını ve yapılarını birlikte görebileceğin meydan.",
      "A square bringing together the monuments and landmarks of the historic peninsula.",
    ],
    ["historic"],
    {
      historic: [
        "Hipodrom alanı ve çevresindeki anıtları incele.",
        "Explore the former Hippodrome area and surrounding monuments.",
      ],
      photography: [
        "Meydanın tarihî yapılarını dışarıdan fotoğrafla.",
        "Photograph the historic landmarks from the square.",
      ],
    },
    "mosque",
  ),
  // Beyoğlu
  p(
    "galata",
    "beyoglu",
    "Galata Kulesi",
    41.0256,
    28.9741,
    [
      "Galata’da tarihî kule, müze ve seyir deneyimi.",
      "A historic tower, museum and viewing experience in Galata.",
    ],
    ["galata"],
    {
      historic: [
        "Kulenin sergilenen tarihini ve mimarisini keşfet.",
        "Discover the tower’s displayed history and architecture.",
      ],
      museums: [
        "Kule içindeki ziyarete açık müze bölümlerini gez.",
        "Visit the museum sections open inside the tower.",
      ],
      views: [
        "Teras erişimi açıksa şehir panoramasını izle.",
        "Enjoy the city panorama when terrace access is open.",
      ],
      photography: [
        "Kuleyi meydandan ya da izin verilen seyir alanından fotoğrafla.",
        "Photograph the tower from the square or permitted viewing area.",
      ],
    },
    "galata",
  ),
  p(
    "modern",
    "beyoglu",
    "İstanbul Modern",
    41.025,
    28.9845,
    [
      "Karaköy kıyısında modern ve çağdaş sanatla buluş.",
      "Discover modern and contemporary art on the Karaköy waterfront.",
    ],
    ["modern"],
    {
      museums: [
        "Güncel sergileri ve koleksiyon sunumlarını gez.",
        "Visit the current exhibitions and collection displays.",
      ],
    },
    "museum",
  ),
  p(
    "karakoy",
    "beyoglu",
    "Karaköy · Tophane Kıyısı",
    41.0244,
    28.9836,
    [
      "İstanbul Modern çevresinde deniz ve tarihî yarımada siluetine açılan kıyı.",
      "The waterfront around İstanbul Modern, facing the sea and historic peninsula.",
    ],
    ["modern"],
    {
      coast: [
        "Halka açık kıyı bölümünde kısa bir yürüyüş yap.",
        "Take a short walk along the public waterfront section.",
      ],
      views: [
        "Karşı kıyıdaki tarihî yarımadayı izle.",
        "Enjoy the historic peninsula across the water.",
      ],
      photography: [
        "Kıyıdan deniz ve şehir siluetini kadraja al.",
        "Frame the water and city skyline from the waterfront.",
      ],
    },
  ),
  p(
    "pera",
    "beyoglu",
    "Pera Müzesi",
    41.0318,
    28.975,
    [
      "Tepebaşı’nda koleksiyonlar ve dönemsel sergiler için sanat molası.",
      "An art break in Tepebaşı for collections and temporary exhibitions.",
    ],
    ["pera"],
    {
      museums: [
        "Müzenin güncel koleksiyon ve geçici sergi programını keşfet.",
        "Explore the museum’s current collection displays and temporary exhibitions.",
      ],
    },
    "museum",
  ),
  p(
    "haskoy",
    "beyoglu",
    "Hasköy Sahili",
    41.0412,
    28.9486,
    [
      "Haliç kıyısında yürüyüş ve mevcut bisiklet bağlantılarını keşif.",
      "A Golden Horn waterfront for walking and exploring existing cycle connections.",
    ],
    ["cycling", "cycleMap"],
    {
      cycling: [
        "Haliç hattındaki mevcut yolları kontrol ederek Hasköy’de sür.",
        "Ride in Hasköy after checking existing paths along the Golden Horn.",
      ],
      coast: [
        "Sahil yaya alanlarında Haliç boyunca yürü.",
        "Walk along the Golden Horn’s waterfront pedestrian areas.",
      ],
      views: [
        "Karşı kıyının siluetini izle.",
        "Watch the skyline on the opposite shore.",
      ],
    },
    "bike",
  ),
  p(
    "rahmikoc",
    "beyoglu",
    "Rahmi M. Koç Müzesi",
    41.0415,
    28.9491,
    [
      "Hasköy’de ulaşım, sanayi ve teknoloji tarihine ayrılan müze.",
      "A Hasköy museum dedicated to transport, industry and technology history.",
    ],
    ["koc"],
    {
      museums: [
        "Ulaşım araçları ve endüstri koleksiyonlarını incele.",
        "Explore transport exhibits and industrial collections.",
      ],
      historic: [
        "Eski endüstri yapılarının müze olarak kullanımını keşfet.",
        "Discover how historic industrial buildings are used as museum spaces.",
      ],
    },
    "museum",
  ),
  p(
    "galatakarakoy",
    "beyoglu",
    "Galata Köprüsü · Karaköy",
    41.0218,
    28.9744,
    [
      "Galata Köprüsü’nün Beyoğlu tarafında manzara ve koşullu olta durağı.",
      "A view and conditional fishing stop on the Beyoğlu side of Galata Bridge.",
    ],
    ["fishingInspection", "fishingRules", "fishingUpdate"],
    {
      fishing: [
        "Yerel yasakları ve yaya yoğunluğunu kontrol ederek izinli alanı değerlendir.",
        "Check local restrictions and pedestrian traffic before choosing a permitted area.",
      ],
      views: [
        "Yaya alanından Eminönü ve Haliç’i izle.",
        "Watch Eminönü and the Golden Horn from the pedestrian area.",
      ],
    },
    "fishing",
  ),
  p(
    "aynalikavak",
    "beyoglu",
    "Aynalıkavak Kasrı",
    41.0398,
    28.9547,
    [
      "Hasköy’de tarihî kasır ve bahçesiyle sakin bir kültür durağı.",
      "A quiet cultural stop at a historic pavilion and garden in Hasköy.",
    ],
    ["aynalikavak"],
    {
      historic: [
        "Kasrın ziyarete açık mimari ve iç mekânlarını incele.",
        "Explore the pavilion’s accessible architecture and interiors.",
      ],
      picnic: [
        "Bahçede kısa bir dinlenme molası ver; piknik iznini varsayma.",
        "Rest briefly in the garden; do not assume picnics are permitted.",
      ],
      photography: [
        "İzin verilen bahçe alanlarında dış mimariyi fotoğrafla.",
        "Photograph the exterior in permitted garden areas.",
      ],
    },
    "garden",
  ),
  // Sarıyer
  p(
    "emirgan",
    "sariyer",
    "Emirgan Korusu",
    41.109,
    29.0535,
    [
      "Yürüyüş yolları ve peyzajı ile Boğaz’a yakın yeşil alan.",
      "A green space near the Bosphorus with walking paths and landscaped gardens.",
    ],
    ["emirgan"],
    {
      hiking: [
        "Korunun yürüyüş yollarında ağaçlar arasında dolaş.",
        "Walk among the trees on the grove’s paths.",
      ],
      photography: [
        "Bahçeleri ve mevsimsel bitkileri fotoğrafla.",
        "Photograph the gardens and seasonal plants.",
      ],
      picnic: [
        "Ayrılmış dinlenme ve piknik alanlarında mola ver.",
        "Pause in designated recreation and picnic areas.",
      ],
    },
    "garden",
  ),
  p(
    "belgrad",
    "sariyer",
    "Belgrad Ormanı · Neşetsuyu",
    41.1817,
    28.9892,
    [
      "Belgrad Ormanı içinde Büyük Bent çevresindeki yürüyüş parkuruna açılan tabiat parkı.",
      "A nature park in Belgrad Forest leading to the walking circuit around Büyük Bent.",
    ],
    ["belgrad"],
    {
      hiking: [
        "Neşetsuyu’ndan başlayan işaretli yürüyüş parkurunu takip et.",
        "Follow the marked walking circuit starting at Neşetsuyu.",
      ],
      picnic: [
        "Parkın ayrılmış piknik ünitelerinde mola ver.",
        "Rest at the park’s designated picnic units.",
      ],
      photography: [
        "Yol üzerinden orman dokusunu ve bent çevresini fotoğrafla.",
        "Photograph the woodland and reservoir surroundings from the paths.",
      ],
    },
    "forest",
  ),
  p(
    "rumeli",
    "sariyer",
    "Rumeli Hisarı",
    41.0848,
    29.0567,
    [
      "Boğaz kıyısında surlar ve savunma tarihiyle tanış.",
      "Discover fortifications and defence history beside the Bosphorus.",
    ],
    ["rumeli"],
    {
      historic: [
        "Hisarın ziyarete açık bölümlerindeki savunma mimarisini incele.",
        "Explore defensive architecture in the fortress’s open sections.",
      ],
      museums: [
        "Açık müze alanlarında sergilenen tarihî nesneleri gör.",
        "See historic objects displayed in the accessible museum areas.",
      ],
      views: [
        "Ziyarete açık seyir alanından Boğaz’ı izle.",
        "Watch the Bosphorus from an accessible viewing area.",
      ],
    },
    "museum",
  ),
  p(
    "tarabya",
    "sariyer",
    "Tarabya Kıyısı",
    41.14,
    29.0565,
    [
      "Boğaz’ın kuzey kıyısında koy manzarasıyla sakin bir yürüyüş önerisi.",
      "A quiet walking suggestion around a bay on the northern Bosphorus.",
    ],
    ["tarabya"],
    {
      coast: [
        "Tarabya koyunun halka açık yaya bölümünde yürü.",
        "Walk along the public pedestrian section around Tarabya Bay.",
      ],
      views: [
        "Koy ve Boğaz manzarasını izle.",
        "Enjoy views across the bay and Bosphorus.",
      ],
    },
  ),
  p(
    "sabanci",
    "sariyer",
    "Sakıp Sabancı Müzesi",
    41.0993,
    29.0544,
    [
      "Emirgan’da Atlı Köşk ve galerilerde sanat koleksiyonları.",
      "Art collections at the Atlı Köşk and galleries in Emirgan.",
    ],
    ["sabanci"],
    {
      museums: [
        "Atlı Köşk’ün koleksiyonlarını ve güncel sergileri incele.",
        "Explore the Atlı Köşk collections and current exhibitions.",
      ],
      historic: [
        "Köşkün tarihî iç mekânlarını ziyaret et.",
        "Visit the mansion’s historic interiors.",
      ],
    },
    "museum",
  ),
  p(
    "arboretum",
    "sariyer",
    "Atatürk Arboretumu",
    41.1778,
    28.9878,
    [
      "Bahçeköy’de ağaç koleksiyonları arasında öğrenme ve yürüyüş alanı.",
      "A place to learn and walk among tree collections in Bahçeköy.",
    ],
    ["arboretum"],
    {
      hiking: [
        "İzin verilen yollarda ağaç etiketlerini inceleyerek yürü.",
        "Walk on permitted paths and explore the tree labels.",
      ],
      photography: [
        "Güncel çekim kurallarına uyarak bitki dokularını fotoğrafla.",
        "Photograph plant textures while following current photography rules.",
      ],
    },
    "arboretum",
  ),
  p(
    "yenikoy",
    "sariyer",
    "Yeniköy Sahili",
    41.121,
    29.0712,
    [
      "İBB’nin kıyı bisiklet rehberinde yer alan Boğaz durağı.",
      "A Bosphorus stop included in İBB’s coastal cycling guide.",
    ],
    ["cycling", "cycleMap"],
    {
      cycling: [
        "Mevcut ve paylaşımlı yolları ayırarak kısa sahil sürüşü planla.",
        "Plan a short coastal ride, distinguishing existing and shared-use sections.",
      ],
      coast: [
        "İskele çevresindeki açık yaya alanlarında yürü.",
        "Walk through public pedestrian areas around the pier.",
      ],
      views: [
        "Kıyıdan Boğaz trafiğini izle.",
        "Watch passing vessels from the shore.",
      ],
    },
    "bike",
  ),
  p(
    "asiyan",
    "sariyer",
    "Aşiyan Müzesi",
    41.0841,
    29.0526,
    [
      "Tevfik Fikret’in eviyle edebiyat ve şehir belleğine ayrılan ziyaret.",
      "A literary and city-memory visit to Tevfik Fikret’s former home.",
    ],
    ["ibbMuseums"],
    {
      museums: [
        "Müze evin ziyarete açık bölümlerini gez.",
        "Visit the open sections of the museum house.",
      ],
      historic: [
        "Şairin evi üzerinden İstanbul’un edebiyat geçmişini keşfet.",
        "Explore Istanbul’s literary past through the poet’s home.",
      ],
    },
    "museum",
  ),
  // Beykoz
  p(
    "mihrabat",
    "beykoz",
    "Mihrabat Tabiat Parkı",
    41.0945,
    29.0698,
    [
      "Kanlıca sırtlarında orman içi yollar ve Boğaz seyir noktaları.",
      "Woodland paths and Bosphorus viewpoints above Kanlıca.",
    ],
    ["mihrabat"],
    {
      hiking: [
        "Tabiat parkının orman içi patikalarında yürü.",
        "Walk along the nature park’s woodland paths.",
      ],
      views: [
        "Seyir noktalarından Boğaz kıvrımlarını izle.",
        "Enjoy the bends of the Bosphorus from the viewpoints.",
      ],
      photography: [
        "Çamlar arasından Boğaz manzarasını fotoğrafla.",
        "Photograph Bosphorus views through the pine trees.",
      ],
      picnic: [
        "İzin verilen dinlenme alanlarında mola ver.",
        "Take a break in permitted recreation areas.",
      ],
    },
    "forest",
  ),
  p(
    "hidiv",
    "beykoz",
    "Hıdiv Kasrı Ve Korusu",
    41.1045,
    29.0755,
    [
      "Çubuklu sırtlarında tarihî kasır ve çevresindeki ağaçlık yollar.",
      "A historic pavilion and surrounding wooded paths above Çubuklu.",
    ],
    ["hidiv"],
    {
      historic: [
        "Kasrın Art Nouveau dış mimarisini incele.",
        "Explore the pavilion’s Art Nouveau exterior.",
      ],
      hiking: [
        "Korudaki yaya yollarında yokuşlu bir yürüyüş yap.",
        "Take a hilly walk on the grove’s pedestrian paths.",
      ],
      photography: [
        "Kasır ve bahçe ayrıntılarını izinli alanlardan fotoğrafla.",
        "Photograph pavilion and garden details from permitted areas.",
      ],
      picnic: [
        "Koruda dinlen; yapı içi erişimini ayrıca kontrol et.",
        "Rest in the grove and check interior access separately.",
      ],
    },
    "garden",
  ),
  p(
    "anadoluhisari",
    "beykoz",
    "Anadolu Hisarı",
    41.082,
    29.0669,
    [
      "Boğaz’ın dar kesimindeki tarihî savunma yapısı ve müze.",
      "A historic defensive structure and museum at a narrow point of the Bosphorus.",
    ],
    ["anadoluhisari", "ibbMuseums"],
    {
      historic: [
        "Açık hisar bölümlerinde sur ve kuleleri incele.",
        "Explore walls and towers in the accessible fortress sections.",
      ],
      museums: [
        "Hisarın açık müze alanlarını ziyaret et.",
        "Visit the fortress’s open museum areas.",
      ],
      photography: [
        "İzinli alanlardan hisarın dış cephesini fotoğrafla.",
        "Photograph the fortress exterior from permitted areas.",
      ],
    },
    "museum",
  ),
  p(
    "cubuklu",
    "beykoz",
    "Çubuklu İskele Parkı",
    41.108,
    29.067,
    [
      "Çubuklu Caddesi üzerindeki belediye parkında kıyı molası.",
      "A waterfront break at the municipal park on Çubuklu Street.",
    ],
    ["beykozParks"],
    {
      picnic: [
        "İskele yakınındaki parkta kısa bir dinlenme molası ver.",
        "Take a short rest in the park near the pier.",
      ],
      coast: [
        "İskele trafiğini engellemeden açık kıyı bölümünde yürü.",
        "Walk along the public waterfront without obstructing pier traffic.",
      ],
      views: [
        "Park çevresinden Boğaz’ı izle.",
        "Watch the Bosphorus from around the park.",
      ],
    },
    "urban",
  ),
  p(
    "polonezkoy",
    "beykoz",
    "Polonezköy Tabiat Parkı",
    41.11,
    29.211,
    [
      "Beykoz’da orman içi yürüyüş ve uygun parkurlarda bisiklet seçeneği.",
      "Forest walking and cycling on suitable paths in Beykoz.",
    ],
    ["polonez"],
    {
      hiking: [
        "İşaretli orman yürüyüş parkurlarını takip et.",
        "Follow marked forest walking trails.",
      ],
      cycling: [
        "Bisiklete izin verilen parkurları işletmeden teyit ederek sür.",
        "Confirm cycling-permitted paths with the operator before riding.",
      ],
      photography: [
        "Yol üzerinden orman ve bitki ayrıntılarını fotoğrafla.",
        "Photograph woodland and plant details from the paths.",
      ],
      picnic: [
        "Yalnızca ayrılmış ve kullanıma açık günübirlik alanlarda mola ver.",
        "Use designated day-use areas that are open to visitors.",
      ],
    },
    "forest",
  ),
  p(
    "cambillur",
    "beykoz",
    "Beykoz Cam Ve Billur Müzesi",
    41.1392,
    29.0984,
    [
      "Cam işçiliği ve tarihî eserleri bir araya getiren müze.",
      "A museum bringing together glass craftsmanship and historic objects.",
    ],
    ["glass"],
    {
      museums: [
        "Cam ve billur eserlerin teknik ve desenlerini karşılaştır.",
        "Compare the techniques and patterns of glass and crystal objects.",
      ],
      historic: [
        "Cam sanatının geçmişini koleksiyon üzerinden keşfet.",
        "Discover the history of glassmaking through the collection.",
      ],
    },
    "museum",
  ),
  p(
    "kucuksu",
    "beykoz",
    "Küçüksu Kasrı",
    41.0786,
    29.0644,
    [
      "Göksu yakınında Boğaz kıyısındaki kasırda tarih ve manzara.",
      "History and waterfront views at a Bosphorus pavilion near Göksu.",
    ],
    ["kucuksu"],
    {
      historic: [
        "Kasrın açık iç mekânlarını ve dış süslemelerini incele.",
        "Explore the pavilion’s open interiors and exterior decoration.",
      ],
      museums: [
        "Kasrın ziyaret güzergâhındaki tarihî tefrişatı gör.",
        "See historic furnishings along the pavilion’s visitor circuit.",
      ],
      views: [
        "İzinli bahçe bölümünden Boğaz’a bak.",
        "Watch the Bosphorus from the permitted garden section.",
      ],
    },
    "garden",
  ),
  p(
    "anadolukavagi",
    "beykoz",
    "Anadolu Kavağı Kıyısı",
    41.1734,
    29.0891,
    [
      "İBB’nin balıkçılık rehberinde geçen kuzey Boğaz kıyısı.",
      "A northern Bosphorus waterfront mentioned in İBB’s fishing guide.",
    ],
    ["fishing", "fishingRules", "fishingUpdate"],
    {
      fishing: [
        "İskele ve tekne alanları dışındaki izinli kıyının uygunluğunu kontrol et.",
        "Check suitable permitted shore areas outside pier and boat zones.",
      ],
      coast: [
        "Yerleşimin halka açık kıyı bölümünde gez.",
        "Explore the settlement’s public waterfront.",
      ],
      views: [
        "Kıyıdan Boğaz’ın kuzeye açılan kesimini izle.",
        "Watch the northern stretch of the Bosphorus from the shore.",
      ],
    },
    "fishing",
  ),
  // Adalar
  p(
    "buyukada",
    "adalar",
    "Büyükada Kıyısı",
    40.8745,
    29.129,
    [
      "İskele çevresinden ada sokaklarına açılan yürüyüş ve bisiklet keşfi.",
      "Walking and cycling discoveries from the pier into the island streets.",
    ],
    ["islandMaps", "islandsMuseum"],
    {
      cycling: [
        "Müze yönündeki uygun ada yollarında, yayalara öncelik vererek sür.",
        "Ride on suitable island roads towards the museum, giving pedestrians priority.",
      ],
      coast: [
        "İskele çevresinin açık kıyı yaya alanlarında yürü.",
        "Walk through the public waterfront areas around the pier.",
      ],
      photography: [
        "Kıyı ve ada sokaklarını özel mülke girmeden fotoğrafla.",
        "Photograph the waterfront and streets without entering private property.",
      ],
    },
    "bike",
  ),
  p(
    "dilburnu",
    "adalar",
    "Dilburnu Tabiat Parkı",
    40.8585,
    29.1162,
    [
      "Büyükada’da çamlar ve deniz manzarasıyla doğa molası.",
      "A nature break among pine trees and sea views on Büyükada.",
    ],
    ["dilburnu"],
    {
      hiking: [
        "Parkın açık yaya yollarında çamlar arasında dolaş.",
        "Walk among the pines on the park’s open pedestrian paths.",
      ],
      views: [
        "İzinli seyir alanlarından denize bak.",
        "Enjoy the sea from permitted viewing areas.",
      ],
      photography: [
        "Çamlar ve kıyı manzarasını kadraja al.",
        "Frame the pines and coastal scenery.",
      ],
      picnic: [
        "Ayrılmış günübirlik alanların güncel kullanım koşullarını kontrol et.",
        "Check current conditions for the designated day-use areas.",
      ],
    },
    "forest",
  ),
  p(
    "heybeliada",
    "adalar",
    "Heybeliada Kıyısı",
    40.8775,
    29.098,
    [
      "İskele çevresinde deniz havası ve ada sokaklarına kısa bir keşif.",
      "Sea air around the pier and a short exploration of island streets.",
    ],
    ["islandMaps"],
    {
      coast: [
        "İskele çevresindeki halka açık kıyı boyunca yürü.",
        "Walk along the public waterfront around the pier.",
      ],
      views: [
        "Kıyıdan Marmara ve ada manzarasını izle.",
        "Enjoy views of the Marmara Sea and neighbouring islands.",
      ],
      photography: [
        "İskele ve ada sokaklarının ayrıntılarını fotoğrafla.",
        "Photograph the pier and details of the island streets.",
      ],
    },
  ),
  p(
    "burgazada",
    "adalar",
    "Burgazada Sahili",
    40.881,
    29.067,
    [
      "Vapur iskelesi çevresinde sakin bir kıyı yürüyüşü.",
      "A quiet waterfront walk around the ferry pier.",
    ],
    ["islandMaps", "saitfaik"],
    {
      coast: [
        "İskele çevresinin açık kıyı alanlarında dolaş.",
        "Explore the public waterfront around the pier.",
      ],
      views: [
        "Kıyıdan ada ve deniz manzarasına mola ver.",
        "Pause for island and sea views from the waterfront.",
      ],
      photography: [
        "Kıyı yaşamını ve ada siluetini kadraja al.",
        "Capture waterfront life and the island skyline.",
      ],
    },
  ),
  p(
    "degirmenburnu",
    "adalar",
    "Değirmenburnu Tabiat Parkı",
    40.8826,
    29.0918,
    [
      "Heybeliada’da ağaçlar ve kıyı manzarası arasında günübirlik mola.",
      "A day-use nature break among trees and coastal views on Heybeliada.",
    ],
    ["degirmen"],
    {
      hiking: [
        "İzinli yaya yollarında ağaçlar arasında yürü.",
        "Walk among the trees on permitted pedestrian paths.",
      ],
      views: [
        "Açık seyir noktalarından kıyıyı izle.",
        "Enjoy coastal views from open viewpoints.",
      ],
      photography: [
        "Ağaçlar ve deniz manzarasını fotoğrafla.",
        "Photograph the trees and sea views.",
      ],
      picnic: [
        "Açık günübirlik alanların piknik koşullarını işletmeden kontrol et.",
        "Check picnic conditions for open day-use areas with the operator.",
      ],
    },
    "forest",
  ),
  p(
    "adalarmuzesi",
    "adalar",
    "Adalar Müzesi",
    40.8552,
    29.1286,
    [
      "Büyükada Aya Nikola’da adaların geçmişi ve gündelik yaşamı.",
      "Island history and everyday life at Aya Nikola on Büyükada.",
    ],
    ["islandsMuseum"],
    {
      museums: [
        "Ada yaşamını anlatan belge ve koleksiyonları incele.",
        "Explore documents and collections about island life.",
      ],
      historic: [
        "Adaların kültürel geçmişini müze anlatımıyla keşfet.",
        "Discover the islands’ cultural past through the museum displays.",
      ],
    },
    "museum",
  ),
  p(
    "saitfaik",
    "adalar",
    "Sait Faik Abasıyanık Müzesi",
    40.8808,
    29.0665,
    [
      "Burgazada’da yazarın evinde edebiyat ve ada belleği.",
      "Literature and island memory in the writer’s home on Burgazada.",
    ],
    ["saitfaik", "islandMuseums"],
    {
      museums: [
        "Yazarın eşyalarını ve yaşamına ait belgeleri incele.",
        "Explore the writer’s belongings and biographical documents.",
      ],
      historic: [
        "Sait Faik’in yaşadığı evde ada kültürünün izlerini keşfet.",
        "Discover traces of island culture in Sait Faik’s former home.",
      ],
    },
    "museum",
  ),
  p(
    "inonu",
    "adalar",
    "Heybeliada İnönü Müze Evi",
    40.8767,
    29.0914,
    [
      "Heybeliada’da İsmet İnönü’nün yaşamına tanıklık eden müze ev.",
      "A museum house on Heybeliada connected with İsmet İnönü’s life.",
    ],
    ["islandMuseums"],
    {
      museums: [
        "Ziyaret durumunu teyit edip müze evin açık bölümlerini gez.",
        "Confirm visitor access and explore the open sections of the museum house.",
      ],
      historic: [
        "Evin anlatımı üzerinden yakın tarihe bir bakış ayır.",
        "Explore recent history through the story of the house.",
      ],
    },
    "museum",
  ),
];

export const districtCategoryNotes: Record<
  string,
  Record<string, Bilingual>
> = {
  kadikoy: {
    fishing: l(
      "Bu araştırmada Kadıköy için konuma özgü resmî kaynakla doğrulanmış bir olta alanı eklenmedi. Bu durum ilçenin tamamında avın yasak olduğu anlamına gelmez.",
      "No Kadıköy fishing area with location-specific official support was added in this research. This does not mean fishing is prohibited throughout the district.",
    ),
  },
  uskudar: {
    cycling: l(
      "Resmî bir bisiklet etkinliği, kesintisiz ve her zaman açık bir bisiklet yolu olduğunu kanıtlamıyor. Mevcut yol ve bağlantılar doğrulandıktan sonra nokta eklenecek.",
      "An official cycling event does not establish a continuous, always-open cycle path. A spot will be added after existing paths and connections are confirmed.",
    ),
  },
  beyoglu: {
    hiking: l(
      "Bu sürümde Beyoğlu için doğrulanmış bir orman yürüyüş parkuru eklenmedi. Kıyı yürüyüşleri ve bahçe molaları ilgili kategorilerde listeleniyor.",
      "No verified forest walking trail was added for Beyoğlu in this release. Waterfront walks and garden breaks appear in their relevant categories.",
    ),
  },
  sariyer: {
    fishing: l(
      "Bu araştırmada Sarıyer için konuma özgü resmî kaynakla doğrulanmış bir olta alanı eklenmedi. Kıyıların güncel erişim ve av koşulları ayrıca araştırılacak.",
      "No Sarıyer fishing area with location-specific official support was added in this research. Current shore access and fishing conditions need further research.",
    ),
  },
  adalar: {
    fishing: l(
      "Bu araştırmada Adalar için güncel yerel kurallarıyla doğrulanmış bir olta noktası eklenmedi. Marmara’daki koruma ve av düzenlemeleri ayrıca kontrol edilmeli.",
      "No island fishing spot verified against current local rules was added. Marmara conservation and fishing regulations need a separate check.",
    ),
  },
};
