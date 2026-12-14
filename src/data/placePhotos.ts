import { photoSources } from "./photoSources.ts";
import { additionalPlacePhotos } from "./placePhotoAdditions.ts";

export type PhotoCredit = {
  label: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
  image: string;
  scope?: "area";
};
const cover = (key: keyof typeof photoSources, label: string): PhotoCredit => ({ ...photoSources[key], label });

// File descriptions/licences checked on 2026-12-13; same-place cover credits reused below.
// Camera GPS is not an entrance location.
export const placePhotoSources: Record<string, PhotoCredit> = {
  ...additionalPlacePhotos,
  moda: {
    label: "Moda Sahili · Moda İskelesi", author: "Kadı", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Moda_Pier_in_April_2026_02.jpg",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Moda_Pier_in_April_2026_02.jpg/960px-Moda_Pier_in_April_2026_02.jpg",
  },
  barismanco: {
    label: "Barış Manço Evi", author: "YamanB", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Bar%C4%B1%C5%9F_Man%C3%A7o_evi.jpg",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Bar%C4%B1%C5%9F_Man%C3%A7o_evi.jpg/960px-Bar%C4%B1%C5%9F_Man%C3%A7o_evi.jpg",
  },
  gazhane: {
    label: "Müze Gazhane", author: "Metuboy", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Gazhane.jpg",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Gazhane.jpg/960px-Gazhane.jpg",
  },
  fethipasa: {
    label: "Fethi Paşa Korusu", author: "Salih Karayel", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Fethipa%C5%9Fa_Korusu_2.jpg",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Fethipa%C5%9Fa_Korusu_2.jpg/960px-Fethipa%C5%9Fa_Korusu_2.jpg",
  },
  beylerbeyi: {
    label: "Beylerbeyi Sarayı", author: "Phyrexian", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:%C4%B0stanbul_-_Beylerbeyi_Saray%C4%B1_0853.JPG",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/%C4%B0stanbul_-_Beylerbeyi_Saray%C4%B1_0853.JPG/960px-%C4%B0stanbul_-_Beylerbeyi_Saray%C4%B1_0853.JPG",
  },
  suleymaniye: cover("fatih", "Süleymaniye Camii Ve Çevresi"),
  galata: cover("beyoglu", "Galata Kulesi"),
  emirgan: cover("sariyer", "Emirgan Korusu"),
  anadoluhisari: cover("beykoz", "Anadolu Hisarı"),
  ortakoy: cover("besiktas", "Ortaköy Sahili · Büyük Mecidiye Camii"),
  buyukada: cover("adalar", "Büyükada Kıyısı"),
};

export function resolvePlacePhoto<T extends { id: string; districtId: string; image: string }>(place: T) {
  const region = photoSources[place.districtId as keyof typeof photoSources];
  const curated = placePhotoSources[place.id];
  // Existing administrator photos take priority over the default cover upgrade.
  const image = curated && (!place.image || place.image === region?.image) ? curated.image : place.image;
  const isCurated = !!curated && image === curated.image;
  const isPlace = isCurated && curated.scope !== "area";
  const isArea = (isCurated && curated.scope === "area") || (!!region && image === region.image);
  return { ...place, image, photoKind: isPlace ? "place" as const : isArea ? "area" as const : "custom" as const,
    photoCredit: isCurated ? curated : isArea ? { ...region, label: region.district } : null };
}

export const allPhotoCredits = [...Object.values(photoSources).map((photo) => ({ ...photo, label: photo.district })), ...Object.values(placePhotoSources)]
  .reduce<PhotoCredit[]>((credits, photo) => {
    const existing = credits.find((value) => value.image === photo.image);
    if (existing) existing.label += ` · ${photo.label}`;
    else credits.push({ ...photo });
    return credits;
  }, []);
