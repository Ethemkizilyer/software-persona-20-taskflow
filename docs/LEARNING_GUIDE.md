# TaskFlow backend: okuma ve öğrenme rehberi

Bu proje küçük tutuldu; amaç Express istek akışını katmanlar arasında izleyebilmektir. Kod okurken şu sırayı izleyin.

## 1. Uygulama nasıl ayağa kalkıyor?

- `src/server.js` portu ortam değişkeninden alır ve uygulamayı dinlemeye başlar.
- `src/app.js` middleware sırasını, sağlık kontrolünü, dokümantasyonu, route'ları ve son hata yanıtlarını bir araya getirir.
- `createApp` bir factory olduğu için testler her seferinde izole store ve logger verebilir; testler gerçek port 3000'e bağlı kalmaz.

## 2. Bir POST isteğini takip edin

`POST /tasks` akışı:

1. `express.json` JSON gövdesini ayrıştırır ve boyutunu sınırlar.
2. `requestLogger` isteğin metodunu, yolunu, yanıt durumunu ve süresini kaydeder.
3. `validateTask` gövdeyi kontrol eder; hatalı istekler store'a ulaşmadan `400` alır.
4. Route, store'un `create` metodunu çağırır ve HTTP `201` ile kaynak gövdesini döndürür.

Bu ayrım önemlidir: route HTTP sözleşmesini bilir; store veri saklama ayrıntısını yönetir.

## 3. PUT ve PATCH farkı

- `PUT /tasks/:id` tam düzenlenebilir içerik bekler. Gönderilmeyen `status`, `todo` varsayımına döner; `id` ve `createdAt` korunur.
- `PATCH /tasks/:id` yalnızca gönderilen alanları değiştirir. Boş nesne ve yazılamayan alanlar reddedilir.

`src/data/taskStore.js` şu an bellek içi bir repository/store örneğidir. Veritabanına geçerken route sözleşmesini koruyup bu katmanı kalıcı bir repository ile değiştirmek uygun bir sonraki adımdır.

## 4. Sözleşme ve test

- `docs/openapi.json`, istek/yanıt şemalarını ve durum kodlarını tanımlar.
- `/docs/`, aynı sözleşmeden etkileşimli Swagger UI sunar; `/openapi.json` ham sözleşmeyi döndürür.
- `test/tasks.test.js`, API'yi rastgele yerel portta başlatıp HTTP üzerinden sınar. Testler CRUD, doğrulama, filtre/rapor ve dokümantasyon uçlarını kapsar.
- Postman koleksiyonu aynı temel CRUD akışını arayüzden denemek için kullanılabilir.

## Bilinçli sınırlar

Store bellekte olduğundan süreç yeniden başlayınca veriler sıfırlanır. Kimlik doğrulama, yetkilendirme, rate limiting, kalıcı veri tabanı, transaction ve production log altyapısı yoktur. Bunlar üretim servisi için gerekli tasarım başlıklarıdır; bu örnek bunların var olduğunu iddia etmez.
