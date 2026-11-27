export type Lang = "en" | "si" | "ta";

const dict: Record<string, Record<Lang, string>> = {
  freeDelivery: { en: "Free delivery over Rs. 5,000", si: "රු. 5,000ට වැඩි ඇණවුම්වලට නොමිලේ බෙදාහැරීම", ta: "ரூ. 5,000க்கு மேல் இலவச டெலிவரி" },
  cod: { en: "Cash on delivery islandwide", si: "දිවයින පුරා භාණ්ඩ ලැබුණු විට ගෙවීම", ta: "நாடு முழுவதும் பணம் செலுத்தி பெறலாம்" },
  sell: { en: "Sell on Pola", si: "Pola හි විකුණන්න", ta: "Pola இல் விற்கவும்" },
  help: { en: "Help", si: "උදව්", ta: "உதவி" },
  track: { en: "Track order", si: "ඇණවුම සොයන්න", ta: "ஆர்டரைக் கண்காணி" },
  categories: { en: "Categories", si: "ප්‍රවර්ග", ta: "வகைகள்" },
  search: { en: "Search phones, sarees, rice, air fryers…", si: "දුරකථන, සාරි, සහල්, එයාර් ෆ්‍රයර්… සොයන්න", ta: "போன், சேலை, அரிசி… தேடுங்கள்" },
  searchBtn: { en: "Search", si: "සොයන්න", ta: "தேடு" },
  all: { en: "All", si: "සියල්ල", ta: "அனைத்தும்" },
  wishlist: { en: "Wishlist", si: "කැමති", ta: "விருப்பம்" },
  account: { en: "Account", si: "ගිණුම", ta: "கணக்கு" },
  cart: { en: "Cart", si: "කරත්තය", ta: "கூடை" },
  home: { en: "Home", si: "මුල් පිටුව", ta: "முகப்பு" },
  deals: { en: "Deals", si: "දීමනා", ta: "சலுகைகள்" },
  heroOver: { en: "SRI LANKA'S EVERYDAY MARKET", si: "ශ්‍රී ලංකාවේ එදිනෙදා වෙළඳපොළ", ta: "இலங்கையின் அன்றாட சந்தை" },
  hero1: { en: "Find it all.", si: "සියල්ල සොයාගන්න.", ta: "எல்லாம் கிடைக்கும்." },
  hero2: { en: "Delivered home.", si: "නිවසටම ගෙනෙනවා.", ta: "வீட்டுக்கே டெலிவரி." },
  heroSub: {
    en: "Phones, sarees, rice and air fryers from 40,000 trusted sellers. Pay when it arrives, return it within 7 days.",
    si: "විශ්වාසනීය විකුණුම්කරුවන් 40,000ක් වෙතින්. ලැබුණු විට ගෙවන්න, දින 7ක් ඇතුළත ආපසු දෙන්න.",
    ta: "40,000 நம்பகமான விற்பனையாளர்களிடமிருந்து. வந்ததும் பணம் செலுத்துங்கள், 7 நாட்களில் திருப்பி அனுப்பலாம்.",
  },
  addToCart: { en: "Add to cart", si: "කරත්තයට", ta: "கூடையில் சேர்" },
  buyNow: { en: "Buy now", si: "දැන් මිලදී ගන්න", ta: "இப்போது வாங்கு" },
};

export const t = (key: string, lang: Lang) => dict[key]?.[lang] ?? dict[key]?.en ?? key;
