import type { Content } from "@/types/content";

import { projectFacts } from "../../shared";

const projects: Content["projects"] = [
  {
    ...projectFacts["soundcloud-artwork-downloader"],
    title: "SoundCloud Artwork Downloader",
    kind: "Windows masaüstü tətbiqi",
    description:
      "SoundCloud trek səhifəsini parse edərək üz qabığı şəklini orijinal ölçüdə yükləyən Windows desktop tətbiqi — SoundCloud API açarı tələb olunmur.",
    problem:
      "SoundCloud trekin **tam ölçülü üz qabığı şəklini** əldə etməyin asan yolunu təklif etmir — API qeydiyyat tələb edir, sayt isə default olaraq yalnız kiçik önizləmə ölçülərini verir.",
    approach:
      "Yapışdırılan trek linkini regex ilə yoxlayan, **HtmlAgilityPack** ilə trek səhifəsini yükləyən və üz qabığı <img> teqinin src-ni çıxaran WinForms tətbiqi yazdım — sonra tam ölçülü, kəsilməmiş versiyanı almaq üçün URL-in ölçü şəkilçisini **\"-original\"**-a dəyişdirir və istifadəçinin seçdiyi ölçüdə yükləyir.",
    outcome:
      "**Bir neçə klikdə** şəkli yadda saxlayan, son istifadə olunan qovluğu və adlandırma seçimini INI konfiqurasiya faylı vasitəsilə yadda saxlayan kiçik, tək məqsədli alət.",
  },
  {
    ...projectFacts["imager"],
    title: "Imager",
    kind: "Windows masaüstü tətbiqi",
    description:
      "Şəkilləri toplu şəkildə ImgBB-yə yükləyən və dərhal paylaşıla bilən linklər verən Windows desktop tətbiqi.",
    problem:
      "Bir neçə şəkli hostinq saytına yükləyib hər birinin linkini ayrı-ayrı toplamaq, bir neçə skrinşotu tez paylaşmaq istəyəndə **yavaş və təkrarlanandır**.",
    approach:
      "Şəkilləri (və ya bütöv qovluqları) drop zonasına **sürükləyib buraxdığın** WinForms tətbiqi. Hər fayl icazə verilən uzantılara görə yoxlanılır, **ImgBB API**-yə ardıcıl yüklənir və JSON cavabı parse edilərək yüklənmiş şəklin linki çıxarılır — hazır linklər bir keçiddə clipboard-a kopyalanır. Həmçinin açıq/tünd tema və sistem trayına yığılma dəstəyi var.",
    outcome: "Çoxaddımlı əl ilə yükləmə-linki-kopyala rutinini **tək bir sürükləyib-burax əməliyyatına** çevirir.",
  },
  {
    ...projectFacts["always-open-tab-next"],
    title: "Always Open Tab Next",
    kind: "Brauzer genişlənməsi",
    description: "Hər yeni vərəqi vərəq xəttinin sonunda yox, hazırda açıq olan vərəqin yanında açan brauzer genişlənməsi.",
    problem:
      "Chrome yeni vərəqləri **ən sonda açır** — hətta iyirmi vərəq açıq olan araşdırma zamanı da; nəticədə hər yeni səhifə, keçid etdiyiniz səhifədən uzaqda yerləşir.",
    approach:
      "**Manifest V3** əsasında, yalnız bir fon **service worker**-i olan və interfeysi olmayan genişlənmə. O, vərəqin aktivləşməsi və yerinin dəyişməsi hadisələri vasitəsilə aktiv vərəqi və onun mövqeyini izləyir; istənilən vərəq — Ctrl+T, «+» düyməsi, orta klik və ya yeni vərəqdə açılan keçid ilə — yaradılanda onu aktiv vərəqdən dərhal sonrakı mövqeyə köçürür. 50 ms-lik qısa təkrar cəhd isə Chrome-un «+» düyməsinin vərəqi genişlənmə müdaxilə etməzdən əvvəl sona qoyduğu halı həll edir.",
    outcome:
      "Yeni vərəqlər həmişə **keçid etdiyiniz vərəqin yanında** görünür və heç nə ayarlamaq lazım deyil. Genişlənmə yalnız tabs icazəsini istəyir: **məlumat toplamır**, şəbəkə sorğusu göndərmir və səhifə məzmununu oxumur.",
  },
  {
    ...projectFacts["page-element-hider"],
    title: "Page Element Hider",
    kind: "Brauzer genişlənməsi",
    description: "Səhifədə istənilən elementin üzərinə klikləyib onu həmin saytda gizlədə biləcəyiniz brauzer genişlənməsi.",
    problem:
      "Saytlar kuki bannerləri, açılan pəncərələr və çat düymələri kimi heç kimin istəmədiyi şeylərlə doludur. Reklam bloklayıcıları ümumi siyahılarla işləyir, developer alətləri ilə gizlətdiyiniz hər şey isə **səhifə yenilənəndə geri qayıdır**.",
    approach:
      "Seçimi alətlər panelindən və ya qısayol düymələri ilə başladır, elementə klikləyib ona ad verirsiniz. Genişlənmə müasir saytların yaratdığı təsadüfi class adlarından yan keçən **selektor qurur**, elementi stil cədvəli ilə gizlədir və sonradan yüklənən məzmunu da izləyir. Qaydaları parametrlər səhifəsində redaktə etmək, söndürmək, ixrac və idxal etmək olar.",
    outcome:
      "Gizlədilən element **hər ziyarətdə gizli qalır** və yalnız onu seçdiyiniz saytda. Hər şey öz brauzerinizdə saxlanılır, **hesab və izləmə yoxdur**.",
  },
];

export default projects;
