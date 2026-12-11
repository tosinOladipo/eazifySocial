import type { ContentType } from "../../../lib/data/content";

const ContentMenuItem = ({
  icon,
  title,
  bgColor,
  textColor,
  description,
}: ContentType) => {
  const Icon = icon;
  return (
    <div
      className={`col-span-1 flex gap-2 items-center rounded-xl p-2 cursor-pointer ${bgColor}`}
    >
      <div
        className={`w-10 h-10 rounded-xl bg-white flex items-center justify-center text-lg ${textColor}`}
      >
        <Icon />
      </div>
      <div>
        <h1 className="font-semibold">{title}</h1>
        <p className="text-xxs text-gray-500">{description}</p>
      </div>
    </div>
  );
};

export default ContentMenuItem;
