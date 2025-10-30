
'use client';

import { HotelCard } from "@/components/hotels/hotel-card";
import type { HotelData } from "@/lib/hotel-data";
import { Button } from "@/components/ui/button";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";

export default function AvailableHotelsPage() {
    const firestore = useFirestore();
    const hotelsCollection = useMemoFirebase(() => firestore && collection(firestore, 'hotels'), [firestore]);
    const approvedHotelsQuery = useMemoFirebase(() => hotelsCollection && query(hotelsCollection, where('status', '==', 'approved')), [hotelsCollection]);
    const { data: approvedHotels, isLoading } = useCollection<HotelData>(approvedHotelsQuery);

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
                <h2 className="text-xl font-semibold mb-6">Available Hotels ({approvedHotels?.length || 0})</h2>
                {isLoading && <p>Loading hotels...</p>}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {approvedHotels?.map(hotel => (
                        <HotelCard key={hotel.id} hotel={hotel} />
                    ))}
                </div>
            </main>
        </div>
    );
}

    