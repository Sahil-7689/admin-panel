
'use client';

import { PageHeader } from "@/components/page-header";
import { useUser } from "@/firebase";
import { HotelManagementTabs } from "./hotel-management-tabs";
import { Loader2 } from "lucide-react";

export default function HotelsPage() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <div className="flex flex-col">
        <PageHeader title="Hotels" />
        <main className="flex-1 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </main>
      </div>
    )
  }

  // The AuthGuard should handle the redirect, but this is a failsafe.
  if (!user) {
    return null;
  }
  
  return (
    <div className="flex flex-col">
      <PageHeader title="Hotels" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <HotelManagementTabs />
      </main>
    </div>
  );
}

