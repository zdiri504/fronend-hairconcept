import beardOilImage from "@/assets/product-beard-oil.jpg";
import pomadeImage from "@/assets/product-pomade.jpg";
import shavingCreamImage from "@/assets/product-shaving-cream.jpg";

export type ServiceItem = {
  id: string;
  name: string;
  duration: string;
  price: string;
  description: string;
};

export type ProductItem = {
  id: string;
  name: string;
  image: string;
  price: string;
  description: string;
};

export const serviceItems: ServiceItem[] = [
  {
    id: "classic-cut",
    name: "Classic Cut",
    duration: "45 min",
    price: "€25",
    description: "Coupe nette et structurée adaptée à votre style et morphologie.",
  },
  {
    id: "fade-beard",
    name: "Fade + Beard Trim",
    duration: "60 min",
    price: "€35",
    description: "Dégradé précis avec contour barbe soigné pour une finition premium.",
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    duration: "40 min",
    price: "€28",
    description: "Rituel rasage traditionnel avec serviette chaude et soin apaisant.",
  },
  {
    id: "full-grooming",
    name: "Full Grooming Package",
    duration: "90 min",
    price: "€55",
    description: "Coupe, barbe, styling et conseils personnalisés en une session complète.",
  },
];

export const productItems: ProductItem[] = [
  {
    id: "beard-oil",
    name: "Premium Beard Oil",
    image: beardOilImage,
    price: "€18",
    description: "Huile nourrissante pour barbe douce, disciplinée et brillante.",
  },
  {
    id: "matte-pomade",
    name: "Matte Pomade",
    image: pomadeImage,
    price: "€16",
    description: "Tenue forte et fini mat pour structurer votre coiffure toute la journée.",
  },
  {
    id: "shaving-cream",
    name: "Luxury Shaving Cream",
    image: shavingCreamImage,
    price: "€14",
    description: "Crème riche qui protège la peau et améliore la glisse du rasoir.",
  },
];

export const promoItems = [
  {
    id: "promo-weekday",
    title: "Weekday Fresh Cut",
    detail: "-15% du lundi au mercredi sur les services coupe + barbe.",
  },
  {
    id: "promo-members",
    title: "Membership Grooming",
    detail: "1 service offert après 5 réservations validées.",
  },
  {
    id: "promo-student",
    title: "Student Style",
    detail: "Tarif étudiant sur présentation d'une carte valide.",
  },
];
