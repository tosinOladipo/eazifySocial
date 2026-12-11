type HeaderType = {
  title: string;
  description: string;
  icon: React.ReactNode;
  bgColor?: string;
  textColor?: string;
};

const PageHeader = ({
  title,
  description,
  icon,
  bgColor = "bg-blue-200",
  textColor = "text-blue-800",
}: HeaderType) => {
  return (
    <div
      className={`w-full flex flex-col justify-center items-center gap-2 py-4 ${bgColor} rounded-2xl`}
    >
      <div className="text-3xl text-gray-500">{icon}</div>
      <div className="flex flex-col justify-center items-center">
        <h1 className={`text-2xl font-semibold ${textColor}`}>{title}</h1>
        <p className="text-gray-500 w-[70%] text-center p-1">{description}</p>
      </div>
    </div>
  );
};

export default PageHeader;
