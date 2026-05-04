"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SelectOption } from "@/types";
import {
  useController,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { FieldWrapper } from "./field-wrapper";

interface SelectFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  placeholder?: string;
  options: readonly SelectOption[];
  optional?: boolean;
  className?: string;
}

export function SelectField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  placeholder = "Select…",
  options,
  optional,
  className,
}: SelectFieldProps<TFieldValues, TName>) {
  const { field, fieldState } = useController({ control, name });
  const { value, onChange } = field;
  const errorMessage = fieldState.error?.message;

  const items = options.map((opt) => ({
    value: opt.value,
    label: opt.label,
  }));

  return (
    <FieldWrapper
      label={label}
      optional={optional}
      error={errorMessage}
      className={className}
    >
      <Select
        value={value || null}
        onValueChange={(val) => onChange(val ?? "")}
        items={items}
      >
        <SelectTrigger aria-invalid={!!errorMessage}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FieldWrapper>
  );
}
