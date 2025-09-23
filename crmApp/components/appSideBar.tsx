// import { FileLineChart, Home, UserRound, ClipboardList, ExternalLink } from "lucide-react";
// import type { LucideIcon } from "lucide-react";
// import {
//   Sidebar,
//   SidebarHeader,
//   SidebarContent,
//   SidebarGroup,
//   SidebarGroupContent,
//   SidebarFooter,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
// } from "@/components/ui/sidebar";
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useSidebar } from "@/components/ui/sidebar";

// // Define types
// interface MenuItem {
//   title: string;
//   url: string;
//   icon: LucideIcon;
// }

// // interface UserTheme {
// //   logo?: string;
// // }

// // interface AppSidebarProps {
// //   version?: string;
// //   docsLocationDomain?: string;
// //   DOCS_LOCATION_DOMAIN?: string;
// //   investwellCloudImages?: string;
// //   INVESTWELL_CLOUD_IMAGES?: string;
// //   investwellLogos?: string;
// //   INVESTWELL_LOGOS?: string;
// //   investwellLargeLogos?: string;
// //   INVESTWELL_LARGE_LOGOS?: string;
// //   investwellSmallLogos?: string;
// //   INVESTWELL_SMALL_LOGOS?: string;
// //   userTheme?: UserTheme;
// // }

// // Menu items.
// const items: MenuItem[] = [
//   {
//     title: "Dashboard",
//     url: "/dashboard",
//     icon: Home,
//   },
//   {
//     title: "Leads",
//     url: "/leads",
//     icon: FileLineChart,
//   },
//   {
//     title: "Clients",
//     url: "/clients",
//     icon: UserRound,
//   },
//   {
//     title: "Tasks",
//     url: "/tasks",
//     icon: ClipboardList,
//   },
// ];

// export function AppSidebar() {
// //   const version: string = props.version || process.env.APP_VERSION || "1.0.0";
// //   const DOCS_LOCATION_DOMAIN: string = props.docsLocationDomain || props.DOCS_LOCATION_DOMAIN || process.env.DOCS_LOCATION_DOMAIN || "";
// //   const INVESTWELL_CLOUD_IMAGES: string = props.investwellCloudImages || props.INVESTWELL_CLOUD_IMAGES || process.env.INVESTWELL_CLOUD_IMAGES || "";
// //   const INVESTWELL_LOGOS: string = props.investwellLogos || props.INVESTWELL_LOGOS || process.env.INVESTWELL_LOGOS || "";
// //   const INVESTWELL_LARGE_LOGOS: string = props.investwellLargeLogos || props.INVESTWELL_LARGE_LOGOS || process.env.INVESTWELL_LARGE_LOGOS || "";
// //   const INVESTWELL_SMALL_LOGOS: string = props.investwellSmallLogos || props.INVESTWELL_SMALL_LOGOS || process.env.INVESTWELL_SMALL_LOGOS || "";
// //   const logoName: string | undefined = props?.userTheme?.logo;

//   const {
//     open
//   } = useSidebar();

//   const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>): void => {
//     const target = e.target as HTMLImageElement;
//     target.onerror = null;
//     target.src = "../../app/media/images/blankLogo.png";
//   };

//   const handleSwitchToMint = (): void => {
//     window.open(`${window.location.origin}/app/#/broker/dashboard`, '_blank');
//   };

//   return (
//     <Sidebar collapsible='icon'>
//       <SidebarHeader>
//         <h1 className="logo-main">
//           <a className="logo-investwell flex items-center gap-2">
//             <img
//               src={`https://preprod-ftp.investwell.io/cloud_investwell_images/logo/Small/newSmallLogo.svg?v=1756875198696`}
//               onError={handleImageError}
//             //   alt={logoName}
//               className="logoImg w-8 h-8 rounded-full"
//             />
//             <span className="text-lg font-medium text-900">Investwelllll</span>
//           </a>
//         </h1>
//       </SidebarHeader>
//       <SidebarContent>
//         <SidebarGroup>
//           {/* <SidebarGroupLabel>Application</SidebarGroupLabel> */}
//           <SidebarGroupContent>
//             <SidebarMenu>
//               {items.map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton asChild>
//                     <Link to={item.url}>
//                       <item.icon />
//                       <span>{item.title}</span>
//                     </Link>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>

//       <SidebarFooter>
//         <div 
//           onClick={handleSwitchToMint} 
//           className="flex items-center justify-between p-4 cursor-pointer"
//         >
//           {/* <Avatar src="/user-avatar.jpg" alt="User Profile" /> */}
//           {/* <Button variant="ghost">Logout</Button> */}
//           {open && <span>Switch to Mint</span>}
//           <ExternalLink />
//         </div>
//       </SidebarFooter>
//     </Sidebar>
//   );
// }