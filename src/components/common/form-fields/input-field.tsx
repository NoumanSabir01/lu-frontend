"use client";

import { Input } from "@/components/ui/input";
import {
  useController,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { FieldWrapper } from "./field-wrapper";

interface InputFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  placeholder?: string;
  optional?: boolean;
  type?: React.ComponentProps<"input">["type"];
  className?: string;
}

export function InputField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  placeholder,
  optional,
  type = "text",
  className,
}: InputFieldProps<TFieldValues, TName>) {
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
      <Input
        id={name}
        type={type}
        placeholder={placeholder}
        value={value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        ref={ref}
        aria-invalid={!!errorMessage}
      />
    </FieldWrapper>
  );
}
