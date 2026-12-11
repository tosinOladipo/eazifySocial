import { PiMagicWand } from "react-icons/pi";
import BrandFormLayout from "../../components/brands/components/brandFormLayout";
import BrandInfoForm from "../../components/brands/components/brandInfoForm";
import PageHeader from "../../components/workspace/PageHeader";

const CreateBrandManually = () => {
  return (
    <section className="flex flex-col gap-4">
      <PageHeader
        icon={<PiMagicWand size={24} />}
        title="Create your brand"
        description="Unlock the full power of Zernio. Create your brand profile now."
      />
      <BrandFormLayout className="w-[80%] gap-2">
        <BrandInfoForm />
      </BrandFormLayout>
    </section>
  );
};

export default CreateBrandManually;
