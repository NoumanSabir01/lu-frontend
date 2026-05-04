"use client";

import { Textarea } from "@/components/ui/textarea";
import {
  useController,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { FieldWrapper } from "./field-wrapper";

interface TextareaFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  placeholder?: string;
  optional?: boolean;
  rows?: number;
  className?: string;
}

export function TextareaField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  placeholder,
  optional,
  rows,
  className,
}: TextareaFieldProps<TFieldValues, TName>) {
  const { field, fieldState } = useController({ control, name });
  const { value, onChange, onBlur, ref } = field;
  const errorMessage = fieldState.error?.message;

  return (
    <FieldWrapper
      label={label}
      optional={optional}
      error={errorMessage}
      htmlFor={name}
      className={className}
    >
      <Textarea
        id={name}
        placeholder={placeholder}
        rows={rows}
        value={value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        ref={ref}
        aria-invalid={!!errorMessage}
      />
    </FieldWrapper>
  );
}
