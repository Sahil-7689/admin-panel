
'use client';

import { HotelCard } from "@/components/hotels/hotel-card";
import type { HotelData } from "@/lib/hotel-data";
import { Button } from "@/components/ui/button";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { Loader2 } from "lucide-react";

export default function AvailableHotelsPage() {
    const firestore = useFirestore();
    // Correctly fetch from the publicHotels collection
    const publicHotelsCollection = useMemoFirebase(() => firestore && collection(firestore, 'publicHotels'), [firestore]);
    const { data: approvedHotels, isLoading } = useCollection<HotelData>(publicHotelsCollection);

    return (
        <div className="bg-muted/40 min-h-screen">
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
                {isLoading && (
                    <div className="flex justify-center items-center py-20">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {approvedHotels?.map(hotel => (
                        <HotelCard key={hotel.id} hotel={hotel} />
                    ))}
                </div>
                 {!isLoading && approvedHotels?.length === 0 && (
                    <div className="text-center py-20 bg-card rounded-lg border border-dashed">
                        <h2 className="text-xl font-semibold">No Hotels Available</h2>
                        <p className="text-muted-foreground mt-2">Please check back later for available hotels.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
