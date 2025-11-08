
'use client';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
  import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
  } from "@/components/ui/chart";
  import {
    Users,
    BookCheck,
    Download,
    Network,
    DollarSign,
    ArrowUp,
    ArrowDown,
    Building,
    Edit,
    Bell,
    PlusCircle,
  } from "lucide-react";
  import { BarChart, LineChart, Bar, CartesianGrid, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
  import { PageHeader } from "@/components/page-header";
  import {
    mockDashboardStats,
    mockRevenueData,
    mockUserGrowthData,
    mockNotifications,
  } from "@/lib/data";
  import { ChartConfig } from "@/components/ui/chart";
  import { Button } from "@/components/ui/button";
  import { Separator } from "@/components/ui/separator";
  import { Badge } from "@/components/ui/badge";
  import Link from "next/link";
  
  const kpiData = [
    {
      title: "Total Users",
      value: `${(mockDashboardStats.users.total / 1000).toFixed(1)}k`,
      growth: mockDashboardStats.users.growth,
      icon: Users,
      description: "Total registered users on the platform.",
    },
    {
      title: "Total Bookings",
      value: `${(mockDashboardStats.bookings.total / 1000).toFixed(1)}k`,
      growth: mockDashboardStats.bookings.growth,
      icon: BookCheck,
      description: "Hotels, Flights, Cabs, Packages.",
    },
    {
      title: "App Downloads",
      value: `${(mockDashboardStats.appDownloads.total / 1000).toFixed(1)}k`,
      growth: mockDashboardStats.appDownloads.growth,
      icon: Download,
      description: "Total downloads from app stores.",
    },
    {
      title: "Active Affiliates",
      value: `${mockDashboardStats.activeAffiliates.total}`,
      growth: mockDashboardStats.activeAffiliates.growth,
      icon: Network,
      description: "CashKaro, Amazon, etc.",
    },
  ];
  
  const revenueChartConfig = {
    revenue: {
      label: "Revenue",
      color: "hsl(var(--primary))",
    },
  } satisfies ChartConfig;
  
  const userChartConfig = {
    users: {
      label: "New Users",
      color: "hsl(var(--accent))",
    },
  } satisfies ChartConfig;
  
  
  export default function DashboardPage() {
    return (
      <div className="flex flex-col">
        <PageHeader title="Dashboard" />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">

          <section className="grid md:grid-cols-3 gap-4">
            <Card className="col-span-3 md:col-span-1">
                <CardHeader>
                    <CardTitle>Quick Access</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    <Button variant="outline" asChild>
                      <Link href="/partners">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Partner
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/bookings">
                        <BookCheck className="mr-2 h-4 w-4" /> Approve Booking
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/content">
                        <Edit className="mr-2 h-4 w-4" /> Manage Blogs
                      </Link>
                    </Button>
                </CardContent>
            </Card>
            <Card className="col-span-3 md:col-span-2">
                 <CardHeader className="flex flex-row items-center">
                    <div className="grid gap-2">
                    <CardTitle>Revenue Summary</CardTitle>
                    <CardDescription>
                        Total revenue generated this month.
                    </CardDescription>
                    </div>
                    <Button asChild size="sm" className="ml-auto gap-1">
                        <Link href="/reports">
                            View Report
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex flex-col">
                        <p className="text-muted-foreground text-sm">Today</p>
                        <p className="text-2xl font-bold">$4,305</p>
                    </div>
                     <div className="flex flex-col">
                        <p className="text-muted-foreground text-sm">Weekly</p>
                        <p className="text-2xl font-bold">$25,942</p>
                    </div>
                     <div className="flex flex-col">
                        <p className="text-muted-foreground text-sm">Monthly</p>
                        <p className="text-2xl font-bold">${(mockDashboardStats.revenue.total / 1000).toFixed(1)}k</p>
                    </div>
                     <div className="flex flex-col justify-end items-start">
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            {mockDashboardStats.revenue.growth >= 0 ? (
                            <ArrowUp className="h-3 w-3 text-green-500" />
                            ) : (
                            <ArrowDown className="h-3 w-3 text-red-500" />
                            )}
                            {mockDashboardStats.revenue.growth}% from last month
                        </p>
                    </div>
                </CardContent>
            </Card>
          </section>

          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            {kpiData.map((kpi) => (
              <Card key={kpi.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {kpi.title}
                  </CardTitle>
                  <kpi.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpi.value}</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    {kpi.growth >= 0 ? (
                      <ArrowUp className="h-3 w-3 text-green-500" />
                    ) : (
                      <ArrowDown className="h-3 w-3 text-red-500" />
                    )}
                    {kpi.growth}% from last month
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>User Growth</CardTitle>
                <CardDescription>
                  Tracking new user sign-ups over the last 7 months.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={userChartConfig} className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockUserGrowthData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="var(--color-users)"
                        strokeWidth={2}
                        dot={true}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Notifications / Alerts</CardTitle>
                    <CardDescription>Recent system events and alerts.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    {mockNotifications.map((notification, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <div className="mt-1">
                                <Bell className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium">{notification.title}</p>
                                <p className="text-sm text-muted-foreground">{notification.description}</p>
                            </div>
                            <Badge variant={notification.type === 'alert' ? 'destructive' : 'secondary'}>{notification.type}</Badge>
                        </div>
                    ))}
                </CardContent>
             </Card>
          </div>
        </main>
      </div>
    );
  }

    