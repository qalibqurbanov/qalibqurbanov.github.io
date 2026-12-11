import avatarUrl from "@/assets/avatar.webp";
import type { Content, Profile } from "@/types/content";

import { crocusoftFacts, email, projectFacts, resumeUrl, socials } from "./shared";

const ruProfile: Profile = {
  name: "Галиб Гурбанов",
  role: "Разработчик программного обеспечения",
  headline: "Разработчик ПО",
  location: "Баку, Азербайджан",
  summary:
    "Я разрабатываю программное обеспечение полного цикла — от backend API и баз данных до отточенных веб-интерфейсов и мобильных приложений. Мне нравится превращать идеи в быстрые, надёжные и хорошо продуманные продукты.",
  email,
  resumeUrl,
};

const ru: Content = {
  profile: ruProfile,
  socials,
  about: {
    paragraphs: [
      "Я backend-разработчик с опытом **{years} {yearUnit}**, в основном работаю в экосистеме ==.NET==. Между повседневной работой и фриланс-проектами я участвовал в создании **15+ проектов** — от внутренних инструментов до клиентских платформ, которыми бизнес пользуется в своей повседневной деятельности.",
      "Помимо backend-разработки я также занимаюсь проектированием и оптимизацией ==баз данных==, настройкой ==DevOps==-пайплайнов для сборки и деплоя и базовым администрированием ==Linux==-серверов. У меня также есть некоторый опыт во ==frontend==-разработке и небольшой опыт в ==мобильной== разработке.",
      "Вне работы я люблю кататься на **шоссейном велосипеде**. Иногда выезжаю на групповые покатушки, а порой отправляюсь в длинные одиночные маршруты — это отличный способ открыть новые места, проветрить голову и насладиться дорогой. Ещё часть свободного времени я трачу на творчество в ==[GoldSrc](https://en.wikipedia.org/wiki/GoldSrc)== — движке, на котором сделаны такие классические игры, как ==[Half-Life 1](https://en.wikipedia.org/wiki/Half-Life_(video_game))== и ==[Counter-Strike 1.6](https://en.wikipedia.org/wiki/Counter-Strike_(video_game))==. Я делаю **[левел-дизайн](blog:level-design)** и пишу серверные плагины, в основном чтобы добавлять новые возможности и улучшать существующий геймплей, делая игру приятнее для игроков.",
    ],
    highlights: [
      { label: "Направления", value: "Разработка ПО" },
      { label: "Опыт", value: "{years} {yearUnit}" },
      { label: "Проекты", value: "15+" },
      { label: "Живу в", value: ruProfile.location },
      { label: "Открыт к", value: "Штатной работе, фрилансу, удалёнке" },
    ],
  },
  experience: [
    // Тестовые записи; замените реальными местами работы. Страница показывает самую новую первой.
    // Закомментированная запись ниже — лишь заглушка для структуры. Когда появится новый опыт, скопируйте её и используйте как образец, а не придумывайте структуру с нуля.
    // {
    //   role: "Разработчик программного обеспечения",
    //   org: "Test Company Two",
    //   period: "Сентябрь 2022 — Ноябрь 2023",
    //   start: "2022-09",
    //   end: "2023-11",
    //   description: "Тестовая запись: разрабатывал веб-сервисы и фоновые задачи для клиентской платформы.",
    //   highlights: ["Тестовый результат: вынес модуль монолита в отдельный сервис.", "Тестовый результат: настроил автоматические сборки и деплой."],
    //   tags: ["ASP.NET Core", "PostgreSQL", "Docker"],
    // },
    {
      role: "Backend-разработчик",
      ...crocusoftFacts,
      period: "Декабрь 2023 — Настоящее время",
      description:
        "В Crocusoft я разрабатываю и поддерживаю backend-решения на современном стеке .NET для публичных и внутренних систем.",
      projectsIntro: "Некоторые публичные проекты, над которыми я здесь работал:",
      projects: [
        {
          label: "Корпоративный сайт Crocusoft",
          url: "https://crocusoft.com",
          logo: "/logos/crocusoft.png",
          description: "Официальный сайт **Crocusoft**, где посетители могут узнать о компании, ознакомиться с её **услугами**, увидеть **проекты**, созданные для клиентов, и следить за **новостями компании**.",
        },
        {
          label: "Карьерный портал Kapital Bank",
          url: "https://careers.bir.az",
          logo: "/logos/kapital-bank.png",
          description: "**Платформа подбора персонала** **Kapital Bank**, где кандидаты могут просматривать вакансии, откликаться на них и следить за ходом своей заявки, а HR-команда рассматривает заявки, приглашает на собеседования и находит подходящих специалистов.",
        },
        {
          label: "Трудовой центр Организации исламского сотрудничества (ОИС)",
          url: "https://lc-oic.org",
          logo: "/logos/oic-labour-centre.png",
          description: "Официальный сайт **Трудового центра ОИС**, международной организации с центром в Баку, которая вместе с **более чем 30 странами** работает над созданием новых рабочих мест, улучшением условий труда и повышением безопасности на рабочих местах, и рассказывает о своей деятельности, мероприятиях и отчётах.",
        },
        {
          label: "Национальный портал Целей устойчивого развития (ЦУР) Азербайджана",
          url: "https://sdg.azstat.gov.az",
          logo: "/logos/sdg-azstat.ico",
          description: "Официальный портал **Государственного комитета по статистике Азербайджана**, посвящённый **Целям устойчивого развития ООН**: он знакомит общественность с приоритетами страны, её прогрессом в цифрах и национальными докладами для ООН.",
        },
        {
          label: "Онлайн-маркетплейс запчастей для техники и оборудования",
          url: "https://anypartz.com",
          logo: "/logos/anypartz.png",
          description: "**Мультивендорный маркетплейс** запчастей для техники и оборудования, доступный в вебе и на мобильных устройствах, где поставщики размещают свои товары, а покупатели могут легко найти, заказать или даже запросить именно ту деталь, которая им нужна.",
        },
        {
          label: "Центр искусств SANAT",
          url: "https://sanat.az",
          logo: "/logos/sanat.svg",
          description: "Официальный сайт **Центра искусств SANAT**, где представлены занятия музыкой, танцами, живописью, скульптурой, актёрским мастерством и шахматами, а также расписание уроков, мероприятия и его статус официального экзаменационного центра **Trinity College London**.",
        },
      ],
      highlightsIntro: "В этих проектах я занимался следующим:",
      highlights: [
        "Проектировал, разрабатывал и поддерживал масштабируемые backend-сервисы с использованием современных архитектурных паттернов.",
        "Реализовывал и оптимизировал доступ к данным в реляционных и NoSQL базах данных для повышения производительности приложений.",
        "Повышал отзывчивость и надёжность приложений за счёт кеширования, асинхронной обработки, мониторинга, логирования и метрик.",
        "Контейнеризировал приложения с помощью Docker для обеспечения стабильных и надёжных развёртываний.",
      ],
    },
  ],
  projects: [
    {
      ...projectFacts["soundcloud-artwork-downloader"],
      title: "SoundCloud Artwork Downloader",
      kind: "Настольный инструмент для Windows",
      description:
        "Десктопное приложение для Windows, которое парсит страницу трека SoundCloud и скачивает обложку в оригинальном разрешении — без ключа SoundCloud API.",
      problem:
        "SoundCloud не даёт простого способа получить обложку трека в полном разрешении — API требует регистрации, а сайт по умолчанию отдаёт только маленькие превью.",
      approach:
        "Написал WinForms-приложение, которое проверяет вставленную ссылку на трек регулярным выражением, загружает страницу трека через HtmlAgilityPack и достаёт src из тега <img> с обложкой — затем переписывает суффикс размера в URL на «-original», чтобы получить некадрированную версию в полном разрешении, и скачивает её в выбранном пользователем размере.",
      outcome:
        "Небольшая узкоспециализированная утилита, которая сохраняет обложку в пару кликов и запоминает последнюю выбранную папку и настройки именования через INI-файл конфигурации.",
    },
    {
      ...projectFacts["imager"],
      title: "Imager",
      kind: "Настольное приложение для Windows",
      description:
        "Десктопное приложение для Windows для массовой загрузки изображений на ImgBB с мгновенным получением ссылок для шаринга.",
      problem:
        "Загружать пачку изображений на хостинг и собирать ссылку на каждое по отдельности медленно и утомительно, когда нужно быстро поделиться парой скриншотов.",
      approach:
        "WinForms-приложение, в котором изображения (или целые папки) перетаскиваются в drop-зону. Каждый файл проверяется по допустимым расширениям, последовательно загружается в ImgBB API, а из JSON-ответа извлекается ссылка на загруженное изображение — готовые ссылки копируются в буфер обмена за один проход. Также есть светлая/тёмная тема и сворачивание в системный трей.",
      outcome: "Превращает многошаговую рутину «загрузить и скопировать ссылку» в одно действие — перетащил и готово.",
    },
    {
      ...projectFacts["always-open-tab-next"],
      title: "Always Open Tab Next",
      kind: "Расширение для Chrome",
      description: "Расширение для Chrome, которое открывает каждую новую вкладку прямо рядом с текущей, а не в конце панели вкладок.",
      problem:
        "Chrome открывает новые вкладки в самом конце панели, даже когда открыто двадцать вкладок и вы глубоко в исследовании, — и каждая новая страница оказывается далеко от той, откуда вы на неё перешли.",
      approach:
        "Расширение на Manifest V3 с одним фоновым service worker и без интерфейса. Оно следит за активной вкладкой и её позицией через события активации и перемещения вкладок, а при создании любой вкладки — по Ctrl+T, кнопке «+», среднему клику или ссылке, открывающейся в новой вкладке, — переносит её на позицию сразу после активной. Короткая повторная попытка через 50 мс закрывает случай, когда кнопка «+» в Chrome ставит вкладку в конец раньше, чем расширение успевает вмешаться.",
      outcome:
        "Новые вкладки всегда появляются рядом с той, из которой вы пришли, и ничего не нужно настраивать. Расширению нужно только разрешение tabs: оно не собирает данные, не делает сетевых запросов и не читает содержимое страниц.",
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
      "title": "Зачем я сделал этот сайт",
      "excerpt": "Короткий привет, история этого сайта и то, что вы здесь найдёте.",
      "tags": ["Программирование"],
      "cover": {
        "src": avatarUrl,
        "alt": "Фото Галиба Гурбанова"
      },
      "body": [
        {
          "type": "p",
          "text": "Привет и добро пожаловать! Этот сайт мой маленький дом в интернете. Здесь я показываю, над чем работаю, немного рассказываю о себе и пишу о том, что приходит в голову. В этой записи короткий привет, история сайта и то, что вы здесь найдёте."
        },
        {
          "type": "h",
          "text": "Зачем я его сделал"
        },
        {
          "type": "p",
          "text": "Много лет всё, что было обо мне в интернете, это резюме и пара ссылок на профили. Они рассказывали, что я делал, но почти ничего о том, кто я и как люблю работать. Мне хотелось **своё место**, где всё собрано вместе, чтобы любой мог познакомиться со мной за пару минут."
        },
        {
          "type": "p",
          "text": "А ещё это был повод поиграть. Большую часть времени я провожу в **бэкенде**, так что этот сайт стал отличной причиной заглянуть на другую сторону и позаботиться о каждой мелочи на экране."
        },
        {
          "type": "h",
          "text": "Что здесь есть"
        },
        {
          "type": "p",
          "text": "На основных страницах можно почитать **обо мне**, посмотреть мой **опыт** и **проекты**, а также **навыки**, которыми я пользуюсь каждый день. Блог более личная часть. Какие-то записи будут о коде, какие-то о хобби вроде **создания карт**, а какие-то обо всём остальном, чем захочется поделиться."
        },
        {
          "type": "h",
          "text": "Как он устроен"
        },
        {
          "type": "p",
          "text": "Сайт сделан на **React**, **TypeScript** и **Vite**, оформлен с помощью **Tailwind CSS** и размещён на **GitHub Pages**. Он говорит на **русском, английском и азербайджанском**, у него есть светлая и тёмная темы, а форма связи отправляет ваше сообщение прямо мне на почту через небольшой **Cloudflare Worker**."
        },
        {
          "type": "p",
          "text": "Ещё я с удовольствием повозился с мелочами вроде заставки при открытии, своего меню по правому клику и живых цифр с GitHub на карточках проектов. Без них можно обойтись, но именно они сделали работу над сайтом радостью."
        },
        {
          "type": "h",
          "text": "Что дальше"
        },
        {
          "type": "p",
          "text": "Сайт никогда не бывает по-настоящему готов, и, честно говоря, в этом вся прелесть. Я буду и дальше его шлифовать, добавлять новые проекты и время от времени писать здесь. Если захотите поздороваться, моя почта всегда открыта. Спасибо, что заглянули!"
        }
      ]
    },
    {
      "slug": "level-design",
      "title": "Создание карт для Counter-Strike",
      "excerpt": "Взгляд назад на мой опыт в левел-дизайне и некоторые карты, которые я сделал за эти годы.",
      "tags": ["Хобби"],
      "cover": {
        "src": "/blog/level-design/surf_nightway/00_surf_nightway_full.webp",
        "alt": "Общий вид карты surf_nightway, парящей в розовом туманном небе"
      },
      "body": [
        {
          "type": "p",
          "text": "Привет и добро пожаловать! Эта запись о хобби, которое со мной уже много лет, так что устраивайтесь поудобнее и наслаждайтесь небольшим путешествием в прошлое."
        },
        {
          "type": "p",
          "text": "Одно из того, чем я люблю заниматься в свободное время, это создание карт для Counter-Strike. Я начал примерно в **2013–2014** годах под ником **RoyZ** и много лет делал карты для **[движка GoldSrc](https://developer.valvesoftware.com/wiki/Valve_Hammer_Editor_(GoldSrc))**."
        },
        {
          "type": "p",
          "text": "Мои карты можно играть в большинстве игр на GoldSrc, но главным для меня всегда был **[Counter-Strike 1.6](https://en.wikipedia.org/wiki/Counter-Strike_(video_game))**. Начинал я со **[bhop speedrun-карт](https://wiki.sourceruns.org/Bunnyhopping.html)**, где цель в том, чтобы как можно быстрее добраться до финиша, используя механику передвижения в игре. Позже я увлёкся **[surf speedrun-картами](https://en.wikipedia.org/wiki/Counter-Strike_surfing)**, где игроки скользят по наклонным рампам и за счёт набранной скорости продвигаются к финишу."
        },
        {
          "type": "p",
          "text": "За эти годы мне также довелось поработать над несколькими картами вместе с авторами из Бразилии, России и других стран. Некоторые из них до сих пор играют на популярных surf-серверах, в том числе на **[Surf Gateway](https://speedrun.eu/)**, где собираются игроки со всего мира."
        },
        {
          "type": "p",
          "text": "Начинал я в **[Valve Hammer Editor](https://developer.valvesoftware.com/wiki/Valve_Hammer_Editor_(GoldSrc))**, а позже перешёл на **[J.A.C.K.](https://jack.hlfx.ru/en/)**. Почти на каждой карте есть моя подпись, **Map By RoyZ**, обычно рядом с флагом Азербайджана (а иногда и Турции)."
        },
        {
          "type": "p",
          "text": "Сейчас я делаю карты не так часто. Они отнимают немало времени, а из-за работы и других дел возможность выпадает не всегда. И всё же это то, к чему я с удовольствием возвращаюсь, когда получается."
        },
        {
          "type": "p",
          "text": "Ниже вы найдёте некоторые из моих surf-карт, их видео, скриншоты и несколько ссылок к каждой карте."
        },
        {
          "type": "accordion",
          "title": "surf_nightway",
          "image": "/blog/level-design/surf_nightway/00_surf_nightway_full.webp",
          "meta": [
            "1 видео",
            "26 скриншотов"
          ],
          "links": [
            {
              "label": "Живой топ игроков этой карты",
              "href": "https://speedrun.eu/maps/surf_nightway/records",
              "kind": "toplist"
            },
            {
              "label": "Подробнее об этой карте",
              "href": "https://counter-strike-boost.com/map/surf_nightway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_nightway: видео на YouTube",
              "youtube": "J-yuu-iOrFc",
              "source": "Surf Gateway",
              "author": "Я"
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_nightway/00_surf_nightway_full.webp",
                  "alt": "surf_nightway: общий вид"
                },
                {
                  "src": "/blog/level-design/surf_nightway/00_surf_nightway_hammer.webp",
                  "alt": "surf_nightway: в редакторе"
                },
                {
                  "src": "/blog/level-design/surf_nightway/01_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 1"
                },
                {
                  "src": "/blog/level-design/surf_nightway/02_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 2"
                },
                {
                  "src": "/blog/level-design/surf_nightway/03_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 3"
                },
                {
                  "src": "/blog/level-design/surf_nightway/04_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 4"
                },
                {
                  "src": "/blog/level-design/surf_nightway/05_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 5"
                },
                {
                  "src": "/blog/level-design/surf_nightway/06_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 6"
                },
                {
                  "src": "/blog/level-design/surf_nightway/07_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 7"
                },
                {
                  "src": "/blog/level-design/surf_nightway/08_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 8"
                },
                {
                  "src": "/blog/level-design/surf_nightway/09_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 9"
                },
                {
                  "src": "/blog/level-design/surf_nightway/10_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 10"
                },
                {
                  "src": "/blog/level-design/surf_nightway/11_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 11"
                },
                {
                  "src": "/blog/level-design/surf_nightway/12_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 12"
                },
                {
                  "src": "/blog/level-design/surf_nightway/13_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 13"
                },
                {
                  "src": "/blog/level-design/surf_nightway/14_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 14"
                },
                {
                  "src": "/blog/level-design/surf_nightway/15_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 15"
                },
                {
                  "src": "/blog/level-design/surf_nightway/16_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 16"
                },
                {
                  "src": "/blog/level-design/surf_nightway/17_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 17"
                },
                {
                  "src": "/blog/level-design/surf_nightway/18_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 18"
                },
                {
                  "src": "/blog/level-design/surf_nightway/19_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 19"
                },
                {
                  "src": "/blog/level-design/surf_nightway/20_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 20"
                },
                {
                  "src": "/blog/level-design/surf_nightway/21_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 21"
                },
                {
                  "src": "/blog/level-design/surf_nightway/22_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 22"
                },
                {
                  "src": "/blog/level-design/surf_nightway/23_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 23"
                },
                {
                  "src": "/blog/level-design/surf_nightway/24_surf_nightway.webp",
                  "alt": "surf_nightway: скриншот 24"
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
            "1 видео",
            "42 скриншота"
          ],
          "links": [
            {
              "label": "Живой топ игроков этой карты",
              "href": "https://speedrun.eu/maps/surf_fallway/records",
              "kind": "toplist"
            },
            {
              "label": "Подробнее об этой карте",
              "href": "https://counter-strike-boost.com/map/surf_fallway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_fallway: видео на YouTube",
              "youtube": "6t0mjKb2DlE",
              "source": "Surf Gateway",
              "author": "Я"
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_fallway/00_surf_fallway_full.webp",
                  "alt": "surf_fallway: общий вид"
                },
                {
                  "src": "/blog/level-design/surf_fallway/00_surf_fallway_hammer.webp",
                  "alt": "surf_fallway: в редакторе"
                },
                {
                  "src": "/blog/level-design/surf_fallway/01_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 1"
                },
                {
                  "src": "/blog/level-design/surf_fallway/02_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 2"
                },
                {
                  "src": "/blog/level-design/surf_fallway/03_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 3"
                },
                {
                  "src": "/blog/level-design/surf_fallway/04_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 4"
                },
                {
                  "src": "/blog/level-design/surf_fallway/05_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 5"
                },
                {
                  "src": "/blog/level-design/surf_fallway/06_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 6"
                },
                {
                  "src": "/blog/level-design/surf_fallway/07_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 7"
                },
                {
                  "src": "/blog/level-design/surf_fallway/08_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 8"
                },
                {
                  "src": "/blog/level-design/surf_fallway/09_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 9"
                },
                {
                  "src": "/blog/level-design/surf_fallway/10_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 10"
                },
                {
                  "src": "/blog/level-design/surf_fallway/11_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 11"
                },
                {
                  "src": "/blog/level-design/surf_fallway/12_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 12"
                },
                {
                  "src": "/blog/level-design/surf_fallway/13_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 13"
                },
                {
                  "src": "/blog/level-design/surf_fallway/14_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 14"
                },
                {
                  "src": "/blog/level-design/surf_fallway/15_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 15"
                },
                {
                  "src": "/blog/level-design/surf_fallway/16_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 16"
                },
                {
                  "src": "/blog/level-design/surf_fallway/17_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 17"
                },
                {
                  "src": "/blog/level-design/surf_fallway/18_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 18"
                },
                {
                  "src": "/blog/level-design/surf_fallway/19_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 19"
                },
                {
                  "src": "/blog/level-design/surf_fallway/20_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 20"
                },
                {
                  "src": "/blog/level-design/surf_fallway/21_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 21"
                },
                {
                  "src": "/blog/level-design/surf_fallway/22_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 22"
                },
                {
                  "src": "/blog/level-design/surf_fallway/23_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 23"
                },
                {
                  "src": "/blog/level-design/surf_fallway/24_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 24"
                },
                {
                  "src": "/blog/level-design/surf_fallway/25_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 25"
                },
                {
                  "src": "/blog/level-design/surf_fallway/26_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 26"
                },
                {
                  "src": "/blog/level-design/surf_fallway/27_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 27"
                },
                {
                  "src": "/blog/level-design/surf_fallway/28_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 28"
                },
                {
                  "src": "/blog/level-design/surf_fallway/29_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 29"
                },
                {
                  "src": "/blog/level-design/surf_fallway/30_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 30"
                },
                {
                  "src": "/blog/level-design/surf_fallway/31_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 31"
                },
                {
                  "src": "/blog/level-design/surf_fallway/32_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 32"
                },
                {
                  "src": "/blog/level-design/surf_fallway/33_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 33"
                },
                {
                  "src": "/blog/level-design/surf_fallway/34_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 34"
                },
                {
                  "src": "/blog/level-design/surf_fallway/35_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 35"
                },
                {
                  "src": "/blog/level-design/surf_fallway/36_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 36"
                },
                {
                  "src": "/blog/level-design/surf_fallway/37_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 37"
                },
                {
                  "src": "/blog/level-design/surf_fallway/38_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 38"
                },
                {
                  "src": "/blog/level-design/surf_fallway/39_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 39"
                },
                {
                  "src": "/blog/level-design/surf_fallway/40_surf_fallway.webp",
                  "alt": "surf_fallway: скриншот 40"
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
            "1 видео",
            "18 скриншотов"
          ],
          "links": [
            {
              "label": "Живой топ игроков этой карты",
              "href": "https://speedrun.eu/maps/surf_0way/records",
              "kind": "toplist"
            },
            {
              "label": "Подробнее об этой карте",
              "href": "https://counter-strike-boost.com/map/surf_0way",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_0way: видео на YouTube",
              "youtube": "v695L2z8dl4",
              "source": "Surf Gateway",
              "author": "Я",
              "start": 73,
              "end": 90
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_0way/00_surf_0way_full.webp",
                  "alt": "surf_0way: общий вид"
                },
                {
                  "src": "/blog/level-design/surf_0way/00_surf_0way_hammer.webp",
                  "alt": "surf_0way: в редакторе"
                },
                {
                  "src": "/blog/level-design/surf_0way/01_surf_0way.webp",
                  "alt": "surf_0way: скриншот 1"
                },
                {
                  "src": "/blog/level-design/surf_0way/02_surf_0way.webp",
                  "alt": "surf_0way: скриншот 2"
                },
                {
                  "src": "/blog/level-design/surf_0way/03_surf_0way.webp",
                  "alt": "surf_0way: скриншот 3"
                },
                {
                  "src": "/blog/level-design/surf_0way/04_surf_0way.webp",
                  "alt": "surf_0way: скриншот 4"
                },
                {
                  "src": "/blog/level-design/surf_0way/05_surf_0way.webp",
                  "alt": "surf_0way: скриншот 5"
                },
                {
                  "src": "/blog/level-design/surf_0way/06_surf_0way.webp",
                  "alt": "surf_0way: скриншот 6"
                },
                {
                  "src": "/blog/level-design/surf_0way/07_surf_0way.webp",
                  "alt": "surf_0way: скриншот 7"
                },
                {
                  "src": "/blog/level-design/surf_0way/08_surf_0way.webp",
                  "alt": "surf_0way: скриншот 8"
                },
                {
                  "src": "/blog/level-design/surf_0way/09_surf_0way.webp",
                  "alt": "surf_0way: скриншот 9"
                },
                {
                  "src": "/blog/level-design/surf_0way/10_surf_0way.webp",
                  "alt": "surf_0way: скриншот 10"
                },
                {
                  "src": "/blog/level-design/surf_0way/11_surf_0way.webp",
                  "alt": "surf_0way: скриншот 11"
                },
                {
                  "src": "/blog/level-design/surf_0way/12_surf_0way.webp",
                  "alt": "surf_0way: скриншот 12"
                },
                {
                  "src": "/blog/level-design/surf_0way/13_surf_0way.webp",
                  "alt": "surf_0way: скриншот 13"
                },
                {
                  "src": "/blog/level-design/surf_0way/14_surf_0way.webp",
                  "alt": "surf_0way: скриншот 14"
                },
                {
                  "src": "/blog/level-design/surf_0way/15_surf_0way.webp",
                  "alt": "surf_0way: скриншот 15"
                },
                {
                  "src": "/blog/level-design/surf_0way/16_surf_0way.webp",
                  "alt": "surf_0way: скриншот 16"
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
            "1 видео",
            "36 скриншотов"
          ],
          "links": [
            {
              "label": "Живой топ игроков этой карты",
              "href": "https://speedrun.eu/maps/surf_mixedway/records",
              "kind": "toplist"
            },
            {
              "label": "Подробнее об этой карте",
              "href": "https://counter-strike-boost.com/map/surf_mixedway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_mixedway: видео на YouTube",
              "youtube": "Vxrbew-QgVU",
              "source": "Surf Gateway",
              "author": "Я и Hamburglar",
              "authorFlag": "BR",
              "start": 0,
              "end": 42
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_mixedway/00_surf_mixedway_full.webp",
                  "alt": "surf_mixedway: общий вид"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/00_surf_mixedway_hammer.webp",
                  "alt": "surf_mixedway: в редакторе"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/01_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 1"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/02_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 2"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/03_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 3"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/04_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 4"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/05_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 5"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/06_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 6"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/07_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 7"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/08_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 8"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/09_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 9"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/10_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 10"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/11_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 11"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/12_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 12"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/13_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 13"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/14_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 14"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/15_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 15"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/16_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 16"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/17_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 17"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/18_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 18"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/19_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 19"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/20_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 20"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/21_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 21"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/22_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 22"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/23_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 23"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/24_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 24"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/25_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 25"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/26_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 26"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/27_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 27"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/28_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 28"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/29_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 29"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/30_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 30"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/31_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 31"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/32_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 32"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/34_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 33"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/35_surf_mixedway.webp",
                  "alt": "surf_mixedway: скриншот 34"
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
            "1 видео",
            "15 скриншотов"
          ],
          "links": [
            {
              "label": "Живой топ игроков этой карты",
              "href": "https://speedrun.eu/maps/surf_lastway/records",
              "kind": "toplist"
            },
            {
              "label": "Подробнее об этой карте",
              "href": "https://counter-strike-boost.com/map/surf_lastway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_lastway: видео на YouTube",
              "youtube": "pLM_VSHTKt0",
              "source": "Surf Gateway",
              "author": "Я",
              "start": 91,
              "end": 105
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_lastway/00_surf_lastway_full.webp",
                  "alt": "surf_lastway: общий вид"
                },
                {
                  "src": "/blog/level-design/surf_lastway/00_surf_lastway_hammer.webp",
                  "alt": "surf_lastway: в редакторе"
                },
                {
                  "src": "/blog/level-design/surf_lastway/01_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 1"
                },
                {
                  "src": "/blog/level-design/surf_lastway/02_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 2"
                },
                {
                  "src": "/blog/level-design/surf_lastway/03_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 3"
                },
                {
                  "src": "/blog/level-design/surf_lastway/04_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 4"
                },
                {
                  "src": "/blog/level-design/surf_lastway/05_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 5"
                },
                {
                  "src": "/blog/level-design/surf_lastway/06_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 6"
                },
                {
                  "src": "/blog/level-design/surf_lastway/07_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 7"
                },
                {
                  "src": "/blog/level-design/surf_lastway/08_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 8"
                },
                {
                  "src": "/blog/level-design/surf_lastway/09_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 9"
                },
                {
                  "src": "/blog/level-design/surf_lastway/10_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 10"
                },
                {
                  "src": "/blog/level-design/surf_lastway/11_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 11"
                },
                {
                  "src": "/blog/level-design/surf_lastway/12_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 12"
                },
                {
                  "src": "/blog/level-design/surf_lastway/13_surf_lastway.webp",
                  "alt": "surf_lastway: скриншот 13"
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
            "1 видео",
            "29 скриншотов"
          ],
          "links": [
            {
              "label": "Живой топ игроков этой карты",
              "href": "https://speedrun.eu/maps/surf_simulatedway/records",
              "kind": "toplist"
            },
            {
              "label": "Подробнее об этой карте",
              "href": "https://counter-strike-boost.com/map/surf_simulatedway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_simulatedway: видео на YouTube",
              "youtube": "iFh29TnLsgs",
              "source": "Surf Gateway",
              "author": "Я",
              "start": 46,
              "end": 78
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_simulatedway/00_surf_simulatedway_full.webp",
                  "alt": "surf_simulatedway: общий вид"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/00_surf_simulatedway_hammer.webp",
                  "alt": "surf_simulatedway: в редакторе"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/01_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 1"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/02_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 2"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/03_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 3"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/04_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 4"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/05_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 5"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/06_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 6"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/07_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 7"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/08_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 8"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/09_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 9"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/10_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 10"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/11_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 11"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/12_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 12"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/13_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 13"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/14_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 14"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/15_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 15"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/16_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 16"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/17_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 17"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/18_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 18"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/19_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 19"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/20_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 20"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/21_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 21"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/22_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 22"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/23_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 23"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/24_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 24"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/25_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 25"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/26_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 26"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/27_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: скриншот 27"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  navigation: [
    { label: "Главная", href: "#home" },
    { label: "Обо мне", href: "#about" },
    { label: "Опыт", href: "#experience" },
    { label: "Проекты", href: "#projects" },
    { label: "Навыки", href: "#skills" },
    { label: "Блог", href: "#blog" },
    { label: "Контакты", href: "#contact" },
  ],
  ui: {
    hero: {
      tagline: "Я превращаю идеи в рабочее {highlight}.",
      highlightWord: "программное обеспечение",
    },
    home: {
      intro: "Я создаю программное обеспечение **от начала до конца** — от **backend API и баз данных** до аккуратных **сайтов, мобильных и десктопных приложений**. Мне нравится превращать идеи в **быстрые, надёжные и хорошо продуманные** продукты.",
      ecosystem: "Основная экосистема",
      chapters: ["Немного обо мне","Помимо backend","Вдали от клавиатуры"],
      dayToDay: {
        label: "Мне нравится",
        items: ["API", "Базы данных", "Архитектура", "Производительность", "Real-time", "Интеграции", "Безопасность", "CI/CD"],
      },
    },
    links: {
      title: "Ссылки",
      intro: "Все места, где меня можно найти, на одной странице.",
      profiles: "Профили",
      contact: "Связаться",
    },
    sections: {
      about: { title: "Обо мне", headline: "Немного обо мне", intro: "Я разработчик, который любит создавать вещи, которые **хорошо работают** и которыми **приятно пользоваться**. Здесь немного о том, чем я занимаюсь, как люблю работать и какой я вне клавиатуры." },
      experience: { title: "Опыт", headline: "Где я работал", intro: "Команды, с которыми я рос все эти годы, чем я там занимался и некоторые **проекты**, которые я помог воплотить в жизнь." },
      projects: { title: "Проекты", headline: "Что я сделал", intro: "**Open-source инструменты** и **свои проекты**, которые я сделал в основном для того, чтобы решить проблемы, с которыми сталкивался сам. Смотрите и пробуйте." },
      skills: { title: "Навыки", headline: "С чем я работаю", intro: "**Языки**, **фреймворки** и **инструменты**, которыми я пользуюсь каждый день, от бэкенда до развёртывания." },
      blog: { title: "Блог" },
      contact: { title: "Что дальше?" },
    },
    contactModal: {
      title: "Отправить сообщение",
      description: "Оставьте свои данные и сообщение — я отвечу вам по электронной почте.",
      nameLabel: "Имя",
      emailLabel: "Ваш e-mail",
      messageLabel: "Сообщение",
      namePlaceholder: "Как мне к вам обращаться?",
      emailPlaceholder: "Где с вами можно связаться?",
      messagePlaceholder: "Есть идея или просто хотите поздороваться? Буду рад вашему сообщению...",
      quoteLabel: "Цитата",
      removeQuote: "Убрать цитату",
      quoteReplyPlaceholder: "Что вы хотите сказать об этом?",
      attachLabel: "Вложения (необязательно)",
      dropHint: "Перетащите файлы сюда или нажмите для выбора",
      dropActive: "Отпустите файлы, чтобы прикрепить",
      filesTooLarge: "Суммарный размер файлов — не более {max}, не более {count} файлов.",
      removeFile: "Удалить файл",
      send: "Отправить",
      sending: "Отправка…",
      successTitle: "Сообщение отправлено",
      successBody: "Спасибо, что написали — отвечу как можно скорее.",
      error: "Не удалось отправить сообщение. Попробуйте ещё раз чуть позже.",
      waitFast: "Слишком быстро. Подождите {time} и попробуйте ещё раз.",
      waitPause: "Сообщение можно отправлять раз в {seconds} секунд. Подождите {time}. Снова отправить можно в {clock}.",
      waitLimit: "В час можно отправить до {count} сообщений, и вы достигли этого лимита. Подождите {time}. Снова отправить можно в {clock}.",
      waitServer: "С этого интернет-подключения в час можно отправить до {count} сообщений, и лимит исчерпан. Подождите {time}. Снова отправить можно в {clock}.",
      tooMany: "С этого интернет-подключения в час можно отправить до {count} сообщений, и лимит исчерпан. Попробуйте чуть позже.",
      limits: "Можно отправить до {count} сообщений в час, с паузой не менее {seconds} секунд. В одном сообщении — до {chars} символов.",
      limitsSent: "Можно отправить до {count} сообщений в час (отправлено: {sent}, осталось: {left}), с паузой не менее {seconds} секунд. В одном сообщении — до {chars} символов.",
      sentAll: "Лимит сообщений на этот час исчерпан ({count}). Снова отправить можно в {clock}.",
      needName: "Пожалуйста, введите ваше имя.",
      needEmail: "Пожалуйста, введите корректный адрес эл. почты.",
      needMessage: "Пожалуйста, напишите сообщение.",
      emailInstead: "Или напишите мне на почту",
      mailTitle: "Открываем почтовое приложение",
      mailBody: "Сообщение готово к отправке в вашем почтовом приложении. Если ничего не открылось, напишите на {email}.",
      mailSend: "Открыть в почтовом приложении",
      close: "Закрыть",
    },
    skillGroups: {
      backend: "Backend",
      tools: "Инструменты",
    },
    skillsLearning: "Сейчас изучаю",
    experienceLabels: { currentlyAt: "Сейчас", now: "сейчас", results: "Ключевой вклад", publicProjects: "Избранные публичные проекты", stack: "Часть инструментов и навыков, применённых здесь" },
    contact: {
      headlineLead: "Давайте создадим",
      headlineAccent: "что-нибудь хорошее.",
      body: "Сейчас я открыт к **новым возможностям** и **интересным проектам**.",
      status: "Открыт к новой работе",
      openTo: ["Полная занятость","Фриланс","Удалённо"],
      send: "Отправить сообщение",
      copy: "Скопировать e-mail",
      copied: "Скопировано",
      writeNote: "Если у вас есть вопрос или вы просто хотите поздороваться — мой почтовый ящик всегда открыт.",
      resumeNote: "Краткий взгляд на мой профессиональный путь.",
    },
    nav: {
      toggleMenu: "Открыть/закрыть меню",
      menu: "Меню",
      primary: "Разделы",
    },
    blogList: {
      readArticle: "Читать статью",
      backToWriting: "Назад к блогу",
      videoSource: { label: "Источник", value: "YouTube-канал {name}" },
      videoTimecode: { label: "Таймкод", value: "{range}" },
      videoAuthor: { label: "Автор", value: "{name}" },
      prev: "Предыдущая статья",
      next: "Следующая статья",
      headline: "Понемногу обо всём",
      intro: "**Без особой темы** и **без графика публикаций**. Просто то, что мне **нравится**, что мне **интересно**, и всё остальное, о чём **хочется написать**.",
      articles: "Статьи",
      filterLabel: "Фильтр по тегу",
      view: "Вид",
      listView: "Список",
      gridView: "Сетка",
      pagination: "Страницы",
      page: "Страница",
      prevPage: "Предыдущая страница",
      nextPage: "Следующая страница",
      notFoundTitle: "Статья не найдена",
      notFoundBody: "Такой статьи нет, или ссылка устарела.",
    },
    backToTop: "Наверх",
    resumeView: {
      back: "Назад",
      fallback: "Ваш браузер не может показать PDF на этой странице.",
      open: "Открыть в новой вкладке",
      download: "Скачать",
      print: "Печать",
      page: "Стр.",
    },
    labels: {
      email: "Эл. почта",
      resume: "Резюме",
      reportBug: "Сообщить об ошибке",
      viewSource: "Исходный код на GitHub",
      socialMedia: "Социальные сети",
      projectLinks: "Проект",
      language: "Язык",
      toggleTheme: "Сменить тему ({shortcut})",
      settings: "Настройки",
      message: "Написать",
      appearance: "Оформление",
      palette: "Цветовая схема",
      style: "Тема",
      close: "Закрыть",
      home: "Главная",
      modeLight: "светлую",
      modeDark: "тёмную",
      motion: "Анимации: {level}",
      repository: "Репозиторий {title}",
      liveDemo: "Демо {title}",
      download: "{title}: скачать",
      downloadButton: "Скачать",
      liveDemoButton: "Демо",
      stars: "Звёзды GitHub: сколько человек отметили этот репозиторий",
      statusData: "Данные с GitHub, обновляются каждый час",
      statusBranch: "Ветка: основная ветка репозитория на GitHub",
      downloads: "Загрузки: сколько раз скачивали файлы релизов",
    },
    notFound: {
      eyebrow: "Ошибка",
      title: "Страница не найдена",
      message: "Извините, не удалось найти страницу {path}.",
      back: "Давайте вернёмся на {home}.",
      home: "главную страницу",
    },
    contextMenu: {
      copyPageLink: "Скопировать ссылку на страницу",
      pageLinkCopied: "Ссылка на страницу скопирована",
      downloadResume: "Скачать резюме",
      viewSourceOnGithub: "Исходный код на GitHub",
      reportBug: "Сообщить об ошибке",
      openInNewTab: "Открыть в новой вкладке",
      copyLinkAddress: "Копировать адрес ссылки",
      linkAddressCopied: "Адрес ссылки скопирован",
      viewImage: "Открыть изображение",
      viewVideo: "Открыть видео",
      saveImage: "Сохранить изображение",
      saveVideo: "Сохранить видео",
      copySelection: "Копировать выделенный текст",
      selectionCopied: "Текст скопирован",
      searchGoogle: "Найти в Google",
      quoteInMessage: "Процитировать в сообщении",
    },
    projectDetail: {
      overviewTab: "Обзор",
      caseTab: "Кейс",
      back: "Назад к проектам",
      problemLabel: "Проблема",
      approachLabel: "Подход",
      stackLabel: "Стек",
      outcomeLabel: "Результат",
      viewRepo: "Открыть репозиторий",
      viewLive: "Открыть демо",
      viewDownload: "Скачать",
      notFoundTitle: "Проект не найден",
      notFoundBody: "Этого кейса не существует, либо ссылка устарела.",
      backHome: "На главную",
      prev: "Предыдущий проект",
      next: "Следующий проект",
      copyLink: "Копировать ссылку",
      linkCopied: "Ссылка скопирована",
    },
    projectList: {
      filterLabel: "Фильтр проектов по тегу",
      filterAll: "все",
      moreTitle: "Ещё на GitHub",
      moreBody: "Мелкие эксперименты и всё остальное, что я делаю, лежит в моих репозиториях.",
      moreCta: "Все репозитории",
      matchLabel: "Совпадение тегов",
      matchAny: "Любой тег",
      matchAll: "Все теги",
      matchAnyHint: "Показать проекты хотя бы с одним из выбранных тегов",
      matchAllHint: "Показать только проекты со всеми выбранными тегами",
      noMatch: "Нет проекта со всеми этими тегами.",
    },
  },
};

export default ru;
