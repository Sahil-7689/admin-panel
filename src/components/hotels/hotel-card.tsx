
'use client';

import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { HotelData } from "@/lib/hotel-data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card";
import Image from "next/image";
import { Star, MapPin } from "lucide-react";
import { AmenityIcon } from "./amenity-icon";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import Link from "next/link";

export function HotelCard({ hotel }: { hotel: HotelData }) {
    // For demonstration, we'll use a placeholder. In a real app, each hotel would have its own image.
    const hotelImage = PlaceHolderImages.find(p => p.id === 'banner-promo-2'); 

    const minPrice = hotel.roomTypes.length > 0 
        ? Math.min(...hotel.roomTypes.map(r => r.basePricePerNight))
        : 0;

    return (
        <Card className="overflow-hidden flex flex-col">
            <CardHeader className="p-0 relative h-48 w-full">
                {hotelImage && (
                    <Image 
                        src={hotelImage.imageUrl} 
                        alt={hotel.hotelName} 
                        fill
                        style={{ objectFit: 'cover' }}
                        data-ai-hint={hotelImage.imageHint}
                    />
                )}
                 <div className="absolute top-2 right-2 flex items-center bg-background/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold">
                    {hotel.starRating} <Star className="w-3 h-3 ml-1 fill-yellow-400 text-yellow-500" />
                </div>
            </CardHeader>
            <CardContent className="p-4 flex-grow">
                <CardTitle className="text-lg mb-1">{hotel.hotelName}</CardTitle>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                    <MapPin className="w-4 h-4" /> {hotel.city}, {hotel.state}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                    {hotel.propertyAmenities?.slice(0, 3).map(amenity => (
                         <Badge key={amenity} variant="secondary" className="flex items-center capitalize">
                             <AmenityIcon amenity={amenity} />
                             {amenity}
                         </Badge>
                    ))}
                    {hotel.propertyAmenities && hotel.propertyAmenities.length > 3 && (
                        <Badge variant="outline">+{hotel.propertyAmenities.length - 3} more</Badge>
                    )}
                </div>
                
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-between items-center border-t mt-auto">
                 <div>
                    <p className="text-xs text-muted-foreground">Starts from</p>
                    <p className="font-bold text-lg">₹{minPrice.toLocaleString()}<span className="text-xs font-normal">/night</span></p>
                 </div>
                 <Button asChild>
                    <Link href={`/hotels/${hotel.id}`}>View Deal</Link>
                 </Button>
            </CardFooter>
        </Card>
    )
}

    