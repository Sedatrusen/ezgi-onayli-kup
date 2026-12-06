/**
 * Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik
 * uyumu kapsamında, web sitesinde gösterilen Google yorumlarından:
 * - Sayısal kilo / süre / sonuç vaadi (ör. "1 ayda 6,5 kilo", "-11 kilo"),
 * - Yağ yakımı veya kesin sonuç iddiası ("saf yağdan", "kilo verdim"),
 * - Abartılı/mucizevi ifadeler veya yetki dışı tıbbi branş atıfları ("sihirli", "psikiyatri")
 * içeren değerlendirmeleri filtreler. Yalnızca genel iletişim, ilgi ve süreç memnuniyeti
 * yorumları sitede listelenir; tüm yorumlara Google Haritalar bağlantısından ulaşılır.
 */
const DISALLOWED_REVIEW_PATTERNS: RegExp[] = [
  /\d/,
  /(?:saf\s*yağ|yağdan|yağ\s*yakt|kilo\s*verdim|kiloya\s*düşt|kiloydum|vermesinde|bir\s*buçuk\s*ay|ikinci\s*hafta|\bkg\b)/i,
  /(?:sihirli|mucize|garanti|kesin\s*sonuç|psikiyatr|tedavi\s*etti|kesinlikle\s*aç)/i,
];

export function normalizeReviewText(raw: string): string {
  return raw.trim().replace(/^[“"']+\s*|\s*[”"']+$/g, '').trim();
}

export function isCompliantReview(text: string): boolean {
  const normalized = normalizeReviewText(text);
  if (!normalized) return false;
  return !DISALLOWED_REVIEW_PATTERNS.some((pattern) => pattern.test(normalized));
}
