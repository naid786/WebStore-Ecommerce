export interface Catalogue{
    id:string;
    label:string;
    imageUrl:string;
}

export interface Category {
    id: string;
    name: string;
    catalogue: Catalogue;
}

export interface Product {
    id:string;
    categories:Category[];
    name:string;
    price: string;
    isFeatured:boolean;
    description:string;
    quantity:number;
    catalogues: Catalogue[];
    images: Image[]
}

export interface Image {
    id: string;
    url:string;
}

export interface Size {
    id:string;
    name:string;
    value: string;
}