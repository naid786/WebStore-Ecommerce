import getProducts from "@/actions/get-products";
import Container from "@/components/ui/container";
import Filter from "./components/filters";
import NoResults from "@/components/ui/no-results";
import ProductCard from "@/components/ui/product-card";
import MobileFilters from "./components/mobile-filters";
import getCatalogues from "@/actions/get-catalogues";
import Catalogue from "@/components/catalogue";
import getCategories from "@/actions/get-categories";

export const revalidate = 0

interface ProductPageProps {
    searchParams: {
        catalogueId: string;
        categoryId: string;
    }
}

const ProductPage: React.FC<ProductPageProps> = async ({ searchParams }) => {
    const { catalogueId, categoryId } = await searchParams;
    const catalogues = await getCatalogues();
    const categories = await getCategories();
    if (!catalogues || catalogues.length === 0) {
        return <NoResults />
    }

    const products = await getProducts({});

    return (
        <div className="bg-white">
            <Container>

                <div className="px-4 sm:px-6 lg:px-8 pb-24">
                    <h2 className="text-lg font-semibold">Products</h2>
                    <hr className="my-4" />

                    <div className="mt-6 lg:col-span-4 lg:mt-0">
                        {products.length === 0 && <NoResults />}
                        <div className="grid grid-col-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {products.map((item) => (
                                <ProductCard
                                    key={item.id}
                                    data={item}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </Container >
        </div >
    );
}

export default ProductPage;