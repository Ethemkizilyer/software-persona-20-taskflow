# TaskFlow - Proje Tanitim Dokumani

## Amac ve senaryo

Bir yazilim ekibinde gorevlerin sorumlusu, onceligi ve ilerleme durumu tek bir yerde izlenmediginde is dagilimini takip etmek zorlasir. TaskFlow, bu ihtiyaci karsilamak icin Node.js ve Express.js ile gelistirilmis bir REST API prototipidir. Egitim amaci disinda gercek kisi verisi veya uretim ortami bilgisi kullanmaz.

## Sistem ozeti

Gorev kaynaklari JSON formatinda sunulur. Bir gorev; `id`, `title`, `description`, `assignee`, `priority`, `status` ve `createdAt` alanlarina sahiptir. API; gorev ekleme, listeleme, tekil gorev gosterme, guncelleme ve silme islemlerini destekler. Logger middleware, her istegin HTTP metodunu, endpoint'ini ve ISO zaman damgasini konsola yazar.

## Endpoint tasarimi

Temel kaynak `/tasks` yoludur. `POST /tasks` yeni gorev olusturur; `GET /tasks` listeyi dondurur; `GET /tasks/:id` bir gorevi getirir; `PATCH` veya `PUT /tasks/:id` gunceller; `DELETE /tasks/:id` siler. Gecersiz alanlar icin HTTP 400, bulunamayan kayitlar icin HTTP 404 kullanilir. Durum/oncelik filtreleri ve raporlama uclari egitim brief'indeki opsiyonel pratiklere karsilik gelir.

## Sinirlar ve sonraki adim

Bu surumde veri bellek ici tutulur ve sunucu yeniden baslatilinca sifirlanir. Kalici veritabani, kimlik dogrulama ve yetkilendirme egitim kapsaminda uygulanmamistir. Sonraki iterasyonda kalici depolama, daha ayrintili yetki rolleri ve uca uca testler eklenebilir.
