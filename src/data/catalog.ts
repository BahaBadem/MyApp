import type { IconName } from "../components/Icon";
import { photoSources } from "./photoSources";
import { researchedPlaces, type ResearchedPlace } from "./researchedContent";
import { visitEstimates } from "./visitEstimates";
import { resolvePlacePhoto, type PhotoCredit } from "./placePhotos";
export {
  contentSources,
  districtCategoryNotes,
  researchDate,
} from "./researchedContent";

export type Language = "tr" | "en";
export type Localized = { tr: string; en: string };
export type Category = {
  id: string;
  label: Localized;
  icon: IconName;
  color: string;
  background: string;
};
export type District = {
  id: string;
  name: string;
  subtitle: Localized;
  description: Localized;
  image: string;
  color: string;
};
export type Place = ResearchedPlace & { image: string; estimatedVisitMinutes?: number | null;
  photoKind?: "place" | "area" | "custom"; photoCredit?: PhotoCredit | null };
export type Article = {
  id: string;
  authorId?: string | null;
  status?: "pending" | "published" | "rejected" | "removed";
  title: Localized;
  excerpt: Localized;
  body: Localized;
  author: string;
  initials: string;
  color: string;
  districtIds: string[];
  categoryIds: string[];
  image: string;
  readMinutes: number;
  language?: Language;
};
const text = (tr: string, en: string): Localized => ({ tr, en });

export const images = {
  istanbul: photoSources.besiktas.image,
  kadikoy: photoSources.kadikoy.image,
  uskudar: photoSources.uskudar.image,
  besiktas: photoSources.besiktas.image,
  fatih: photoSources.fatih.image,
  beyoglu: photoSources.beyoglu.image,
  sariyer: photoSources.sariyer.image,
  beykoz: photoSources.beykoz.image,
  adalar: photoSources.adalar.image,
};

export const categories: Category[] = [
  {
    id: "cycling",
    label: text("Bisiklet", "Cycling"),
    icon: "bicycle",
    color: "#687A56",
    background: "#EAF0DF",
  },
  {
    id: "hiking",
    label: text("Doğa yürüyüşü", "Nature walks"),
    icon: "nature",
    color: "#648575",
    background: "#E5EFE7",
  },
  {
    id: "views",
    label: text("Manzara izleme", "Scenic views"),
    icon: "landscape",
    color: "#B48045",
    background: "#F6EBDC",
  },
  {
    id: "fishing",
    label: text("Balık tutma", "Fishing"),
    icon: "fishing",
    color: "#6C8B98",
    background: "#E6EEF1",
  },
  {
    id: "historic",
    label: text("Tarihî yer gezisi", "Historic places"),
    icon: "history",
    color: "#AA745E",
    background: "#F3E6DF",
  },
  {
    id: "museums",
    label: text("Müze gezisi", "Museums"),
    icon: "museum",
    color: "#8D7D9F",
    background: "#EEE9F3",
  },
  {
    id: "photography",
    label: text("Fotoğraf çekimi", "Photography"),
    icon: "camera",
    color: "#A5757B",
    background: "#F3E6E8",
  },
  {
    id: "coast",
    label: text("Sahil yürüyüşü", "Coastal walks"),
    icon: "coast",
    color: "#658D93",
    background: "#E3EFEF",
  },
  {
    id: "picnic",
    label: text("Park ve piknik", "Parks & picnics"),
    icon: "park",
    color: "#83945F",
    background: "#ECF0E0",
  },
];

export const districts: District[] = [
  {
    id: "kadikoy",
    name: "Kadıköy",
    subtitle: text(
      "Biraz deniz, biraz sokak, bolca hayat.",
      "Sea air, lively streets, endless discoveries.",
    ),
    description: text(
      "Sahilde yavaşla, sokaklarda kaybol. Kadıköy’ün kendine özgü ritmini keşfetmek için küçük bir mola yeter.",
      "Slow down by the coast and wander the streets. Find your own rhythm on the Asian side.",
    ),
    image: images.kadikoy,
    color: "#B16C4D",
  },
  {
    id: "uskudar",
    name: "Üsküdar",
    subtitle: text(
      "İstanbul’a bir de buradan bak.",
      "A different perspective on Istanbul.",
    ),
    description: text(
      "Boğaz manzaraları, korular ve eski mahalleler. Üsküdar’ın sakin köşelerinde şehre yeniden bak.",
      "Bosphorus views, green groves and old neighbourhoods. Rediscover the city from a quieter corner.",
    ),
    image: images.uskudar,
    color: "#7A8A72",
  },
  {
    id: "besiktas",
    name: "Beşiktaş",
    subtitle: text(
      "Boğaz’ın kıyısında, hayatın içinde.",
      "At the heart of life along the Bosphorus.",
    ),
    description: text(
      "Sahil meydanlarından yeşil parklara uzanan bir keşif. Beşiktaş’ın hareketli sokaklarında kendine bir köşe bul.",
      "From waterfront squares to leafy parks, find a favourite corner in these lively streets.",
    ),
    image: images.besiktas,
    color: "#9C8261",
  },
  {
    id: "fatih",
    name: "Fatih",
    subtitle: text(
      "Her sokağında başka bir hikâye.",
      "A new story around every corner.",
    ),
    description: text(
      "Tarihî yarımadada sokaklar, yapılar ve müzeler arasında İstanbul’un geçmişine yaklaş.",
      "Explore the streets, landmarks and museums of Istanbul’s historic peninsula.",
    ),
    image: images.fatih,
    color: "#BC8A64",
  },
  {
    id: "beyoglu",
    name: "Beyoğlu",
    subtitle: text(
      "Sanatla, sokakla, hikâyeyle buluş.",
      "Where art, streets and stories meet.",
    ),
    description: text(
      "Galata’dan kıyıya uzanan sokaklarda sanat ve şehir hayatı yan yana.",
      "Art and city life meet in the streets between Galata and the waterfront.",
    ),
    image: images.beyoglu,
    color: "#8E7865",
  },
  {
    id: "sariyer",
    name: "Sarıyer",
    subtitle: text(
      "Şehrin yeşile açılan kapısı.",
      "The city’s gateway to green.",
    ),
    description: text(
      "Korular, kıyılar ve ormanlarla İstanbul’un başka bir yüzüne yer aç.",
      "Make room for Istanbul’s greener side, with forests, groves and waterfronts.",
    ),
    image: images.sariyer,
    color: "#65826B",
  },
  {
    id: "beykoz",
    name: "Beykoz",
    subtitle: text(
      "Bir nefes doğa, bir parça huzur.",
      "A breath of nature, a moment of calm.",
    ),
    description: text(
      "Yeşil alanların ve Boğaz kıyısının buluştuğu Beykoz’da biraz yavaşla.",
      "Take your time where green landscapes meet the shores of the Bosphorus.",
    ),
    image: images.beykoz,
    color: "#798666",
  },
  {
    id: "adalar",
    name: "Adalar",
    subtitle: text(
      "Vapurdan in, şehri geride bırak.",
      "Step off the ferry and slow down.",
    ),
    description: text(
      "Adaların sokaklarında, kıyılarında ve çam ağaçları arasında keşfe çık.",
      "Discover island streets, quiet shores and paths among pine trees.",
    ),
    image: images.adalar,
    color: "#678B8B",
  },
];

