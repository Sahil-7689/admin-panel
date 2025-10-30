
'use client';
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useParams } from "next/navigation";
import type { HotelData } from "@/lib/hotel-data";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AmenityIcon } from "@/components/hotels/amenity-icon";
import { CheckCircle2, Loader2, MapPin, Star, XCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function HotelDetailPage() {
    const { id } = useParams();
    const firestore = useFirestore();

    const hotelDocRef = useMemoFirebase(() => {
        if (!firestore || !id) return null;
        // Fetch from the public collection for public viewing
        return doc(firestore, 'publicHotels', id as string);
    }, [firestore, id]);

    const { data: hotel, isLoading } = useDoc<HotelData>(hotelDocRef);
    const hotelImage = PlaceHolderImages.find(p => p.id === 'banner-promo-1');

    if (isLoading) {
        return <div className="flex items-center justify-center h-screen"><Loader2 className="w-8 h-8 animate-spin" /></div>
    }

    if (!hotel) {
        return <div className="flex items-center justify-center h-screen">Hotel not found or is not available.</div>
    }
    
    return (
        <div className="bg-muted/40">
             <header className="bg-background shadow-sm">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold font-headline">Find Your Stay</h1>
                     <Button asChild>
                        <a href="/login">Admin Login</a>
                    </Button>
                </div>
            </header>
            <main className="container mx-auto py-12 px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <Card className="overflow-hidden">
                            <div className="relative h-96 w-full">
                                {hotelImage && (
                                    <Image
                                        src={hotelImage.imageUrl}
                                        alt={hotel.hotelName}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        data-ai-hint={hotelImage.imageHint}
                                    />
                                )}
                            </div>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            {Array.from({ length: hotel.starRating }).map((_, i) => (
                                                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-500" />
                                            ))}
                                        </div>
                                        <CardTitle className="text-3xl font-headline">{hotel.hotelName}</CardTitle>
                                        <p className="text-lg text-muted-foreground flex items-center gap-2 mt-2">
                                            <MapPin className="w-5 h-5" /> {hotel.city}, {hotel.state}
                                        </p>
                                    </div>
                                    
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{hotel.description}</p>
                                
                                <h3 className="text-xl font-semibold mt-8 mb-4">Amenities</h3>
                                <div className="flex flex-wrap gap-4">
                                     {hotel.propertyAmenities?.map(amenity => (
                                         <Badge key={amenity} variant="secondary" className="text-base py-2 px-4 flex items-center capitalize">
                                             <AmenityIcon amenity={amenity} />
                                             {amenity}
                                         </Badge>
                                    ))}
                                </div>

                                <h3 className="text-xl font-semibold mt-8 mb-4">Policies</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground">
                                    <div><strong>Check-in:</strong> {hotel.checkInTime}</div>
                                    <div><strong>Check-out:</strong> {hotel.checkOutTime}</div>
                                    <div className="col-span-full"><strong>Cancellation:</strong> {hotel.cancellationPolicy}</div>
                                    <div className="col-span-full"><strong>House Rules:</strong> {hotel.houseRules}</div>
                                </div>

                            </CardContent>
                        </Card>
                    </div>
                    <div className="lg:col-span-1 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Rooms</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {hotel.roomTypes.map((room, index) => (
                                    <div key={index} className="p-4 border rounded-md">
                                        <h4 className="font-bold">{room.roomName}</h4>
                                        <p className="text-sm text-muted-foreground">Max {room.occupancy} guests · {room.bedType}</p>
                                        <Separator className="my-3"/>
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="font-bold text-xl">₹{room.basePricePerNight.toLocaleString()}</p>
                                                <p className="text-xs font-normal">per night</p>
                                            </div>
                                            <Button>Book Now</Button>
                                        </div>
                                         <div className="mt-4">
                                            <strong>Refundable:</strong> {room.refundable === 'yes' ? 
                                                <span className="flex items-center text-green-600"><CheckCircle2 className="w-4 h-4 mr-1"/> Yes</span> : 
                                                <span className="flex items-center text-red-600"><XCircle className="w-4 h-4 mr-1"/> No</span>
                                            }
                                        </div>
                                        {room.amenities && room.amenities.length > 0 && <div className="mt-4">
                                            <h5 className="font-semibold text-sm mb-2">Room Amenities:</h5>
                                            <div className="flex flex-wrap gap-2">
                                                {room.amenities.map(amenity => <Badge key={amenity} variant="outline" className="capitalize">{amenity}</Badge>)}
                                            </div>
                                        </div>}
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    )
}
