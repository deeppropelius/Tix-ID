import { useId } from "react";
import { Input } from "@/components/ui/input";

interface FloatLabelInputProps {
  label: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export default function FloatLabelInput({
  label,
  type = "text",
  placeholder = " ",
  value,
  onChange,
  className = "",
}: FloatLabelInputProps) {
  const id = useId();

  return (
    <div className="group relative flex-1 min-w-[140px]">
      <label
        htmlFor={id}
        className="origin-start text-muted-foreground/70 group-focus-within:text-foreground has-[+input:not(:placeholder-shown)]:text-foreground pointer-events-none absolute top-1/2 left-2.5 z-10 -translate-y-1/2 text-sm transition-all duration-200 ease-out group-focus-within:top-0 group-focus-within:scale-95 group-focus-within:text-xs group-focus-within:font-medium has-[+input:not(:placeholder-shown)]:top-0 has-[+input:not(:placeholder-shown)]:scale-95 has-[+input:not(:placeholder-shown)]:text-xs has-[+input:not(:placeholder-shown)]:font-medium"
      >
        <span className="bg-white inline-flex px-1 leading-none">
          {label}
        </span>
      </label>

      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`h-10 border-[#afb1b6] px-3 shadow-none transition-colors duration-200 focus:shadow-none focus-visible:border-[#1A2C50] focus-visible:shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 ${className}`}
      />
    </div>
  );
}