import avatarUrl from "@/assets/avatar.webp";
import type { Content, Profile } from "@/types/content";

import { crocusoftFacts, email, projectFacts, resumeUrl, socials } from "./shared";

const azProfile: Profile = {
  name: "Qalib Qurbanov",
  role: "Proqram təminatı tərtibatçısı",
  headline: "Proqram təminatı tərtibatçısı",
  location: "Bakı, Azərbaycan",
  summary:
    "Mən proqram təminatını başdan sona hazırlayıram — backend API-lardan və verilənlər bazalarından tutmuş, zərif veb interfeyslərə və mobil tətbiqlərə qədər. Fikirləri sürətli, etibarlı və yaxşı dizayn edilmiş məhsullara çevirməyi sevirəm.",
  email,
  resumeUrl,
};

const az: Content = {
  profile: azProfile,
  socials,
  about: {
    paragraphs: [
      "Mən **{years} illik təcrübəyə** malik backend developerəm və əsasən ==.NET== ekosistemində çalışıram. Gündəlik işim və freelance layihələrim arasında daxili alətlərdən tutmuş, bizneslərin gündəlik fəaliyyətində istifadə etdiyi müştəri platformalarına qədər **15+ layihənin** yaradılmasında iştirak etmişəm.",
      "Backend inkişafı ilə yanaşı ==verilənlər bazalarının== dizaynı və optimallaşdırılması, build və deploy üçün ==DevOps== pipeline-larının qurulması və ==Linux== serverlərin əsas administrasiyası ilə də məşğul oluram. ==Frontend== sahəsində müəyyən təcrübəm, ==mobil== sahədə isə bir qədər təcrübəm var.",
      "İşdən kənarda **şosse velosipedimlə** gəzintiyə çıxmağı sevirəm. Bəzən qrup sürüşlərinə qoşuluram, bəzən isə uzun tək marşrutlara çıxıram — bu, yeni yerlər kəşf etmək, fikirləri dağıtmaq və yolun həzzini çıxarmaq üçün əla yoldur. Boş vaxtımın bir hissəsini ==[Half-Life 1](https://en.wikipedia.org/wiki/Half-Life_(video_game))== və ==[Counter-Strike 1.6](https://en.wikipedia.org/wiki/Counter-Strike_(video_game))== kimi klassiklərin əsasında duran ==[GoldSrc](https://en.wikipedia.org/wiki/GoldSrc)== engine ilə nəsə yaratmağa da ayırıram. **[Level dizaynı](blog:level-design)** hazırlayır və server pluginləri yazıram, əsasən yeni funksiyalar əlavə etmək və mövcud oyun prosesini yaxşılaşdırmaq üçün, beləcə oyunçular üçün təcrübəni daha xoş edirəm.",
    ],
    highlights: [
      { label: "Fokus sahələri", value: "Proqram təminatı tərtibatı" },
      { label: "Təcrübə", value: "{years} il" },
      { label: "Layihələr", value: "15+" },
      { label: "Yerləşdiyi yer", value: azProfile.location },
      { label: "Açığam", value: "Tam ştat, freelance, remote işlərə" },
    ],
  },
  experience: [
    // Test qeydləri; real iş yerləri ilə əvəz edin. Səhifə ən yenini yuxarıda göstərir.
    // Aşağıdakı şərhə alınmış qeyd yalnız strukturun yer tutucusudur. Yeni təcrübə əlavə edəndə onu nümunə kimi götürüb kopyalayın, sıfırdan qurmayın.
    // {
    //   role: "Proqram təminatı tərtibatçısı",
    //   org: "Test Company Two",
    //   period: "Sentyabr 2022 — Noyabr 2023",
    //   start: "2022-09",
    //   end: "2023-11",
    //   description: "Test qeydi: müştərilərə yönəlmiş platforma üçün veb xidmətlər və arxa plan işləri hazırlamışam.",
    //   highlights: ["Test nəticə: monolit modulunu ayrıca xidmətə köçürmüşəm.", "Test nəticə: avtomatik build və deploy qurmuşam."],
    //   tags: ["ASP.NET Core", "PostgreSQL", "Docker"],
    // },
    {
      role: "Backend Developeri",
      ...crocusoftFacts,
      period: "Dekabr 2023 — İndiyədək",
      description:
        "Crocusoft-da mən həm hər kəsə açıq, həm də daxili sistemlər üçün müasir .NET stack-i ilə backend həlləri qurur və dəstəkləyirəm.",
      projectsIntro: "Burada üzərində işlədiyim, hər kəsə açıq layihələrdən bəziləri:",
      projects: [
        {
          label: "Crocusoft Korporativ Veb Saytı",
          url: "https://crocusoft.com",
          logo: "/logos/crocusoft.png",
          description: "**Crocusoft** şirkətinin rəsmi veb saytı: ziyarətçilər burada şirkətlə tanış ola, onun **xidmətlərini** kəşf edə, müştərilər üçün hazırladığı **layihələrə** baxa və **şirkət xəbərlərini** izləyə bilərlər.",
        },
        {
          label: "Kapital Bank Karyera Portalı",
          url: "https://careers.bir.az",
          logo: "/logos/kapital-bank.png",
          description: "**Kapital Bankın** **işə qəbul platforması**: namizədlər burada açıq vakansiyalarla tanış ola, müraciət edə və müraciətlərinin gedişatını izləyə bilər, HR komandası isə müraciətlərə baxır, namizədləri müsahibəyə dəvət edir və uyğun istedadları tapır.",
        },
        {
          label: "İslam Əməkdaşlıq Təşkilatının (İƏT) Əmək Mərkəzi",
          url: "https://lc-oic.org",
          logo: "/logos/oic-labour-centre.png",
          description: "**İƏT Əmək Mərkəzinin** rəsmi veb saytı: Bakıda yerləşən bu beynəlxalq təşkilat **30-dan çox ölkə** ilə birgə daha çox iş imkanı yaratmaq, əmək şəraitini yaxşılaşdırmaq və iş yerlərini daha təhlükəsiz etmək üçün çalışır, saytda isə onun fəaliyyəti, tədbirləri və hesabatları paylaşılır.",
        },
        {
          label: "Azərbaycanın Milli Dayanıqlı İnkişaf Məqsədləri (DİM) Portalı",
          url: "https://sdg.azstat.gov.az",
          logo: "/logos/sdg-azstat.ico",
          description: "**Azərbaycan Dövlət Statistika Komitəsinin** **BMT-nin Dayanıqlı İnkişaf Məqsədləri** üzrə rəsmi portalı: ictimaiyyətlə ölkənin prioritetlərini, rəqəmlərlə irəliləyişini və BMT-yə təqdim etdiyi milli hesabatları bölüşür.",
        },
        {
          label: "Maşın və Avadanlıq Ehtiyat Hissələri üzrə Onlayn Marketpleys",
          url: "https://anypartz.com",
          logo: "/logos/anypartz.png",
          description: "Maşın və avadanlıq ehtiyat hissələri üçün veb və mobil versiyası olan **çoxsatıcılı marketpleys**: təchizatçılar məhsullarını yerləşdirir, alıcılar isə ehtiyac duyduqları hissəni asanlıqla tapa, sifariş edə və ya hətta sorğu göndərə bilərlər.",
        },
        {
          label: "SANAT İncəsənət Mərkəzi",
          url: "https://sanat.az",
          logo: "/logos/sanat.svg",
          description: "**SANAT İncəsənət Mərkəzinin** rəsmi veb saytı: musiqi, rəqs, rəssamlıq, heykəltəraşlıq, aktyorluq və şahmat dərslərini, həmçinin dərs cədvəllərini, tədbirləri və mərkəzin **Trinity College London**-un rəsmi imtahan mərkəzi statusunu təqdim edir.",
        },
      ],
      highlightsIntro: "Bu layihələrdə aşağıdakılarla məşğul olmuşam:",
      highlights: [
        "Müasir arxitektura nümunələrindən istifadə edərək miqyaslana bilən backend xidmətləri dizayn etmiş, hazırlamış və dəstəkləmişəm.",
        "Tətbiqin performansını artırmaq üçün relyasion və NoSQL verilənlər bazalarında məlumat girişini tətbiq etmiş və optimallaşdırmışam.",
        "Keşləmə, asinxron emal, monitorinq, loglama və metriklər vasitəsilə tətbiqin sürətini və etibarlılığını artırmışam.",
        "Sabit və etibarlı yerləşdirmələri təmin etmək üçün tətbiqləri Docker ilə konteynerləşdirmişəm.",
      ],
    },
  ],
  projects: [
    {
      ...projectFacts["soundcloud-artwork-downloader"],
      title: "SoundCloud Artwork Downloader",
      kind: "Windows masaüstü aləti",
      description:
        "SoundCloud trek səhifəsini parse edərək üz qabığı şəklini orijinal ölçüdə yükləyən Windows desktop tətbiqi — SoundCloud API açarı tələb olunmur.",
      problem:
        "SoundCloud trekin tam ölçülü üz qabığı şəklini əldə etməyin asan yolunu təklif etmir — API qeydiyyat tələb edir, sayt isə default olaraq yalnız kiçik önizləmə ölçülərini verir.",
      approach:
        "Yapışdırılan trek linkini regex ilə yoxlayan, HtmlAgilityPack ilə trek səhifəsini yükləyən və üz qabığı <img> teqinin src-ni çıxaran WinForms tətbiqi yazdım — sonra tam ölçülü, kəsilməmiş versiyanı almaq üçün URL-in ölçü şəkilçisini \"-original\"-a dəyişdirir və istifadəçinin seçdiyi ölçüdə yükləyir.",
      outcome:
        "Bir neçə klikdə şəkli yadda saxlayan, son istifadə olunan qovluğu və adlandırma seçimini INI konfiqurasiya faylı vasitəsilə yadda saxlayan kiçik, tək məqsədli alət.",
    },
    {
      ...projectFacts["imager"],
      title: "Imager",
      kind: "Windows masaüstü tətbiqi",
      description:
        "Şəkilləri toplu şəkildə ImgBB-yə yükləyən və dərhal paylaşıla bilən linklər verən Windows desktop tətbiqi.",
      problem:
        "Bir neçə şəkli hostinq saytına yükləyib hər birinin linkini ayrı-ayrı toplamaq, bir neçə skrinşotu tez paylaşmaq istəyəndə yavaş və təkrarlanandır.",
      approach:
        "Şəkilləri (və ya bütöv qovluqları) drop zonasına sürükləyib buraxdığın WinForms tətbiqi. Hər fayl icazə verilən uzantılara görə yoxlanılır, ImgBB API-yə ardıcıl yüklənir və JSON cavabı parse edilərək yüklənmiş şəklin linki çıxarılır — hazır linklər bir keçiddə clipboard-a kopyalanır. Həmçinin açıq/tünd tema və sistem trayına yığılma dəstəyi var.",
      outcome: "Çoxaddımlı əl ilə yükləmə-linki-kopyala rutinini tək bir sürükləyib-burax əməliyyatına çevirir.",
    },
    {
      ...projectFacts["always-open-tab-next"],
      title: "Always Open Tab Next",
      kind: "Chrome genişlənməsi",
      description: "Hər yeni vərəqi vərəq xəttinin sonunda yox, hazırda açıq olan vərəqin yanında açan Chrome genişlənməsi.",
      problem:
        "Chrome yeni vərəqləri ən sonda açır — hətta iyirmi vərəq açıq olan araşdırma zamanı da; nəticədə hər yeni səhifə, keçid etdiyiniz səhifədən uzaqda yerləşir.",
      approach:
        "Manifest V3 əsasında, yalnız bir fon service worker-i olan və interfeysi olmayan genişlənmə. O, vərəqin aktivləşməsi və yerinin dəyişməsi hadisələri vasitəsilə aktiv vərəqi və onun mövqeyini izləyir; istənilən vərəq — Ctrl+T, «+» düyməsi, orta klik və ya yeni vərəqdə açılan keçid ilə — yaradılanda onu aktiv vərəqdən dərhal sonrakı mövqeyə köçürür. 50 ms-lik qısa təkrar cəhd isə Chrome-un «+» düyməsinin vərəqi genişlənmə müdaxilə etməzdən əvvəl sona qoyduğu halı həll edir.",
      outcome:
        "Yeni vərəqlər həmişə keçid etdiyiniz vərəqin yanında görünür və heç nə ayarlamaq lazım deyil. Genişlənmə yalnız tabs icazəsini istəyir: məlumat toplamır, şəbəkə sorğusu göndərmir və səhifə məzmununu oxumur.",
    },
  ],
  // Tech/tool names are proper nouns and intentionally stay the same across locales.
  skills: {
    backend: [
      "C#",
      "ASP.NET Core Web API",
      "Go",
      "Gin",
      "REST API design",
      "Swagger / OpenAPI",
      "JWT / OAuth 2.0",
      "Domain-Driven Design (DDD)",
      "N-Tier Architecture",
      "Clean / Onion Architecture",
      "Hexagonal Architecture",
      "Vertical Slice Architecture",
      "Modular Monolith Architecture",
      "Event-Driven Architecture",
      "CQRS",
      "Mediator",
      "EF Core",
      "Dapper",
      "MSSQL",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "MinIO",
      "RabbitMQ",
      "Kafka",
      "WebSockets",
      "SignalR",
      "BackgroundService / IHostedService",
      "Hangfire",
      "Quartz",
      "OpenTelemetry",
      "Serilog",
      "Elasticsearch",
      "Kibana",
      "Prometheus & Grafana",
      "Mocking",
      "Unit testing",
      "Integration testing",
      "Architecture testing",
      "API versioning",
      "Pagination",
      "gRPC",
      "GraphQL",
      "OpenID Connect",
      "Role-based access control",
      "OWASP Top 10",
      "CORS",
      "Rate limiting",
      "Password hashing",
      "Database migrations",
      "Transactions",
      "Full-text search",
      "Search indexing",
      "NATS",
      "Server-Sent Events",
      "Microservices",
      "API gateway",
      "Saga pattern",
      "Outbox pattern",
      "Idempotency",
      "Retry with backoff",
      "Circuit breaker",
      "Load testing",
      "k6",
      "Profiling",
      "Test-driven development (TDD)",
      "Contract testing",
      "Testcontainers",
    ],
    tools: ["Git", "GitLab CI/CD", "GitHub Actions", "Docker", "Linux", "Nginx"],
  },
  blogPosts: [
    {
      "slug": "building-this-website",
      "title": "Bu saytı niyə yaratdım",
      "excerpt": "Qısa bir salam, bu saytın hekayəsi və burada nələr tapa biləcəyiniz.",
      "tags": ["Proqramlaşdırma"],
      "cover": {
        "src": avatarUrl,
        "alt": "Qalib Qurbanovun şəkli"
      },
      "body": [
        {
          "type": "p",
          "text": "Salam, xoş gəlmisiniz! Bu sayt internetdəki öz kiçik evimdir. Burada üzərində işlədiyim şeyləri göstərir, özüm haqqında bir az danışır və ağlımdan keçənlər barədə yazıram. Bu yazıda qısa bir salam, saytın hekayəsi və burada nələr tapa biləcəyiniz var."
        },
        {
          "type": "h",
          "text": "Niyə yaratdım"
        },
        {
          "type": "p",
          "text": "Uzun illər internetdə məndən qalan yalnız bir CV və bir neçə profil linki idi. Onlar nələr etdiyimi göstərirdi, amma kim olduğum və necə işləməyi sevdiyim barədə çox az şey deyirdi. Hər şeyin bir yerdə olduğu **öz məkanımı** istəyirdim ki, hər kəs bir neçə dəqiqəyə məni tanıya bilsin."
        },
        {
          "type": "p",
          "text": "Bu həm də əylənmək üçün bir fürsət idi. Günlərimin çoxu **backend** üzərində keçir, ona görə də bu saytı qurmaq mənə digər tərəfə keçmək və ekrandakı hər kiçik detala diqqət ayırmaq üçün gözəl bəhanə oldu."
        },
        {
          "type": "h",
          "text": "Burada nə tapacaqsınız"
        },
        {
          "type": "p",
          "text": "Əsas səhifələrdə **mənim haqqımda** oxuya, **təcrübəmə** və **layihələrimə** baxa, hər gün istifadə etdiyim **bacarıqları** görə bilərsiniz. Bloq isə daha şəxsi hissədir. Bəzi yazılar kod haqqında, bəziləri **xəritə hazırlamaq** kimi hobbilərim haqqında, bəziləri isə paylaşmaq istədiyim istənilən başqa mövzuda olacaq."
        },
        {
          "type": "h",
          "text": "Necə qurulub"
        },
        {
          "type": "p",
          "text": "Sayt **React**, **TypeScript** və **Vite** ilə hazırlanıb, **Tailwind CSS** ilə tərtib olunub və **GitHub Pages**-də yerləşir. **Azərbaycan, ingilis və rus** dillərində işləyir, açıq və tünd rejimi var, əlaqə forması isə kiçik bir **Cloudflare Worker** vasitəsilə mesajınızı birbaşa poçtuma göndərir."
        },
        {
          "type": "p",
          "text": "Kiçik detallarla da çox əyləndim, məsələn açılış animasiyası, xüsusi sağ klik menyusu və layihə kartlarındakı canlı GitHub rəqəmləri. Onların heç biri vacib deyil, amma saytı qurmağı çox zövqlü etdilər."
        },
        {
          "type": "h",
          "text": "Bundan sonra"
        },
        {
          "type": "p",
          "text": "Sayt heç vaxt tam bitmir və düzü, ən gözəl tərəfi də elə budur. Onu cilalamağa, yeni layihələr əlavə etməyə və arabir burada yazmağa davam edəcəyəm. Salam demək istəsəniz, poçtum həmişə açıqdır. Baş çəkdiyiniz üçün təşəkkürlər!"
        }
      ]
    },
    {
      "slug": "level-design",
      "title": "Counter-Strike üçün xəritələr hazırlamaq",
      "excerpt": "Level dizayn keçmişimə bir nəzər və illər ərzində hazırladığım xəritələrdən bəziləri.",
      "tags": ["Hobbi"],
      "cover": {
        "src": "/blog/level-design/surf_nightway/00_surf_nightway_full.webp",
        "alt": "Çəhrayı dumanlıq səmasında üzən surf_nightway xəritəsinin ümumi görünüşü"
      },
      "body": [
        {
          "type": "p",
          "text": "Salam, xoş gəlmisiniz! Bu yazı uzun illərdir mənimlə olan bir hobbi haqqındadır, ona görə rahat oturun və keçmişə kiçik bir səyahətin zövqünü çıxarın."
        },
        {
          "type": "p",
          "text": "Boş vaxtlarımda görməyi sevdiyim işlərdən biri Counter-Strike üçün xəritələr hazırlamaqdır. Buna təxminən **2013–2014**-cü illərdə, **RoyZ** ləqəbi ilə başladım və uzun illər **[GoldSrc mühərriki](https://developer.valvesoftware.com/wiki/Valve_Hammer_Editor_(GoldSrc))** üçün xəritələr hazırladım."
        },
        {
          "type": "p",
          "text": "Hazırladığım xəritələr GoldSrc istifadə edən oyunların çoxunda oynanılır, amma əsas diqqətim həmişə **[Counter-Strike 1.6](https://en.wikipedia.org/wiki/Counter-Strike_(video_game))** üzərində olub. İşə **[bhop speedrun xəritələri](https://wiki.sourceruns.org/Bunnyhopping.html)** ilə başladım. Onlarda məqsəd oyunun hərəkət mexanikasından istifadə edərək finişə mümkün qədər tez çatmaqdır. Sonra **[surf speedrun xəritələrinə](https://en.wikipedia.org/wiki/Counter-Strike_surfing)** keçdim. Burada oyunçular maili rampalar üzərində sürüşür və topladıqları sürətlə finişə doğru irəliləyirlər."
        },
        {
          "type": "p",
          "text": "İllər ərzində Braziliya, Rusiya və digər ölkələrdən olan müəlliflərlə bir neçə xəritə üzərində birlikdə işləmək imkanım da oldu. Onların bəziləri hələ də populyar surf serverlərində, o cümlədən dünyanın hər yerindən oyunçuların bir araya gəldiyi **[Surf Gateway](https://speedrun.eu/)**-də oynanılır."
        },
        {
          "type": "p",
          "text": "İşə **[Valve Hammer Editor](https://developer.valvesoftware.com/wiki/Valve_Hammer_Editor_(GoldSrc))** ilə başladım, sonra isə **[J.A.C.K.](https://jack.hlfx.ru/en/)**-ə keçdim. Demək olar ki, hər xəritədə mənim imzam, **Map By RoyZ** var, adətən Azərbaycan bayrağı ilə (bəzən isə Türkiyə bayrağı ilə) yanaşı."
        },
        {
          "type": "p",
          "text": "İndi xəritələri əvvəlki qədər tez-tez hazırlamıram. Onlar xeyli vaxt aparır, iş və digər məşğuliyyətlər səbəbindən də buna həmişə imkan tapmıram. Yenə də fürsət düşdükcə qayıtmağı sevdiyim bir işdir."
        },
        {
          "type": "p",
          "text": "Aşağıda surf xəritələrimdən bəzilərini, onların videolarını, şəkillərini və hər xəritə ilə bağlı bir neçə linki tapa bilərsiniz."
        },
        {
          "type": "accordion",
          "title": "surf_nightway",
          "image": "/blog/level-design/surf_nightway/00_surf_nightway_full.webp",
          "meta": [
            "1 video",
            "26 şəkil"
          ],
          "links": [
            {
              "label": "Bu xəritənin canlı oyunçu reytinqi",
              "href": "https://speedrun.eu/maps/surf_nightway/records",
              "kind": "toplist"
            },
            {
              "label": "Bu xəritə haqqında ətraflı",
              "href": "https://counter-strike-boost.com/map/surf_nightway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_nightway: YouTube-da video",
              "youtube": "J-yuu-iOrFc",
              "source": "Surf Gateway",
              "author": "Mən"
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_nightway/00_surf_nightway_full.webp",
                  "alt": "surf_nightway: ümumi görünüş"
                },
                {
                  "src": "/blog/level-design/surf_nightway/00_surf_nightway_hammer.webp",
                  "alt": "surf_nightway: redaktorda"
                },
                {
                  "src": "/blog/level-design/surf_nightway/01_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 1"
                },
                {
                  "src": "/blog/level-design/surf_nightway/02_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 2"
                },
                {
                  "src": "/blog/level-design/surf_nightway/03_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 3"
                },
                {
                  "src": "/blog/level-design/surf_nightway/04_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 4"
                },
                {
                  "src": "/blog/level-design/surf_nightway/05_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 5"
                },
                {
                  "src": "/blog/level-design/surf_nightway/06_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 6"
                },
                {
                  "src": "/blog/level-design/surf_nightway/07_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 7"
                },
                {
                  "src": "/blog/level-design/surf_nightway/08_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 8"
                },
                {
                  "src": "/blog/level-design/surf_nightway/09_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 9"
                },
                {
                  "src": "/blog/level-design/surf_nightway/10_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 10"
                },
                {
                  "src": "/blog/level-design/surf_nightway/11_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 11"
                },
                {
                  "src": "/blog/level-design/surf_nightway/12_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 12"
                },
                {
                  "src": "/blog/level-design/surf_nightway/13_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 13"
                },
                {
                  "src": "/blog/level-design/surf_nightway/14_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 14"
                },
                {
                  "src": "/blog/level-design/surf_nightway/15_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 15"
                },
                {
                  "src": "/blog/level-design/surf_nightway/16_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 16"
                },
                {
                  "src": "/blog/level-design/surf_nightway/17_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 17"
                },
                {
                  "src": "/blog/level-design/surf_nightway/18_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 18"
                },
                {
                  "src": "/blog/level-design/surf_nightway/19_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 19"
                },
                {
                  "src": "/blog/level-design/surf_nightway/20_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 20"
                },
                {
                  "src": "/blog/level-design/surf_nightway/21_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 21"
                },
                {
                  "src": "/blog/level-design/surf_nightway/22_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 22"
                },
                {
                  "src": "/blog/level-design/surf_nightway/23_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 23"
                },
                {
                  "src": "/blog/level-design/surf_nightway/24_surf_nightway.webp",
                  "alt": "surf_nightway: şəkil 24"
                }
              ]
            }
          ]
        },
        {
          "type": "accordion",
          "title": "surf_fallway",
          "image": "/blog/level-design/surf_fallway/00_surf_fallway_full.webp",
          "meta": [
            "1 video",
            "42 şəkil"
          ],
          "links": [
            {
              "label": "Bu xəritənin canlı oyunçu reytinqi",
              "href": "https://speedrun.eu/maps/surf_fallway/records",
              "kind": "toplist"
            },
            {
              "label": "Bu xəritə haqqında ətraflı",
              "href": "https://counter-strike-boost.com/map/surf_fallway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_fallway: YouTube-da video",
              "youtube": "6t0mjKb2DlE",
              "source": "Surf Gateway",
              "author": "Mən"
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_fallway/00_surf_fallway_full.webp",
                  "alt": "surf_fallway: ümumi görünüş"
                },
                {
                  "src": "/blog/level-design/surf_fallway/00_surf_fallway_hammer.webp",
                  "alt": "surf_fallway: redaktorda"
                },
                {
                  "src": "/blog/level-design/surf_fallway/01_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 1"
                },
                {
                  "src": "/blog/level-design/surf_fallway/02_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 2"
                },
                {
                  "src": "/blog/level-design/surf_fallway/03_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 3"
                },
                {
                  "src": "/blog/level-design/surf_fallway/04_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 4"
                },
                {
                  "src": "/blog/level-design/surf_fallway/05_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 5"
                },
                {
                  "src": "/blog/level-design/surf_fallway/06_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 6"
                },
                {
                  "src": "/blog/level-design/surf_fallway/07_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 7"
                },
                {
                  "src": "/blog/level-design/surf_fallway/08_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 8"
                },
                {
                  "src": "/blog/level-design/surf_fallway/09_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 9"
                },
                {
                  "src": "/blog/level-design/surf_fallway/10_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 10"
                },
                {
                  "src": "/blog/level-design/surf_fallway/11_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 11"
                },
                {
                  "src": "/blog/level-design/surf_fallway/12_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 12"
                },
                {
                  "src": "/blog/level-design/surf_fallway/13_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 13"
                },
                {
                  "src": "/blog/level-design/surf_fallway/14_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 14"
                },
                {
                  "src": "/blog/level-design/surf_fallway/15_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 15"
                },
                {
                  "src": "/blog/level-design/surf_fallway/16_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 16"
                },
                {
                  "src": "/blog/level-design/surf_fallway/17_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 17"
                },
                {
                  "src": "/blog/level-design/surf_fallway/18_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 18"
                },
                {
                  "src": "/blog/level-design/surf_fallway/19_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 19"
                },
                {
                  "src": "/blog/level-design/surf_fallway/20_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 20"
                },
                {
                  "src": "/blog/level-design/surf_fallway/21_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 21"
                },
                {
                  "src": "/blog/level-design/surf_fallway/22_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 22"
                },
                {
                  "src": "/blog/level-design/surf_fallway/23_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 23"
                },
                {
                  "src": "/blog/level-design/surf_fallway/24_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 24"
                },
                {
                  "src": "/blog/level-design/surf_fallway/25_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 25"
                },
                {
                  "src": "/blog/level-design/surf_fallway/26_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 26"
                },
                {
                  "src": "/blog/level-design/surf_fallway/27_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 27"
                },
                {
                  "src": "/blog/level-design/surf_fallway/28_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 28"
                },
                {
                  "src": "/blog/level-design/surf_fallway/29_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 29"
                },
                {
                  "src": "/blog/level-design/surf_fallway/30_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 30"
                },
                {
                  "src": "/blog/level-design/surf_fallway/31_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 31"
                },
                {
                  "src": "/blog/level-design/surf_fallway/32_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 32"
                },
                {
                  "src": "/blog/level-design/surf_fallway/33_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 33"
                },
                {
                  "src": "/blog/level-design/surf_fallway/34_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 34"
                },
                {
                  "src": "/blog/level-design/surf_fallway/35_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 35"
                },
                {
                  "src": "/blog/level-design/surf_fallway/36_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 36"
                },
                {
                  "src": "/blog/level-design/surf_fallway/37_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 37"
                },
                {
                  "src": "/blog/level-design/surf_fallway/38_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 38"
                },
                {
                  "src": "/blog/level-design/surf_fallway/39_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 39"
                },
                {
                  "src": "/blog/level-design/surf_fallway/40_surf_fallway.webp",
                  "alt": "surf_fallway: şəkil 40"
                }
              ]
            }
          ]
        },
        {
          "type": "accordion",
          "title": "surf_0way",
          "image": "/blog/level-design/surf_0way/00_surf_0way_full.webp",
          "meta": [
            "1 video",
            "18 şəkil"
          ],
          "links": [
            {
              "label": "Bu xəritənin canlı oyunçu reytinqi",
              "href": "https://speedrun.eu/maps/surf_0way/records",
              "kind": "toplist"
            },
            {
              "label": "Bu xəritə haqqında ətraflı",
              "href": "https://counter-strike-boost.com/map/surf_0way",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_0way: YouTube-da video",
              "youtube": "v695L2z8dl4",
              "source": "Surf Gateway",
              "author": "Mən",
              "start": 73,
              "end": 90
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_0way/00_surf_0way_full.webp",
                  "alt": "surf_0way: ümumi görünüş"
                },
                {
                  "src": "/blog/level-design/surf_0way/00_surf_0way_hammer.webp",
                  "alt": "surf_0way: redaktorda"
                },
                {
                  "src": "/blog/level-design/surf_0way/01_surf_0way.webp",
                  "alt": "surf_0way: şəkil 1"
                },
                {
                  "src": "/blog/level-design/surf_0way/02_surf_0way.webp",
                  "alt": "surf_0way: şəkil 2"
                },
                {
                  "src": "/blog/level-design/surf_0way/03_surf_0way.webp",
                  "alt": "surf_0way: şəkil 3"
                },
                {
                  "src": "/blog/level-design/surf_0way/04_surf_0way.webp",
                  "alt": "surf_0way: şəkil 4"
                },
                {
                  "src": "/blog/level-design/surf_0way/05_surf_0way.webp",
                  "alt": "surf_0way: şəkil 5"
                },
                {
                  "src": "/blog/level-design/surf_0way/06_surf_0way.webp",
                  "alt": "surf_0way: şəkil 6"
                },
                {
                  "src": "/blog/level-design/surf_0way/07_surf_0way.webp",
                  "alt": "surf_0way: şəkil 7"
                },
                {
                  "src": "/blog/level-design/surf_0way/08_surf_0way.webp",
                  "alt": "surf_0way: şəkil 8"
                },
                {
                  "src": "/blog/level-design/surf_0way/09_surf_0way.webp",
                  "alt": "surf_0way: şəkil 9"
                },
                {
                  "src": "/blog/level-design/surf_0way/10_surf_0way.webp",
                  "alt": "surf_0way: şəkil 10"
                },
                {
                  "src": "/blog/level-design/surf_0way/11_surf_0way.webp",
                  "alt": "surf_0way: şəkil 11"
                },
                {
                  "src": "/blog/level-design/surf_0way/12_surf_0way.webp",
                  "alt": "surf_0way: şəkil 12"
                },
                {
                  "src": "/blog/level-design/surf_0way/13_surf_0way.webp",
                  "alt": "surf_0way: şəkil 13"
                },
                {
                  "src": "/blog/level-design/surf_0way/14_surf_0way.webp",
                  "alt": "surf_0way: şəkil 14"
                },
                {
                  "src": "/blog/level-design/surf_0way/15_surf_0way.webp",
                  "alt": "surf_0way: şəkil 15"
                },
                {
                  "src": "/blog/level-design/surf_0way/16_surf_0way.webp",
                  "alt": "surf_0way: şəkil 16"
                }
              ]
            }
          ]
        },
        {
          "type": "accordion",
          "title": "surf_mixedway",
          "image": "/blog/level-design/surf_mixedway/00_surf_mixedway_full.webp",
          "meta": [
            "1 video",
            "36 şəkil"
          ],
          "links": [
            {
              "label": "Bu xəritənin canlı oyunçu reytinqi",
              "href": "https://speedrun.eu/maps/surf_mixedway/records",
              "kind": "toplist"
            },
            {
              "label": "Bu xəritə haqqında ətraflı",
              "href": "https://counter-strike-boost.com/map/surf_mixedway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_mixedway: YouTube-da video",
              "youtube": "Vxrbew-QgVU",
              "source": "Surf Gateway",
              "author": "Mən və Hamburglar",
              "authorFlag": "BR",
              "start": 0,
              "end": 42
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_mixedway/00_surf_mixedway_full.webp",
                  "alt": "surf_mixedway: ümumi görünüş"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/00_surf_mixedway_hammer.webp",
                  "alt": "surf_mixedway: redaktorda"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/01_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 1"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/02_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 2"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/03_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 3"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/04_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 4"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/05_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 5"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/06_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 6"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/07_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 7"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/08_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 8"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/09_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 9"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/10_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 10"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/11_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 11"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/12_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 12"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/13_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 13"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/14_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 14"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/15_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 15"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/16_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 16"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/17_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 17"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/18_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 18"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/19_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 19"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/20_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 20"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/21_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 21"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/22_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 22"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/23_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 23"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/24_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 24"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/25_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 25"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/26_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 26"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/27_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 27"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/28_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 28"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/29_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 29"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/30_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 30"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/31_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 31"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/32_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 32"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/34_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 33"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/35_surf_mixedway.webp",
                  "alt": "surf_mixedway: şəkil 34"
                }
              ]
            }
          ]
        },
        {
          "type": "accordion",
          "title": "surf_lastway",
          "image": "/blog/level-design/surf_lastway/00_surf_lastway_full.webp",
          "meta": [
            "1 video",
            "15 şəkil"
          ],
          "links": [
            {
              "label": "Bu xəritənin canlı oyunçu reytinqi",
              "href": "https://speedrun.eu/maps/surf_lastway/records",
              "kind": "toplist"
            },
            {
              "label": "Bu xəritə haqqında ətraflı",
              "href": "https://counter-strike-boost.com/map/surf_lastway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_lastway: YouTube-da video",
              "youtube": "pLM_VSHTKt0",
              "source": "Surf Gateway",
              "author": "Mən",
              "start": 91,
              "end": 105
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_lastway/00_surf_lastway_full.webp",
                  "alt": "surf_lastway: ümumi görünüş"
                },
                {
                  "src": "/blog/level-design/surf_lastway/00_surf_lastway_hammer.webp",
                  "alt": "surf_lastway: redaktorda"
                },
                {
                  "src": "/blog/level-design/surf_lastway/01_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 1"
                },
                {
                  "src": "/blog/level-design/surf_lastway/02_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 2"
                },
                {
                  "src": "/blog/level-design/surf_lastway/03_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 3"
                },
                {
                  "src": "/blog/level-design/surf_lastway/04_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 4"
                },
                {
                  "src": "/blog/level-design/surf_lastway/05_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 5"
                },
                {
                  "src": "/blog/level-design/surf_lastway/06_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 6"
                },
                {
                  "src": "/blog/level-design/surf_lastway/07_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 7"
                },
                {
                  "src": "/blog/level-design/surf_lastway/08_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 8"
                },
                {
                  "src": "/blog/level-design/surf_lastway/09_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 9"
                },
                {
                  "src": "/blog/level-design/surf_lastway/10_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 10"
                },
                {
                  "src": "/blog/level-design/surf_lastway/11_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 11"
                },
                {
                  "src": "/blog/level-design/surf_lastway/12_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 12"
                },
                {
                  "src": "/blog/level-design/surf_lastway/13_surf_lastway.webp",
                  "alt": "surf_lastway: şəkil 13"
                }
              ]
            }
          ]
        },
        {
          "type": "accordion",
          "title": "surf_simulatedway",
          "image": "/blog/level-design/surf_simulatedway/00_surf_simulatedway_full.webp",
          "meta": [
            "1 video",
            "29 şəkil"
          ],
          "links": [
            {
              "label": "Bu xəritənin canlı oyunçu reytinqi",
              "href": "https://speedrun.eu/maps/surf_simulatedway/records",
              "kind": "toplist"
            },
            {
              "label": "Bu xəritə haqqında ətraflı",
              "href": "https://counter-strike-boost.com/map/surf_simulatedway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_simulatedway: YouTube-da video",
              "youtube": "iFh29TnLsgs",
              "source": "Surf Gateway",
              "author": "Mən",
              "start": 46,
              "end": 78
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_simulatedway/00_surf_simulatedway_full.webp",
                  "alt": "surf_simulatedway: ümumi görünüş"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/00_surf_simulatedway_hammer.webp",
                  "alt": "surf_simulatedway: redaktorda"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/01_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 1"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/02_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 2"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/03_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 3"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/04_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 4"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/05_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 5"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/06_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 6"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/07_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 7"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/08_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 8"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/09_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 9"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/10_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 10"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/11_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 11"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/12_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 12"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/13_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 13"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/14_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 14"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/15_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 15"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/16_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 16"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/17_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 17"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/18_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 18"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/19_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 19"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/20_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 20"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/21_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 21"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/22_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 22"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/23_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 23"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/24_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 24"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/25_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 25"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/26_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 26"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/27_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: şəkil 27"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  navigation: [
    { label: "Ana səhifə", href: "#home" },
    { label: "Haqqımda", href: "#about" },
    { label: "Təcrübə", href: "#experience" },
    { label: "Layihələr", href: "#projects" },
    { label: "Bacarıqlar", href: "#skills" },
    { label: "Bloq", href: "#blog" },
    { label: "Əlaqə", href: "#contact" },
  ],
  ui: {
    hero: {
      tagline: "Mən ideyaları işləyən {highlight}na çevirirəm.",
      highlightWord: "proqram təminatı",
    },
    home: {
      intro: "Mən proqram təminatını **başdan-sona** qururam — **backend API-lərdən və verilənlər bazalarından** cilalanmış **veb saytlara, mobil və desktop tətbiqlərə** qədər. İdeyaları **sürətli, etibarlı və yaxşı dizayn olunmuş** məhsullara çevirməyi sevirəm.",
      ecosystem: "Əsas ekosistem",
      chapters: ["Mənim haqqımda bir az","Backend-dən kənarda","Klaviaturadan uzaqda"],
      dayToDay: {
        label: "Xoşuma gələn",
        items: ["API-lar", "Verilənlər bazaları", "Arxitektura", "Performans", "Real-time", "İnteqrasiyalar", "Təhlükəsizlik", "CI/CD"],
      },
    },
    links: {
      title: "Linklər",
      intro: "Məni tapa biləcəyiniz bütün yerlər bir səhifədə.",
      profiles: "Profillər",
      contact: "Əlaqə",
    },
    sections: {
      about: { title: "Haqqımda", headline: "Mənim haqqımda bir az", intro: "**Yaxşı işləyən** və istifadəsi **xoş olan** şeylər qurmağı sevən bir tərtibatçıyam. Burada nə ilə məşğul olduğumdan, necə işləməyi sevdiyimdən və klaviaturadan uzaqda kim olduğumdan bir az danışıram." },
      experience: { title: "Təcrübə", headline: "Harada çalışmışam", intro: "İllər ərzində birlikdə böyüdüyüm komandalar, orada gördüyüm işlər və yol boyu ərsəyə gəlməsinə kömək etdiyim bəzi **layihələr**." },
      projects: { title: "Layihələr", headline: "Qurduğum şeylər", intro: "Əsasən özümün tez-tez rastlaşdığım problemləri həll etmək üçün hazırladığım **açıq mənbəli alətlər** və **şəxsi layihələr**. Rahatca baxın və istəsəniz birini sınayın." },
      skills: { title: "Bacarıqlar", headline: "Nə ilə işləyirəm", intro: "Backend-dən tutmuş yerləşdirməyə qədər hər gün istifadə etdiyim **dillər**, **freymvorklar** və **alətlər**." },
      blog: { title: "Bloq" },
      contact: { title: "Növbəti Addım" },
    },
    contactModal: {
      title: "Mesaj göndərin",
      description: "Məlumatlarınızı və mesajınızı yazın — sizə e-poçtla cavab verəcəyəm.",
      nameLabel: "Ad",
      emailLabel: "E-poçtunuz",
      messageLabel: "Mesaj",
      namePlaceholder: "Sizə necə müraciət edim?",
      emailPlaceholder: "Sizinlə harada əlaqə saxlaya bilərəm?",
      messagePlaceholder: "Ağlınızda nəsə var, yoxsa sadəcə salam vermək istəyirsiniz? Sizdən eşitmək mənim üçün xoş olardı...",
      quoteLabel: "Sitat",
      removeQuote: "Sitatı sil",
      quoteReplyPlaceholder: "Bu barədə nə demək istəyirsiniz?",
      attachLabel: "Qoşmalar (könüllü)",
      dropHint: "Faylları bura sürüşdürün və ya seçmək üçün klikləyin",
      dropActive: "Qoşmaq üçün faylları buraxın",
      filesTooLarge: "Fayllar cəmi {max}-dan çox olmamalı, ən çoxu {count} fayl.",
      removeFile: "Faylı sil",
      send: "Mesajı göndər",
      sending: "Göndərilir…",
      successTitle: "Mesaj göndərildi",
      successBody: "Yazdığınız üçün təşəkkürlər — mümkün qədər tez cavab verəcəyəm.",
      error: "Mesajı göndərmək mümkün olmadı. Bir azdan yenidən cəhd edin.",
      waitFast: "Bu çox tez oldu. {time} gözləyin və yenidən cəhd edin.",
      waitPause: "Hər {seconds} saniyədən bir mesaj göndərə bilərsiniz. {time} gözləyin. Saat {clock} olanda yenidən göndərə bilərsiniz.",
      waitLimit: "Saatda {count} mesaja qədər göndərə bilərsiniz və bu limitə çatmısınız. {time} gözləyin. Saat {clock} olanda yenidən göndərə bilərsiniz.",
      waitServer: "Bu internet bağlantısından saatda {count} mesaja qədər göndərmək olar və bu limit dolub. {time} gözləyin. Saat {clock} olanda yenidən göndərə bilərsiniz.",
      tooMany: "Bu internet bağlantısından saatda {count} mesaja qədər göndərmək olar və bu limit dolub. Bir az sonra yenidən cəhd edin.",
      limits: "Saatda {count} mesaja qədər göndərə bilərsiniz, aralarında ən azı {seconds} saniyə olmalıdır. Hər mesaj {chars} simvola qədər ola bilər.",
      limitsSent: "Saatda {count} mesaja qədər göndərə bilərsiniz (indiyədək {sent} göndərilib, {left} qalıb), aralarında ən azı {seconds} saniyə olmalıdır. Hər mesaj {chars} simvola qədər ola bilər.",
      sentAll: "Bu saat üçün {count} mesajın hamısını göndərmisiniz. Saat {clock} olanda yenidən göndərə bilərsiniz.",
      needName: "Zəhmət olmasa adınızı daxil edin.",
      needEmail: "Zəhmət olmasa düzgün e-poçt ünvanı daxil edin.",
      needMessage: "Zəhmət olmasa mesaj yazın.",
      emailInstead: "Və ya birbaşa e-poçtla yazın",
      mailTitle: "E-poçt tətbiqiniz açılır",
      mailBody: "Mesaj e-poçt tətbiqinizdən göndərilməyə hazırdır. Heç nə açılmadısa, birbaşa {email} ünvanına yazın.",
      mailSend: "E-poçt tətbiqində aç",
      close: "Bağla",
    },
    skillGroups: {
      backend: "Backend",
      tools: "Alətlər",
    },
    skillsLearning: "Hazırda öyrənirəm",
    experienceLabels: { currentlyAt: "Hazırda", now: "indi", results: "Əsas töhfələrim", publicProjects: "İşlədiyim seçilmiş açıq layihələr", stack: "Burada istifadə etdiyim alət və bacarıqlardan nümunələr" },
    contact: {
      headlineLead: "Gəlin birlikdə",
      headlineAccent: "yaxşı bir şey quraq.",
      body: "Hazırda **yeni imkanlara** və **maraqlı layihələrə** açığam.",
      status: "Yeni işə açığam",
      openTo: ["Tam ştat","Freelance","Uzaqdan"],
      send: "Mesaj göndər",
      copy: "E-poçtu kopyala",
      copied: "Kopyalandı",
      writeNote: "Sualınız varsa və ya sadəcə salam vermək istəyirsinizsə — qutum həmişə açıqdır.",
      resumeNote: "Peşəkar yolumun indiyədək qısa icmalı.",
    },
    nav: {
      toggleMenu: "Menyunu aç/bağla",
      menu: "Menyu",
      primary: "Bölmələr",
    },
    blogList: {
      readArticle: "Məqaləni oxu",
      backToWriting: "Bloqa qayıt",
      videoSource: { label: "Mənbə", value: "{name}-in YouTube kanalı" },
      videoTimecode: { label: "Vaxt kodu", value: "{range}" },
      videoAuthor: { label: "Müəllif", value: "{name}" },
      prev: "Əvvəlki məqalə",
      next: "Növbəti məqalə",
      headline: "Hər şeydən bir az",
      intro: "**Nə xüsusi bir mövzu** var, **nə də yazı cədvəli**. Sadəcə **xoşladığım**, **maraq duyduğum** və **yazmaq istədiyim** başqa hər şey.",
      articles: "Məqalələr",
      filterLabel: "Teqə görə süz",
      view: "Görünüş",
      listView: "Siyahı",
      gridView: "Şəbəkə",
      pagination: "Səhifələr",
      page: "Səhifə",
      prevPage: "Əvvəlki səhifə",
      nextPage: "Növbəti səhifə",
      notFoundTitle: "Məqalə tapılmadı",
      notFoundBody: "Bu məqalə mövcud deyil və ya keçid köhnəlib.",
    },
    backToTop: "Yuxarı qayıt",
    resumeView: {
      back: "Geri",
      fallback: "Brauzeriniz PDF-i bu səhifədə göstərə bilmir.",
      open: "Yeni tabda aç",
      download: "Yüklə",
      print: "Çap et",
      page: "Səhifə",
    },
    labels: {
      email: "E-poçt",
      resume: "CV",
      reportBug: "Xəta bildir",
      viewSource: "GitHub-da mənbə koduna bax",
      socialMedia: "Sosial şəbəkələr",
      projectLinks: "Layihə",
      language: "Dil",
      toggleTheme: "Temanı dəyiş ({shortcut})",
      settings: "Tənzimləmələr",
      message: "Mesaj",
      appearance: "Görünüş",
      palette: "Rəng sxemi",
      style: "Tema",
      close: "Bağla",
      home: "Ana səhifə",
      modeLight: "İşıqlı",
      modeDark: "Qaranlıq",
      motion: "Animasiyalar: {level}",
      repository: "{title} repozitoriyası",
      liveDemo: "{title} canlı demo",
      download: "{title} — yüklə",
      downloadButton: "Yüklə",
      liveDemoButton: "Canlı demo",
      stars: "GitHub ulduzları: bu repozitoriyanı neçə nəfər ulduzlayıb",
      statusData: "GitHub-dan alınan məlumat, hər saat yenilənir",
      statusBranch: "Branch: repozitoriyanın GitHub-dakı əsas branch-ı",
      downloads: "Yükləmələr: buraxılış fayllarının neçə dəfə yükləndiyi",
    },
    notFound: {
      eyebrow: "Xəta",
      title: "Səhifə tapılmadı",
      message: "Üzr istəyirik, {path} səhifəsini tapa bilmədik.",
      back: "Gəl səni {home} qaytaraq.",
      home: "ana səhifəyə",
    },
    contextMenu: {
      copyPageLink: "Səhifə linkini kopyala",
      pageLinkCopied: "Səhifə linki kopyalandı",
      downloadResume: "Rezümeni yüklə",
      viewSourceOnGithub: "GitHub-da mənbə kodu",
      reportBug: "Xəta bildir",
      openInNewTab: "Yeni tabda aç",
      copyLinkAddress: "Linki kopyala",
      linkAddressCopied: "Link kopyalandı",
      viewImage: "Şəkilə bax",
      viewVideo: "Videoya bax",
      saveImage: "Şəkli yadda saxla",
      saveVideo: "Videonu yadda saxla",
      copySelection: "Seçilmiş mətni kopyala",
      selectionCopied: "Mətn kopyalandı",
      searchGoogle: "Google-da axtar",
      quoteInMessage: "Mesajda sitat gətir",
    },
    projectDetail: {
      overviewTab: "Ümumi baxış",
      caseTab: "Case study",
      back: "Layihələrə qayıt",
      problemLabel: "Problem",
      approachLabel: "Yanaşma",
      stackLabel: "Texnologiyalar",
      outcomeLabel: "Nəticə",
      viewRepo: "Repositoriyaya bax",
      viewLive: "Canlı versiyaya bax",
      viewDownload: "Yüklə",
      notFoundTitle: "Layihə tapılmadı",
      notFoundBody: "Bu layihə mövcud deyil, ya da link köhnəlib.",
      backHome: "Ana səhifəyə qayıt",
      prev: "Əvvəlki layihə",
      next: "Növbəti layihə",
      copyLink: "Linki kopyala",
      linkCopied: "Link kopyalandı",
    },
    projectList: {
      filterLabel: "Layihələri teqə görə süz",
      filterAll: "hamısı",
      moreTitle: "GitHub-da daha çoxu",
      moreBody: "Kiçik təcrübələr və qurduğum digər hər şey repozitoriyalarımdadır.",
      moreCta: "Bütün repozitoriyalara bax",
      matchLabel: "Teq uyğunluğu",
      matchAny: "İstənilən teq",
      matchAll: "Bütün teqlər",
      matchAnyHint: "Seçilmiş teqlərdən ən azı birinə sahib layihələri göstər",
      matchAllHint: "Yalnız seçilmiş bütün teqlərə sahib layihələri göstər",
      noMatch: "Heç bir layihədə bu teqlərin hamısı yoxdur.",
    },
  },
};

export default az;
