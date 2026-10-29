import Navbar from "./Navbar";
import { RxDashboard } from "react-icons/rx";
import { RiFolderOpenLine } from "react-icons/ri";
import { LuCalendarFold } from "react-icons/lu";
import { MdOutlineAddBusiness } from "react-icons/md";
import { FaChartLine } from "react-icons/fa";

const Nav = () => {
  return (
    <nav className="flex flex-col gap-3">
      <Navbar
        icon={<RxDashboard size={15} />}
        title="Dashboard"
        href="/dashboard"
      />
      <Navbar
        icon={<RiFolderOpenLine size={15} />}
        title="Projects"
        href="/projects"
      />
      <Navbar
        icon={<LuCalendarFold size={15} />}
        title="Schedule"
        href="/schedule"
      />
      <Navbar
        icon={<MdOutlineAddBusiness size={15} />}
        title="Brands"
        href="/brands"
      />
      <Navbar
        icon={<FaChartLine size={15} />}
        title="Analytics"
        href="/analytics"
      />
    </nav>
  );
};

export default Nav;
