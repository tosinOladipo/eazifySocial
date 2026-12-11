import { Link } from "react-router-dom";
import { brandNavLinks } from "../../../lib/data/brandsNav";

const BrandMenu = () => {
  return (
    <section className="flex flex-col gap-3 mt-8">
      {brandNavLinks.map((nav, i) => (
        <Link
          to={nav.href}
          className="bg-gray-200 p-3 px-4 text-gray-600 rounded-md"
          key={i}
        >
          {nav.title}
        </Link>
      ))}
    </section>
  );
};

export default BrandMenu;
