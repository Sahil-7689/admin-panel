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
    ChartLegend,
    ChartLegendContent,
  } from "@/components/ui/chart";
  import {
    BarChart,
    LineChart,
    Users,
    Building,
    BookCheck,
    DollarSign,
    ArrowUp,
    ArrowDown,
  } from "lucide-react";
  import { Bar, CartesianGrid, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
  import { PageHeader } from "@/components/page-header";
  import {
    mockDashboardStats,
    mockRevenueData,
    mockUserGrowthData,
  } from "@/lib/data";
  import { ChartConfig } from "@/components/ui/chart";
  
  const kpiData = [
    {
      title: "Total Revenue",
      value: `$${(mockDashboardStats.revenue.total / 1000).toFixed(1)}k`,
      growth: mockDashboardStats.revenue.growth,
      icon: DollarSign,
      description: "Total revenue generated this month.",
    },
    {
      title: "Bookings",
      value: `+${mockDashboardStats.bookings.total}`,
      growth: mockDashboardStats.bookings.growth,
      icon: BookCheck,
      description: "Total bookings made this month.",
    },
    {
      title: "New Users",
      value: `+${mockDashboardStats.users.total}`,
      growth: mockDashboardStats.users.growth,
      icon: Users,
      description: "New users that signed up this month.",
    },
    {
      title: "New Partners",
      value: `+${mockDashboardStats.partners.total}`,
      growth: mockDashboardStats.partners.growth,
      icon: Building,
      description: "New partners onboarded this month.",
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
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Overview</CardTitle>
                <CardDescription>
                  Monthly revenue tracking for the last 7 months.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={revenueChartConfig} className="h-[250px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockRevenueData}>
                      <CartesianGrid vertical={false} />
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                      />
                      <YAxis
                        tickFormatter={(value) => `$${value / 1000}k`}
                        tickLine={false}
                        axisLine={false}
                        width={40}
                      />
                      <Tooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="dot" />}
                      />
                      <Bar dataKey="value" fill="var(--color-revenue)" radius={4} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card>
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
          </div>
        </main>
      </div>
    );
  }
  