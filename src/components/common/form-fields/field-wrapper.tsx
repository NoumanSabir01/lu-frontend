import { cn } from "@/lib/utils";
import { FieldError } from "./field-error";
import { FieldLabel } from "./field-label";

interface FieldWrapperProps {
  label: string;
  optional?: boolean;
  error?: string;
  htmlFor?: string;
  className?: string;
  children: React.ReactNode;
}

export function FieldWrapper({
  label,
  optional,
  error,
  htmlFor,
  className,
  children,
}: FieldWrapperProps) {
  return (
    <div className={cn("space-y-2.5", className)}>
      <FieldLabel label={label} optional={optional} htmlFor={htmlFor} />
      {children}
      <FieldError message={error} />
    </div>
  );
}
