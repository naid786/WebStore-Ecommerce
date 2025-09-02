"use client";

import {Button} from "@/components/ui/button";
import IconButton from "@/components/ui/icon-button";
import { Category, Size } from "@/types";
import { Dialog } from "@headlessui/react";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import Filter from "./filters";

interface MobileFiltersProp{
    categories:Category[]
};

const MobileFilters: React.FC<MobileFiltersProp> = ({
    categories
}) => {
    const [open, setOpen] = useState(false);

    const onOpen = () => setOpen(true)
    const onClose = () => setOpen(false)
    return ( 
        <>
        <Button onClick={onOpen} className="flex items-center gap-x-2 lg:hidden md:hidden">
            Filters
            <Plus size={20} />
        </Button>
        <Dialog open={open} as="div" className="relative z-40 lg:hidden md:hidden" onClose={onClose} >
            {/* Background */}
            <div className="fixed inset-0 bg-black bg-opacity-25"/>
            {/* Dialog position */}
            <div className="fixed inset-0 z-40 flex">
                <Dialog.Panel className="relative ml-auto flex h-full w-full max-x-w-xs flex-col overflow-y-auto bg-white py-4 pb-6 shadow-xl">
                    {/* close button */}
                    <div className="flex itemscenter justify-end px-4">
                        <IconButton icon={<X size={15} onClick={onClose}/>}/>
                    </div>

                    {/* render filters */}
                    <div className="p-4">
                            <Filter
                                valueKey="categoryId"
                                name="Categories"
                                data={categories}
                            />
                    </div>
                </Dialog.Panel>

            </div>
        </Dialog>
        </>
     );
}
 
export default MobileFilters;