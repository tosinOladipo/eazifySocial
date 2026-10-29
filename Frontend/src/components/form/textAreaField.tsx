import { cn } from "../../lib/utils";
import type { UseFormRegisterReturn } from "react-hook-form";

type TextAreaProps = {
  label?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  registration: UseFormRegisterReturn;
  value?: string;
  className?: string;
  inputClassName?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  cols?: number;
};

const TextAreaField = ({
  label,
  id,
  name,
  placeholder,
  registration,
  value,
  className,
  inputClassName,
  onChange,
  rows,
  cols,
}: TextAreaProps) => {
  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={name} className="text-xs mb-1">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        {...registration}
        onChange={onChange}
        className={cn(
          "text-xs text-gray-500 w-full p-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500",
          inputClassName,
        )}
        rows={rows}
        cols={cols}
      />
    </div>
  );
};

export default TextAreaField;
