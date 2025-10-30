
'use client';

import { AmenityIcon } from "@/components/hotels/amenity-icon";
import { HotelCard } from "@/components/hotels/hotel-card";
import { initialHotels, type HotelData } from "@/lib/hotel-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Star } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useState } from "react";

export default function AvailableHotelsPage() {
    const [approvedHotels] = useState<HotelData[]>(() => initialHotels.filter(h => h.status === 'approved'));
    const hotelImage = PlaceHolderImages.find(p => p.id === 'banner-promo-1');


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
            <main className="container mx-auto px-4 py-8">
                <h2 className="text-xl font-semibold mb-6">Available Hotels ({approvedHotels.length})</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {approvedHotels.map(hotel => (
                        <HotelCard key={hotel.id} hotel={hotel} />
                    ))}
                </div>
            </main>
        </div>
    );
}
