export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
  bestseller?: boolean;
  isSpicy?: boolean;
  image?: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  items: MenuItem[];
}

export const RESTAURANT_INFO = {
  name: "VAISHALI FOODS",
  tagline: "Fresh & Delicious Food",
  slogan: "Vaishali ka Swaad... Hamesha Rahega Yaad!",
  phone: "+91 7066622112",
  phoneRaw: "7066622112",
  whatsappNumber: "917066622112",
  address: "Infront of Adishakti Hospital, 479 Raghuharsh Plaza, Tiranga Chowk, Nagpur, Maharashtra - 440009",
  addressShort: "479 Raghuharsh Plaza, Tiranga Chowk, Nagpur",
  city: "Nagpur, Maharashtra",
  pincode: "440009",
  landmark: "Infront of Adishakti Hospital",
  timings: "11:00 AM – 11:00 PM (All 7 Days)",
  parcelCharge: 10,
  zomatoUrl: "https://www.zomato.com/nagpur/order-food-online",
  swiggyUrl: "https://www.swiggy.com/city/nagpur",
  googleMapsUrl: "https://maps.google.com/?q=479+Raghuharsh+Plaza,+Tiranga+Chowk,+Nagpur,+Maharashtra+440009",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.439063715102!2d79.0882!3d21.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a5a5a5a5%3A0x1234567890abcdef!2sTiranga%20Chowk%2C%20Nagpur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
};

