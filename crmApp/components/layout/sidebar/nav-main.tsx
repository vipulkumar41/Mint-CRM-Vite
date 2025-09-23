// "use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { LucideIcon } from "lucide-react";
import {Home,FileLineChart,UserRound,ClipboardList} from "lucide-react";
import { Collapsible, CollapsibleTrigger } from "@/components/ui/collapsible";
// import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {Link} from 'react-router-dom';

// type MenuItemNavGroup = {
//   title: string;
//   items: NavItem;
// };

// type NavItem = {
//   title: string;
//   href: string;
//   icon?: LucideIcon;
//   isComing?: boolean;
//   isDataBadge?: string;
//   isNew?: boolean;
//   newTab?: boolean;
//   items?: NavItem;
// }[];
interface MenuItem {
  title: string;
  url: string;
  icon: LucideIcon;
}

export const navItems: MenuItem[] = [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: Home,
    },
    {
      title: "Leads",
      url: "/leads",
      icon: FileLineChart,
    },
    {
      title: "Clients",
      url: "/clients",
      icon: UserRound,
    },
    {
      title: "Tasks",
      url: "/tasks",
      icon: ClipboardList,
    },
];

export function NavMain() {
  // const pathname = usePathname();
  // const { isMobile } = useSidebar();

  return (
    <>
       {navItems.map((nav) => (
        <SidebarGroup key={nav.title}>
          {/* <SidebarGroupLabel>{nav.title}</SidebarGroupLabel> */}
          <SidebarGroupContent className="flex flex-col gap-2">
            <SidebarMenu>
                <SidebarMenuItem key={nav.title}>
                  {(
                    <>
                      <div className="hidden group-data-[collapsible=icon]:block">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                          <Link to = {nav.url}>

                            <SidebarMenuButton tooltip={nav.title}>
                              
                              {nav.icon && <nav.icon />}
                              <span>{nav.title}</span>
                              {/* <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" /> */}
                            </SidebarMenuButton>
                            </Link>
                          </DropdownMenuTrigger>
                          {/* <DropdownMenuContent
                            side={isMobile ? "bottom" : "right"}
                            align={isMobile ? "end" : "start"}
                            className="min-w-48 rounded-lg">
                            <DropdownMenuLabel>{nav.title}</DropdownMenuLabel>
                            {nav.items?.map((nav) => (
                              <DropdownMenuItem
                                className="hover:text-foreground active:text-foreground hover:bg-[var(--primary)]/10! active:bg-[var(--primary)]/10!"
                                asChild
                                key={nav.title}>
                                <a href={nav.href}>{nav.title}</a>
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent> */}
                        </DropdownMenu>
                      </div>
                      <Collapsible className="group/collapsible block group-data-[collapsible=icon]:hidden">
                        <CollapsibleTrigger asChild>
                              <Link to = {nav.url}>
                          <SidebarMenuButton
                            className="hover:text-foreground active:text-foreground hover:bg-[var(--primary)]/10 active:bg-[var(--primary)]/10"
                            tooltip={nav.title}>
                              {/* <a href = {nav.url}> */}

                            {nav.icon && <nav.icon />}
                            <span>{nav.title}</span>
                            {/* </a> */}
                            {/* <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" /> */}
                          </SidebarMenuButton>
                            </Link>
                        </CollapsibleTrigger>
                        
                      </Collapsible>
                    </>
                  ) }
                
                </SidebarMenuItem>
              {/* )} */}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
}
