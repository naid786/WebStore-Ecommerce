import { Catalogue } from "@/types";
import qs from "query-string";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/catalogues`

const getCatalogues = async (isFeatured?: boolean): Promise<Catalogue[]> => {
    const query = isFeatured !== undefined ? `?isFeatured=${isFeatured}` : '';
    const url =qs.stringifyUrl({
            url : URL,
            query: {
                isFeatured: query,
                
            },
        })
        const res = await fetch(url);
    
      
    const data = await res.json();

    return data.map((item: any) => ({
        id: item.id,
        label: item.label,
        imageUrl: item.images[0]?.url || '' // Use the first image's URL or fallback
    }));
}

export default getCatalogues;