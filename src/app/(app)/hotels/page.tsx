
'use client';

import { PageHeader } from "@/components/page-header";
import { useUser } from "@/firebase";
import { Loader2 } from "lucide-react";
import { HotelManagementTabs } from "@/components/hotels/hotel-management-tabs";

export default function HotelsPage() {
    const { user, isUserLoading } = useUser();

    // Render loading state while user auth is being determined.
    if (isUserLoading) {
        return (
            <div className="flex flex-col">
                <PageHeader title="Hotels" />
                <main className="flex-1 flex items-center justify-center p-4 md:p-8">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </main>
            </div>
        );
    }

    return (
        <div className="flex flex-col">
            <PageHeader title="Hotels" />
            <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                {user ? (
                    <HotelManagementTabs />
                ) : (
                    // This should not be reached if AuthGuard works correctly, but serves as a fallback.
                    <div className="text-center py-20 bg-card rounded-lg border border-dashed">
                        <p className="text-muted-foreground">You must be logged in to manage hotels.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
