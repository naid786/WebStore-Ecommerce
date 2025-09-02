import getProducts from "@/actions/get-products";
import Container from "@/components/ui/container";
import Filter from "./components/filters";
import NoResults from "@/components/ui/no-results";
import ProductCard from "@/components/ui/product-card";
import MobileFilters from "./components/mobile-filters";
import getCatalogues from "@/actions/get-catalogues";
import Catalogue from "@/components/catalogue";

export const revalidate = 0

interface CataloguePageProps {
    searchParams: {
        catalogueId: string;
    }
}

const CataloguePage: React.FC<CataloguePageProps> = async ({ searchParams }) => {
    const { catalogueId } = await searchParams;
    const catalogues = await getCatalogues();
    if (!catalogues || catalogues.length === 0) {
        return <NoResults />
    }

    
    const products = await getProducts({
        catalogues: [await catalogueId || catalogues[0]?.id],
    });
    const selectedCatalogue = catalogues.find(c => c.id === catalogueId) || catalogues[0];

    return (
        <div className="bg-white">
            <Container>
                <div className="px-4 sm:px-6 lg:px-8 pb-24">

                    <MobileFilters catalogues={catalogues} />
                    <div className="hidden lg:block md:block">
                        <Filter
                            valueKey="catalogueId"
                            name="Catalogues"
                            data={catalogues}
                        />
                    </div>
                    <div className="mt-6 lg:col-span-4 lg:mt-0">
                        {selectedCatalogue && <Catalogue data={selectedCatalogue} />}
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

export default CataloguePage;