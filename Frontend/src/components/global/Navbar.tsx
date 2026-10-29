import { Link, useLocation } from "react-router-dom";

type NavbarProps = {
  title: string;
  icon: React.ReactNode;
  href: string;
};

const Navbar = ({ title, icon, href }: NavbarProps) => {
  const location = useLocation();
  const isActive = location.pathname.includes(href);
  console.log(location.pathname);

  return (
    <Link
      to={href}
      className={`${isActive && "bg-blue-400 pr-3"} flex gap-2 items-center justify-start p-2 rounded-xs cursor-pointer hover:bg-blue-200 transition-all duration-200`}
    >
      <span className={`${isActive ? "text-white" : "text-gray-500"}`}>
        {icon}
      </span>
      <span
        className={`${isActive ? "text-white border-white" : "text-gray-500"} flex justify-between items-center w-full font-medium`}
      >
        {title}
        <div className={`${isActive ? "bg-white w-0.75 h-3" : "hidden"}`}></div>
      </span>
    </Link>
  );
};

export default Navbar;
