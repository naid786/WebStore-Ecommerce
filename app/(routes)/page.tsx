import getCatalogues from "@/actions/get-catalogues";
import getProducts from "@/actions/get-products";
import CatalogueCarousel from "@/components/catalogue-carosel";
import Container from "@/components/ui/container";
import ProductList from "@/components/ui/product-list";
import Image from "next/image";

export const revalidate = 0;

const Home = async () => {
  const products = await getProducts({ isFeatured: true })
  const catalogues = await getCatalogues(true);
  return (
    <div className="">
      <Container >
        <div className="space-y-10 pb-10">          
          <CatalogueCarousel data={catalogues} />
          <div className="flex flex-col gap-y-8 px-4 sm:px-6 lg:px-8">
            <ProductList title="Featured Products" items={products} />
          </div>
        </div>
      </Container>
    </div>
  );
}
export default Home
