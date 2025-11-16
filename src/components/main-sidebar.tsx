"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, CalendarCheck2, Banknote, ClipboardPaste } from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { AppLogo } from "@/components/app-logo";

const menuItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/employees",
    label: "Employees",
    icon: Users,
  },
  {
    href: "/attendance",
    label: "Attendance",
    icon: CalendarCheck2,
  },
  {
    href: "/payroll",
    label: "Payroll",
    icon: Banknote,
  },
  {
    href: "/leave",
    label: "Leave",
    icon: ClipboardPaste,
  },
];

export function MainSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      className="border-sidebar-border backdrop-blur-lg"
    >
      <SidebarHeader className="h-16 justify-center text-sidebar-foreground group-data-[collapsible=icon]:justify-start">
        <AppLogo className="text-sidebar-foreground group-data-[collapsible=icon]:hidden" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname?.startsWith(item.href)}
                tooltip={item.label}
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
    </Sidebar>
  );
}
