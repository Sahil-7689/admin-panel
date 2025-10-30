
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Loader2, Star, XCircle } from "lucide-react";
import { AmenityIcon } from "@/components/hotels/amenity-icon";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, doc, query, where } from "firebase/firestore";
import type { HotelData } from "@/lib/hotel-data";
import { addDoc, setDoc, updateDoc } from 'firebase/firestore';
import { Badge } from "@/components/ui/badge";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";


const nonBlockingUpdate = (ref: DocumentReference, data: any) => {
    updateDoc(ref, data).catch(error => {
        errorEmitter.emit(
            'permission-error',
            new FirestorePermissionError({ path: ref.path, operation: 'update', requestResourceData: data })
        )
    });
};

const nonBlockingSet = (ref: DocumentReference, data: any, options?: { merge: boolean }) => {
    setDoc(ref, data, options || {}).catch(error => {
        errorEmitter.emit(
            'permission-error',
            new FirestorePermissionError({ path: ref.path, operation: 'write', requestResourceData: data })
        )
    });
};

const nonBlockingAdd = (ref: CollectionReference, data: any) => {
    addDoc(ref, data).catch(error => {
        errorEmitter.emit(
            'permission-error',
            new FirestorePermissionError({ path: ref.path, operation: 'create', requestResourceData: data })
        )
    });
};


export default function HotelsPage() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<HotelData | null>(null);
    const firestore = useFirestore();
    const { user, isUserLoading } = useUser();

    // IMPORTANT: Only create the collection reference if the user is logged in.
    const hotelsCollection = useMemoFirebase(() => {
        if (!firestore || !user) return null; 
        return collection(firestore, 'hotels');
    }, [firestore, user]);
    
    const pendingQuery = useMemoFirebase(() => hotelsCollection && query(hotelsCollection, where('status', '==', 'pending')), [hotelsCollection]);
    const approvedQuery = useMemoFirebase(() => hotelsCollection && query(hotelsCollection, where('status', '==', 'approved')), [hotelsCollection]);
    const deniedQuery = useMemoFirebase(() => hotelsCollection && query(hotelsCollection, where('status', '==', 'denied')), [hotelsCollection]);

    const { data: pendingRequests, isLoading: pendingLoading } = useCollection<HotelData>(pendingQuery);
    const { data: approvedHotels, isLoading: approvedLoading } = useCollection<HotelData>(approvedQuery);
    const { data: deniedHotels, isLoading: deniedLoading } = useCollection<HotelData>(deniedQuery);

    const handleAddNewHotel = (newHotelData: any) => {
        if (!hotelsCollection) return;
        const newHotel: Omit<HotelData, 'id'> = {
            ...newHotelData,
            starRating: parseInt(newHotelData.starRating, 10),
            status: 'pending' as const,
            requestDate: new Date().toISOString(),
        };
        nonBlockingAdd(hotelsCollection, newHotel);
        setIsFormOpen(false);
    };

    const handleStatusChange = (hotel: HotelData, status: 'approved' | 'denied') => {
        if (!firestore || !user) return;
        const hotelDocRef = doc(firestore, 'hotels', hotel.id);
        nonBlockingUpdate(hotelDocRef, { status });

        if (status === 'approved') {
            const publicHotelDocRef = doc(firestore, 'publicHotels', hotel.id);
            const publicHotelData = { ...hotel, status: 'approved' as const };
            delete (publicHotelData as Partial<HotelData>).id;
            nonBlockingSet(publicHotelDocRef, publicHotelData, { merge: true });
        }
        setSelectedRequest(null);
    };
    
    const renderTable = (hotels: HotelData[] | null, isLoading: boolean, type: 'pending' | 'approved' | 'denied') => {
        const tableHeads = {
            pending: ['Hotel Name', 'City', 'Request Date', 'Actions'],
            approved: ['Hotel Name', 'City', 'Rating', 'Approval Date', 'Actions'],
            denied: ['Hotel Name', 'City', 'Denial Date', 'Actions'],
        }

        return (
            <Table>
                <TableHeader>
                    <TableRow>
                        {tableHeads[type].map(head => <TableHead key={head}>{head}</TableHead>)}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? (
                        <TableRow>
                            <TableCell colSpan={tableHeads[type].length} className="h-24 text-center">
                                <Loader2 className="mx-auto h-6 w-6 animate-spin" />
                            </TableCell>
                        </TableRow>
                    ) : hotels && hotels.length > 0 ? hotels.map((hotel) => (
                    <TableRow key={hotel.id}>
                        <TableCell>{hotel.hotelName}</TableCell>
                        <TableCell>{hotel.city}</TableCell>
                        {type === 'approved' && <TableCell className="flex items-center">
                            {hotel.starRating} <Star className="w-4 h-4 ml-1 fill-yellow-400 text-yellow-500" />
                        </TableCell>}
                        <TableCell>{format(new Date(hotel.requestDate), 'PPP')}</TableCell>
                        <TableCell>
                            <Button variant="outline" size="sm" onClick={() => setSelectedRequest(hotel)}>View Details</Button>
                        </TableCell>
                    </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={tableHeads[type].length} className="text-center">No {type} hotels.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        )
    }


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
                        {renderTable(pendingRequests, isUserLoading || pendingLoading, 'pending')}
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
                        {renderTable(approvedHotels, isUserLoading || approvedLoading, 'approved')}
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
                        {renderTable(deniedHotels, isUserLoading || deniedLoading, 'denied')}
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
                                <p><strong>Star Rating:</strong> <span className="flex items-center">{selectedRequest.starRating} <Star className="w-4 h-4 ml-1 fill-yellow-400 text-yellow-500" /></span></p>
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
                                                <Badge key={amenity} variant="secondary" className="flex items-center capitalize">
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
                                                        {room.amenities.map(amenity => <Badge key={amenity} variant="outline" className="capitalize">{amenity}</Badge>)}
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
                {selectedRequest && selectedRequest.status === 'pending' && <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => setSelectedRequest(null)}>Close</Button>
                    <Button variant="destructive" onClick={() => handleStatusChange(selectedRequest!, 'denied')}>Deny</Button>
                    <Button onClick={() => handleStatusChange(selectedRequest!, 'approved')}>Approve</Button>
                </DialogFooter>}
            </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