export const MENU_CATEGORIES: Category[] = [
  {
    id: "pav-bhaji",
    name: "PAV BHAJI",
    iconName: "Flame",
    items: [
      { id: "pb-1", name: "Misal Pav", price: 60, category: "PAV BHAJI", description: "Spicy sprouted moth bean curry served with soft pav & fresh farsan.", isSpicy: true },
      { id: "pb-2", name: "Special Butter Pav Bhaji", price: 80, category: "PAV BHAJI", description: "Our flagship mash of fresh spiced veggies topped with rich melted butter.", bestseller: true },
      { id: "pb-3", name: "Extra Bhaji", price: 60, category: "PAV BHAJI", description: "Extra serving of hot flavorful pav bhaji gravy." },
      { id: "pb-4", name: "Extra Pav", price: 20, category: "PAV BHAJI", description: "Pair of fresh butter-toasted pav buns." }
    ]
  },
  {
    id: "premium-buttery",
    name: "PREMIUM BUTTERY MENU",
    iconName: "Sparkles",
    items: [
      { id: "bm-1", name: "Cheese Pav Bhaji", price: 100, category: "PREMIUM BUTTERY MENU", description: "Loaded with generous shredded processed cheese over butter bhaji.", bestseller: true },
      { id: "bm-2", name: "Paneer Pav Bhaji", price: 100, category: "PREMIUM BUTTERY MENU", description: "Fresh cottage cheese cubes folded into spicy rich bhaji." },
      { id: "bm-3", name: "Amul Butter Pav Bhaji", price: 130, category: "PREMIUM BUTTERY MENU", description: "Ultra-rich premium bhaji cooked in authentic Amul butter overload.", bestseller: true },
      { id: "bm-4", name: "Amul Butter Extra Pav", price: 30, category: "PREMIUM BUTTERY MENU", description: "Extra pair of pav buns toasted generously in pure Amul butter." },
      { id: "bm-5", name: "Amul Butter Extra Bhaji", price: 100, category: "PREMIUM BUTTERY MENU", description: "Extra portion of decadent Amul butter bhaji." },
      { id: "bm-6", name: "Amul Butter Pulao", price: 130, category: "PREMIUM BUTTERY MENU", description: "Fragrant basmati rice tossed with veggies and loaded Amul butter." }
    ]
  },
  {
    id: "pulao",
    name: "PULAO",
    iconName: "Soup",
    items: [
      { id: "p-1", name: "Veg Pulao", price: 80, category: "PULAO", description: "Aromatic basmati rice cooked with fresh garden vegetables and mild spices." },
      { id: "p-2", name: "Paneer Pulao", price: 120, category: "PULAO", description: "Flavorful basmati pulao topped with fried soft paneer cubes.", bestseller: true }
    ]
  },
  {
    id: "snacks",
    name: "SNACKS (GRAVY / DRY)",
    iconName: "UtensilsCrossed",
    items: [
      { id: "s-1", name: "Veg Manchurian", price: 90, category: "SNACKS (GRAVY / DRY)", description: "Crispy vegetable balls tossed in rich ginger-garlic soya sauce." },
      { id: "s-2", name: "Paneer Manchurian (Without Coating)", price: 100, category: "SNACKS (GRAVY / DRY)", description: "Healthy un-coated soft paneer cubes tossed in classic Manchurian gravy." },
      { id: "s-3", name: "Chilli Paneer (Without Coating)", price: 120, category: "SNACKS (GRAVY / DRY)", description: "Paneer chunks with bell peppers and green chillies in hot garlic glaze.", isSpicy: true, bestseller: true }
    ]
  },
  {
    id: "chinese-noodles",
    name: "CHINESE NOODLES",
    iconName: "CookingPot",
    items: [
      { id: "cn-1", name: "Veg Noodles", price: 70, category: "CHINESE NOODLES", description: "Classic street style wok noodles tossed with crunchy sliced vegetables." },
      { id: "cn-2", name: "Veg Hakka Noodles", price: 80, category: "CHINESE NOODLES", description: "Non-greasy wok tossed noodles infused with subtle Indo-Chinese spices.", bestseller: true },
      { id: "cn-3", name: "Veg Shezwan Noodles", price: 90, category: "CHINESE NOODLES", description: "Fiery Schezwan sauce tossed noodles for spice lovers.", isSpicy: true },
      { id: "cn-4", name: "Veg Paneer Noodles", price: 90, category: "CHINESE NOODLES", description: "Noodles combined with juicy paneer cubes and veggies." },
      { id: "cn-5", name: "Veg Manchurian Noodles", price: 90, category: "CHINESE NOODLES", description: "Combo of fried Manchurian balls tossed directly inside Hakka noodles." },
      { id: "cn-6", name: "Veg Chilli Garlic Noodles", price: 100, category: "CHINESE NOODLES", description: "Loaded with crushed garlic, dry red chillies, and soy sauce.", isSpicy: true }
    ]
  },
  {
    id: "chinese-rice",
    name: "CHINESE RICE",
    iconName: "Utensils",
    items: [
      { id: "cr-1", name: "Veg Fried Rice", price: 80, category: "CHINESE RICE", description: "Long grain rice wok fried with spring onions, capsicum, and soy sauce." },
      { id: "cr-2", name: "Chilli Garlic Rice", price: 90, category: "CHINESE RICE", description: "Garlic infused spicy fried rice cooked on high heat flame.", isSpicy: true },
      { id: "cr-3", name: "Paneer Fried Rice", price: 100, category: "CHINESE RICE", description: "Fried rice enriched with paneer chunks and fresh bell peppers.", bestseller: true },
      { id: "cr-4", name: "Manchurian Fried Rice", price: 100, category: "CHINESE RICE", description: "Veggie fried rice served with savory Manchurian sauce and balls." },
      { id: "cr-5", name: "Shezwan Fried Rice", price: 100, category: "CHINESE RICE", description: "Tangy & fiery Schezwan spiced rice with spring onion garnish.", isSpicy: true },
      { id: "cr-6", name: "Cocktail Rice", price: 110, category: "CHINESE RICE", description: "Special fusion fried rice loaded with paneer, Manchurian, and double veggies.", bestseller: true }
    ]
  },
  {
    id: "beverages",
    name: "BEVERAGES",
    iconName: "Coffee",
    items: [
      { id: "b-1", name: "Cold Coffee", price: 45, category: "BEVERAGES", description: "Thick, creamy, chilled brewed coffee blend topped with cocoa powder.", bestseller: true }
    ]
  }
];

export const SPECIAL_FEATURES = [
  {
    title: "Fresh Ingredients",
    description: "Every dish is cooked using 100% farm-fresh vegetables & pure dairy.",
    icon: "Leaf"
  },
  {
    title: "Fast Service",
    description: "Quick preparation and swift serving so you never wait hungry.",
    icon: "Zap"
  },
  {
    title: "Affordable Prices",
    description: "Pocket-friendly prices starting from just ₹20 without compromising quality.",
    icon: "Tag"
  },
  {
    title: "100% Hygienic",
    description: "Maintained in pristine, sanitized stainless steel kitchen conditions.",
    icon: "ShieldCheck"
  },
  {
    title: "Delicious Chinese",
    description: "Authenic Indo-Chinese noodles, rice & manchurian cooked on high flame.",
    icon: "Flame"
  },
  {
    title: "Best Pav Bhaji",
    description: "Nagpur's favorite rich, buttery & irresistible street-style Pav Bhaji.",
    icon: "Award"
  }
];

