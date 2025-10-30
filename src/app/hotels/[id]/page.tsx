
'use client';

import { doc } from "firebase/firestore";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { HotelData } from "@/types";
import { Star, MapPin, ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

function HotelDetailSkeleton() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="w-24 h-6 bg-muted animate-pulse rounded mb-8"></div>
            <div className="bg-muted animate-pulse w-full h-96 rounded-lg"></div>
            <div className="h-8 w-3/4 bg-muted animate-pulse rounded mt-6"></div>
            <div className="h-6 w-1/2 bg-muted animate-pulse rounded mt-4"></div>
            <div className="mt-4 space-y-2">
                <div className="h-4 w-full bg-muted animate-pulse rounded"></div>
                <div className="h-4 w-full bg-muted animate-pulse rounded"></div>
                <div className="h-4 w-5/6 bg-muted animate-pulse rounded"></div>
            </div>
        </div>
    )
}

export default function HotelDetailPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();
  const hotelRef = useMemoFirebase(() => doc(firestore, 'publicHotels', params.id), [firestore, params.id]);
  const { data: hotel, isLoading } = useDoc<HotelData>(hotelRef);

  if (isLoading) {
    return <HotelDetailSkeleton />;
  }

  if (!hotel) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold">Hotel not found</h2>
        <p className="text-muted-foreground">The hotel you are looking for does not exist or is no longer available.</p>
        <Button asChild className="mt-4">
            <Link href="/available-hotels">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to all hotels
            </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
       <header className="bg-background border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Button asChild variant="outline">
              <Link href="/available-hotels">
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Back to results
              </Link>
          </Button>
          <Button asChild variant="default">
            <Link href="/login">Admin Login</Link>
          </Button>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-lg">
            <Image src={hotel.imageUrl} alt={hotel.name} fill style={{objectFit: 'cover'}} data-ai-hint={hotel.imageHint} />
        </div>

        <div className="mt-6">
            <h1 className="text-4xl font-bold font-headline">{hotel.name}</h1>
            <div className="flex items-center text-lg text-muted-foreground mt-2">
                <MapPin className="w-5 h-5 mr-2" />
                {hotel.address}, {hotel.city}
            </div>
        </div>
        
        <div className="flex justify-between items-end my-6 border-b pb-6">
            <div className="flex items-center gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-6 h-6 ${i < hotel.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                ))}
                <span className="text-xl font-bold ml-2">{hotel.rating.toFixed(1)}</span>
                <span className="text-base text-muted-foreground">/ 5</span>
            </div>
             <p className="text-2xl font-bold text-primary">${hotel.pricePerNight} <span className="text-lg font-normal text-foreground">/ night</span></p>
        </div>

        <div>
            <h2 className="text-2xl font-bold font-headline mb-2">About this hotel</h2>
            <p className="text-muted-foreground leading-relaxed">{hotel.description}</p>
        </div>

        <div className="mt-8 text-center">
            <Button size="lg">Book Now</Button>
        </div>
      </main>
    </div>
  );
}
