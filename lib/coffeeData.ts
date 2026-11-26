export interface CoffeeFlavor {
  id: string;
  name: string;
  titleLine1: string;
  titleLine2: string;
  serifAccent: string;
  sizeLabel: string;
  price: number;
  caffeineMg: number;
  sugarG: number;
  calories: number;
  origin: string;
  roastProfile: string;
  steepTime: string;
  citicolineMg: number;
  adaptogensMg: number;
  specCol2Title: string;
  specCol2Body: string;
  specCol3Title: string;
  specCol3Body: string;
  notes: string;
  tastingNotes: string[];
  description: string;
  longDescription: string;
  badge?: string;
  heroGradient: string;
  heroBg: string;
  thumbBg: string;
  accentColor: string;
  canBodyHex: string;
  canStarBg: string;
  canTextHex: string;
  image: string;
}

export const FREE_SHIPPING_THRESHOLD = 60;

export const COFFEE_FLAVORS: CoffeeFlavor[] = [
  {
    id: "original-black",
    name: "Original Black",
    titleLine1: "ORIGINAL",
    titleLine2: "BLACK",
    serifAccent: "Performance Cold Brew",
    sizeLabel: "12 pack",
    price: 45.99,
    caffeineMg: 200,
    sugarG: 0,
    calories: 5,
    origin: "Huila, Colombia (1,850m)",
    roastProfile: "Light-Medium Omni",
    steepTime: "18 Hours at 4°C",
    citicolineMg: 250,
    adaptogensMg: 300,
    specCol2Title: "Single Origin Colombian",
    specCol2Body: "Infused with Rhodiola Rosea & Ashwagandha",
    specCol3Title: "With Citicoline",
    specCol3Body: "Known to aid brain function",
    notes: "Dark Cacao, Molasses, Blood Orange",
    tastingNotes: ["Dark Cacao", "Molasses", "Blood Orange", "Clean Finish"],
    description:
      "Single-origin Colombian cold brew steeped for 18 hours and paired with 250mg Citicoline and adaptogens for crisp, crash-free clarity.",
    longDescription:
      "Brewed pure and unsweetened from high-elevation Huila Arabica beans. Our slow cold-steep unlocks silky dark cacao sweetness with 62% lower acidity than hot espresso, then layers in Cognizin Citicoline and dual adaptogens so your focus holds steady all morning.",
    badge: "Best Seller",
    heroGradient:
      "radial-gradient(circle at 68% 36%, #d10a1c 0%, #8a0411 38%, #2a0407 76%, #0b0203 100%)",
    heroBg: "#2a0407",
    thumbBg: "#b9575f",
    accentColor: "#c10017",
    canBodyHex: "#c60a1b",
    canStarBg: "#f2e5b2",
    canTextHex: "#fcfcfc",
    image: "/images/coffee1.png",
  },
  {
    id: "toasted-vanilla",
    name: "Toasted Vanilla",
    titleLine1: "TOASTED",
    titleLine2: "VANILLA",
    serifAccent: "Performance Cold Brew",
    sizeLabel: "12 pack",
    price: 45.99,
    caffeineMg: 180,
    sugarG: 2,
    calories: 35,
    origin: "Antigua, Guatemala (1,600m)",
    roastProfile: "Medium Caramelized",
    steepTime: "18 Hours at 4°C",
    citicolineMg: 250,
    adaptogensMg: 300,
    specCol2Title: "Madagascar Bourbon Vanilla",
    specCol2Body: "Balanced with Lion's Mane & Oat Silk",
    specCol3Title: "With L-Theanine",
    specCol3Body: "Smooth calm focus without jitters",
    notes: "Madagascar Vanilla, Oat Silk, Caramel",
    tastingNotes: ["Madagascar Vanilla", "Oat Silk", "Toasted Almond", "Burnt Sugar"],
    description:
      "Whole Madagascar bourbon vanilla pods infused into dairy-free oat cold brew with Lion's Mane & Rhodiola for smooth all-morning drive.",
    longDescription:
      "Never syrupy or artificial. We steep whole toasted Madagascar vanilla beans directly into chilled single-origin cold brew with a whisper of organic oat milk and 2g unrefined cane sugar—delivering velvet cafe texture at just 35 calories per can.",
    badge: "Fan Favorite",
    heroGradient:
      "radial-gradient(circle at 68% 36%, #2b82b5 0%, #16486b 40%, #091d2e 78%, #040b12 100%)",
    heroBg: "#091d2e",
    thumbBg: "#4a738d",
    accentColor: "#2b95c5",
    canBodyHex: "#1f618c",
    canStarBg: "#f2e5b2",
    canTextHex: "#fcfcfc",
    image: "/images/coffee2.png",
  },
  {
    id: "smooth-mocha",
    name: "Smooth Mocha",
    titleLine1: "SMOOTH",
    titleLine2: "MOCHA",
    serifAccent: "Performance Cold Brew",
    sizeLabel: "12 pack",
    price: 45.99,
    caffeineMg: 180,
    sugarG: 3,
    calories: 40,
    origin: "Colombia + Arriba Cacao",
    roastProfile: "Medium-Dark Velvet",
    steepTime: "18 Hours at 4°C",
    citicolineMg: 250,
    adaptogensMg: 300,
    specCol2Title: "72% Ecuadorian Cacao",
    specCol2Body: "Infused with Ashwagandha & Trace Minerals",
    specCol3Title: "With Citicoline",
    specCol3Body: "Sustained cognitive clarity all afternoon",
    notes: "72% Cacao, Hazelnut, Espresso Fudge",
    tastingNotes: ["72% Arriba Cacao", "Roasted Hazelnut", "Espresso Fudge", "Velvet"],
    description:
      "Stone-ground Ecuadorian cacao folded into double-strength cold brew. Dessert-level depth engineered with Ashwagandha and clean caffeine.",
    longDescription:
      "Crafted with stone-ground 72% Ecuadorian Arriba Nacional cacao and dairy-free barista oat emulsion. Smooth Mocha pairs chocolate-house indulgence with clean nootropic focus so your afternoon block hits harder without sugar crash.",
    heroGradient:
      "radial-gradient(circle at 68% 36%, #7c243a 0%, #491321 40%, #1c070d 78%, #090305 100%)",
    heroBg: "#1c070d",
    thumbBg: "#6a3a46",
    accentColor: "#671f31",
    canBodyHex: "#5b1929",
    canStarBg: "#f2e5b2",
    canTextHex: "#fcfcfc",
    image: "/images/coffee3.png",
  },
  {
    id: "variety-pack",
    name: "Variety Pack",
    titleLine1: "VARIETY",
    titleLine2: "PACK",
    serifAccent: "Complete Cold Brew Flight",
    sizeLabel: "12 pack",
    price: 47.99,
    caffeineMg: 190,
    sugarG: 2,
    calories: 25,
    origin: "Colombia & Guatemala Flight",
    roastProfile: "Full Spectrum",
    steepTime: "18 Hours at 4°C",
    citicolineMg: 250,
    adaptogensMg: 300,
    specCol2Title: "4x Black • 4x Vanilla • 4x Mocha",
    specCol2Body: "Full spectrum adaptogen & nootropic lineup",
    specCol3Title: "With Citicoline",
    specCol3Body: "Known to aid brain function",
    notes: "4× Black, 4× Vanilla, 4× Mocha",
    tastingNotes: ["4× Original Black", "4× Toasted Vanilla", "4× Smooth Mocha", "Tasting Flight"],
    description:
      "Our full cold brew lineup in one curated tasting flight. Ideal for anchoring your morning deep work and afternoon momentum.",
    longDescription:
      "Can't pick just one? The Variety Pack gives you four cans each of Original Black, Toasted Vanilla, and Smooth Mocha—ideal for matching Original Black to early studio mornings and Vanilla or Mocha to afternoon sprints.",
    badge: "Best Value",
    heroGradient:
      "radial-gradient(circle at 68% 36%, #b8291d 0%, #5c140e 42%, #1d0907 78%, #090303 100%)",
    heroBg: "#1d0907",
    thumbBg: "#8a4b44",
    accentColor: "#ff4c24",
    canBodyHex: "#281b13",
    canStarBg: "#f2e5b2",
    canTextHex: "#fcfcfc",
    image: "/images/coffee_menu_showcase.jpg",
  },
];

