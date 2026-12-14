// Editorial planning estimates in minutes, excluding travel, queues and breaks.
// These are not venue-published durations. Unlisted/new places stay unknown.
export const visitEstimates: Record<string, number> = {
  moda: 60, yogurtcu: 60, caddebostan: 120, barismanco: 60,
  ozgurluk: 60, gazhane: 120, oyuncak: 60, halduntaner: 30,
  salacak: 30, fethipasa: 60, kuzguncuk: 60, beylerbeyi: 120,
  nakkastepe: 120, buyukcamlica: 60, kuleli: 30, islammuzesi: 120,
  ortakoy: 60, yildiz: 120, deniz: 120, bebek: 60,
  dolmabahce: 120, ihlamur: 60, yildizsarayi: 120, resimmuzesi: 120,
  suleymaniye: 60, balat: 120, gulhane: 60, arkeoloji: 120,
  yenikapi: 60, galataeminonu: 30, topkapi: 240, sultanahmet: 60,
  galata: 60, modern: 120, karakoy: 60, pera: 120,
  haskoy: 60, rahmikoc: 240, galatakarakoy: 30, aynalikavak: 60,
  emirgan: 120, belgrad: 240, rumeli: 60, tarabya: 60,
  sabanci: 120, arboretum: 120, yenikoy: 60, asiyan: 60,
  mihrabat: 120, hidiv: 120, anadoluhisari: 60, cubuklu: 60,
  polonezkoy: 240, cambillur: 120, kucuksu: 60, anadolukavagi: 120,
  buyukada: 240, dilburnu: 120, heybeliada: 240, burgazada: 240,
  degirmenburnu: 120, adalarmuzesi: 60, saitfaik: 60, inonu: 60,
};

export function formatVisitMinutes(minutes: number, language: "tr" | "en") {
  return minutes < 60 ? `${minutes} ${language === "tr" ? "dk" : "min"}`
    : `${minutes / 60} ${language === "tr" ? "saat" : "h"}`;
}
