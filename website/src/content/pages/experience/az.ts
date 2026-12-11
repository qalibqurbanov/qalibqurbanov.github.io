import type { Content } from "@/types/content";

import { crocusoftFacts } from "../../shared";

const experience: Content["experience"] = [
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
];

export default experience;
