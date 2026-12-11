import BrandFormLayout from "./components/brandFormLayout";
import BrandInfoForm from "./components/brandInfoForm";

const BrandInfo = () => {
  return (
    <BrandFormLayout className="w-[80%] gap-2">
      <BrandInfoForm />
    </BrandFormLayout>
  );
};

export default BrandInfo;
