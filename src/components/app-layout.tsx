

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  Building,
  Car,
  Package,
  Calendar,
  Percent,
  FileText,
  FileClock,
  Settings,
  LogOut,
  Sparkles,
  Home,
  Hotel,
  Ticket,
  Contact,
  CreditCard,
  History,
  BookUser,
  PanelTop,
  Wallet,
} from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { useAuth, useUser } from "@/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/users", icon: Users, label: "Users" },
  { href: "/bookings", icon: Ticket, label: "Bookings" },
  { href: "/partners", icon: Building, label: "Partners" },
  { href: "/affiliates", icon: Percent, label: "Affiliates" },
  { href: "/hotels", icon: Hotel, label: "Hotels" },
  { href: "/vehicles", icon: Car, label: "Vehicles" },
  { href: "/packages", icon: Package, label: "Packages" },
  { href: "/enquiries", icon: Contact, label: "Enquiries" },
  { href: "/cashbacks", icon: Wallet, label: "Cashbacks" },
  { href: "/payouts", icon: CreditCard, label: "Payouts" },
  { href: "/reports", icon: FileText, label: "Reports" },
  { href: "/content", icon: PanelTop, label: "Content" },
  { href: "/roles", icon: BookUser, label: "Roles" },
  { href: "/audit-logs", icon: History, label: "Audit Logs" },
  { href: "/app-configs", icon: Settings, label: "App Configs" },
];


function AppSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const { user } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  }

  const userImage = PlaceHolderImages.find(p => p.id === 'user-avatar-main');

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-accent" />
          <div className="flex flex-col">
            <h2 className="font-headline text-lg font-semibold tracking-tight text-sidebar-foreground">
              Admin Panel
            </h2>
            <p className="text-xs text-sidebar-foreground/70">Travel & Leisure</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
                onClick={() => setOpenMobile(false)}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-3 w-full p-2 transition-colors duration-200 rounded-md hover:bg-sidebar-accent">
            {userImage && (
                <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.photoURL || userImage.imageUrl} />
                    <AvatarFallback>{user?.email?.[0].toUpperCase() || 'A'}</AvatarFallback>
                </Avatar>
            )}
            <div className={cn("flex flex-col transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0")}>
                <p className="text-sm font-medium text-sidebar-foreground">{user?.displayName || 'Admin User'}</p>
                <p className="text-xs text-sidebar-foreground/70">{user?.email}</p>
            </div>
            <Button onClick={handleLogout} variant="ghost" size="icon" className={cn("ml-auto text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent group-data-[collapsible=icon]:opacity-0")}>
              <LogOut className="w-4 h-4" />
            </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
