import getCategories from "@/actions/get-categories";
import getProducts from "@/actions/get-products";
import Container from "@/components/ui/container";
import Filter from "./components/filters";
import NoResults from "@/components/ui/no-results";
import ProductCard from "@/components/ui/product-card";
import MobileFilters from "./components/mobile-filters";

export const revalidate = 0

interface CategoryPageProps {
    searchParams: {
        categoryId: string;
    }
}

const CategoriesPage: React.FC<CategoryPageProps> = async ({ searchParams }) => {
    const { categoryId } = await searchParams;
    const categories = await getCategories();
    if (!categories || categories.length === 0) {
        return <NoResults />
    }
    const products = await getProducts({
        categories: [categoryId || categories[0]?.id],
    });

    return (
        <div className="bg-white">
            <Container>
                <div className="px-4 sm:px-6 lg:px-8 pb-24">

                    <MobileFilters categories={categories} />
                    <div className="hidden lg:block md:block">
                        <Filter
                            valueKey="categoryId"
                            name="Categories"
                            defaultValue={categories[0]?.id}
                            data={categories}
                        />
                    </div>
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

export default CategoriesPage;