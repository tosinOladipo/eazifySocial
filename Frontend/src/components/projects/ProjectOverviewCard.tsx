import { avatarData } from "../../lib/data/avatar";
import ProjectAvatars from "./ProjectAvatars";

type ProjectOverviewCardProps = {
  bgcolor: string;
  shadowColor: string;
  icon: React.ReactNode;
  projectTitle: string;
};

const ProjectOverviewCard = ({
  bgcolor,
  shadowColor,
  icon,
  projectTitle,
}: ProjectOverviewCardProps) => {
  return (
    <div className="col-span-1 h-35 bg-gray-50 border border-gray-200 rounded-4xl flex flex-col px-3">
      <div className="flex justify-end px-8">
        <span
          className={`${bgcolor} flex flex-col justify-center items-center w-10 h-10 rounded-2xl -mt-4 shadow-lg ${shadowColor}`}
        >
          {icon}
        </span>
      </div>
      <div className="flex px-3 mt-3">
        {avatarData.map((avatar) => (
          <ProjectAvatars
            key={avatar.avatarImage}
            avatarImage={avatar.avatarImage}
          />
        ))}
      </div>
      <div className="flex flex-col mt-3">
        <h1 className="font-semibold text-lg">{projectTitle}</h1>
        <p className="text-gray-500 text-xxs">Create a new project in a team</p>
      </div>
    </div>
  );
};

export default ProjectOverviewCard;
