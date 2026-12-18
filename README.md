# TaskFlow — Görev Yönetimi API'si

Küçük bir yazılım ekibinin görev akışını modelleyen REST API. Proje; CRUD uç noktaları, istek günlüğü, girdi doğrulama, filtreleme, arama ve özet raporlarını kapsar.

**Kaynak kod:** https://github.com/Ethemkizilyer/software-persona-20-taskflow

## Gereksinimler ve çalıştırma

- Node.js 20 veya üzeri
- npm

```bash
npm ci
npm start
```

API `http://localhost:3000` adresinde açılır. Geliştirme kipinde `npm run dev`, testlerde `npm test` kullanılır.
Swagger UI: `http://localhost:3000/docs/`. Makinece okunabilir OpenAPI sözleşmesi: `http://localhost:3000/openapi.json`.

## Uç noktalar

| Yöntem | Yol | Açıklama |
|---|---|---|
| GET | `/health` | Servis sağlık kontrolü |
| GET | `/tasks` | Görev listesi; durum, öncelik, atanan kişi, sıralama ve sayfalama filtreleri |
| POST | `/tasks` | Görev oluşturma |
| GET | `/tasks/:id` | Görev ayrıntısı |
| PATCH / PUT | `/tasks/:id` | Görev güncelleme |
| DELETE | `/tasks/:id` | Görev silme |
| GET | `/tasks/search?keyword=api` | Metin arama |
| GET | `/tasks/assignee/:assignee` | Atanan kişiye göre listeleme |
| GET | `/reports/summary` | Görev durum özeti |
| GET | `/reports/completed` | Tamamlanan görevler |
| GET | `/reports/pending` | Bekleyen görevler |

Öncelikler `low`, `medium`, `high`; durumlar `todo`, `in_progress`, `completed` değerlerini alır. Hatalı istekler HTTP 400 ile açıklanır.

## Test ve veri saklama

`npm test` CRUD, doğrulama, logger, raporlar, PUT/PATCH davranışı ve Swagger uçlarını doğrular. Postman koleksiyonu `postman/TaskFlow.postman_collection.json` içindedir. Postman Desktop Collection Runner ekran görüntüsü `postman/evidence/TaskFlow_Postman_Desktop_Run.png` dosyasında; 6 istek ve 9 assertion için makinece okunabilir CLI/YAML ek kanıtları `postman/results/` altındadır. Önerilen okuma sırası ve katman açıklamaları `docs/LEARNING_GUIDE.md` dosyasındadır; proje senaryosu `docs/PROJECT_OVERVIEW.md` içindedir.

## API tasarımı

- `POST` yeni kaynak oluşturur ve `201` döndürür.
- `PUT` düzenlenebilir alanların tamamını değiştirir; `PATCH` yalnızca gönderilen alanları günceller.
- Liste yanıtları `{ data, count, total, page, limit }` biçimindedir; ayrıntı yanıtları `{ data }` kullanır.
- Geçersiz gövde `400`, bulunmayan kaynak `404`, beklenmeyen hata `500` ile döner.
- `GET /docs/` OpenAPI sözleşmesinden Swagger UI üretir; sözleşme `docs/openapi.json` içinde sürümlenir.

Bu eğitim sürümünde kayıtlar bellekte tutulur; sunucu yeniden başlatıldığında örnek veri sıfırlanır. Kimlik doğrulama, kalıcı veri tabanı, rate limiting ve production dağıtımı kapsam dışıdır; gerçek serviste eklenmeleri gerekir.
