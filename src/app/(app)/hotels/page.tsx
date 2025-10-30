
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
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Wifi, ParkingSquare, Sprout, Dumbbell, Utensils, XCircle } from "lucide-react";


type RoomType = {
    roomName: string;
    occupancy: number;
    bedType: string;
    basePricePerNight: number;
    availableRooms: number;
    amenities?: string[];
    refundable: string;
};

type HotelData = {
    id: string;
    hotelName: string;
    city: string;
    starRating: number;
    status: 'pending' | 'approved' | 'denied';
    requestDate: string;
    description?: string;
    country: string;
    state: string;
    addressLine: string;
    pinCode: string;
    contactName: string;
    contactPhone: string;
    contactEmail: string;
    propertyAmenities?: string[];
    checkInTime: string;
    checkOutTime: string;
    cancellationPolicy?: string;
    houseRules?: string;
    roomTypes: RoomType[];
};

const initialHotels: HotelData[] = [
    { 
        id: 'HTL-001', 
        hotelName: 'Grand Hyatt', 
        city: 'New York', 
        starRating: 5, 
        status: 'approved', 
        requestDate: '2024-07-20', 
        country: 'USA', 
        state: 'New York', 
        addressLine: '109 E 42nd St', 
        pinCode: '10017', 
        contactName: 'Jane Doe', 
        contactPhone: '123-456-7890', 
        contactEmail: 'grand@hyatt.com',
        checkInTime: '15:00',
        checkOutTime: '12:00',
        propertyAmenities: ['wifi', 'pool', 'gym', 'restaurant'],
        roomTypes: [
            { roomName: 'King Bed', occupancy: 2, bedType: 'king', basePricePerNight: 350, availableRooms: 10, amenities: ['ac', 'tv'], refundable: 'yes' }
        ]
    },
    { 
        id: 'HTL-002', 
        hotelName: 'Sunset Lodge', 
        city: 'California', 
        starRating: 4, 
        status: 'approved', 
        requestDate: '2024-07-15', 
        country: 'USA', 
        state: 'California', 
        addressLine: '123 Sunset Blvd', 
        pinCode: '90210', 
        contactName: 'John Smith', 
        contactPhone: '123-456-7891', 
        contactEmail: 'sunset@lodge.com',
        checkInTime: '14:00',
        checkOutTime: '11:00',
        propertyAmenities: ['wifi', 'parking'],
        roomTypes: [
            { roomName: 'Double Queen', occupancy: 4, bedType: 'queen', basePricePerNight: 250, availableRooms: 15, amenities: ['ac', 'tv', 'wifi'], refundable: 'yes' }
        ]
    },
    { 
        id: 'HTL-003', 
        hotelName: 'The Cozy Inn', 
        city: 'Texas', 
        starRating: 3, 
        status: 'denied', 
        requestDate: '2024-07-10', 
        country: 'USA', 
        state: 'Texas', 
        addressLine: '456 Lone Star Rd', 
        pinCode: '75001', 
        contactName: 'Jim Beam', 
        contactPhone: '123-456-7892', 
        contactEmail: 'cozy@inn.com',
        checkInTime: '12:00',
        checkOutTime: '10:00',
        propertyAmenities: ['wifi'],
        roomTypes: [
            { roomName: 'Standard', occupancy: 2, bedType: 'double', basePricePerNight: 100, availableRooms: 5, amenities: ['tv'], refundable: 'no' }
        ]
    },
    { 
        id: 'HTL-004', 
        hotelName: 'Ocean Breeze', 
        city: 'Miami', 
        starRating: 5, 
        status: 'pending', 
        requestDate: '2024-07-28', 
        country: 'USA', 
        state: 'Florida', 
        addressLine: '789 Ocean Drive', 
        pinCode: '33101', 
        contactName: 'Sara Connor', 
        contactPhone: '123-456-7893', 
        contactEmail: 'ocean@breeze.com', 
        description: 'A luxurious beachfront property with stunning ocean views.',
        checkInTime: '16:00',
        checkOutTime: '11:00',
        propertyAmenities: ['wifi', 'pool', 'spa', 'restaurant'],
        cancellationPolicy: 'Free cancellation up to 48 hours before check-in.',
        houseRules: 'No smoking. No parties.',
        roomTypes: [
            { roomName: 'Ocean View Suite', occupancy: 2, bedType: 'king', basePricePerNight: 500, availableRooms: 5, amenities: ['ac', 'tv', 'wifi', 'minibar', 'balcony'], refundable: 'yes' },
            { roomName: 'Partial Ocean View', occupancy: 2, bedType: 'queen', basePricePerNight: 400, availableRooms: 10, amenities: ['ac', 'tv', 'wifi'], refundable: 'no' }
        ] 
    },
];

const AmenityIcon = ({ amenity }: { amenity: string }) => {
    switch (amenity) {
        case 'wifi': return <Wifi className="w-4 h-4 mr-2" />;
        case 'parking': return <ParkingSquare className="w-4 h-4 mr-2" />;
        case 'pool': return <Sprout className="w-4 h-4 mr-2" />;
        case 'spa': return <Sprout className="w-4 h-4 mr-2" />;
        case 'gym': return <Dumbbell className="w-4 h-4 mr-2" />;
        case 'restaurant': return <Utensils className="w-4 h-4 mr-2" />;
        default: return null;
    }
}

