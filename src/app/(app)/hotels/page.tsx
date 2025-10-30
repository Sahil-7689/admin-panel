
'use client';

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { HotelForm } from "@/components/hotels/hotel-form";
import { useUser } from "@/firebase";
import { Loader2 } from "lucide-react";
import { HotelManagementTabs } from "@/components/hotels/hotel-management-tabs";

export default function HotelsPage() {
    const [isFormOpen, setIsFormOpen] = useState(false);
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

    // Only render the management UI if a user is logged in.
    // The AuthGuard should prevent this page from being seen at all without a user,
    // but this adds a definitive layer of protection against premature data fetching.
    return (
        <div className="flex flex-col">
            <PageHeader title="Hotels" />
            <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                {user ? (
                    <>
                        <div className="flex justify-end mb-4">
                            <Button onClick={() => setIsFormOpen(true)}>Add New Hotel</Button>
                        </div>
                        <HotelManagementTabs />
                    </>
                ) : (
                    // This should not be reached if AuthGuard works correctly, but serves as a fallback.
                    <div className="text-center py-20">
                        <p>You must be logged in to manage hotels.</p>
                    </div>
                )}

                {/* The form dialog is kept here as it doesn't fetch data on its own */}
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogContent className="max-w-5xl">
                        <DialogHeader>
                            <DialogTitle>Add New Hotel</DialogTitle>
                            <DialogDescription>Fill out the details to add a new hotel listing.</DialogDescription>
                        </DialogHeader>
                        {/* The form submission is handled inside this component */}
                    </DialogContent>
                </Dialog>
            </main>
        </div>
    );
}
