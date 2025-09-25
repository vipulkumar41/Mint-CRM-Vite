import React from "react";
import { useSelector } from "react-redux";
import { Link } from 'react-router-dom';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { type RootState } from "@/redux/store"; 

const BreadcrumbComponent: React.FC = () => {
  // Access the breadcrumbs array from the Redux store
  const breadcrumbs = useSelector((state: RootState) => state.breadcrumb.breadcrumbs);
  
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {/* Dynamically generate the entire breadcrumb trail */}
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          const isFirst = index === 0;

          return (
            <React.Fragment key={crumb.path}>
              {/* Only render a separator if it's not the first item */}
              {!isFirst && <BreadcrumbSeparator />}
              
              <BreadcrumbItem>
                {/* The last item is a BreadcrumbPage (not a link) */}
                {isLast ? (
                  <BreadcrumbPage>{crumb.title}</BreadcrumbPage>
                ) : (
                  // Other items are BreadcrumbLinks
                  <BreadcrumbLink asChild>
                    <Link to={crumb.path}>{crumb.title}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default BreadcrumbComponent;
