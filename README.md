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

`npm test` CRUD, doğrulama, logger ve rapor senaryolarını çalıştırır. Postman koleksiyonu `postman/TaskFlow.postman_collection.json` içindedir. Kısa sistem özeti `docs/PROJECT_OVERVIEW.md` dosyasındadır.

Bu eğitim sürümünde kayıtlar bellekte tutulur; sunucu yeniden başlatıldığında örnek veri sıfırlanır. Kalıcı veri tabanı veya kimlik doğrulama kapsam dışıdır.
