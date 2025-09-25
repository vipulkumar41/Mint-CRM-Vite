import React from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";


const Cascade = ({children}) => {
  const [isOpen, setIsOpen] = React.useState<boolean>(true);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="right" className="flex flex-col w-full md:max-w-sm p-0">
        <SheetHeader className="p-6">
          <div className="flex justify-between items-center">
            <SheetTitle></SheetTitle>
        
          </div>
        </SheetHeader>

       <div>
        {children}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Cascade;
