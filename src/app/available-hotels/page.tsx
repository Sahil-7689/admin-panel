
'use client';

import { collection, query } from "firebase/firestore";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import Link from "next/link";
import Image from "next/image";
import { Star, MapPin } from "lucide-react";
import type { HotelData } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function HotelCard({ hotel }: { hotel: HotelData }) {
  return (
    <Link href={`/hotels/${hotel.id}`}>
      <Card className="overflow-hidden h-full flex flex-col group">
        <div className="relative h-48 w-full">
            <Image src={hotel.imageUrl} alt={hotel.name} fill style={{objectFit: 'cover'}} className="transition-transform duration-300 group-hover:scale-105" data-ai-hint={hotel.imageHint} />
        </div>
        <CardContent className="p-4 flex-grow flex flex-col">
          <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">{hotel.name}</h3>
          <div className="flex items-center text-sm text-muted-foreground mt-1">
            <MapPin className="w-4 h-4 mr-1" />
            {hotel.city}
          </div>
          <div className="flex items-center mt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < hotel.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
            ))}
            <span className="text-xs text-muted-foreground ml-2">({hotel.rating.toFixed(1)})</span>
          </div>
          <p className="mt-auto pt-4 text-lg font-bold text-right">${hotel.pricePerNight} <span className="text-sm font-normal text-muted-foreground">/ night</span></p>
        </CardContent>
      </Card>
    </Link>
  );
}

function HotelCardSkeleton() {
    return (
        <Card className="overflow-hidden h-full flex flex-col">
            <div className="h-48 w-full bg-muted animate-pulse"></div>
            <CardContent className="p-4 flex-grow flex flex-col">
                <div className="h-6 w-3/4 bg-muted animate-pulse rounded"></div>
                <div className="h-4 w-1/2 bg-muted animate-pulse rounded mt-2"></div>
                <div className="h-4 w-1/4 bg-muted animate-pulse rounded mt-2"></div>
                <div className="h-6 w-1/3 bg-muted animate-pulse rounded mt-auto self-end"></div>
            </CardContent>
        </Card>
    )
}

export default function AvailableHotelsPage() {
  const firestore = useFirestore();
  const publicHotelsCollection = useMemoFirebase(() => collection(firestore, 'publicHotels'), [firestore]);
  const { data: hotels, isLoading } = useCollection<HotelData>(publicHotelsCollection);

  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="bg-background border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold font-headline">Find Your Stay</h1>
          <Button asChild variant="outline">
            <Link href="/login">Admin Login</Link>
          </Button>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading && Array.from({ length: 8 }).map((_, i) => <HotelCardSkeleton key={i} />)}
          {!isLoading && hotels?.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
         {!isLoading && hotels?.length === 0 && (
            <div className="col-span-full text-center py-20 bg-card rounded-lg border border-dashed">
                <h2 className="text-xl font-semibold">No Hotels Available</h2>
                <p className="text-muted-foreground mt-2">Check back later for amazing places to stay!</p>
            </div>
        )}
      </main>
    </div>
  );
}