export const GALLERY_IMAGES = [
  {
    id: "g-1",
    title: "Special Butter Pav Bhaji",
    subtitle: "Hot sizzling bhaji with rich melting Amul butter & golden pav",
    category: "Pav Bhaji",
    src: "/src/assets/images/pav_bhaji_banner_1785842860282.jpg"
  },
  {
    id: "g-2",
    title: "Chilli Paneer & Hakka Noodles",
    subtitle: "Golden paneer cubes tossed in garlic soy sauce with wok noodles",
    category: "Chinese Noodles",
    src: "/src/assets/images/chilli_paneer_noodles_1785842906195.jpg"
  },
  {
    id: "g-3",
    title: "Schezwan Veg Fried Rice & Manchurian",
    subtitle: "Fiery Schezwan spiced rice served with crisp Manchurian gravy",
    category: "Veg Fried Rice",
    src: "/src/assets/images/chinese_fried_rice_1785842883908.jpg"
  },
  {
    id: "g-4",
    title: "Modern Dining Ambiance",
    subtitle: "Warm, ambient & hygienic restaurant seating at Tiranga Chowk",
    category: "Restaurant Interior",
    src: "/src/assets/images/restaurant_ambiance_1785842924970.jpg"
  },
  {
    id: "g-5",
    title: "Wok Tossed Veg Noodles",
    subtitle: "Classic street-style Hakka noodles loaded with vegetables",
    category: "Chinese Noodles",
    src: "/src/assets/images/chinese_noodles_1785607424087.jpg"
  },
  {
    id: "g-6",
    title: "Thick Chilled Cold Coffee",
    subtitle: "Creamy cocoa blended cold coffee topped with chocolate dust",
    category: "Cold Coffee",
    src: "/src/assets/images/cold_coffee_1785607436490.jpg"
  },
  {
    id: "g-7",
    title: "Classic Pav Bhaji & Butter Toasted Pav",
    subtitle: "Nagpur's iconic street food served hot & fresh daily",
    category: "Butter Pav Bhaji",
    src: "/src/assets/images/hero_banner_pav_bhaji_1785607410888.jpg"
  }
];

export const CUSTOMER_REVIEWS = [
  {
    id: "r-1",
    name: "Rajesh Sharma",
    location: "Nagpur",
    rating: 5,
    comment: "The Amul Butter Pav Bhaji here is unmatched in Nagpur! Pure nostalgia and taste. Extremely clean kitchen and fast service.",
    date: "July 2026",
    dishTried: "Amul Butter Pav Bhaji"
  },
  {
    id: "r-2",
    name: "Priya Deshmukh",
    location: "Pratap Nagar, Nagpur",
    rating: 5,
    comment: "Best Veg Schezwan Noodles & Manchurian! The spice level is spot on and prices are super affordable for families.",
    date: "June 2026",
    dishTried: "Veg Shezwan Noodles"
  },
  {
    id: "r-3",
    name: "Amitabh Kulkarni",
    location: "Wardha Road, Nagpur",
    rating: 5,
    comment: "Ordered Cheese Pav Bhaji & Paneer Pulao. The cheese overload was real! Very polite staff at Tiranga Chowk branch.",
    date: "May 2026",
    dishTried: "Cheese Pav Bhaji"
  },
  {
    id: "r-4",
    name: "Sneha Patel",
    location: "Dharampeth, Nagpur",
    rating: 5,
    comment: "Their Cold Coffee for ₹45 is better than big cafes! Perfectly thick and sweet. Must try when you visit Vaishali Foods.",
    date: "May 2026",
    dishTried: "Cold Coffee"
  },
  {
    id: "r-5",
    name: "Vikas Raut",
    location: "Mankapur, Nagpur",
    rating: 5,
    comment: "Regular customer for 2 years! Fast takeaway, packaging is great and no mess. Misal Pav & Cocktail Rice are heavenly.",
    date: "April 2026",
    dishTried: "Cocktail Rice"
  }
];

export const FAQS = [
  {
    question: "Where are you located?",
    answer: "We are conveniently located Infront of Adishakti Hospital, 479 Raghuharsh Plaza, Tiranga Chowk, Nagpur, Maharashtra - 440009."
  },
  {
    question: "Do you offer takeaway?",
    answer: "Yes, we offer fast and hygienic takeaway/parcel service! Extra parcel charges of ₹10 per order apply for eco-friendly leakproof containers."
  },
  {
    question: "Do you deliver through Swiggy?",
    answer: "Yes! You can easily order your favorite dishes from Vaishali Foods directly through the Swiggy mobile app or website."
  },
  {
    question: "Do you deliver through Zomato?",
    answer: "Yes! We are available on Zomato for fast doorstep delivery across Nagpur."
  },
  {
    question: "What are your timings?",
    answer: "We are open every day of the week from 11:00 AM to 11:00 PM for dine-in, takeaway, and online orders."
  }
];
