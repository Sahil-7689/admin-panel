import type { User, AuditLog, DashboardStats, ChartData, Notification, Booking } from "@/types";

export const mockUsers: User[] = [
  {
    id: "usr_001",
    name: "Jane Doe",
    email: "jane.doe@example.com",
    avatar: "user-avatar-1",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-07-29T10:00:00Z",
    createdAt: "2023-01-15T09:30:00Z",
  },
  {
    id: "usr_002",
    name: "John Smith",
    email: "john.smith@example.com",
    avatar: "user-avatar-2",
    role: "Member",
    status: "Active",
    lastLogin: "2024-07-28T15:20:00Z",
    createdAt: "2023-02-20T11:00:00Z",
  },
  {
    id: "usr_003",
    name: "Emily Jones",
    email: "emily.jones@example.com",
    avatar: "user-avatar-3",
    role: "Member",
    status: "Banned",
    lastLogin: "2024-05-10T12:00:00Z",
    createdAt: "2023-03-10T14:00:00Z",
  },
  {
    id: "usr_004",
    name: "Michael Brown",
    email: "michael.brown@example.com",
    avatar: "user-avatar-4",
    role: "Member",
    status: "Active",
    lastLogin: "2024-07-29T08:45:00Z",
    createdAt: "2023-04-05T16:45:00Z",
  },
  {
    id: "usr_005",
    name: "Sarah Wilson",
    email: "sarah.wilson@example.com",
    avatar: "user-avatar-5",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-07-29T11:30:00Z",
    createdAt: "2023-05-22T18:00:00Z",
  },
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: "log_001",
    actor: {
      id: "usr_001",
      name: "Jane Doe",
      email: "jane.doe@example.com",
    },
    action: "user.banned",
    target: { type: "user", id: "usr_003" },
    timestamp: "2024-07-29T14:00:00Z",
  },
  {
    id: "log_002",
    actor: {
      id: "usr_005",
      name: "Sarah Wilson",
      email: "sarah.wilson@example.com",
    },
    action: "partner.approved",
    target: { type: "partner", id: "prt_015" },
    timestamp: "2024-07-29T13:30:00Z",
  },
  {
    id: "log_003",
    actor: {
      id: "usr_001",
      name: "Jane Doe",
      email: "jane.doe@example.com",
    },
    action: "settings.updated",
    target: { type: "appConfig", id: "singleton" },
    timestamp: "2024-07-28T18:00:00Z",
  },
  {
    id: "log_004",
    actor: {
      id: "usr_001",
      name: "Jane Doe",
      email: "jane.doe@example.com",
    },
    action: "hotel.deleted",
    target: { type: "hotel", id: "htl_089" },
    timestamp: "2024-07-28T17:45:00Z",
  },
];

export const mockDashboardStats: DashboardStats = {
  users: { total: 12530, growth: 12.5 },
  bookings: { total: 8430, growth: -2.1 },
  revenue: { total: 150345, growth: 15.8 },
  appDownloads: { total: 50240, growth: 8.1 },
  activeAffiliates: { total: 15, growth: 0 },
  activeSessions: { total: 986, growth: 20.3 },
};

export const mockRevenueData: ChartData[] = [
  { month: "Jan", value: 120000 },
  { month: "Feb", value: 150000 },
  { month: "Mar", value: 180000 },
  { month: "Apr", value: 160000 },
  { month: "May", value: 210000 },
  { month: "Jun", value: 250000 },
  { month: "Jul", value: 230000 },
];

export const mockUserGrowthData: ChartData[] = [
    { month: "Jan", value: 800 },
    { month: "Feb", value: 950 },
    { month: "Mar", value: 1100 },
    { month: "Apr", value: 1200 },
    { month: "May", value: 1400 },
    { month: "Jun", value: 1600 },
    { month: "Jul", value: 1850 },
  ];

export const mockNotifications: Notification[] = [
    {
        title: "New Partner Request",
        description: "Marriott Hotels has submitted a KYC application.",
        type: "info"
    },
    {
        title: "High CPU Usage",
        description: "Server instance #3 is experiencing high load.",
        type: "alert"
    },
    {
        title: "Payout Processed",
        description: "Weekly payouts to all partners have been sent.",
        type: "info"
    }
];

export const mockBookings: Booking[] = [
    { id: 'BK-HTL-001', userName: 'John Smith', userAvatar: 'user-avatar-2', date: '2024-07-28', service: 'Hotel', status: 'Confirmed', commission: 1500.50 },
    { id: 'BK-FLT-001', userName: 'Emily Jones', userAvatar: 'user-avatar-3', date: '2024-07-27', service: 'Flight', status: 'Confirmed', commission: 850.00 },
    { id: 'BK-CAB-001', userName: 'Michael Brown', userAvatar: 'user-avatar-4', date: '2024-07-29', service: 'Cab', status: 'Pending', commission: 120.00 },
    { id: 'BK-HTL-002', userName: 'Sarah Wilson', userAvatar: 'user-avatar-5', date: '2024-07-25', service: 'Hotel', status: 'Cancelled', commission: 0 },
    { id: 'BK-PKG-001', userName: 'Jane Doe', userAvatar: 'user-avatar-1', date: '2024-07-20', service: 'Package', status: 'Confirmed', commission: 5200.00 },
    { id: 'BK-FLT-002', userName: 'Michael Brown', userAvatar: 'user-avatar-4', date: '2024-08-01', service: 'Flight', status: 'Pending', commission: 950.00 },
    { id: 'BK-TRN-001', userName: 'John Smith', userAvatar: 'user-avatar-2', date: '2024-07-30', service: 'Train', status: 'Confirmed', commission: 250.75 },
];
