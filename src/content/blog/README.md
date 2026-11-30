# Blog Yazısı Ekleme Rehberi (Git Tabanlı CMS)

Yeni bir blog yazısı eklemek için bu klasöre (`src/content/blog/`) yeni bir `.md` dosyası eklemeniz yeterlidir (GitHub web arayüzünden **Add file → Create new file** diyerek bile ekleyebilirsiniz).

## Örnek Dosya (`src/content/blog/yeni-yazi-slug.md`)

```markdown
---
title: "Yazının Başlığı"
slug: "yeni-yazi-slug"
excerpt: "Google ve blog listesinde görünecek 1-2 cümlelik özet."
category: "yazı"
readTime: 5
publishedAt: "2026-12-01"
image: "mediterranean"
imageAlt: "Görselin açıklaması"
keywords: "yalova diyetisyen, anahtar kelime 1, anahtar kelime 2"
---

Giriş paragrafı...

## Alt Başlık

- **Madde başlığı:** Açıklama
- **Diğer madde:** Açıklama

*Bu yazı genel bilgilendirme amaçlıdır.*
```

### Kullanılabilir Hazır `image` Anahtarları
- `mediterranean` — Akdeniz beslenmesi görseli
- `weight` — Yeme davranışı / sürdürülebilir beslenme görseli
- `protein` — Protein kaynakları görseli
- `water` — Su ve hidrasyon görseli
- `clinic` — Yalova kliniği yüz yüze danışmanlık görseli
- `online` — Online danışmanlık görseli
- Veya doğrudan `/gorsel-adi.webp` / `https://...` şeklinde harici görsel URL'si.

Değişiklik `main` dalına kaydedildiğinde GitHub Actions otomatik olarak yeni yazıyı derler, statik HTML olarak pre-render eder, `sitemap.xml`, `rss.xml` ve `llms.txt` dosyalarını güncelleyip yayınlar.
