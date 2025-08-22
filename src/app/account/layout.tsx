"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, BookMarked, UserCircle, PlusCircle } from "lucide-react";
import { SidebarProvider, Sidebar, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: "/account/bookings", label: "My Bookings", icon: BookMarked },
    { href: "/account/listings", label: "My Listings", icon: List },
    { href: "/account", label: "Profile", icon: UserCircle },
  ];

  return (
    <SidebarProvider>
      <div className="container pt-6">
        <div className="flex min-h-[calc(100vh-3.5rem-4rem)] border rounded-lg">
          <Sidebar collapsible="icon" side="left" variant="sidebar" className="p-2">
              <div className="flex flex-col h-full">
                  <div className="flex-1">
                      <SidebarMenu>
                          {navItems.map((item) => (
                          <SidebarMenuItem key={item.href}>
                              <SidebarMenuButton
                                  asChild
                                  isActive={pathname === item.href}
                                  tooltip={{ children: item.label, side: "right", align: "center" }}
                              >
                                  <Link href={item.href}>
                                      <item.icon className="h-4 w-4" />
                                      <span>{item.label}</span>
                                  </Link>
                              </SidebarMenuButton>
                          </SidebarMenuItem>
                          ))}
                      </SidebarMenu>
                  </div>
                  <div>
                    <SidebarMenu>
                      <SidebarMenuItem>
                          <Button asChild className="w-full justify-start gap-2 group-data-[collapsible=icon]:w-8 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-2">
                            <Link href="/listing/new">
                              <PlusCircle className="h-4 w-4"/>
                              <span className="group-data-[collapsible=icon]:hidden">New Listing</span>
                            </Link>
                          </Button>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </div>
              </div>
          </Sidebar>
          <main className="flex-1 p-4 md:p-8 overflow-auto bg-muted/20 rounded-r-lg">
              {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
