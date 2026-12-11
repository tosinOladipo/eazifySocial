import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../lib/redux/store";
import { useGetZernioProfileApiQuery } from "../../lib/redux/api-slices/zernio.apislice";
import { useEffect } from "react";
import { setZernioId } from "../../lib/redux/slices/zernio.slice";
import AiBrand from "../../components/brands/components/aiBrand";
import PageHeader from "../../components/workspace/PageHeader";
import { PiMagicWand } from "react-icons/pi";
import CreateZernioProfile from "../../components/brands/components/createZernioProfile";

const createBrandPage = () => {
  const dispatch = useDispatch();

  const { user } = useSelector((state: RootState) => state.auth);
  const { data } = useGetZernioProfileApiQuery(user?.email);

  useEffect(() => {
    if (data?.zernioProfile) {
      dispatch(setZernioId({ zernioId: data.zernioProfile._id }));
    }
  }, [data]);

  return (
    <main className="w-full py-6">
      {!data ? (
        <CreateZernioProfile />
      ) : (
        <section className="flex flex-col gap-6">
          <PageHeader
            icon={<PiMagicWand size={24} />}
            title="Create your brand"
            description="Unlock the full power of Zernio. Create your brand profile now."
          />
          <AiBrand />
        </section>
      )}
    </main>
  );
};

export default createBrandPage;
