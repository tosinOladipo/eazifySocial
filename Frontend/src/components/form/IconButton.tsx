import { cn } from "../../lib/utils";

type IconInputProps = {
  icon?: React.ReactNode;
  label: string;
  className?: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

const IconButton = ({ icon, label, className, onClick }: IconInputProps) => {
  return (
    <button
      className={cn(
        "flex gap-1 items-center rounded-md border cursor-pointer",
        className,
      )}
      onClick={onClick}
    >
      {icon}
      <span className="text-xs">{label}</span>
    </button>
  );
};

export default IconButton;
