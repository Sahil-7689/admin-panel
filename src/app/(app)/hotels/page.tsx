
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
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { HotelForm } from "@/components/hotels/hotel-form";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";

type HotelData = {
    id: string;
    hotelName: string;
    city: string;
    starRating: number;
    status: 'pending' | 'approved' | 'denied';
    requestDate: string;
    // Adding other fields from the form for the details view
    description?: string;
    country: string;
    state: string;
    addressLine: string;
    pinCode: string;
    contactName: string;
    contactPhone: string;
    contactEmail: string;
};

const initialHotels: HotelData[] = [
    { id: 'HTL-001', hotelName: 'Grand Hyatt', city: 'New York', starRating: 5, status: 'approved', requestDate: '2024-07-20', country: 'USA', state: 'New York', addressLine: '109 E 42nd St', pinCode: '10017', contactName: 'Jane Doe', contactPhone: '123-456-7890', contactEmail: 'grand@hyatt.com' },
    { id: 'HTL-002', hotelName: 'Sunset Lodge', city: 'California', starRating: 4, status: 'approved', requestDate: '2024-07-15', country: 'USA', state: 'California', addressLine: '123 Sunset Blvd', pinCode: '90210', contactName: 'John Smith', contactPhone: '123-456-7891', contactEmail: 'sunset@lodge.com' },
    { id: 'HTL-003', hotelName: 'The Cozy Inn', city: 'Texas', starRating: 3, status: 'denied', requestDate: '2024-07-10', country: 'USA', state: 'Texas', addressLine: '456 Lone Star Rd', pinCode: '75001', contactName: 'Jim Beam', contactPhone: '123-456-7892', contactEmail: 'cozy@inn.com'},
    { id: 'HTL-004', hotelName: 'Ocean Breeze', city: 'Miami', starRating: 5, status: 'pending', requestDate: '2024-07-28', country: 'USA', state: 'Florida', addressLine: '789 Ocean Drive', pinCode: '33101', contactName: 'Sara Connor', contactPhone: '123-456-7893', contactEmail: 'ocean@breeze.com', description: 'A luxurious beachfront property with stunning ocean views.' },
];

