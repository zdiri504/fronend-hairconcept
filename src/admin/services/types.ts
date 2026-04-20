export type AdminAppointmentStatus = "pending" | "confirmed" | "refused" | "completed";

export type AdminAppointment = {
  id: string;
  clientId: string;
  clientName: string;
  serviceName: string;
  barberName: string;
  date: string;
  slot: string;
  status: AdminAppointmentStatus;
  total: number;
};

export type RevenuePoint = {
  label: string;
  revenue: number;
  bookings: number;
};

export type DashboardStats = {
  appointmentsToday: number;
  appointmentsWeek: number;
  revenueMonth: number;
  newClientsMonth: number;
};

export type AdminService = {
  id: string;
  name: string;
  duration: number;
  price: number;
  active: boolean;
};

export type AdminProduct = {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
};

export type Promotion = {
  id: string;
  code: string;
  label: string;
  discountPercent: number;
  startsAt: string;
  endsAt: string;
  active: boolean;
};

export type Client = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  joinedAt: string;
  totalVisits: number;
};

export type BlockedSlot = {
  id: string;
  date: string;
  slot: string;
  reason: string;
};
