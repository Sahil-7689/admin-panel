
'use client';

import { PageHeader } from "@/components/page-header";
import { AiReportSummary } from "@/components/reports/ai-summary";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { mockUserGrowthData } from "@/lib/data";
import { Download } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";

const chartConfig = {
    value: {
      label: "Users",
      color: "hsl(var(--primary))",
    },
  } satisfies ChartConfig

export default function ReportsPage() {
    return (
        <div className="flex flex-col">
            <PageHeader title="Reports & Analytics" />
            <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 grid grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>User Engagement Report</CardTitle>
                                <CardDescription>Monthly new user sign-ups.</CardDescription>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm">
                                    <Download className="mr-2 h-4 w-4" />
                                    Export CSV
                                </Button>
                                <Button variant="outline" size="sm">
                                    <Download className="mr-2 h-4 w-4" />
                                    Export Excel
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                        <ChartContainer config={chartConfig} className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={mockUserGrowthData}>
                                <CartesianGrid vertical={false} />
                                <XAxis
                                    dataKey="month"
                                    tickLine={false}
                                    tickMargin={10}
                                    axisLine={false}
                                />
                                <YAxis 
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <ChartTooltip
                                    cursor={false}
                                    content={<ChartTooltipContent indicator="dot" />}
                                />
                                <Bar dataKey="value" fill="var(--color-value)" radius={4} />
                                </BarChart>
                            </ResponsiveContainer>
                            </ChartContainer>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                    <AiReportSummary />
                </div>
            </main>
        </div>
    )
}