export const places: Place[] = researchedPlaces.map((place) => resolvePlacePhoto({
  ...place,
  estimatedVisitMinutes: visitEstimates[place.id] ?? null,
  image: districts.find((district) => district.id === place.districtId)!.image,
}));

export const initialArticles: Article[] = [
  {
    id: "moda-morning",
    title: text(
      "Moda’da yavaş bir pazar sabahı",
      "A slow Sunday morning in Moda",
    ),
    excerpt: text(
      "Bir vapur, deniz kokusu ve acele etmeden keşfedilen sokaklar…",
      "A ferry, a sea breeze and streets best discovered slowly…",
    ),
    body: text(
      "Moda’da sabahın en güzel yanı acele etmemek. Önce sahile inip deniz havasını içime çekiyorum. Sonra ara sokaklarda yürüyerek kendime küçük bir mola veriyorum.\n\nYoğurtçu Parkı’nda oturup dinlenmek, ardından Barış Manço Evi’nin çevresinde dolaşmak benim favorim. Bazen en iyi keşif, plansızca yürümek oluyor.\n\nSenin de Kadıköy’de vazgeçemediğin bir köşe var mı?",
      "The best part of a morning in Moda is taking your time. Start with a sea breeze on the waterfront, then wander into the side streets.\n\nI love taking a break in Yoğurtçu Park and exploring around the Barış Manço House. Sometimes the best discovery is an unplanned walk.\n\nWhat is your favourite corner of Kadıköy?",
    ),
    author: "Deniz Yılmaz",
    initials: "DY",
    color: "#E9DFD0",
    districtIds: ["kadikoy"],
    categoryIds: ["coast", "photography"],
    image: images.kadikoy,
    readMinutes: 3,
  },
  {
    id: "uskudar-evening",
    title: text(
      "Üsküdar’da gün batımına doğru",
      "Chasing the sunset in Üsküdar",
    ),
    excerpt: text(
      "Şehrin telaşını kıyıda bıraktığım küçük bir keşif.",
      "A little discovery that leaves the city rush behind.",
    ),
    body: text(
      "Kuzguncuk sokaklarında başladığım gezintiyi Salacak kıyısında bitirmeyi seviyorum. Yol boyunca acele etmeden çevreye bakmak, alıştığım şehri yeniden görmemi sağlıyor.\n\nKameranı yanına alabilir veya sadece manzaranın tadını çıkarabilirsin.",
      "I love starting in the streets of Kuzguncuk and finishing by the water in Salacak. Looking around without rushing helps me see a familiar city anew.\n\nBring a camera, or simply enjoy the view.",
    ),
    author: "Ece Demir",
    initials: "ED",
    color: "#DFE7DA",
    districtIds: ["uskudar"],
    categoryIds: ["views", "photography"],
    image: images.uskudar,
    readMinutes: 4,
  },
  {
    id: "green-breaks",
    title: text(
      "Şehirden uzaklaşmadan yeşile kaç",
      "Find your green escape within the city",
    ),
    excerpt: text(
      "Bazen ihtiyacın olan tek şey ağaçların altında bir yürüyüş.",
      "Sometimes all you need is a walk beneath the trees.",
    ),
    body: text(
      "Yıldız Parkı, Emirgan Korusu ve Beykoz’un koruları şehir içinde nefes almak için keşfetmeyi sevdiğim yerler. Her birinde farklı bir atmosfer var.\n\nKüçük bir not defteri ve rahat bir ayakkabı benim için yeterli.",
      "Yıldız Park, Emirgan Grove and the groves of Beykoz are places I enjoy exploring for a breath of fresh air. Each has its own atmosphere.\n\nA small notebook and comfortable shoes are all I need.",
    ),
    author: "Mert Kaya",
    initials: "MK",
    color: "#E8DDD9",
    districtIds: ["besiktas", "sariyer", "beykoz"],
    categoryIds: ["hiking", "picnic"],
    image: images.beykoz,
    readMinutes: 5,
  },
];
