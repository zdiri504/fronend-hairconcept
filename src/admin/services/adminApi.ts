import { apiRequest } from "@/services/apiClient";
import {
  AdminAppointment,
  AdminProduct,
  AdminService,
  BlockedSlot,
  Client,
  DashboardStats,
  Promotion,
  RevenuePoint,
} from "@/admin/services/types";

const today = new Date();
const isoToday = today.toISOString().slice(0, 10);

let appointmentsStore: AdminAppointment[] = [
  {
    id: "a1",
    clientId: "c1",
    clientName: "Ahmed Benali",
    serviceName: "Coupe Classique",
    barberName: "Nassim",
    date: isoToday,
    slot: "10:00",
    status: "pending",
    total: 25,
  },
  {
    id: "a2",
    clientId: "c2",
    clientName: "Lucas Martin",
    serviceName: "Forfait Coupe + Barbe",
    barberName: "Yanis",
    date: isoToday,
    slot: "14:00",
    status: "confirmed",
    total: 40,
  },
  {
    id: "a3",
    clientId: "c1",
    clientName: "Ahmed Benali",
    serviceName: "Pack Mariage",
    barberName: "Karim",
    date: "2026-04-15",
    slot: "16:00",
    status: "confirmed",
    total: 75,
  },
  {
    id: "a4",
    clientId: "c3",
    clientName: "Tom Ricard",
    serviceName: "Barbe Signature",
    barberName: "Nassim",
    date: "2026-04-02",
    slot: "11:00",
    status: "completed",
    total: 20,
  },
];

let servicesStore: AdminService[] = [
  { id: "s1", name: "Coupe Classique", duration: 45, price: 25, active: true },
  { id: "s2", name: "Barbe Signature", duration: 30, price: 20, active: true },
  { id: "s3", name: "Pack Mariage", duration: 120, price: 75, active: true },
];

let productsStore: AdminProduct[] = [
  { id: "p1", name: "Shampoing Fortifiant", price: 14, stock: 23, category: "Hair Care" },
  { id: "p2", name: "Gel Styling Pro", price: 12, stock: 17, category: "Styling" },
  { id: "p3", name: "Huile à Barbe Luxe", price: 18, stock: 8, category: "Beard" },
];

let promotionsStore: Promotion[] = [
  {
    id: "promo1",
    code: "MARDI20",
    label: "-20% le mardi",
    discountPercent: 20,
    startsAt: "2026-04-01",
    endsAt: "2026-05-01",
    active: true,
  },
];

let clientsStore: Client[] = [
  {
    id: "c1",
    fullName: "Ahmed Benali",
    email: "ahmed@email.com",
    phone: "+33 6 11 22 33 44",
    joinedAt: "2026-01-05",
    totalVisits: 8,
  },
  {
    id: "c2",
    fullName: "Lucas Martin",
    email: "lucas@email.com",
    phone: "+33 6 55 66 77 88",
    joinedAt: "2026-02-18",
    totalVisits: 3,
  },
  {
    id: "c3",
    fullName: "Tom Ricard",
    email: "tom@email.com",
    phone: "+33 6 09 10 11 12",
    joinedAt: "2026-03-02",
    totalVisits: 2,
  },
];

let blockedSlotsStore: BlockedSlot[] = [];

const getWeekKey = (dateIso: string) => {
  const date = new Date(`${dateIso}T00:00:00`);
  const firstDay = new Date(date.getFullYear(), 0, 1);
  const diffDays = Math.floor((date.getTime() - firstDay.getTime()) / (24 * 60 * 60 * 1000));
  return Math.ceil((diffDays + firstDay.getDay() + 1) / 7);
};

const isCurrentWeek = (dateIso: string) => {
  const currentWeek = getWeekKey(isoToday);
  return getWeekKey(dateIso) === currentWeek;
};

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const fallbackData: DashboardStats = {
    appointmentsToday: appointmentsStore.filter((a) => a.date === isoToday).length,
    appointmentsWeek: appointmentsStore.filter((a) => isCurrentWeek(a.date)).length,
    revenueMonth: appointmentsStore
      .filter((a) => a.status === "completed" || a.status === "confirmed")
      .reduce((acc, item) => acc + item.total, 0),
    newClientsMonth: clientsStore.filter((c) => c.joinedAt.startsWith("2026-04")).length,
  };

  return apiRequest<DashboardStats>("/admin/dashboard/stats", {
    method: "GET",
    fallbackData,
  });
};

export const getRevenueSeries = async (): Promise<RevenuePoint[]> => {
  const fallbackData: RevenuePoint[] = [
    { label: "Lun", revenue: 210, bookings: 7 },
    { label: "Mar", revenue: 320, bookings: 10 },
    { label: "Mer", revenue: 280, bookings: 8 },
    { label: "Jeu", revenue: 350, bookings: 12 },
    { label: "Ven", revenue: 420, bookings: 14 },
    { label: "Sam", revenue: 500, bookings: 16 },
    { label: "Dim", revenue: 130, bookings: 4 },
  ];

  return apiRequest<RevenuePoint[]>("/admin/dashboard/revenue", {
    method: "GET",
    fallbackData,
  });
};

