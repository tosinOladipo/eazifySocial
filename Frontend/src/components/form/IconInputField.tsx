import { cn } from "../../lib/utils";
import type { UseFormRegisterReturn } from "react-hook-form";

type IconInputProps = {
  icon: React.ReactNode;
  label?: string;
  type?: "text" | "email" | "password";
  id?: string;
  name?: string;
  registration: UseFormRegisterReturn;
  placeholder?: string;
  value?: string;
  className?: string;
  inputClassName?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const IconInput = ({
  icon,
  label,
  type,
  id,
  name,
  registration,
  placeholder,
  value,
  className,
  inputClassName,
  onChange,
}: IconInputProps) => {
  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={name} className="text-xs mb-1">
        {label}
      </label>
      <div className="flex gap-2 items-center rounded-sm border border-gray-300 p-2 text-xs">
        {icon}
        <input
          type={type}
          id={id}
          name={name}
          {...registration}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={cn(
            "focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
            inputClassName,
          )}
        />
      </div>
    </div>
  );
};

export default IconInput;
