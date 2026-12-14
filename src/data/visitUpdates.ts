export const visitUpdates: Record<string, {
  checkedAt: string; address: string; source: { title: string; url: string }; note: { tr: string; en: string };
}> = {
  barismanco: {
    checkedAt: "2026-12-13",
    address: "Caferağa Mahallesi, Yusuf Kamil Paşa Sokak No:5, Kadıköy / İstanbul",
    source: { title: "Kadıköy Belediyesi · Barış Manço Evi Ziyaret Bilgileri", url: "https://barismanco.kadikoy.bel.tr/iletisim" },
    note: {
      tr: "Belediyenin ziyaret sayfasında biletlerin yalnız çevrim içi satıldığı, gişede satış olmadığı ve Müzekart’ın geçerli olmadığı belirtiliyor. Bilet ve kapalı gün bilgisini gitmeden resmî sayfadan yeniden kontrol et. Adres doğrulandı; harita işareti giriş kapısı olarak doğrulanmadı.",
      en: "The municipal visitor page states that tickets are sold online only, with no on-site ticket sales, and Müzekart is not accepted. Recheck ticket and closure information on the official page before visiting. The address was checked; the map marker was not verified as an entrance.",
    },
  },
};
