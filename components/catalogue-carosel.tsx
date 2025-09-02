"use client";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { Catalogue as CatalogueType } from "@/types";
import Autoplay from "embla-carousel-autoplay"

interface CatalogueProps {
    data: CatalogueType[]
}

const CatalogueCarousel: React.FC<CatalogueProps> = ({ data }) => {

    const getUrl = (imageUrl: string) => {
        return encodeURI(imageUrl)
            .replace(/!/g, '%21')
            .replace(/'/g, '%27')
            .replace(/\(/g, '%28')
            .replace(/\)/g, '%29')
            .replace(/\*/g, '%2A')
    }

    return ( 
        <div className="p-4 sm:p-6 lg:p-8 rounded-xl overflow-hidden">
            <Carousel plugins={[
                Autoplay({
                    delay: 5000,
                    stopOnFocusIn: true,
                }),
            ]}>
                <CarouselContent>
                    {data.map((item) => (
                        <CarouselItem key={item.id} className="rounded-xl relative aspect-square md:aspect-[3/1] overflow-hidden bg-cover" style={{ backgroundImage: `url(${getUrl(item.imageUrl)})` }}>
                            <div className="h-full w-full flex flex-col justify-center items-center text-center gap-y-8 ">
                                <div className="font-bold text-3xl sm:text-5xl lg:text-6xl sm:max-w-xl max-w-xs">
                                    {item.label}
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                {/* <CarouselPrevious />
                    <CarouselNext /> */}
            </Carousel>
        </div>
                            
     );
}

export default CatalogueCarousel;
