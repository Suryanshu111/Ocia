
"use client";

import React from "react";
import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LogOut, User } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "../icons/Logo";
import { Separator } from "@/components/ui/separator";

interface SidebarNavItem {
  title: string;
  href?: string;
  icon: React.ElementType;
  onClick?: () => void;
  isActive?: boolean;
  badge?: number;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebarNavItems: SidebarNavItem[];
  userName: string;
  userRole: string;
}

export default function DashboardLayout({
  children,
  sidebarNavItems,
  userName,
  userRole,
}: DashboardLayoutProps) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();

  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 p-2">
                <Link href="/" className="flex items-center gap-2">
                    <Logo className="h-8 w-8 text-primary" />
                    <span className="font-bold text-lg bg-gradient-to-r from-primary to-accent-foreground text-transparent bg-clip-text group-data-[collapsible=icon]:hidden">
                        Ocia
                    </span>
                </Link>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {sidebarNavItems.map((item, index) => (
                <SidebarMenuItem key={index}>
                    <SidebarMenuButton
                        onClick={item.onClick}
                        isActive={item.isActive !== undefined ? item.isActive : (item.href ? pathname === item.href : false)}
                        tooltip={item.title}
                        asChild={!item.onClick}
                    >
                      {item.href ? (
                        <Link href={item.href}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                          {item.badge && <span className="ml-auto bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5">{item.badge}</span>}
                        </Link>
                      ) : (
                         <>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                           {item.badge && <span className="ml-auto bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5">{item.badge}</span>}
                        </>
                      )}
                    </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <Separator className="mb-2" />
             <div className="flex items-center gap-2 p-2">
                <Avatar>
                    <AvatarImage src={user?.photoURL || 'https://placehold.co/100x100.png'} />
                    <AvatarFallback>
                    {userName ? userName.charAt(0) : <User />}
                    </AvatarFallback>
                </Avatar>
                <div className="group-data-[collapsible=icon]:hidden">
                    <p className="font-semibold">{userName}</p>
                    <p className="text-xs text-muted-foreground">{userRole}</p>
                </div>
            </div>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton onClick={logout}>
                         <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 p-6 md:p-10">
          <div className="md:hidden mb-4">
            <SidebarTrigger />
          </div>
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
