"use client";

import * as React from "react";
import { useEffect } from "react";
import { ChevronsUpDown, ShoppingBagIcon, UserCircle2Icon,ExternalLink } from "lucide-react";
import { PlusIcon } from "@radix-ui/react-icons";
// import { usePathname } from "next/navigation";
import { useLocation } from 'react-router-dom';

import { useIsTablet } from "@/hooks/use-mobile";
// import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from "@/components/ui/sidebar";
import { NavMain } from "@/components/layout/sidebar/nav-main";
import { NavUser } from "@/components/layout/sidebar/nav-user";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
// import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { useSidebar } from "@/components/ui/sidebar";

import { Button } from "@/components/ui/button";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = useLocation();
  const { setOpen, setOpenMobile, isMobile } = useSidebar();
  const isTablet = useIsTablet();

  useEffect(() => {
    if (isMobile) setOpenMobile(false);
  }, [pathname]);
    const {  open } = useSidebar();

  useEffect(() => {
    setOpen(!isTablet);
  }, [isTablet]);

  console.log("1111111111",open)
  return (
    <Sidebar collapsible="icon"  variant="inset" {...props}>
   
      <SidebarHeader>
        <h1 className="logo-main" >
          <span className="logo-investwell flex items-center gap-2 pl-[2px]">
            <img
                src={`https://preprod-ftp.investwell.io/cloud_investwell_images/logo/Small/newSmallLogo.svg?v=1756875198696`}
              // onError={(e)=>{e.target.onerror = null; e.target.src="../../app/media/images/blankLogo.png"}}
              alt={'logoName'}
              className="logoImg w-8 h-8 rounded-full"
            />
            {open &&<span className="text-lg font-medium text-900">Investwell</span>}
          </span>
        </h1>
      </SidebarHeader>
      <SidebarContent>
        <ScrollArea className="h-full">
          <NavMain />
        </ScrollArea>
      </SidebarContent>
      <SidebarFooter>
        <Card className="gap-4 overflow-hidden py-4 group-data-[collapsible=icon]:hidden">
          <CardHeader className="px-3">
            {/* <CardTitle>Download</CardTitle> */}
            <CardDescription>
            Switch to Mint
            </CardDescription>
          </CardHeader>
          <CardContent className="px-3">
            <Button className="w-full" asChild>
              <div onClick={() => window.open(`${window.location.origin}/app/#/broker/dashboard`, '_blank')} className="flex items-center justify-between p-4 cursor-pointer">
                {/* <Avatar src="/user-avatar.jpg" alt="User Profile" /> */}
                {/* <Button variant="ghost">Logout</Button> */}
                <ExternalLink />

                <span> Proceedd </span>

              </div>
            </Button>
          </CardContent>
        </Card>
        {/* <NavUser /> */}
      </SidebarFooter>
    </Sidebar>
  );
}
