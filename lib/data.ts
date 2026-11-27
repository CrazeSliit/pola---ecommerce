// Demo catalogue for the Pola prototype. Photos are hotlinked from Unsplash (free licence).
export const u = (id: string, w = 600, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=70`;

export const formatLKR = (n: number) => "Rs. " + Math.round(n).toLocaleString("en-US");

export type Category = { slug: string; name: string; icon: string; img: string; subs: string[] };

export const categories: Category[] = [
  { slug: "mobiles", name: "Mobiles", icon: "phone", img: "1511707171634-5f897ff02aa9", subs: ["Smartphones", "Feature phones", "Cases & covers", "Power banks", "Chargers"] },
  { slug: "electronics", name: "Electronics", icon: "tv", img: "1498049794561-7780e7231661", subs: ["Laptops", "Headphones", "Cameras", "Speakers", "Smart watches"] },
  { slug: "women", name: "Fashion – Women", icon: "dress", img: "1515886657613-9f3515b0c78f", subs: ["Sarees", "Dresses", "Tops", "Handbags", "Shoes"] },
  { slug: "men", name: "Fashion – Men", icon: "shirt", img: "1490481651871-ab68de25d43d", subs: ["Shirts", "T-shirts", "Sarongs", "Trousers", "Sneakers"] },
  { slug: "groceries", name: "Groceries", icon: "basket", img: "1542838132-92c53300491e", subs: ["Rice & grains", "Tea & coffee", "Spices", "Fresh produce", "Snacks"] },
  { slug: "home", name: "Home & Living", icon: "sofa", img: "1555041469-a586c61ea9bc", subs: ["Furniture", "Bedding", "Lighting", "Kitchenware", "Decor"] },
  { slug: "beauty", name: "Beauty", icon: "sparkle", img: "1596462502278-27bfdc403348", subs: ["Skincare", "Makeup", "Fragrance", "Hair care", "Tools"] },
  { slug: "health", name: "Health", icon: "heart", img: "1571781926291-c477ebfd024b", subs: ["Vitamins", "Personal care", "Ayurveda", "Medical devices"] },
  { slug: "kids", name: "Baby & Kids", icon: "baby", img: "1515488042361-ee00e0ddd4e4", subs: ["Toys", "Diapers", "School bags", "Kids clothing"] },
  { slug: "sports", name: "Sports", icon: "ball", img: "1517836357463-d25dfeac3438", subs: ["Cricket", "Fitness", "Cycling", "Outdoor"] },
  { slug: "automotive", name: "Automotive", icon: "car", img: "1492144534655-ae79c964c9d7", subs: ["Car care", "Bike accessories", "Helmets", "Tyres"] },
  { slug: "books", name: "Books & Stationery", icon: "book", img: "1512820790803-83ca734da794", subs: ["Books", "Exam guides", "Notebooks", "Art supplies"] },
  { slug: "pet", name: "Pet", icon: "paw", img: "1583337130417-3346a1be7dee", subs: ["Dog food", "Cat food", "Accessories"] },
  { slug: "gaming", name: "Gaming", icon: "game", img: "1606813907291-d86efa9b94db", subs: ["Consoles", "Controllers", "Gaming PCs", "Accessories"] },
  { slug: "appliances", name: "Appliances", icon: "plug", img: "1556911220-bff31c812dba", subs: ["Air fryers", "Rice cookers", "Fans", "Washing machines"] },
  { slug: "gifts", name: "Gifts", icon: "gift", img: "1549465220-1a8b9238cd48", subs: ["Avurudu gifts", "Hampers", "Flowers", "Gift cards"] },
];

export type Product = {
  id: string;
  title: string;
  cat: string;
  brand: string;
  price: number;
  old?: number;
  rating: number;
  reviews: number;
  sold: number;
  img: string;
  img2: string;
  seller: string;
  mall?: boolean;
  cod?: boolean;
  free?: boolean;
  stock: number;
  colors?: string[];
  sizes?: string[];
};

const P = (p: Product) => p;

export const products: Product[] = [
  P({ id: "p01", title: "Galaxy A55 5G 8GB/256GB – Awesome Navy", cat: "mobiles", brand: "Samsung", price: 129990, old: 149990, rating: 4.7, reviews: 1284, sold: 5200, img: "1610945265064-0e34e5519bbf", img2: "1511707171634-5f897ff02aa9", seller: "s1", mall: true, cod: true, free: true, stock: 12, colors: ["#14213D", "#C9D3E6", "#E9E4DA"] }),
  P({ id: "p02", title: "iPhone 13 128GB – Midnight (Official warranty)", cat: "mobiles", brand: "Apple", price: 189500, old: 214000, rating: 4.8, reviews: 860, sold: 2100, img: "1592899677977-9c10ca588bbd", img2: "1511707171634-5f897ff02aa9", seller: "s1", mall: true, cod: true, free: true, stock: 7, colors: ["#1C1F26", "#F1EDE6", "#C8102E"] }),
  P({ id: "p03", title: "Wireless Over-Ear Headphones, 40h battery, ANC", cat: "electronics", brand: "Sonic", price: 14990, old: 22500, rating: 4.6, reviews: 932, sold: 8400, img: "1505740420928-5e560c06d30e", img2: "1583394838336-acd977736f90", seller: "s2", cod: true, free: true, stock: 23, colors: ["#F2C94C", "#14213D", "#FFFFFF"] }),
  P({ id: "p04", title: "Classic Minimal Analog Watch – Leather Strap", cat: "electronics", brand: "Kaala", price: 8990, old: 12990, rating: 4.5, reviews: 412, sold: 3100, img: "1523275335684-37898b6baf30", img2: "1546868871-7041f2a55e12", seller: "s3", cod: true, stock: 18 }),
  P({ id: "p05", title: "Smart Watch Series 8 – Heart rate, SpO2, GPS", cat: "electronics", brand: "Fitly", price: 18990, old: 26990, rating: 4.4, reviews: 640, sold: 4200, img: "1546868871-7041f2a55e12", img2: "1579586337278-3befd40fd17a", seller: "s2", cod: true, free: true, stock: 9 }),
  P({ id: "p06", title: "Ultrabook 14\" Core i5, 16GB RAM, 512GB SSD", cat: "electronics", brand: "Nexa", price: 214990, old: 239990, rating: 4.7, reviews: 210, sold: 640, img: "1496181133206-80ce9b88a853", img2: "1517336714731-489689fd1ca8", seller: "s1", mall: true, free: true, stock: 5 }),
  P({ id: "p07", title: "Instant Film Camera with 10 shots bundle", cat: "electronics", brand: "Snap", price: 24990, old: 29990, rating: 4.6, reviews: 188, sold: 900, img: "1526170375885-4d8ecf77b99f", img2: "1516035069371-29a1b244cc32", seller: "s2", cod: true, stock: 14 }),
  P({ id: "p08", title: "Portable Bluetooth Speaker – Waterproof IPX7", cat: "electronics", brand: "Sonic", price: 7490, old: 11990, rating: 4.5, reviews: 1543, sold: 12000, img: "1608043152269-423dbba4e7e1", img2: "1545454675-3531b543be5d", seller: "s2", cod: true, free: true, stock: 31 }),
  P({ id: "p09", title: "Handloom Cotton Saree – Sunset Coral Border", cat: "women", brand: "Ruhunu Looms", price: 6490, old: 8990, rating: 4.8, reviews: 356, sold: 1800, img: "1610030469983-98e550d6193c", img2: "1594633312681-425c7b97ccd1", seller: "s4", cod: true, stock: 6, colors: ["#FF5A36", "#2A9D8F", "#14213D"] }),
  P({ id: "p10", title: "Linen Summer Dress – Relaxed Fit", cat: "women", brand: "Kandy Co.", price: 4990, old: 6990, rating: 4.4, reviews: 289, sold: 2400, img: "1515886657613-9f3515b0c78f", img2: "1483985988355-763728e1935b", seller: "s4", cod: true, stock: 20, sizes: ["XS", "S", "M", "L", "XL"] }),
  P({ id: "p11", title: "Everyday Leather Tote Handbag", cat: "women", brand: "Kandy Co.", price: 7990, old: 10990, rating: 4.6, reviews: 198, sold: 1100, img: "1584917865442-de89df76afd3", img2: "1548036328-c9fa89d128fa", seller: "s4", cod: true, free: true, stock: 11 }),
  P({ id: "p12", title: "Premium Cotton Crew T-shirt – White (Pack of 2)", cat: "men", brand: "Basics", price: 2490, old: 3490, rating: 4.5, reviews: 2210, sold: 15000, img: "1521572163474-6864f9cf17ab", img2: "1503342217505-b0a15ec3261c", seller: "s5", cod: true, stock: 64, sizes: ["S", "M", "L", "XL", "XXL"] }),
  P({ id: "p13", title: "Running Sneakers – Lightweight Mesh, Red", cat: "men", brand: "Stride", price: 11990, old: 16990, rating: 4.7, reviews: 745, sold: 3900, img: "1542291026-7eec264c27ff", img2: "1595950653106-6c9ebd614d3a", seller: "s5", mall: true, cod: true, free: true, stock: 12, sizes: ["39", "40", "41", "42", "43", "44"] }),
  P({ id: "p14", title: "Casual Denim Jacket – Washed Blue", cat: "men", brand: "Basics", price: 8490, old: 11990, rating: 4.3, reviews: 164, sold: 820, img: "1591047139829-d91aecb6caea", img2: "1490481651871-ab68de25d43d", seller: "s5", cod: true, stock: 15, sizes: ["S", "M", "L", "XL"] }),
  P({ id: "p15", title: "Polarised Sunglasses – UV400", cat: "men", brand: "Stride", price: 3290, old: 4990, rating: 4.4, reviews: 520, sold: 4100, img: "1572635196237-14b3f281503f", img2: "1511499767150-a48a237f0083", seller: "s5", cod: true, stock: 40 }),
  P({ id: "p16", title: "Ceylon Black Tea BOPF – 400g Pack", cat: "groceries", brand: "Hill Leaf", price: 1290, old: 1490, rating: 4.9, reviews: 3120, sold: 42000, img: "1544787219-7f47ccb76574", img2: "1564890369478-c89ca6d9cde9", seller: "s6", cod: true, stock: 120 }),
  P({ id: "p17", title: "Keeri Samba Rice – 5kg", cat: "groceries", brand: "Rajarata", price: 1890, rating: 4.8, reviews: 2840, sold: 36000, img: "1586201375761-83865001e31c", img2: "1542838132-92c53300491e", seller: "s6", cod: true, stock: 90 }),
  P({ id: "p18", title: "Fresh Fruit Basket – Seasonal (approx. 3kg)", cat: "groceries", brand: "Pola Fresh", price: 2990, old: 3490, rating: 4.6, reviews: 512, sold: 6000, img: "1610832958506-aa56368176cf", img2: "1488459716781-31db52582fe9", seller: "s6", cod: true, stock: 25 }),
  P({ id: "p19", title: "Fresh Vegetable Box – Family Pack", cat: "groceries", brand: "Pola Fresh", price: 2490, rating: 4.5, reviews: 430, sold: 5400, img: "1488459716781-31db52582fe9", img2: "1542838132-92c53300491e", seller: "s6", cod: true, stock: 30 }),
  P({ id: "p20", title: "Bakery Sourdough Loaf – Baked Today", cat: "groceries", brand: "Colombo Bakes", price: 890, rating: 4.7, reviews: 210, sold: 3200, img: "1509440159596-0249088772ff", img2: "1542838132-92c53300491e", seller: "s6", cod: true, stock: 18 }),
  P({ id: "p21", title: "3-Seater Fabric Sofa – Forest Green", cat: "home", brand: "Teak & Co.", price: 124990, old: 159990, rating: 4.6, reviews: 98, sold: 210, img: "1555041469-a586c61ea9bc", img2: "1586023492125-27b2c045efd7", seller: "s7", mall: true, free: true, stock: 4 }),
  P({ id: "p22", title: "Accent Lounge Chair – Mustard", cat: "home", brand: "Teak & Co.", price: 32990, old: 42990, rating: 4.5, reviews: 76, sold: 340, img: "1567538096630-e0c55bd6374c", img2: "1586023492125-27b2c045efd7", seller: "s7", free: true, stock: 8 }),
  P({ id: "p23", title: "Cotton Bedsheet Set – Queen, 300 TC", cat: "home", brand: "Sleepwell", price: 5990, old: 8490, rating: 4.4, reviews: 340, sold: 2600, img: "1505693416388-ac5ce068fe85", img2: "1513694203232-719a280e022f", seller: "s7", cod: true, stock: 22 }),
  P({ id: "p24", title: "Digital Air Fryer 5.5L – 8 presets", cat: "appliances", brand: "Kitchy", price: 22990, old: 34990, rating: 4.7, reviews: 1820, sold: 9800, img: "1556911220-bff31c812dba", img2: "1556909114-f6e7ad7d3136", seller: "s7", mall: true, cod: true, free: true, stock: 12 }),
  P({ id: "p25", title: "Hydrating Skincare Set – Cleanser, Serum, Cream", cat: "beauty", brand: "Lumi", price: 6990, old: 9990, rating: 4.6, reviews: 980, sold: 7300, img: "1556228578-8c89e6adf883", img2: "1571781926291-c477ebfd024b", seller: "s8", mall: true, cod: true, stock: 26 }),
  P({ id: "p26", title: "Eau de Parfum 50ml – Jasmine & Cedar", cat: "beauty", brand: "Araliya", price: 8990, old: 12990, rating: 4.5, reviews: 410, sold: 2800, img: "1585386959984-a4155224a1ad", img2: "1594035910387-fea47794261f", seller: "s8", cod: true, stock: 10 }),
  P({ id: "p27", title: "Everyday Makeup Kit – 12 piece", cat: "beauty", brand: "Lumi", price: 4490, old: 6490, rating: 4.3, reviews: 260, sold: 1900, img: "1596462502278-27bfdc403348", img2: "1522335789203-aabd1fc54bc9", seller: "s8", cod: true, stock: 33 }),
  P({ id: "p28", title: "Kids School Backpack – Ergonomic, 22L", cat: "kids", brand: "Little Steps", price: 3990, old: 5490, rating: 4.7, reviews: 612, sold: 5100, img: "1553062407-98eeb64c6a62", img2: "1503454537195-1dcabb73ffb9", seller: "s3", cod: true, stock: 12, colors: ["#FF5A36", "#2A9D8F", "#14213D"] }),
  P({ id: "p29", title: "Wooden Learning Toy Set – Ages 3+", cat: "kids", brand: "Little Steps", price: 2990, old: 3990, rating: 4.8, reviews: 230, sold: 1700, img: "1596461404969-9ae70f2830c1", img2: "1515488042361-ee00e0ddd4e4", seller: "s3", cod: true, stock: 19 }),
  P({ id: "p30", title: "Cricket Bat – English Willow, Full Size", cat: "sports", brand: "Lion Pro", price: 18990, old: 23990, rating: 4.6, reviews: 144, sold: 760, img: "1531415074968-036ba1b575da", img2: "1517836357463-d25dfeac3438", seller: "s5", cod: true, stock: 9 }),
  P({ id: "p31", title: "Adjustable Dumbbell Set – 20kg", cat: "sports", brand: "Lion Pro", price: 15990, old: 19990, rating: 4.5, reviews: 280, sold: 1300, img: "1571019613454-1cb2f99b2d8b", img2: "1517836357463-d25dfeac3438", seller: "s5", free: true, stock: 14 }),
  P({ id: "p32", title: "Bestseller Novel Collection – 5 books", cat: "books", brand: "Sarasavi", price: 4990, old: 6250, rating: 4.8, reviews: 190, sold: 1400, img: "1544947950-fa07a98d237f", img2: "1512820790803-83ca734da794", seller: "s3", cod: true, stock: 40 }),
  P({ id: "p33", title: "Premium Dog Food – Chicken & Rice 3kg", cat: "pet", brand: "PawPal", price: 4290, old: 4990, rating: 4.7, reviews: 320, sold: 2900, img: "1583337130417-3346a1be7dee", img2: "1514888286974-6c03e2ca1dba", seller: "s6", cod: true, stock: 28 }),
  P({ id: "p34", title: "Wireless Game Controller – PC & Console", cat: "gaming", brand: "Nexa", price: 9990, old: 13990, rating: 4.6, reviews: 760, sold: 4800, img: "1606813907291-d86efa9b94db", img2: "1593305841991-05c297ba4575", seller: "s2", cod: true, free: true, stock: 17 }),
  P({ id: "p35", title: "Avurudu Gift Hamper – Sweets & Tea", cat: "gifts", brand: "Pola Gifts", price: 7990, old: 9490, rating: 4.9, reviews: 150, sold: 980, img: "1549465220-1a8b9238cd48", img2: "1513885535751-8b9238bd345a", seller: "s6", cod: true, stock: 21 }),
  P({ id: "p36", title: "True Wireless Earbuds – 30h, ENC mic", cat: "electronics", brand: "Sonic", price: 5990, old: 9990, rating: 4.4, reviews: 2300, sold: 18000, img: "1572569511254-d8f925fe2cbb", img2: "1583394838336-acd977736f90", seller: "s2", cod: true, free: true, stock: 44 }),
  P({ id: "p37", title: "Motorbike Helmet – Full Face, SLS approved", cat: "automotive", brand: "RideSafe", price: 12490, old: 15990, rating: 4.5, reviews: 210, sold: 1500, img: "1558981806-ec527fa84c39", img2: "1492144534655-ae79c964c9d7", seller: "s5", cod: true, stock: 13 }),
  P({ id: "p38", title: "Over-ear Studio Headphones – Wired", cat: "electronics", brand: "Sonic", price: 9490, old: 12990, rating: 4.5, reviews: 390, sold: 2300, img: "1583394838336-acd977736f90", img2: "1546435770-a3e426bf472b", seller: "s2", cod: true, stock: 20 }),
  P({ id: "p39", title: "Mirrorless Camera Kit 24MP + 15–45mm", cat: "electronics", brand: "Snap", price: 189990, old: 214990, rating: 4.8, reviews: 96, sold: 260, img: "1516035069371-29a1b244cc32", img2: "1526170375885-4d8ecf77b99f", seller: "s1", mall: true, free: true, stock: 3 }),
  P({ id: "p40", title: "Women's Lifestyle Sneakers – White", cat: "women", brand: "Stride", price: 9990, old: 13490, rating: 4.6, reviews: 430, sold: 2700, img: "1549298916-b41d501d3772", img2: "1525966222134-fcfa99b8ae77", seller: "s5", cod: true, free: true, stock: 16, sizes: ["36", "37", "38", "39", "40"] }),
];

export const productById = (id: string) => products.find((p) => p.id === id) || products[0];
export const byCat = (slug: string) => products.filter((p) => p.cat === slug);
export const pct = (p: Product) => (p.old ? Math.round((1 - p.price / p.old) * 100) : 0);

export type Seller = {
  id: string; name: string; code: string; city: string; years: number; rating: number; positive: number;
  ship: number; cats: string; quote: string; color: string; initials: string; followers: string; banner: string;
};

export const sellers: Seller[] = [
  { id: "s1", name: "Lanka Digital Hub", code: "PL-S0142", city: "Colombo 03", years: 6, rating: 4.9, positive: 98, ship: 99, cats: "Mobiles · Laptops · Cameras", quote: "Every phone we sell is sealed, genuine and backed by local warranty.", color: "#14213D", initials: "LD", followers: "48.2K", banner: "1498049794561-7780e7231661" },
  { id: "s2", name: "SoundWave LK", code: "PL-S0388", city: "Kandy", years: 4, rating: 4.8, positive: 97, ship: 98, cats: "Audio · Wearables · Gaming", quote: "We test every speaker before it leaves Kandy. If it isn't loud, it doesn't ship.", color: "#2A9D8F", initials: "SW", followers: "21.7K", banner: "1505740420928-5e560c06d30e" },
  { id: "s3", name: "Little Steps Store", code: "PL-S0517", city: "Galle", years: 3, rating: 4.9, positive: 99, ship: 97, cats: "Kids · Books · School", quote: "School season is our Christmas. We pack every bag like it's for our own kids.", color: "#FFB703", initials: "LS", followers: "12.4K", banner: "1503454537195-1dcabb73ffb9" },
  { id: "s4", name: "Ruhunu Looms", code: "PL-S0021", city: "Matara", years: 9, rating: 4.9, positive: 99, ship: 96, cats: "Sarees · Handloom · Batik", quote: "Twelve weavers, one village, and patterns our grandmothers taught us.", color: "#FF5A36", initials: "RL", followers: "33.9K", banner: "1441986300917-64674bd600d8" },
  { id: "s5", name: "Stride Sports", code: "PL-S0244", city: "Negombo", years: 5, rating: 4.7, positive: 96, ship: 98, cats: "Footwear · Sports · Men", quote: "From school cricket to marathon day, we kit you out properly.", color: "#E63946", initials: "SS", followers: "17.1K", banner: "1517836357463-d25dfeac3438" },
  { id: "s6", name: "Hill Leaf Pantry", code: "PL-S0093", city: "Nuwara Eliya", years: 7, rating: 4.9, positive: 99, ship: 99, cats: "Tea · Groceries · Gifts", quote: "Picked on the hills on Monday, at your door by Thursday.", color: "#2A9D8F", initials: "HL", followers: "40.6K", banner: "1542838132-92c53300491e" },
  { id: "s7", name: "Teak & Co. Living", code: "PL-S0310", city: "Kurunegala", years: 8, rating: 4.8, positive: 97, ship: 95, cats: "Furniture · Home · Appliances", quote: "Solid wood, honest joinery, and delivery crews who carry it upstairs.", color: "#14213D", initials: "TC", followers: "9.8K", banner: "1586023492125-27b2c045efd7" },
  { id: "s8", name: "Lumi Beauty", code: "PL-S0456", city: "Colombo 07", years: 4, rating: 4.8, positive: 98, ship: 98, cats: "Skincare · Makeup · Fragrance", quote: "Authorised distributor. We never sell parallel imports.", color: "#FF5A36", initials: "LB", followers: "26.3K", banner: "1596462502278-27bfdc403348" },
];
export const sellerById = (id: string) => sellers.find((s) => s.id === id) || sellers[0];

export const banners = [
  { overline: "MEGA PAYDAY", title: "Up to 60% off.", title2: "Phones and laptops.", cta: "Shop electronics", href: "/category/electronics", img: "1498049794561-7780e7231661", tone: "navy" },
  { overline: "AVURUDU PREVIEW", title: "Gifts for the table.", title2: "Hampers from Rs. 2,990.", cta: "Browse gifts", href: "/category/gifts", img: "1549465220-1a8b9238cd48", tone: "coral" },
  { overline: "FRESH WEEK", title: "Groceries, same day.", title2: "Free delivery in Colombo.", cta: "Fill your basket", href: "/category/groceries", img: "1542838132-92c53300491e", tone: "green" },
];

export const districts = ["Colombo", "Gampaha", "Kalutara", "Kandy", "Matale", "Nuwara Eliya", "Galle", "Matara", "Hambantota", "Jaffna", "Kilinochchi", "Mannar", "Vavuniya", "Mullaitivu", "Batticaloa", "Ampara", "Trincomalee", "Kurunegala", "Puttalam", "Anuradhapura", "Polonnaruwa", "Badulla", "Monaragala", "Ratnapura", "Kegalle"];

export const deliveryDays = (d: string) =>
  d === "Colombo" ? "Tomorrow" : ["Gampaha", "Kalutara", "Kandy", "Galle", "Kurunegala"].includes(d) ? "2–3 days" : "3–5 days";

export const avatars = ["1494790108377-be9c29b29330", "1507003211169-0a1dd7228f2d", "1438761681033-6461ffad8d80", "1500648767791-00dcc994a43e"];