export const TESTIMONIALS = [
  {
    index: "01",
    name: "Jordan W.",
    role: "Founder, New York",
    quote:
      "This has almost become a ritual at our studio. Nothing important gets shipped until everyone has cracked a cold can first.",
    flavor: "Original Black",
  },
  {
    index: "02",
    name: "Peter C.",
    role: "VP Sales, San Francisco",
    quote:
      "The cleanest coffee fuel I have ever kept in my fridge. Smooth enough to drink black straight from the can with zero stomach burn.",
    flavor: "Toasted Vanilla",
  },
  {
    index: "03",
    name: "Lexie D.",
    role: "Lawyer, Los Angeles",
    quote:
      "I love that it is completely dairy free with almost zero sugar. Steady focus through six-hour briefs without the late-day crash.",
    flavor: "Smooth Mocha",
  },
];

export const FAQ_ITEMS = [
  {
    category: "Cold Brew & Craft",
    q: "How is cold brew different from iced coffee?",
    a: "Iced coffee is brewed hot and poured over ice, which extracts bitter tannins and sharp acids. Ours is steeped cold for 18 hours, producing a naturally sweet, silky cup with 62% lower perceived acidity.",
  },
  {
    category: "Cold Brew & Craft",
    q: "What functional ingredients are inside each can?",
    a: "Every 355ml can combines single-origin Colombian cold brew (180–200mg natural caffeine) with 250mg Citicoline, L-Theanine, Ashwagandha, and Rhodiola Rosea to support steady attention without jitters.",
  },
  {
    category: "Subscriptions & Orders",
    q: "How do subscriptions work — can I skip or cancel anytime?",
    a: "Every subscription saves 15% automatically and delivers every 2 or 4 weeks. You can swap flavors, skip a drop, or cancel in one click anytime with no lock-in.",
  },
  {
    category: "Shipping & Storage",
    q: "Does it need to stay refrigerated?",
    a: "Our cans are flash-chilled and nitrogen-sealed for shelf stability during transit, though they taste best ice-cold straight from the fridge.",
  },
  {
    category: "Shipping & Storage",
    q: "When do orders ship and how much is delivery?",
    a: "Orders ship within 24 business hours from our roastery. Shipping is completely free on orders over $60 (or on any 2-case drop), and $6 flat rate otherwise.",
  },
  {
    category: "Wholesale & Teams",
    q: "Can I order bulk cases for an office, studio, or event?",
    a: "Yes. Teams and conferences of 15 to 500+ people get tiered wholesale pricing and scheduled cold-chain drops. Use the Steeped for Teams page or email hello@steepedcoffee.co.",
  },
];
