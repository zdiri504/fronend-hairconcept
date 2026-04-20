import beardOilImage from "@/assets/product-beard-oil.jpg";
import pomadeImage from "@/assets/product-pomade.jpg";
import shavingCreamImage from "@/assets/product-shaving-cream.jpg";

export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  kind: "service" | "package";
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
};

export type Barber = {
  id: string;
  name: string;
  specialty: string;
};

export type AppointmentStatus = "upcoming" | "completed" | "cancelled";

export type Appointment = {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string;
  slot: string;
  barberName?: string;
  status: AppointmentStatus;
};

export type UserProfile = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
};

export const servicesCatalog: Service[] = [
  {
    id: "cut-classic",
    name: "Coupe Classique",
    description: "Coupe précise et finition soignée adaptée à votre style.",
    price: 25,
    duration: 45,
    kind: "service",
  },
  {
    id: "beard-shape",
    name: "Barbe Signature",
    description: "Taille, contours et hydratation pour une barbe impeccable.",
    price: 20,
    duration: 30,
    kind: "service",
  },
  {
    id: "hair-care",
    name: "Soin Capillaire Premium",
    description: "Soin nourrissant et massage relaxant du cuir chevelu.",
    price: 18,
    duration: 25,
    kind: "service",
  },
  {
    id: "pack-cut-beard",
    name: "Forfait Coupe + Barbe",
    description: "Le combo essentiel pour un look net et moderne.",
    price: 40,
    duration: 75,
    kind: "package",
  },
  {
    id: "pack-wedding",
    name: "Pack Mariage",
    description: "Service premium complet pour un événement important.",
    price: 75,
    duration: 120,
    kind: "package",
  },
];

export const productsCatalog: Product[] = [
  {
    id: "prod-shampoo",
    name: "Shampoing Fortifiant",
    description: "Nettoyage doux et renforcement quotidien.",
    price: 14,
    image: shavingCreamImage,
  },
  {
    id: "prod-gel",
    name: "Gel Styling Pro",
    description: "Tenue longue durée sans effet carton.",
    price: 12,
    image: pomadeImage,
  },
  {
    id: "prod-oil",
    name: "Huile à Barbe Luxe",
    description: "Hydrate et adoucit la barbe en profondeur.",
    price: 18,
    image: beardOilImage,
  },
];

export const barberList: Barber[] = [
  { id: "barber-1", name: "Nassim", specialty: "Fade & design" },
  { id: "barber-2", name: "Yanis", specialty: "Classic cuts" },
  { id: "barber-3", name: "Karim", specialty: "Beard sculpting" },
];

export const slotList = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];

export const mockAppointments: Appointment[] = [
  {
    id: "app-1",
    serviceId: "pack-cut-beard",
    serviceName: "Forfait Coupe + Barbe",
    date: "2026-04-20",
    slot: "15:00",
    barberName: "Nassim",
    status: "upcoming",
  },
  {
    id: "app-2",
    serviceId: "cut-classic",
    serviceName: "Coupe Classique",
    date: "2026-03-11",
    slot: "11:00",
    barberName: "Yanis",
    status: "completed",
  },
];

export const mockUserProfile: UserProfile = {
  id: "user-1",
  fullName: "Client HairConcept",
  email: "client@hairconcept.fr",
  phone: "+33 6 00 00 00 00",
};
