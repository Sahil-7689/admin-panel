'use client';

import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { mockBookings } from "@/lib/data";
import { Booking, BookingStatus } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MoreHorizontal, Download, RefreshCw, Plane, Hotel, Car, Train, Package } from "lucide-react";
import { format } from "date-fns";

const statusVariant: { [key in BookingStatus]: "default" | "secondary" | "destructive" } = {
    Confirmed: "default",
    Pending: "secondary",
    Cancelled: "destructive",
};

const serviceIcons = {
    Hotel: <Hotel className="w-4 h-4" />,
    Flight: <Plane className="w-4 h-4" />,
    Cab: <Car className="w-4 h-4" />,
    Train: <Train className="w-4 h-4" />,
    Package: <Package className="w-4 h-4" />,
}

const BookingsTable = ({ bookings }: { bookings: Booking[] }) => {
    if (bookings.length === 0) {
        return (
            <div className="text-center py-20 text-muted-foreground">
                No bookings found for this category.
            </div>
        )
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Booking ID</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {bookings.map((booking) => {
                    const userImage = PlaceHolderImages.find((p) => p.id === booking.userAvatar);
                    return (
                        <TableRow key={booking.id}>
                            <TableCell className="font-mono text-sm">{booking.id}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={userImage?.imageUrl} />
                                        <AvatarFallback>{booking.userName.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{booking.userName}</span>
                                </div>
                            </TableCell>
                            <TableCell>{format(new Date(booking.date), "PPP")}</TableCell>
                            <TableCell>₹{booking.commission.toFixed(2)}</TableCell>
                            <TableCell>
                                <Badge variant={statusVariant[booking.status]}>{booking.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <span className="sr-only">Open menu</span>
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>
                                            <Download className="mr-2 h-4 w-4" />
                                            Download Invoice
                                        </DropdownMenuItem>
                                        {booking.status !== 'Cancelled' && (
                                            <DropdownMenuItem className="text-orange-600 focus:text-orange-600">
                                                <RefreshCw className="mr-2 h-4 w-4" />
                                                Handle Refund
                                            </DropdownMenuItem>
                                        )}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
    )
};


export default function BookingsPage() {
    const bookingServices = ['Hotel', 'Flight', 'Cab', 'Train', 'Package'];

    return (
        <div className="flex flex-col">
            <PageHeader title="Bookings" />
            <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Manage Bookings</CardTitle>
                        <CardDescription>
                            Oversee all bookings across different travel services.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="Hotel">
                            <TabsList>
                                {bookingServices.map(service => (
                                    <TabsTrigger key={service} value={service} className="gap-2">
                                        {serviceIcons[service as keyof typeof serviceIcons]}
                                        {service}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                            {bookingServices.map(service => (
                                <TabsContent key={service} value={service}>
                                    <BookingsTable bookings={mockBookings.filter(b => b.service === service)} />
                                </TabsContent>
                            ))}
                        </Tabs>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
