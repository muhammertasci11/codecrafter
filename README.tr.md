<div align="center">

<img src="docs/icon.png" width="96" height="96" alt="CodeCrafter" />

# CodeCrafter

**RPG gibi oynanan bir programlama kursu. Altı bölüm, 18 görev, altı boss — kodunu gerçekten çalıştıran bir editörde.**

[![License: MIT](https://img.shields.io/github/license/muhammertasci11/codecrafter?style=flat-square&label=license)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js-16.2.6-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Chapters](https://img.shields.io/badge/chapters-6%20%C2%B7%2018%20challenges-22d3ee?style=flat-square)
![Languages](https://img.shields.io/badge/languages-24-8b5cf6?style=flat-square)

[Web sitesi](https://muhammertasci11.github.io/codecrafter/) &nbsp;·&nbsp; [Demoyu oynat](https://codecrafter-chi.vercel.app/game) &nbsp;·&nbsp; [Sürümler](https://github.com/muhammertasci11/codecrafter/releases) &nbsp;·&nbsp; [Sorunlar](https://github.com/muhammertasci11/codecrafter/issues)

[English](README.md) &nbsp;·&nbsp; **Türkçe** &nbsp;·&nbsp; [Deutsch](README.de.md) &nbsp;·&nbsp; [Français](README.fr.md) &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; [日本語](README.ja.md)

</div>

<p align="center">
  <img src="docs/shots/codecrafter-demo.gif" width="900" alt="Animasyonlu demo: CodeCrafter karşılama ekranı, dil seçici, giriş hikâyesi sahnesi, bir quiz görevi, Monaco editörüne yazılan bir kod görevi ve yeşil başarı bandı." />
</p>

<p align="center"><sub>Yerel derlemeden kaydedildi: bir dil seç, giriş sahnesini oku, quiz'i cevapla, Monaco'ya tek satır JavaScript yaz ve testlerin yeşile dönmesini izle.</sub></p>

CodeCrafter programlamanın temellerini rol yapma oyunu gibi öğretir. Altı bölüm — temeller, döngüler, fonksiyonlar, diziler, nesneler ve ES6+ modern JavaScript — üçer görev barındırır ve üç aşamalı bir boss ile biter. Görevler VS Code'un editörü **Monaco**'da çözülür; Çalıştır düğmesi kodunu sunucuya gönderir, kod orada görevin kendi test betiğiyle çalıştırılır ve ilk başarısız doğrulama çıktı kutusuna döner. Bir bölüm, boss'u yenilene kadar kilitli kalır.

Oyun arayüzü Türkçedir. Karşılama ekranı 17 arayüz diline çevrilmiştir ve görev içeriği — soru metni, başlangıç kodu, test betiği ve ipucu — **24 programlama dili** için vardır. Gerçekten çalışan üç dil JavaScript, Python ve Java'dır; diğer 21 dil kavram düzeyinde içerik taşır.

> **Resmî bağlantılar**
>
> - Web sitesi: [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/)
> - Kod: [github.com/muhammertasci11/codecrafter](https://github.com/muhammertasci11/codecrafter)
> - Yayındaki demo: [codecrafter-chi.vercel.app](https://codecrafter-chi.vercel.app/game) — daha eski bir derleme; bu depo Monaco'lu sürümü içerir. APK ve başka resmî indirme yoktur.

## Neden CodeCrafter

- **Gerçek kod, gerçekten çalıştırılır.** Her görev bir başlangıç dosyası, bir test betiği ve bir ipucu ile gelir. Gönderdiğin kod sunucuda çalışır (`/api/run`, `/api/run/python`, `/api/run/java`) ve gördüğün hata, senin kodunun ürettiği hatadır.
- **Omurgası olan bir kurs.** Altı bölüm birbirini sırayla açar. Her bölüm, tek bir can barının arkasında art arda üç problem soran bir boss ile biter; üç aşamayı da geçmek sonraki bölümü açar ve bir yetenek puanı kazandırır.
- **Skor tutan oyun sistemleri.** 18 görev (14 kod, 2 quiz, 2 sürükle-bırak), her geçişte +50 XP ve +2 para, her 10 dakikada bir yenilenen beş enerji, günlük seri, profilde sekiz rozet, para dükkânı, kozmetikler ve her bölümün kavramı için çevirmeli kartlardan oluşan bir Codex.
- **Tek kod tabanında 24 dil.** `src/lib/challenges/` altında her dil için tek dosya, 18 görevin tamamının başlangıç kodunu, testlerini ve ipucunu tutar; yani yeni bir dil bir veri dosyasıdır, baştan yazım değil.
- **Hesapsız oynanır, istersen eşitlenir.** İlerleme `localStorage` içinde yaşar. Kayıt olmak (bcrypt ile hash'lenen kullanıcı adı ve parola) ilerlemeyi sunucuya eşitler ve liderlik tablosuna sokar; Firebase ile Google girişi isteğe bağlıdır.
- **Bugün web, ağaçta bir Android kabuğu.** Uygulama Next.js 16 (App Router), React 19 ve Tailwind CSS 4 ile yazılmıştır; `android/` altında bir Capacitor projesi durur.

## Hızlı başlangıç

1. **Bir dil seç** — karşılama ekranı JavaScript ve Python'dan Haskell ve Julia'ya 24 dil sunar. Seçimin, sonraki her görevin başlangıç kodunu, test betiğini ve ipucunu belirler.
2. **Üç görevi bitir** — kod yaz, quiz'i cevapla ya da ifadeleri doğru sıraya sürükle. Yanlış cevap beş enerjiden birini götürür; sonraki enerji, son harcamadan 10 dakika sonra gelir.
3. **Boss'u yen** — tek can barının arkasında art arda üç problem. Üç aşamayı da geçmek sonraki bölümü açar, bir yetenek puanı kazandırır ve sonraki hikâye sahnesini gösterir.
4. **Seviye atla** — geçilen her görev +50 XP ve +2 para öder. Para ve XP profilde seri, rozet ve sahip olunan yeteneklerin yanında görünür; dükkân enerji paketi, para paketi ve reklamsız sürüm satar, Codex ("Yetenekler" sekmesi) her bölüm için bir kavram kartı tutar.
5. **Eşitle (isteğe bağlı)** — ilerlemeyi sunucuya kaydetmek ve liderlik tablosunda görünmek için hesap aç.

## Oyna

| Nerede | Bağlantı | Ne bulursun |
|---|---|---|
| **Web sitesi** | [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/) | İngilizce ve Türkçe açılış sayfası: demo GIF'i, ekran görüntüleri, bölüm listesi, nasıl çalıştığı ve SSS |
| **Yayındaki demo** | [codecrafter-chi.vercel.app/game](https://codecrafter-chi.vercel.app/game) | Monaco'dan önceki **daha eski bir derleme**; açılması 15–20 saniye sürebilir |
| **Yerel derleme** | `npm run dev` → `http://localhost:3000` | Bu kaynak: Monaco editörü, üç çalıştırma rotası, ekran görüntülerindeki her şey |

> **Yayındaki demo bu kaynak değildir.** Vercel dağıtımı Monaco editöründen ve mevcut bölüm akışından öncesine aittir. GIF ile ekran görüntülerinin gösterdiğini görmek için depoyu yerelde çalıştır. Çalıştırma rotaları Next.js route handler'dır ve bir Node sunucusuna ihtiyaç duyar; yani statik bir barındırma yetmez. Python ve Java rotaları ayrıca o makinenin `PATH`'inde `python` ile `javac`/`java` ister.

**Android.** `android/` altında barındırılan bir URL'yi yükleyen bir Capacitor kabuğu (`com.codecrafter.app`) var ve `.github/workflows/build-apk.yml` APK üretmek için yazılmış. İş akışı şu anda devre dışı, bugüne dek hiç APK yayımlanmadı ve Capacitor yapılandırması hâlâ eski bir Netlify adresini gösteriyor — Android derlemesini tamamlanmamış say.

## Nasıl çalışır

```mermaid
flowchart LR
    P["Oyuncu<br/>tarayıcı"] --> W["Karşılama ekranı<br/>24 dil"]
    W --> C["Bölüm<br/>3 görev"]
    C -->|"Çalıştır"| R["POST /api/run<br/>sunucu kodu testlere karşı çalıştırır"]
    R -->|"geçti"| X["+50 XP · +2 para"]
    R -->|"kaldı"| E["−1 enerji"]
    C -->|"3 görev bitti"| B["Boss<br/>3 aşama · 3 can"]
    B -->|"3 aşama geçildi"| N["Sonraki bölüm açılır<br/>+1 yetenek puanı"]
    N --> C
```

- **Karşılama ekranı** — 24 dilden birini ve 17 arayüz dilinden birini seç. Seçim `localStorage` içinde saklanır (`codecrafter_language`, `codecrafter_ui_language`) ve hangi dilin görev içeriğinin yükleneceğini belirler.
- **Görevler** — üç tür aynı çerçeveyi paylaşır: kod görevleri (Monaco ve Çalıştır düğmesi), quiz görevleri (çoktan seçmeli) ve sürükle-bırak görevleri (ifadeleri sıraya diz). Her bölümde üç görev, ardından boss gelir.
- **Çalıştırma** — Çalıştır düğmesi `{ code, tests }` gövdesini `/api/run` (JavaScript), `/api/run/python` veya `/api/run/java` adresine POST eder. Rota iki metni tek programda birleştirir, zaman aşımıyla çalıştırır ve `{ passed, error }` döndürür. Geçilen aşama görevin başarı bandını açar ve ödülü öder.
- **Enerji ve seri** — varsayılan olarak beş enerji. Yanlış cevap birini götürür; beşe kadar her 10 dakikada bir enerji yenilenir. Yeni bir gün oynamak profildeki seriyi uzatır.
- **Boss'lar** — boss başına üç aşama, tek can barı. Başarısız deneme bir can götürür; üç aşamayı geçmek boss'u bitirir, bir yetenek puanı ekler ve `currentSection` değerini ilerletir.
- **Kalıcılık** — yerel oyun için `localStorage` içindeki `codecrafter_progress`. Hesap açıldığında `POST /api/progress/sync` aynı nesneyi Turso (libSQL) içine, Turso yapılandırılmamışsa yerel SQLite dosyasına yazar.

## Özellikler

| Özellik | Ne yapar |
|---|---|
| **Monaco editörü** | Satır numaraları, JavaScript, Python ve Java için sözdizimi renklendirmesi, özel koyu tema ve göreve özel başlangıç dosyasıyla VS Code editörü |
| **Gerçekten çalışan testler** | Her görevin gerçek bir test betiği vardır; sunucu kodu ve testleri birlikte çalıştırır, ilk hata mesajını döndürür |
| **Üç görev türü** | Altı bölüme dağılmış kod (14), quiz (2) ve sürükle-bırak (2) görevleri |
| **Altı üç aşamalı boss** | Syntax Şeytanı, Sonsuz Döngü Canavarı, Kod Kralı, Dizi Ustası, JSON Canavarı ve ES6 Titanı; her biri ipuçları ve can barıyla |
| **XP, para, enerji, seri** | Geçilen görev başına +50 XP ve +2 para, yenilenen beş enerji, günlük seri sayacı |
| **Sekiz rozet** | İlk görevden 18 görevin tamamına ve altı boss'un hepsine uzanan profil başarımları |
| **Codex** | Altı çevirmeli kart — bir yüzünde kavram, diğerinde örnek kod — ve bölüm başına ilerleme |
| **Para dükkânı ve kozmetikler** | Enerji paketleri, para paketleri, reklamsız sürüm, VIP (`PurchaseService.ts` içinde fiyatlı), görünümler ve reklam anahtarları |
| **24 dil** | Çalıştırıcısı olan JavaScript, Python ve Java; başlangıç kodu, test ve ipucu içeren 21 dil daha |
| **17 arayüz dili** | Karşılama ekranı arayüz dilini görev dilinden bağımsız seçer |
| **Hesaplar ve eşitleme** | bcrypt ile kullanıcı adı/parola kaydı, isteğe bağlı Firebase Google girişi, ilerleme eşitleme, ilk 50 liderlik tablosu |
| **Reklam ve ödeme** | Yapılandırıldığında web'de AdSense birimleri, ödüllü video ve geçiş reklamı yardımcıları, Gumroad ödeme bağlantıları ve lisans doğrulaması |
| **Web ve Android** | Next.js üretim derlemesi; `android/` içinde Capacitor kabuğu (yayımlanmış APK yok) |

## Ekran görüntüleri

| Bölüm haritası | Görev editörü |
|:--:|:--:|
| ![Bölüm haritası](docs/shots/map.jpg) | ![Görev editörü](docs/shots/editor.jpg) |

| Boss savaşı | Görev geçildi |
|:--:|:--:|
| ![Boss savaşı](docs/shots/boss.jpg) | ![Görev geçildi](docs/shots/challenge.jpg) |

| Codex | Bir dil seç |
|:--:|:--:|
| ![Codex](docs/shots/codex.jpg) | ![Dil seçici](docs/shots/language-select.jpg) |

| Para dükkânı | Profil |
|:--:|:--:|
| ![Para dükkânı](docs/shots/shop.jpg) | ![Profil](docs/shots/profile.jpg) |

<sub>Tüm ekran görüntüleri çalışan yerel derlemenin 1440×900 kırpmalarıdır (oyun arayüzü Türkçe).</sub>

## Mimari

| Bileşen | Sorumluluğu |
|---|---|
| `src/app/page.tsx` | Web uygulamasının kendi Türkçe açılış ekranı |
| `src/app/game/page.tsx`, `src/app/game/client.tsx` | Oyun kabuğu: görünüm yönlendirme, gezinme, giriş penceresi, eşitleme tetikleyicileri |
| `src/lib/gameState.tsx` | React context: ilerleme modeli, XP/para/enerji/seri mantığı, dil listesi, `localStorage` kalıcılığı |
| `src/lib/gameData.ts` | Altı bölüm, 18 görev, altı boss, hikâye sahneleri, yetenek kataloğu |
| `src/lib/challenges/*.ts` | Dil başına tek dosya (24 dosya): her görevin başlangıç kodu, testi ve ipucu |
| `src/lib/codexData.ts`, `src/lib/cosmeticsData.ts` | Codex kavram kartları ve kozmetik eşyalar |
| `src/lib/i18n.ts` | Karşılama ekranı için 17 arayüz çevirisi ve 24 dilin adları |
| `src/components/ChallengeScreen.tsx` | Görev çerçevesi ve kod, quiz, sürükle-bırak görev türleri |
| `src/components/BossFight.tsx` | Can barlı üç aşamalı boss savaşı |
| `src/components/SkillTree.tsx` | Codex: altı kavram çevirme kartı |
| `src/components/Profile.tsx`, `HesabimModal.tsx`, `shop/ShopScreen.tsx` | Profil, rozetler, dükkân, reklam anahtarı ve satın almalar |
| `src/components/Leaderboard.tsx` | İlk 50 liderlik tablosu |
| `src/app/api/run/route.ts`, `run/python/route.ts`, `run/java/route.ts` | Kod çalıştırma rotaları |
| `src/app/api/auth/*`, `progress/sync`, `leaderboard` | Hesaplar, ilerleme eşitleme ve liderlik tablosu |
| `src/app/api/payment/*`, `ads/*` | Gumroad ödeme ve doğrulama, reklam geliri uçları |
| `src/lib/db/index.ts` | Turso / yerel SQLite bağlantısı ve şema |
| `src/components/ads/*`, `src/lib/ads/*` | AdSense birimleri, mobil ve web reklam servisleri, ödüllü video |
| `android/` | Capacitor Android kabuğu |

**API rotaları**

| Rota | Yöntem | Amaç |
|---|---|---|
| `/api/auth/register`, `/api/auth/login` | POST | Hesap aç veya giriş yap; bearer token döndürür |
| `/api/progress/sync` | GET, POST | Giriş yapmış oyuncunun kayıtlı ilerlemesini oku veya değiştir |
| `/api/leaderboard` | GET, POST | Puana göre ilk 50, ya da yeni puan gönder |
| `/api/run`, `/api/run/python`, `/api/run/java` | POST | `{ code, tests }` çalıştır ve `{ passed, error }` döndür |
| `/api/payment`, `/api/payment/verify` | POST | Gumroad ürün bağlantısı, Gumroad lisans doğrulaması |
| `/api/ads/earn`, `/api/ads/withdraw` | POST | Giriş yapmış hesaba reklam geliri ekle veya çek |

## Gönderilen kodu çalıştırma

Üç çalıştırma rotası tarayıcının gönderdiği her şeyi çalıştırır. Oyunun amacı budur ve aynı zamanda başlıca sınırıdır.

| Rota | Dil | Gönderim nasıl çalışır | Zaman aşımı |
|---|---|---|---|
| `POST /api/run` | JavaScript | Node `vm` bağlamı | 2 sn |
| `POST /api/run/python` | Python | Geçici `.py` dosyası, `python` alt süreci | 5 sn |
| `POST /api/run/java` | Java | `Main.java` içeren geçici dizin, `javac -d`, sonra `java -cp` | Derleme 10 sn, çalıştırma 5 sn |

- **İstek** `{ "code": "...", "tests": "..." }`; **yanıt** `{ "passed": true }` ya da `{ "passed": false, "error": "..." }`. Kısa bir sarmalayıcı kodu ve testleri birleştirir ve yalnızca tüm testler geçtiğinde `ALL_TESTS_PASSED` yazar.
- **Node `vm` bağlamı bir güvenlik sınırı değildir**, alt süreç de değildir. Bu haliyle bir gönderim sunucu sürecinin erişebildiği dosyaları okuyup yazabilir, ağa çıkabilir ve zaman aşımına kadar CPU tüketebilir. Bu derlemeyi kendin, bir sınıf ya da güvendiğin bir grup için çalıştır — herkese açık bir kum havuzu olarak değil.
- **Herkese açık bir dağıtımın ihtiyacı** — şunlardan biri: her çalıştırma için tek kullanımlık bir konteyner (nsjail, gVisor, Firecracker) ya da üçüncü taraf bir çalıştırma servisi; ağ çıkışının ve dosya yazmanın engellenmesi; sıkı bir duvar saati ve bellek sınırı; rotaların önünde hız sınırı.
- **Hesaplar da demo düzeyindedir.** Bearer token, `id:kullaniciadi` metninin base64 hali; imzalı bir token değil, bu yüzden taklit edilebilir. Liderlik puanı (`10 × görev + 50 × boss`) ve reklam geliri tutarları istemcide hesaplanır. Önemsediğin bir parolayı burada kullanma. Ayrıntılar için [SECURITY.md](SECURITY.md).

## Kaynaktan derleme

Node.js 20 veya üzeri gerekir. Python 3 ve bir JDK yalnızca `/api/run/python` ve `/api/run/java` için gerekir.

```bash
git clone https://github.com/muhammertasci11/codecrafter.git
cd codecrafter
npm install
cp .env.example .env.local   # isteğe bağlı: Turso, Gumroad, AdSense
npm run dev                  # http://localhost:3000
```

Üretim derlemesi için: `npm run build`, ardından `npm run start`. `TURSO_DATABASE_URL` yoksa tablolar `data/codecrafter.db` içinde oluşturulur (`DB_PATH` ile değiştirilebilir).

| Değişken | Tanımlıysa etkisi |
|---|---|
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | Hesaplar, ilerleme ve liderlik tablosu yerel SQLite dosyası yerine Turso (libSQL) içinde tutulur |
| `GUMROAD_TOKEN`, `GUMROAD_PRODUCT_ID` | `/api/payment` ürünün Gumroad kısa adresini çözer; yoksa demo modunda yayındaki oyuna bağlantı döndürür |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID`, `NEXT_PUBLIC_ADSENSE_AUTO_ADS`, `NEXT_PUBLIC_ADSENSE_BANNER_SLOT`, `NEXT_PUBLIC_ADSENSE_INTERSTITIAL_SLOT`, `NEXT_PUBLIC_ADSENSE_NATIVE_SLOT` | AdSense birimleri; boşsa hiç reklam gösterilmez |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID` | Google giriş düğmesini etkinleştirir; boşsa düğme gizlenir |

`.env.local` dosyasını asla commit etme. Vercel ve Netlify yapılandırmaları (`vercel.json`, `netlify.toml`) depoda durur.

## SSS

**Yayındaki demo bu kaynakla aynı mı?** Hayır. `codecrafter-chi.vercel.app`, Monaco'lu sürümden önceki bir dağıtımdır. Ekran görüntülerindeki ve GIF'teki her şey deponun şu halinden gelir.

**Neyi ücretsiz, ne para kazanıyor?** Kaynak MIT lisanslıdır ve oyun yerelde hiçbir anahtar olmadan tamamen oynanabilir. Yayındaki derleme isteğe bağlı AdSense birimleri, para ve enerji paketleri, 4,99 $'a reklamsız sürüm ve 9,99 $'lık tam oyun düğmesi taşır; ortam değişkenleri ve Gumroad ürünü yapılandırılmadığında bu yüzeylerin hepsi gizli ya da etkisiz kalır.

**Hesapsız oynayabilir miyim?** Evet. İlerleme tarayıcıda saklanır. Kayıt olmak onu sunucuya eşitler ve liderlik tablosuna çıkaran da bu eşitlemedir.

**Hangi diller gerçekten çalıştırılabilir?** Üç çalıştırma rotası üzerinden JavaScript, Python ve Java. Diğer 21 dil (TypeScript, C#, C++, C, Go, Rust, Kotlin, Swift, PHP, Ruby, Scala, Dart, R, Haskell, Lua, Perl, Julia, SQL, Bash, HTML, CSS) 18 görevin tamamı için başlangıç kodu, test ve ipucu taşır; ancak Çalıştır'a basmak henüz var olmayan bir rotayı çağırır.

**Arayüz çevrildi mi?** Karşılama ekranı 17 arayüz dili konuşur. Oyun arayüzünün geri kalanı ve görev metinleri Türkçedir; görev içeriğinin kendisi 24 dilde vardır.

**Android uygulaması var mı?** İndirme olarak yok. `android/` altında bir Capacitor kabuğu ve bir APK iş akışı var; ancak iş akışı devre dışıdır ve hiç APK yayımlanmamıştır. `public/version.json` dosyası hâlâ hiç yayımlanmamış bir sürümün APK adresini gösteriyor.

**Boss savaşı neden üç yanlış cevaptan sonra duruyor?** Bir boss'un üç canı ve üç aşaması vardır. Her yanlış cevap bir can ve bir enerji götürür; üç canı da (ya da son enerjini) kaybetmek denemeyi bitirir. Tekrar Dene, boss'u birinci aşamadan dolu can barıyla yeniden başlatır; bir aşamayı geçmek sonraki aşama için barı doldurur.

**Bir dil ya da görev nasıl eklerim?** `src/lib/challenges/` içine bir dosya ekle ya da düzenle (dil başına bir dosya, görev kimliğiyle anahtarlanır) ve kimliği `src/lib/gameData.ts` ile `src/lib/gameState.tsx` içine kaydet. Önce [CONTRIBUTING.md](CONTRIBUTING.md) dosyasını oku; küçük ve odaklı pull request'ler incelenmesi en kolay olanlardır.

**Proje şu anda derleniyor mu?** Evet — `npm run build`, Next.js 16.2.6 üzerinde 15 sayfa ve 11 API rotasıyla tamamlanıyor.

## Yol haritası

Sabit bir sürüm takvimi yok. Henüz bitmediği bilinenler, kabaca önem sırasıyla:

- **Çalıştırma rotalarını kum havuzuna almak** (konteyner ya da çalıştırma servisi, dışa çıkış yasak, hız sınırları) — dağıtımı herkese açmadan önce.
- **Base64 bearer token yerine imzalı oturumlar** ve liderlik tablosu için sunucu tarafında puan hesabı.
- **Daha fazla dil için çalıştırıcı** — 21 dilin içeriği zaten yazılı.
- **Kurulup canlı bir sunucuya bağlanan bir APK** — iş akışını etkinleştir, `capacitor.config.json` ve `public/version.json` dosyalarını güncelle.
- **Bir yetenek ekranı** — yetenek puanları veriliyor ve profilde sayılıyor, `gameData.ts` içinde altı yetenek tanımlı; ancak puan harcanacak bir ekran henüz yok.

Fikirler ve hata bildirimleri [Issues](https://github.com/muhammertasci11/codecrafter/issues) üzerinden izlenir.

## Katkı

Pull request'ler ve hata bildirimleri memnuniyetle karşılanır. Büyük değişiklikler için önce bir issue aç, her pull request'i tek bir konuya odakla ve nasıl test ettiğini yaz. PR açmadan önce `npm run build` ve `npm run lint` çalıştır; görsel değişikliklerde ekran görüntüsü ekle. Görev içeriği değişiklikleri mevcut başlangıç kodu, test ve ipucu yapısını korumalıdır ki diğer 23 dil dosyası aynı hizada kalsın. Tam kontrol listesi için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bak.

## Diller

Bu belgeler altı dilde yayımlanır.

[English](README.md) &nbsp;·&nbsp; **Türkçe** &nbsp;·&nbsp; [Deutsch](README.de.md) &nbsp;·&nbsp; [Français](README.fr.md) &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; [日本語](README.ja.md)

## Yazar

**[Muhammer Taşçı](https://muhammertasci11.github.io/)** — Mekatronik Mühendisliği öğrencisi, yazılım ve otomasyon geliştiricisi.

## Lisans

MIT — bkz. [LICENSE](LICENSE).
