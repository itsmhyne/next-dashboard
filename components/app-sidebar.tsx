"use client";

import * as React from "react";
import {
  AudioWaveform,
  BadgeDollarSignIcon,
  BookOpen,
  Bot,
  CircleDollarSignIcon,
  Command,
  DoorClosedIcon,
  Frame,
  GalleryVerticalEnd,
  LayoutDashboardIcon,
  LucideHistory,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { ModeToggle } from "./mode-toggle";
import { IconInnerShadowTop } from "@tabler/icons-react";
import Link from "next/link";

// This is sample data.
const data = {
  user: {
    name: "mhy.ne_",
    email: "mamdanydev@gmail.com",
    avatar: "/avatars/vercel.svg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      icon: LayoutDashboardIcon,
      isActive: true,
      items: [
        {
          title: "Sales",
          url: "/",
        },
        {
          title: "Karyawan",
          url: "/karyawan-dashboard",
        },
        {
          title: "Bahan Baku",
          url: "/bahanbaku-dashboard",
        },
        {
          title: "Barang Gudang",
          url: "/baranggudang-dashboard",
        },
      ],
    },
    {
      title: "Keuangan",
      url: "#",
      icon: BadgeDollarSignIcon,
      items: [
        {
          title: "Ayam",
          url: "#",
        },
        {
          title: "Barang Gudang",
          url: "#",
        },
        {
          title: "Belanja",
          url: "#",
        },
      ],
    },
    {
      title: "Pengaturan",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Karyawan",
          url: "#",
        },
        {
          title: "Gaji",
          url: "#",
        },
        {
          title: "Profile",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Sedekah PPA",
      url: "#",
      icon: CircleDollarSignIcon,
    },
    {
      name: "Sedekah Janda",
      url: "#",
      icon: DoorClosedIcon,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <Link href="/">
                <IconInnerShadowTop className="size-5!" />
                <span className="text-base font-semibold">Mhy Inc.</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