export default function HotelsPage() {
    const [hotels, setHotels] = useState<HotelData[]>(initialHotels);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<HotelData | null>(null);

    const handleAddNewHotel = (newHotelData: any) => {
        const newHotel: HotelData = {
            ...newHotelData,
            id: `HTL-${String(hotels.length + 1).padStart(3, '0')}`,
            status: 'pending' as const,
            requestDate: new Date().toISOString(),
        };
        setHotels(prev => [newHotel, ...prev]);
        setIsFormOpen(false);
    };

    const handleStatusChange = (id: string, status: 'approved' | 'denied') => {
        setHotels(prev => prev.map(req => req.id === id ? { ...req, status } : req));
        setSelectedRequest(null);
    };

    const pendingRequests = hotels.filter(h => h.status === 'pending');
    const approvedHotels = hotels.filter(h => h.status === 'approved');
    const deniedHotels = hotels.filter(h => h.status === 'denied');


    return (
    <div className="flex flex-col">
      <PageHeader title="Hotels" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex justify-end mb-4">
            <Button onClick={() => setIsFormOpen(true)}>Add New Hotel</Button>
        </div>
        <Tabs defaultValue="requests">
            <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="requests">Requests</TabsTrigger>
                <TabsTrigger value="approved">Approved</TabsTrigger>
                <TabsTrigger value="denied">Denied</TabsTrigger>
            </TabsList>
            
            <TabsContent value="requests">
                <Card>
                    <CardHeader>
                        <CardTitle>Hotel Requests</CardTitle>
                        <CardDescription>Review and process new hotel listing applications.</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Hotel ID</TableHead>
                                <TableHead>Hotel Name</TableHead>
                                <TableHead>City</TableHead>
                                <TableHead>Request Date</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pendingRequests.length > 0 ? pendingRequests.map((hotel) => (
                            <TableRow key={hotel.id}>
                                <TableCell>{hotel.id}</TableCell>
                                <TableCell>{hotel.hotelName}</TableCell>
                                <TableCell>{hotel.city}</TableCell>
                                <TableCell>{format(new Date(hotel.requestDate), 'PPP')}</TableCell>
                                <TableCell>
                                    <Button variant="outline" size="sm" onClick={() => setSelectedRequest(hotel)}>View Details</Button>
                                </TableCell>
                            </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No pending requests.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="approved">
                <Card>
                    <CardHeader>
                        <CardTitle>Approved Hotels</CardTitle>
                        <CardDescription>Manage all approved hotel properties.</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Hotel ID</TableHead>
                                <TableHead>Hotel Name</TableHead>
                                <TableHead>City</TableHead>
                                <TableHead>Rating</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {approvedHotels.length > 0 ? approvedHotels.map((hotel) => (
                            <TableRow key={hotel.id}>
                                <TableCell>{hotel.id}</TableCell>
                                <TableCell>{hotel.hotelName}</TableCell>
                                <TableCell>{hotel.city}</TableCell>
                                <TableCell>{hotel.starRating} ★</TableCell>
                                <TableCell>
                                    <Button variant="outline" size="sm">Edit</Button>
                                </TableCell>
                            </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No approved hotels.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="denied">
                <Card>
                    <CardHeader>
                        <CardTitle>Denied Hotels</CardTitle>
                        <CardDescription>History of denied hotel applications.</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Hotel ID</TableHead>
                                <TableHead>Hotel Name</TableHead>
                                <TableHead>City</TableHead>
                                <TableHead>Denial Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {deniedHotels.length > 0 ? deniedHotels.map((hotel) => (
                            <TableRow key={hotel.id}>
                                <TableCell>{hotel.id}</TableCell>
                                <TableCell>{hotel.hotelName}</TableCell>
                                <TableCell>{hotel.city}</TableCell>
                                <TableCell>{format(new Date(hotel.requestDate), 'PPP')}</TableCell>
                            </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center">No denied hotels.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>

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

        {/* View Details Dialog */}
        <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Hotel Application - {selectedRequest?.hotelName}</DialogTitle>
                    <DialogDescription>Review the information below and approve or deny the request.</DialogDescription>
                </DialogHeader>
                {selectedRequest && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto p-4">
                        <h4 className="font-semibold col-span-full text-lg border-b pb-2">Basic Information</h4>
                        <p><strong>Hotel Name:</strong> {selectedRequest.hotelName}</p>
                        <p><strong>Star Rating:</strong> {selectedRequest.starRating} ★</p>
                        <p className="col-span-full"><strong>Description:</strong> {selectedRequest.description || 'N/A'}</p>

                        <h4 className="font-semibold col-span-full text-lg border-b pb-2 mt-4">Location</h4>
                        <p><strong>Address:</strong> {selectedRequest.addressLine}</p>
                        <p><strong>City:</strong> {selectedRequest.city}</p>
                        <p><strong>State:</strong> {selectedRequest.state}</p>
                        <p><strong>Country:</strong> {selectedRequest.country}</p>
                        <p><strong>PIN Code:</strong> {selectedRequest.pinCode}</p>

                        <h4 className="font-semibold col-span-full text-lg border-b pb-2 mt-4">Contact Details</h4>
                        <p><strong>Contact Name:</strong> {selectedRequest.contactName}</p>
                        <p><strong>Contact Phone:</strong> {selectedRequest.contactPhone}</p>
                        <p><strong>Contact Email:</strong> {selectedRequest.contactEmail}</p>
                    </div>
                )}
                <DialogFooter>
                    <Button variant="outline" onClick={() => setSelectedRequest(null)}>Close</Button>
                    <Button variant="destructive" onClick={() => handleStatusChange(selectedRequest!.id, 'denied')}>Deny</Button>
                    <Button onClick={() => handleStatusChange(selectedRequest!.id, 'approved')}>Approve</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
