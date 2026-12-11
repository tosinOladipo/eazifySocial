import { useSelector } from "react-redux";
import BrandBanner from "../../components/brands/components/brandBanner";
import { useGetUserBrandsApiQuery } from "../../lib/redux/api-slices/brand.apislice";
import BrandCard from "../../components/brands/components/brandCard";

const BrandListPage = () => {
  const { user } = useSelector((state: any) => state.auth);
  const { data: brands, isLoading } = useGetUserBrandsApiQuery(user?.id);
  console.log("brands?.length", brands);

  return (
    <section className="flex flex-col gap-6">
      <BrandBanner />
      <h1 className="text-xl font-medium">All Brands</h1>
      {isLoading ? (
        <p className="text-center w-full">....Loading</p>
      ) : brands?.length === 0 ? (
        <p className="text-center w-full"> No brands found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {brands.brands.map((brand: any) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      )}
    </section>
  );
};

export default BrandListPage;