export default function HotelsPage() {
    const [hotels, setHotels] = useState<HotelData[]>(initialHotels);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<HotelData | null>(null);

    const handleAddNewHotel = (newHotelData: any) => {
        const newHotel: HotelData = {
            ...newHotelData,
            starRating: parseInt(newHotelData.starRating, 10),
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
            <DialogContent className="max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Hotel Application - {selectedRequest?.hotelName}</DialogTitle>
                    <DialogDescription>Review the information below and approve or deny the request.</DialogDescription>
                </DialogHeader>
                {selectedRequest && (
                    <ScrollArea className="max-h-[70vh] p-1">
                        <div className="space-y-6 p-4">
                            {/* Basic Info */}
                            <h4 className="font-semibold text-lg border-b pb-2">Basic Information</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <p><strong>Hotel Name:</strong> {selectedRequest.hotelName}</p>
                                <p><strong>Star Rating:</strong> {selectedRequest.starRating} ★</p>
                                <p className="col-span-full"><strong>Description:</strong> {selectedRequest.description || 'N/A'}</p>
                            </div>

                            {/* Location */}
                            <h4 className="font-semibold text-lg border-b pb-2 mt-4">Location</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <p><strong>Address:</strong> {selectedRequest.addressLine}</p>
                                <p><strong>City:</strong> {selectedRequest.city}</p>
                                <p><strong>State:</strong> {selectedRequest.state}</p>
                                <p><strong>Country:</strong> {selectedRequest.country}</p>
                                <p><strong>PIN Code:</strong> {selectedRequest.pinCode}</p>
                            </div>
                            
                            {/* Amenities */}
                            <h4 className="font-semibold text-lg border-b pb-2 mt-4">Property Details</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <p><strong>Check-in Time:</strong> {selectedRequest.checkInTime}</p>
                                <p><strong>Check-out Time:</strong> {selectedRequest.checkOutTime}</p>
                                <div className="col-span-full">
                                    <strong>Property Amenities:</strong>
                                    {selectedRequest.propertyAmenities && selectedRequest.propertyAmenities.length > 0 ? (
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {selectedRequest.propertyAmenities.map(amenity => (
                                                <Badge key={amenity} variant="secondary" className="flex items-center">
                                                    <AmenityIcon amenity={amenity} />
                                                    {amenity}
                                                </Badge>
                                            ))}
                                        </div>
                                    ) : <p className="text-muted-foreground">N/A</p>}
                                </div>
                            </div>
                            
                            {/* Policies */}
                             <h4 className="font-semibold text-lg border-b pb-2 mt-4">Policies</h4>
                             <p><strong>Cancellation Policy:</strong> {selectedRequest.cancellationPolicy || 'N/A'}</p>
                             <p><strong>House Rules:</strong> {selectedRequest.houseRules || 'N/A'}</p>


                            {/* Contact Details */}
                            <h4 className="font-semibold text-lg border-b pb-2 mt-4">Contact Details</h4>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <p><strong>Contact Name:</strong> {selectedRequest.contactName}</p>
                                <p><strong>Contact Phone:</strong> {selectedRequest.contactPhone}</p>
                                <p><strong>Contact Email:</strong> {selectedRequest.contactEmail}</p>
                            </div>
                            
                            {/* Room Types */}
                            <h4 className="font-semibold text-lg border-b pb-2 mt-4">Room Types</h4>
                            <div className="space-y-4">
                                {selectedRequest.roomTypes.map((room, index) => (
                                    <div key={index} className="p-4 border rounded-md bg-muted/50">
                                        <h5 className="font-semibold">{room.roomName}</h5>
                                        <Separator className="my-2" />
                                        <div className="grid grid-cols-2 gap-2 text-sm">
                                            <p><strong>Occupancy:</strong> {room.occupancy}</p>
                                            <p><strong>Bed Type:</strong> {room.bedType}</p>
                                            <p><strong>Price/Night:</strong> ₹{room.basePricePerNight}</p>
                                            <p><strong>Available Rooms:</strong> {room.availableRooms}</p>
                                            <p><strong>Refundable:</strong> {room.refundable === 'yes' ? 
                                                <span className="flex items-center text-green-600"><CheckCircle2 className="w-4 h-4 mr-1"/> Yes</span> : 
                                                <span className="flex items-center text-red-600"><XCircle className="w-4 h-4 mr-1"/> No</span>
                                            }</p>
                                            <div className="col-span-2">
                                                <strong>Room Amenities:</strong>
                                                {room.amenities && room.amenities.length > 0 ? (
                                                    <div className="flex flex-wrap gap-2 mt-1">
                                                        {room.amenities.map(amenity => <Badge key={amenity} variant="outline">{amenity}</Badge>)}
                                                    </div>
                                                ) : <span className="text-muted-foreground"> N/A</span>}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </ScrollArea>
                )}
                <DialogFooter className="mt-4">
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

    