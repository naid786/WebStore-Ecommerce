"use client";

import { Catalogue as CatalogueType } from "@/types";
import { useEffect, useState } from "react";

interface CatalogueProps {
    data: CatalogueType
}

const Catalogue: React.FC<CatalogueProps> = ({
    data
}) => {
 const url = encodeURI(data?.imageUrl)
        .replace(/!/g, '%21')
        .replace(/'/g, '%27')
        .replace(/\(/g, '%28')
        .replace(/\)/g, '%29')
        .replace(/\*/g, '%2A')

    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        // Return simplified server render
        return null; // or a simplified version
    }
        return (
        
        <div className="p-4 sm:p-6 lg:p-8 rounded-xl overflow-hidden">
            <div
                    className="rounded-xl relative aspect-square md:aspect-[3/1] overflow-hidden bg-cover"
                style={{ backgroundImage: `url(${url})` }}>
                <div className="h-full w-full flex flex-col justify-center items-center text-center gap-y-8 ">
                    <div className="font-bold text-3xl sm:text-5xl lg:text-6xl sm:max-w-xl max-w-xs">
                        {data.label}
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Catalogue;