export const getAdminAppointments = async (): Promise<AdminAppointment[]> => {
  return apiRequest<AdminAppointment[]>("/admin/appointments", {
    method: "GET",
    fallbackData: appointmentsStore,
  });
};

export const updateAppointmentStatus = async (
  id: string,
  status: AdminAppointment["status"],
): Promise<AdminAppointment[]> => {
  appointmentsStore = appointmentsStore.map((item) =>
    item.id === id ? { ...item, status } : item,
  );

  await apiRequest(`/admin/appointments/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
    fallbackData: { success: true },
  });

  return appointmentsStore;
};

export const getBlockedSlots = async (): Promise<BlockedSlot[]> => {
  return apiRequest<BlockedSlot[]>("/admin/planning/blocked", {
    method: "GET",
    fallbackData: blockedSlotsStore,
  });
};

export const createBlockedSlot = async (payload: Omit<BlockedSlot, "id">): Promise<BlockedSlot[]> => {
  blockedSlotsStore = [
    ...blockedSlotsStore,
    { id: `b-${Date.now()}`, ...payload },
  ];

  await apiRequest("/admin/planning/blocked", {
    method: "POST",
    body: JSON.stringify(payload),
    fallbackData: { success: true },
  });

  return blockedSlotsStore;
};

export const getAdminServices = async (): Promise<AdminService[]> => {
  return apiRequest<AdminService[]>("/admin/services", {
    method: "GET",
    fallbackData: servicesStore,
  });
};

export const saveAdminService = async (
  payload: Omit<AdminService, "id">,
  id?: string,
): Promise<AdminService[]> => {
  if (id) {
    servicesStore = servicesStore.map((item) => (item.id === id ? { ...item, ...payload } : item));
  } else {
    servicesStore = [...servicesStore, { id: `s-${Date.now()}`, ...payload }];
  }

  await apiRequest("/admin/services", {
    method: id ? "PUT" : "POST",
    body: JSON.stringify({ id, ...payload }),
    fallbackData: { success: true },
  });

  return servicesStore;
};

export const deleteAdminService = async (id: string): Promise<AdminService[]> => {
  servicesStore = servicesStore.filter((item) => item.id !== id);

  await apiRequest(`/admin/services/${id}`, {
    method: "DELETE",
    fallbackData: { success: true },
  });

  return servicesStore;
};

export const getAdminProducts = async (): Promise<AdminProduct[]> => {
  return apiRequest<AdminProduct[]>("/admin/products", {
    method: "GET",
    fallbackData: productsStore,
  });
};

export const saveAdminProduct = async (
  payload: Omit<AdminProduct, "id">,
  id?: string,
): Promise<AdminProduct[]> => {
  if (id) {
    productsStore = productsStore.map((item) => (item.id === id ? { ...item, ...payload } : item));
  } else {
    productsStore = [...productsStore, { id: `p-${Date.now()}`, ...payload }];
  }

  await apiRequest("/admin/products", {
    method: id ? "PUT" : "POST",
    body: JSON.stringify({ id, ...payload }),
    fallbackData: { success: true },
  });

  return productsStore;
};

export const deleteAdminProduct = async (id: string): Promise<AdminProduct[]> => {
  productsStore = productsStore.filter((item) => item.id !== id);

  await apiRequest(`/admin/products/${id}`, {
    method: "DELETE",
    fallbackData: { success: true },
  });

  return productsStore;
};

export const getPromotions = async (): Promise<Promotion[]> => {
  return apiRequest<Promotion[]>("/admin/promotions", {
    method: "GET",
    fallbackData: promotionsStore,
  });
};

export const savePromotion = async (
  payload: Omit<Promotion, "id">,
  id?: string,
): Promise<Promotion[]> => {
  if (id) {
    promotionsStore = promotionsStore.map((item) => (item.id === id ? { ...item, ...payload } : item));
  } else {
    promotionsStore = [...promotionsStore, { id: `promo-${Date.now()}`, ...payload }];
  }

  await apiRequest("/admin/promotions", {
    method: id ? "PUT" : "POST",
    body: JSON.stringify({ id, ...payload }),
    fallbackData: { success: true },
  });

  return promotionsStore;
};

export const deletePromotion = async (id: string): Promise<Promotion[]> => {
  promotionsStore = promotionsStore.filter((item) => item.id !== id);

  await apiRequest(`/admin/promotions/${id}`, {
    method: "DELETE",
    fallbackData: { success: true },
  });

  return promotionsStore;
};

export const getClients = async (): Promise<Client[]> => {
  return apiRequest<Client[]>("/admin/clients", {
    method: "GET",
    fallbackData: clientsStore,
  });
};

export const getClientAppointments = async (clientId: string): Promise<AdminAppointment[]> => {
  const fallbackData = appointmentsStore.filter((item) => item.clientId === clientId);
  return apiRequest<AdminAppointment[]>(`/admin/clients/${clientId}/appointments`, {
    method: "GET",
    fallbackData,
  });
};
