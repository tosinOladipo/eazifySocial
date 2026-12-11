import { cn } from "../../lib/utils";
import type { UseFormRegisterReturn } from "react-hook-form";

type InputProps = {
  label?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  type: "text" | "email" | "password";
  registration: UseFormRegisterReturn;
  value?: string;
  className?: string;
  inputClassName?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const InputField = ({
  label,
  id,
  name,
  placeholder,
  type,
  registration,
  value,
  className,
  inputClassName,
  onChange,
}: InputProps) => {
  return (
    <div className={cn("flex flex-col hidden", className)}>
      <label htmlFor={name} className="text-xs mb-1">
        {label}
      </label>
      <input
        hidden
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        {...registration}
        onChange={onChange}
        className={cn(
          "text-xs text-gray-500 w-full p-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
          inputClassName,
        )}
      />
    </div>
  );
};

export default InputField;
