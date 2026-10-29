import { cn } from "../../lib/utils";

type ButtonProps = {
  label: string;
  type: "submit" | "reset" | "button";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

const Button = ({ label, type, className, onClick }: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "flex items-center justify-center rounded-md cursor-pointer py-2.5",
        className,
      )}
    >
      <span className="text-xs">{label}</span>
    </button>
  );
};

export default Button;
