'use client';

import { Product } from "@/types";
import Currency from "./ui/currency";
import {Button} from "./ui/button";
import { ShoppingCart } from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

interface InfoProps {
    data: Product
}

const Info: React.FC<InfoProps> = ({
    data
}) => {
    return (
        <div className="text-3xl font-bold text-gray-900">
            <h1>{data.name}</h1>
            <div className="mt-3 flex items-end justify-between">
                <p className="text-2xl text-gray-900">
                    <Currency value={data?.price} />
                </p>
            </div>
            <hr className="my-4" />

            {/* <div> */}
            <div className="flex flex-col gap-x-4">
                <h3 className="font-semibold text-black">Product Details:</h3>
                <div className="mt-3 flex items-end justify-between">
                    <p className="text-2xl text-gray-900">
                        {data?.description}
                    </p>
                </div>
            </div>
            <hr className="my-4" />
            <div>
                <p className="text-gray-600 text-sm">Available Quantity: {data.quantity}</p>
                <Input type="number" min={1} defaultValue={1} className="w-20" />
            </div>
            {/* </div> */}
            <div className="mt-10 flex items-center gap-x-3">
                <Button className="flex items-center gap-x-2 bg-black font-medium p-2">
                    Add To Cart
                    <ShoppingCart />
                </Button>

            </div>
            <div className="mt-10 flex flex-col gap-y-3 gap-x-3">
                {data.categories.length > 0 && (
                    <p className="text-gray-600">Categories: {data.categories.map((category) => category.name).join(", ")}</p>
                )}
                {data.catalogues.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        <span className="text-gray-600 text-md">Catalogues:</span>
                        <div className="flex w-full flex-wrap gap-2">
                            {data.catalogues.map((catalogue) => (
                                <Badge variant="outline" key={catalogue.id}>{catalogue.label}</Badge>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Info;