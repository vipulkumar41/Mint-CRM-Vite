import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { setBreadcrumbs } from '@/redux/slices/breadcrumSlice';
import { type AppDispatch } from '@/redux/store';
import type { LucideIcon } from "lucide-react";
import {
  FileLineChart,
  UserRound,
  ClipboardList,
  Plus,
  Table,
} from "lucide-react";


// type for a single breadcrumb item
export interface BreadcrumbItem {
  path: string;
  title: string;
}

//  MenuItem interface to handle nested items
interface MenuItem {
  title: string;
  url: string;
  icon: LucideIcon;
  items?: MenuItem[];
}

// The complete, nested navigation data
const menuItems: MenuItem[] = [
  {
    title: "Leads",
    url: "/leads",
    icon: FileLineChart,
    items: [
      {
        title: "Create Lead",
        url: "/leads/create",
        icon: Plus,
      },
      {
        title: "View Leads",
        url: "/leads/view",
        icon: Table,
      },
    ],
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
    items: [
      {
        title: "Create Task",
        url: "/tasks/create",
        icon: Plus,
      },
      {
        title: "View Tasks",
        url: "/tasks/view",
        icon: Table,
      },
    ],
  },
];

const generateBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
  const pathSegments = pathname.split('/').filter((x) => x);
  const breadcrumbs: BreadcrumbItem[] = [];
  let currentPath = '';

  let currentNavLevel = menuItems;

  pathSegments.forEach((segment) => {
    currentPath += `/${segment}`;

    const navItem = currentNavLevel.find((item) => {
      // Find the item that matches the current path segment
      const itemPathSegments = item.url.split('/').filter(x => x);
      return itemPathSegments[itemPathSegments.length - 1] === segment;
    });

    const title = navItem?.title || segment.charAt(0).toUpperCase() + segment.slice(1);
    
    breadcrumbs.push({
      path: currentPath,
      title: title,
    });

    // If the current item has sub-items, set the next level for the loop
    if (navItem?.items) {
      currentNavLevel = navItem.items;
    }
  });

  return breadcrumbs;
};

const BreadcrumbUpdater: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();

  useEffect(() => {
    // Generate the new breadcrumbs based on the current pathname and the menuItems
    const newBreadcrumbs = generateBreadcrumbs(location.pathname);
    
    // Dispatch the action to update the breadcrumb state in the Redux store
    dispatch(setBreadcrumbs(newBreadcrumbs));

  }, [location.pathname, dispatch]); 

  return null; 
};

export default BreadcrumbUpdater;
