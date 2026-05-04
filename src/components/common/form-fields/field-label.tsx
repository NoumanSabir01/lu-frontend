import { cn } from "@/lib/utils";

interface FieldLabelProps {
  label: string;
  optional?: boolean;
  className?: string;
  htmlFor?: string;
}

export function FieldLabel({
  label,
  optional,
  className,
  htmlFor,
}: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "block text-base font-medium leading-none text-[#3F4658] mb-4",
        className,
      )}
    >
      {label}
      {optional && (
        <span className="ml-1 font-normal text-muted-foreground">
          (optional)
        </span>
      )}
    </label>
  );
}
