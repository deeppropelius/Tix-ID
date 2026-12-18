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
        className="origin-start text-muted-foreground/70 group-focus-within:text-foreground has-[+input:not(:placeholder-shown)]:text-foreground pointer-events-none absolute top-1/2 left-2.5 z-10 -translate-y-1/2 text-sm transition-all duration-200 ease-out group-focus-within:top-0 group-focus-within:scale-95 group-focus-within:text-xs group-focus-within:font-medium has-[+input:not(:placeholder-shown)]:top-0 has-[+input:not(:placeholder-shown)]:scale-95 has-[+input:not(:placeholder-shown)]:text-xs has-[+input:not(:placeholder-shown)]:font-medium dark:text-[#A69F8E] dark:group-focus-within:text-[#F5D061] dark:has-[+input:not(:placeholder-shown)]:text-[#F5D061]"
      >
        <span className="inline-flex rounded bg-transparent px-1 leading-none transition-colors duration-200 group-focus-within:bg-white group-has-[input:not(:placeholder-shown)]:bg-white dark:group-focus-within:bg-[#181611] dark:group-has-[input:not(:placeholder-shown)]:bg-[#181611]">
          {label}
        </span>
      </label>

      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`h-10 border-[#afb1b6] px-3 shadow-none transition-colors duration-200 focus:shadow-none focus-visible:border-[#1A2C50] focus-visible:shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 dark:border-[#D4AF37]/30 dark:bg-transparent dark:text-[#F5F3EE] dark:focus-visible:border-[#D4AF37] ${className}`}
      />
    </div>
  );
}

interface FloatLabelTextareaProps {
  label: string;
  placeholder?: string;
  rows?: number;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  className?: string;
}

export function FloatLabelTextarea({
  label,
  placeholder = " ",
  rows = 4,
  value,
  onChange,
  className = "",
}: FloatLabelTextareaProps) {
  const id = useId();

  return (
    <div className="group relative w-full">
      <label
        htmlFor={id}
        className="origin-start text-muted-foreground/70 group-focus-within:text-foreground has-[+textarea:not(:placeholder-shown)]:text-foreground pointer-events-none absolute top-5 left-2.5 z-10 -translate-y-1/2 text-sm transition-all duration-200 ease-out group-focus-within:top-0 group-focus-within:scale-95 group-focus-within:text-xs group-focus-within:font-medium has-[+textarea:not(:placeholder-shown)]:top-0 has-[+textarea:not(:placeholder-shown)]:scale-95 has-[+textarea:not(:placeholder-shown)]:text-xs has-[+textarea:not(:placeholder-shown)]:font-medium dark:text-[#A69F8E] dark:group-focus-within:text-[#F5D061] dark:has-[+textarea:not(:placeholder-shown)]:text-[#F5D061]"
      >
        <span className="inline-flex rounded bg-transparent px-1 leading-none transition-colors duration-200 group-focus-within:bg-white group-has-[textarea:not(:placeholder-shown)]:bg-white dark:group-focus-within:bg-[#181611] dark:group-has-[textarea:not(:placeholder-shown)]:bg-[#181611]">
          {label}
        </span>
      </label>

      <textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full rounded-lg border border-[#afb1b6] bg-transparent px-3 py-2.5 text-sm shadow-none transition-colors duration-200 outline-none focus-visible:border-[#1A2C50] dark:border-[#D4AF37]/30 dark:text-[#F5F3EE] dark:focus-visible:border-[#D4AF37] ${className}`}
      />
    </div>
  );
}
