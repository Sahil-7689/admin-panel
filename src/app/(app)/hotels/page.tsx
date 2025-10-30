
'use client';

import { useState } from "react";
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
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { HotelForm } from "@/components/hotels/hotel-form";
import { Badge } from "@/components/ui/badge";

type HotelData = {
    id: string;
    hotelName: string;
    city: string;
    starRating: number;
    status: 'active' | 'inactive';
};

const initialHotels: HotelData[] = [
    { id: 'HTL-001', hotelName: 'Grand Hyatt', city: 'New York', starRating: 5, status: 'active' },
    { id: 'HTL-002', hotelName: 'Sunset Lodge', city: 'California', starRating: 4, status: 'active' },
    { id: 'HTL-003', hotelName: 'The Cozy Inn', city: 'Texas', starRating: 3, status: 'inactive' },
];

export default function HotelsPage() {
    const [hotels, setHotels] = useState<HotelData[]>(initialHotels);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleAddNewHotel = (newHotelData: any) => {
        const newHotel = {
            ...newHotelData,
            id: `HTL-${String(hotels.length + 1).padStart(3, '0')}`,
            status: 'active' as const,
        };
        setHotels(prev => [newHotel, ...prev]);
        setIsFormOpen(false);
    };

    return (
    <div className="flex flex-col">
      <PageHeader title="Hotels" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex justify-end mb-4">
            <Button onClick={() => setIsFormOpen(true)}>Add New Hotel</Button>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Hotel Listings</CardTitle>
                <CardDescription>Manage all hotel properties in the system.</CardDescription>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Hotel ID</TableHead>
                        <TableHead>Hotel Name</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {hotels.length > 0 ? hotels.map((hotel) => (
                    <TableRow key={hotel.id}>
                        <TableCell>{hotel.id}</TableCell>
                        <TableCell>{hotel.hotelName}</TableCell>
                        <TableCell>{hotel.city}</TableCell>
                        <TableCell>{hotel.starRating} ★</TableCell>
                        <TableCell><Badge variant={hotel.status === 'active' ? 'default' : 'secondary'}>{hotel.status}</Badge></TableCell>
                        <TableCell>
                            <Button variant="outline" size="sm">Edit</Button>
                        </TableCell>
                    </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={6} className="text-center">No hotels found.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            </CardContent>
        </Card>

        {/* New Hotel Form Dialog */}
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogContent className="max-w-5xl">
                <DialogHeader>
                    <DialogTitle>Add New Hotel</DialogTitle>
                    <DialogDescription>Fill out the details to add a new hotel listing.</DialogDescription>
                </DialogHeader>
                <HotelForm onSubmit={handleAddNewHotel} onCancel={() => setIsFormOpen(false)} />
            </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}

