import logo from "../../../assets/logos/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { setBrand } from "../../../lib/redux/slices/brand.slice";
import type { BrandType } from "../../../lib/types/brandTtype";
import BrandDropdown from "./brandDropdown";

const BrandCard = ({ brand }: { brand: BrandType }) => {
  const brandState = useSelector((state: any) => state.brand);
  const dispatch = useDispatch();

  const handleBrand = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(setBrand(brand));
  };

  return (
    <div
      className={`${
        brand.id === brandState.brand?.id
          ? "border-blue-500 border"
          : "border-gray-200 border"
      } col-span-1 flex flex-col gap-3 justify-between p-3 rounded-2xl`}
    >
      <div className=" flex flex-col gap-3">
        <section className="flex justify-between">
          {brand.brandKit && brand.brandKit.logo ? (
            <img
              src={brand.brandKit.logo}
              alt="logo"
              className="w-[30%] object-fit"
            />
          ) : (
            <img src={logo} alt="logo" className="w-[30%] object-fit" />
          )}
          <BrandDropdown />
        </section>

        <section className="flex flex-col">
          <h1 className="text-sm font-medium">{brand.brandInfo.brandName}</h1>
          <p className="text-xs text-gray-400">{brand.brandInfo.industry}</p>
        </section>
      </div>
      <aside className="flex justify-end">
        {brand.id !== brandState.brand?.id && (
          <button
            onClick={handleBrand}
            className="bg-blue-500 text-white px-2 py-1.5 rounded-md cursor-pointer"
          >
            Set as default
          </button>
        )}
      </aside>
    </div>
  );
};

export default BrandCard;
