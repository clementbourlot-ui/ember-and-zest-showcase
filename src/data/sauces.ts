import ingredientChili from "@/assets/ingredient-chili.jpg";
import ingredientGarlic from "@/assets/ingredient-garlic.jpg";
import ingredientSpices from "@/assets/ingredient-spices.jpg";

export type SauceId = "originale" | "fumee" | "solaire";

export interface FlavorProfile {
  piquant: number;
  fume: number;
  umami: number;
  croquant: number;
}

export interface SauceVisuals {
  oilColor: string;
  sauceDeepColor: string;
  accentHex: string;
  rimLightHex: string;
  labelStripeHex: string;
}

export interface SauceProduct {
  id: SauceId;
  code: string;
  name: string;
  subtitle: string;
  tagline: string;
  priceCents: number;
  weightGrams: number;
  scoville: string;
  heatLevel: 1 | 2 | 3 | 4 | 5;
  notes: string[];
  pairings: string;
  profile: FlavorProfile;
  visuals: SauceVisuals;
}

export interface IngredientItem {
  id: string;
  number: string;
  name: string;
  origin: string;
  process: string;
  description: string;
  image: string;
  alt: string;
}

export interface StoryBeat {
  id: string;
  chapter: string;
  eyebrow: string;
  headline: string;
  body: string;
  metricValue: string;
  metricLabel: string;
  align: "left" | "right";
}

export interface JarChoreography {
  x: number;
  y: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  spiceSpread: number;
  lightIntensity: number;
  steamIntensity: number;
}

export const FREE_SHIPPING_THRESHOLD_CENTS = 4000;
export const TRILOGY_BUNDLE_PRICE_CENTS = 4200;

export const SAUCES: SauceProduct[] = [
  {
    id: "originale",
    code: "N°01",
    name: "BRAISE ORIGINALE",
    subtitle: "Condiment d'Huile Fumée · Habanero & Sésame Torréfié",
    tagline: "Un condiment de table d'inspiration chef, gorgé d'échalotes confites, de sésame doré et d'une chaleur ciselée.",
    priceCents: 1490,
    weightGrams: 210,
    scoville: "45 000 SHU",
    heatLevel: 4,
    notes: ["Habanero fumé", "Sésame doré", "Échalote croustillante"],
    pairings: "Œufs parfaits, volaille rôtie, légumes glacés au feu de bois, burrata tiède.",
    profile: { piquant: 78, fume: 72, umami: 92, croquant: 96 },
    visuals: {
      oilColor: "#ff4f00",
      sauceDeepColor: "#8f1900",
      accentHex: "#ff6600",
      rimLightHex: "#ff6a14",
      labelStripeHex: "#ff5c00",
    },
  },
  {
    id: "fumee",
    code: "N°02",
    name: "NOIR D'UMAMI",
    subtitle: "Condiment Ail Noir Confit, Miso Rôti & Sichuan",
    tagline: "Profondeur gastronomique, notes boisées de chêne et vibration citronnée du poivre rouge du Sichuan.",
    priceCents: 1650,
    weightGrams: 210,
    scoville: "32 000 SHU",
    heatLevel: 3,
    notes: ["Ail noir fermenté", "Chipotle morita", "Sichuan rouge"],
    pairings: "Pièces de bœuf saisies, aubergines laquées, risottos crémeux, jus corsés.",
    profile: { piquant: 64, fume: 96, umami: 98, croquant: 84 },
    visuals: {
      oilColor: "#d93b00",
      sauceDeepColor: "#420b00",
      accentHex: "#ff7a1f",
      rimLightHex: "#ff5e0a",
      labelStripeHex: "#e85400",
    },
  },
  {
    id: "solaire",
    code: "N°03",
    name: "AGRUME ARDENT",
    subtitle: "Condiment Habanero Rôti, Yuzu Brûlé & Piment Oiseau",
    tagline: "Un éclat vif d'agrume rôti suivi d'une vague ardente nette, pensé pour électriser la haute cuisine du quotidien.",
    priceCents: 1690,
    weightGrams: 210,
    scoville: "110 000 SHU",
    heatLevel: 5,
    notes: ["Habanero orange", "Zeste de yuzu brûlé", "Piment oiseau"],
    pairings: "Crudos de dorade, Saint-Jacques snackées, tacos gourmets, légumes grillés.",
    profile: { piquant: 96, fume: 58, umami: 82, croquant: 88 },
    visuals: {
      oilColor: "#ff7300",
      sauceDeepColor: "#b82900",
      accentHex: "#ff9514",
      rimLightHex: "#ff8c1a",
      labelStripeHex: "#ff8000",
    },
  },
];

