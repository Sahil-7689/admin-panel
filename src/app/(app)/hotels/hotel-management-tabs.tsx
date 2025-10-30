
'use client';

import { useState } from "react";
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
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { collection, query, where, doc, setDoc, deleteDoc } from "firebase/firestore";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { type HotelData } from "@/types";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { HotelForm } from "./hotel-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Star } from "lucide-react";
import Image from "next/image";

const renderTable = (hotels: HotelData[] | null, isLoading: boolean, type: 'pending' | 'approved' | 'denied', handleViewDetails: (hotel: HotelData) => void, handleEdit?: (hotel: HotelData) => void) => {
    if (isLoading) {
        return (
            <Table>
                <TableBody>
                    <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                            Loading...
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        )
    }

    if (!hotels || hotels.length === 0) {
        return (
             <Table>
                <TableBody>
                    <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                            No {type} hotels found.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        )
    }
    
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Hotel Name</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Date Added</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {hotels.map((hotel) => (
                    <TableRow key={hotel.id}>
                        <TableCell className="font-medium">{hotel.name}</TableCell>
                        <TableCell>{hotel.city}</TableCell>
                        <TableCell>{format(new Date(hotel.createdAt), "PPP")}</TableCell>
                        <TableCell>{hotel.rating} / 5</TableCell>
                        <TableCell className="text-right">
                           <Button variant="outline" size="sm" onClick={() => handleViewDetails(hotel)}>View Details</Button>
                           {handleEdit && <Button variant="ghost" size="sm" className="ml-2" onClick={() => handleEdit(hotel)}>Edit</Button>}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
};


export function HotelManagementTabs() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<HotelData | null>(null);
  const [editingHotel, setEditingHotel] = useState<HotelData | null>(null);

  const { toast } = useToast();
  const firestore = useFirestore();

  const hotelsCollectionRef = useMemoFirebase(() => collection(firestore, "hotels"), [firestore]);
  
  const pendingQuery = useMemoFirebase(() => hotelsCollectionRef && query(hotelsCollectionRef, where("status", "==", "pending")), [hotelsCollectionRef]);
  const approvedQuery = useMemoFirebase(() => hotelsCollectionRef && query(hotelsCollectionRef, where("status", "==", "approved")), [hotelsCollectionRef]);
  const deniedQuery = useMemoFirebase(() => hotelsCollectionRef && query(hotelsCollectionRef, where("status", "==", "denied")), [hotelsCollectionRef]);
  
  const { data: pendingHotels, isLoading: pendingLoading } = useCollection<HotelData>(pendingQuery);
  const { data: approvedHotels, isLoading: approvedLoading } = useCollection<HotelData>(approvedQuery);
  const { data: deniedHotels, isLoading: deniedLoading } = useCollection<HotelData>(deniedQuery);

  const handleAddNewHotel = async (newHotelData: Omit<HotelData, 'id' | 'status' | 'createdAt'>) => {
    try {
        const hotelId = doc(collection(firestore, "hotels")).id;
        const newHotel: HotelData = {
            ...newHotelData,
            id: hotelId,
            status: 'pending',
            createdAt: new Date().toISOString(),
        };
        await setDoc(doc(firestore, "hotels", hotelId), newHotel);
        toast({ title: "Success", description: "New hotel submitted for approval." });
        setIsFormOpen(false);
    } catch (error) {
        console.error("Error adding new hotel:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not add new hotel." });
    }
  };
  
  const handleEditHotel = async (hotelData: HotelData) => {
     try {
        await setDoc(doc(firestore, "hotels", hotelData.id), hotelData, { merge: true });
        if (hotelData.status === 'approved') {
            await setDoc(doc(firestore, "publicHotels", hotelData.id), hotelData, { merge: true });
        }
        toast({ title: "Success", description: "Hotel details updated." });
        setEditingHotel(null);
    } catch (error) {
        console.error("Error updating hotel:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not update hotel." });
    }
  }

  const handleStatusChange = async (hotel: HotelData, newStatus: 'approved' | 'denied') => {
    if (!hotel) return;
    try {
        const hotelRef = doc(firestore, "hotels", hotel.id);
        await setDoc(hotelRef, { status: newStatus }, { merge: true });

        if (newStatus === 'approved') {
            const publicHotelRef = doc(firestore, "publicHotels", hotel.id);
            await setDoc(publicHotelRef, { ...hotel, status: 'approved' });
        } else {
            // If denied (or any other status), remove it from public collection
            const publicHotelRef = doc(firestore, "publicHotels", hotel.id);
            await deleteDoc(publicHotelRef);
        }

        toast({
            title: `Hotel ${newStatus}`,
            description: `${hotel.name} has been ${newStatus}.`,
        });
        setSelectedHotel(null);
    } catch (error) {
         console.error(`Error changing status for hotel ${hotel.id}:`, error);
         toast({
            variant: "destructive",
            title: "Error",
            description: `Could not change status for ${hotel.name}.`
        });
    }
  };

  const openEditForm = (hotel: HotelData) => {
    setEditingHotel(hotel);
    setIsFormOpen(true);
  }

  const openNewForm = () => {
    setEditingHotel(null);
    setIsFormOpen(true);
  }

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingHotel(null);
  }

  return (
    <>
      <div className="flex justify-end mb-4">
        <Button onClick={openNewForm}>Add New Hotel</Button>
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
              <CardTitle>Pending Hotel Requests</CardTitle>
              <CardDescription>Review and approve new hotel submissions.</CardDescription>
            </CardHeader>
            <CardContent>
                {renderTable(pendingHotels, pendingLoading, 'pending', setSelectedHotel)}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="approved">
          <Card>
            <CardHeader>
              <CardTitle>Approved Hotels</CardTitle>
              <CardDescription>Manage currently active hotel listings.</CardDescription>
            </CardHeader>
            <CardContent>
                {renderTable(approvedHotels, approvedLoading, 'approved', setSelectedHotel, openEditForm)}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="denied">
          <Card>
            <CardHeader>
              <CardTitle>Denied Hotels</CardTitle>
              <CardDescription>A history of denied hotel submissions.</CardDescription>
            </CardHeader>
            <CardContent>
                {renderTable(deniedHotels, deniedLoading, 'denied', setSelectedHotel)}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-2xl">
            <DialogHeader>
                <DialogTitle>{editingHotel ? "Edit Hotel" : "Add New Hotel"}</DialogTitle>
                <DialogDescription>
                    {editingHotel ? "Update the details for this hotel." : "Fill out the form to add a new hotel to the platform."}
                </DialogDescription>
            </DialogHeader>
            <HotelForm 
                onSubmit={editingHotel ? handleEditHotel : handleAddNewHotel} 
                onCancel={closeForm}
                initialData={editingHotel}
            />
        </DialogContent>
      </Dialog>
      
      <Dialog open={!!selectedHotel} onOpenChange={() => setSelectedHotel(null)}>
        <DialogContent className="max-w-2xl">
            <DialogHeader>
                <DialogTitle>{selectedHotel?.name}</DialogTitle>
                <DialogDescription>{selectedHotel?.address}</DialogDescription>
            </DialogHeader>
            {selectedHotel && (
                <div>
                     <div className="relative h-64 w-full rounded-md overflow-hidden my-4">
                        <Image src={selectedHotel.imageUrl} alt={selectedHotel.name} layout="fill" objectFit="cover" data-ai-hint={selectedHotel.imageHint} />
                    </div>
                    <div className="space-y-4">
                        <p className="text-muted-foreground">{selectedHotel.description}</p>
                        <div className="flex justify-between items-center">
                             <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className={`w-5 h-5 ${i < selectedHotel.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                                ))}
                            </div>
                            <p className="text-lg font-semibold">${selectedHotel.pricePerNight} <span className="text-sm font-normal text-muted-foreground">/ night</span></p>
                        </div>
                         <p className="text-sm text-muted-foreground">Partner ID: {selectedHotel.partnerId}</p>
                    </div>
                    {selectedHotel.status === 'pending' && (
                        <div className="flex justify-end gap-2 mt-6">
                            <Button variant="destructive" onClick={() => handleStatusChange(selectedHotel, 'denied')}>Deny</Button>
                            <Button onClick={() => handleStatusChange(selectedHotel, 'approved')}>Approve</Button>
                        </div>
                    )}
                </div>
            )}
        </DialogContent>
      </Dialog>
    </>
  );
}
