import { PiMagicWand } from "react-icons/pi";
import PageHeader from "../../components/workspace/PageHeader";
import BrandFormLayout from "../../components/brands/components/brandFormLayout";
import BrandInformationForm from "../../components/brands/components/brandInformationForm";

const BrandInformation = () => {
  return (
    <section className="flex flex-col gap-4">
      <PageHeader
        icon={<PiMagicWand size={24} />}
        title="Create your brand"
        description="Unlock the full power of Zernio. Create your brand profile now."
      />

      <BrandFormLayout className="w-[80%] gap-2">
        <BrandInformationForm />
      </BrandFormLayout>
    </section>
  );
};

export default BrandInformation;
