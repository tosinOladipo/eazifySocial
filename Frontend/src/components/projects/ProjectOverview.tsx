import ProjectOverviewCard from "./ProjectOverviewCard";
import { FaCalendarCheck } from "react-icons/fa6";
import { VscFileMediaCompact } from "react-icons/vsc";
import { HiMiniMegaphone } from "react-icons/hi2";
import { Link } from "react-router-dom";

const ProjectOverview = () => {
  return (
    <div className="w-full grid grid-cols-12 gap-4">
      <div className="col-span-10 grid grid-cols-3 gap-4">
        <Link to="/projects/content" className="cursor-pointer">
          <ProjectOverviewCard
            bgcolor="bg-fuchsia-500"
            shadowColor="shadow-fuchsia-300"
            icon={<FaCalendarCheck size={20} color="white" />}
            projectTitle="Content"
          />
        </Link>
        <ProjectOverviewCard
          bgcolor="bg-blue-500"
          shadowColor="shadow-blue-300"
          icon={<VscFileMediaCompact size={20} color="white" />}
          projectTitle="Media"
        />
        <ProjectOverviewCard
          bgcolor="bg-green-500"
          shadowColor="shadow-green-300"
          icon={<HiMiniMegaphone size={20} color="white" />}
          projectTitle="Campaign"
        />
      </div>

      <div className="flex flex-col justify-center items-center text-lg text-blue-400 font-medium cursor-pointer gap-4 col-span-2 h-35 border-2 border-gray-200 rounded-4xl">
        +
      </div>
    </div>
  );
};

export default ProjectOverview;