export const STORY_BEATS: StoryBeat[] = [
  {
    id: "story-verre",
    chapter: "01",
    eyebrow: "VERRE ÉPAIS & MATIÈRE BRUTE",
    headline: "UN FLACON TAILLÉ POUR LA LUMIÈRE",
    body: "Chaque bocal en verre lourd capture les strates d'huile rouge feu et de graines torréfiées. Aucun arôme artificiel, aucune émulsion masquée : vous voyez exactement ce qui crépite à l'intérieur.",
    metricValue: "210G",
    metricLabel: "Verre recyclable & couvercle noir mat",
    align: "left",
  },
  {
    id: "story-infusion",
    chapter: "02",
    eyebrow: "INFUSION À 180°C PUIS REPOS 48H",
    headline: "LE FEU MAÎTRISÉ AU DEGRÉ PRÈS",
    body: "Notre huile de colza pressée à froid est versée frémissante sur trois variétés de piments séchés et d'épices concassées au mortier. La vapeur libère les huiles essentielles sans jamais brûler l'amertume.",
    metricValue: "48H",
    metricLabel: "Macération lente avant mise en bocal",
    align: "right",
  },
  {
    id: "story-croquant",
    chapter: "03",
    eyebrow: "TEXTURE ADDICTIVE",
    headline: "CHAQUE CUILLÈRE CLAQUE EN BOUCHE",
    body: "Échalotes dorées minute, sésame blond torréfié et paillettes de piment gardent un croquant intact dans l'huile. Une seule cuillère transforme un plat simple en signature.",
    metricValue: "62%",
    metricLabel: "Garniture croustillante par bocal",
    align: "left",
  },
];

export const INGREDIENTS: IngredientItem[] = [
  {
    id: "habanero",
    number: "01",
    name: "Habanero Fumé au Chêne",
    origin: "Récolte tardive · Séchage lent",
    process: "Fumé 14h sur braises douces",
    description: "Un parfum fruité d'abricot brûlé suivi d'une montée thermique franche, sans masquer le goût des aliments.",
    image: ingredientChili,
    alt: "Piments habanero orange et rouge fumés sur pierre volcanique noire",
  },
  {
    id: "spices",
    number: "02",
    name: "Sésame & Poivre du Sichuan",
    origin: "Torréfaction minute à sec",
    process: "Concassé gros grain",
    description: "L'alliance du croquant noisette et de la vibration citronnée du Sichuan rouge pour réveiller chaque bouchée.",
    image: ingredientSpices,
    alt: "Graines de sésame grillées, poivre du Sichuan et gouttes d'huile pimentée sur ardoise noire",
  },
  {
    id: "garlic",
    number: "03",
    name: "Ail Confit & Échalotes Brûlées",
    origin: "Cuisson lente en chaudron",
    process: "Caramélisation dorée 145°C",
    description: "Une base umami profonde et sucrée-salée qui arrondit la flamme du piment et prolonge la finale en bouche.",
    image: ingredientGarlic,
    alt: "Gousses d'ail confites et échalotes caramélisées dans une huile ambrée en mortier noir",
  },
];

export function formatEuro(cents: number): string {
  return (cents / 100).toFixed(2).replace(".", ",") + " €";
}

export function computeJarChoreography(rawProgress: number): JarChoreography {
  const p = Math.max(0, Math.min(1, rawProgress));

  // Smooth choreography across hero (centered below headline) -> story 1 (jar right) -> story 2 (jar left) -> story 3 (jar right) -> flavors (jar right)
  const x =
    p < 0.25
      ? (p / 0.25) * 1.26
      : p < 0.55
        ? 1.26 - ((p - 0.25) / 0.3) * 2.52
        : p < 0.8
          ? -1.26 + ((p - 0.55) / 0.25) * 2.52
          : 1.26;

  const heroLift = Math.min(1, p / 0.22);
  const y = -0.24 + heroLift * 0.24 + Math.sin(p * Math.PI * 2) * 0.08;
  const rotX = 0.06 + Math.sin(p * Math.PI * 3) * 0.12;
  const rotY = p * Math.PI * 2.5;
  const rotZ = -x * 0.1;
  const scale = 0.94 + Math.sin(p * Math.PI) * 0.08;
  const spiceSpread = 0.92 + Math.sin(p * Math.PI * 1.6) * 0.26;
  const lightIntensity = 1.15 + Math.sin(p * Math.PI * 2) * 0.3;
  const steamIntensity = 0.6 + Math.sin(p * Math.PI) * 0.3;

  return { x, y, rotX, rotY, rotZ, scale, spiceSpread, lightIntensity, steamIntensity };
}

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  priceCents: number;
  quantity: number;
}

export interface CartSummary {
  itemCount: number;
  subtotalCents: number;
  remainingForFreeShippingCents: number;
  hasFreeShipping: boolean;
}

export function calculateCartSummary(items: CartItem[]): CartSummary {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalCents = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const remainingForFreeShippingCents = Math.max(0, FREE_SHIPPING_THRESHOLD_CENTS - subtotalCents);
  return {
    itemCount,
    subtotalCents,
    remainingForFreeShippingCents,
    hasFreeShipping: subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS,
  };
}