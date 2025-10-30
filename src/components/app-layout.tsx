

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
  Building2,
  LogOut,
  Sparkles,
  Home,
} from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/users", icon: Users, label: "Users" },
  { href: "/partners", icon: Building, label: "Partners" },
  { href: "/hotels", icon: Building2, label: "Hotels" },
  { href: "/vehicles", icon: Car, label: "Vehicles" },
  { href: "/packages", icon: Package, label: "Packages" },
  { href: "/events", icon: Calendar, label: "Events" },
  { href: "/cashbacks", icon: Percent, label: "Cashbacks" },
  { href: "/content", icon: FileText, label: "Content" },
  { href: "/reports", icon: FileText, label: "Reports" },
  { href: "/audit-logs", icon: FileClock, label: "Audit Logs" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

const userNavItems = [
    { href: "/available-hotels", icon: Home, label: "View User Site" },
]

function AppSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const mainUserAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar-main');

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-accent" />
          <div className="flex flex-col">
            <h2 className="font-headline text-lg font-semibold tracking-tight text-sidebar-foreground">
              Firebase Admin
            </h2>
            <p className="text-xs text-sidebar-foreground/70">Dashboard</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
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
         <SidebarMenu className="mt-auto">
            <SidebarMenuItem>
                <span className="text-xs text-sidebar-foreground/70 px-2">User View</span>
            </SidebarMenuItem>
           {userNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
                onClick={() => setOpenMobile(false)}
              >
                <Link href={item.href} target="_blank">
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
            {mainUserAvatar && (
                <Avatar className="h-8 w-8">
                    <AvatarImage src={mainUserAvatar.imageUrl} />
                    <AvatarFallback>AD</AvatarFallback>
                </Avatar>
            )}
            <div className={cn("flex flex-col transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0")}>
                <p className="text-sm font-medium text-sidebar-foreground">Admin User</p>
                <p className="text-xs text-sidebar-foreground/70">admin@example.com</p>
            </div>
            <Button asChild variant="ghost" size="icon" className={cn("ml-auto text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent group-data-[collapsible=icon]:opacity-0")}>
              <Link href="/login">
                  <LogOut className="w-4 h-4" />
              </Link>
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
