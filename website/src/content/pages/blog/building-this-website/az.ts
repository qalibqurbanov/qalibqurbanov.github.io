import avatarUrl from "@/assets/avatar.webp";
import type { BlogPost } from "@/types/content";

const post: BlogPost = {
  "slug": "building-this-website",
  "title": "Salam, sizi burada görməyə şadam",
  "excerpt": "Qısa bir salam, bu saytın hekayəsi və burada nələr tapa biləcəyiniz.",
  "tags": ["Proqramlaşdırma"],
  "cover": {
    "src": avatarUrl,
    "alt": "Qalib Qurbanovun şəkli"
  },
  "body": [
    {
      "type": "p",
      "text": "Bu sayt internetdəki öz kiçik evimdir. Burada üzərində işlədiyim şeyləri göstərir, özüm haqqında bir az danışır və ağlımdan keçənlər barədə yazıram. Bu yazıda qısa bir salam, saytın hekayəsi və burada nələr tapa biləcəyiniz var."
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
};

export default post;
