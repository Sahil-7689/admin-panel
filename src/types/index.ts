
export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "Admin" | "Member";
  status: "Active" | "Banned";
  lastLogin: string;
  createdAt: string;
};

export type AuditLog = {
  id: string;
  actor: {
    id: string;
    name: string;
    email: string;
  };
  action: string;
  target: {
    type: string;
    id: string;
  };
  timestamp: string;
};

export type DashboardStats = {
  users: {
    total: number;
    growth: number;
  };
  bookings: {
    total: number;
    growth: number;
  };
  revenue: {
    total: number;
    growth: number;
  };
  appDownloads: {
    total: number;
    growth: number;
  };
  activeAffiliates: {
    total: number;
    growth: number;
  };
  activeSessions: {
    total: number;
    growth: number;
  };
};

export type ChartData = {
  month: string;
  value: number;
};

export type HotelData = {
  id: string;
  name: string;
  city: string;
  address: string;
  description: string;
  rating: number;
  pricePerNight: number;
  imageUrl: string;
  status: 'pending' | 'approved' | 'denied';
  partnerId: string;
  createdAt: string;
  imageHint: string;
};

export type Notification = {
    title: string;
    description: string;
    type: 'info' | 'alert';
}

export type BookingStatus = "Confirmed" | "Pending" | "Cancelled";

export type Booking = {
    id: string;
    userName: string;
    userAvatar: string;
    date: string;
    service: 'Hotel' | 'Flight' | 'Cab' | 'Train' | 'Package';
    status: BookingStatus;
    commission: number;
}

export type Affiliate = {
    id: string;
    name: string;
    status: 'active' | 'paused' | 'inactive';
    trackingLink: string;
    commissionRate: number;
    conversions: number;
    earnings: number;
};
