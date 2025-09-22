import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
  } from "@/components/ui/breadcrumb"

//   import { Link } from "next/link"
import {Link} from 'react-router-dom';


// import React from "react"

const BreadcrumbComponent = () => {
  return (
//     <Breadcrumb>
//     <BreadcrumbList>
//       <BreadcrumbItem>
//         <BreadcrumbLink >
//         </BreadcrumbLink>
//       </BreadcrumbItem>
//     </BreadcrumbList>
//   </Breadcrumb>
  <Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink asChild>
      <Link to={"/dashboard"}>Dashboard</Link>
      </BreadcrumbLink>

    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Create</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
  )
};

export default BreadcrumbComponent;


