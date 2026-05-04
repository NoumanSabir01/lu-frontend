"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { RadioOption } from "@/types";
import {
  useController,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { FieldWrapper } from "./field-wrapper";

interface RadioGroupFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  options: readonly RadioOption[];
  optional?: boolean;
  className?: string;
}

export function RadioGroupField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  options,
  optional,
  className,
}: RadioGroupFieldProps<TFieldValues, TName>) {
  const { field, fieldState } = useController({ control, name });
  const { value, onChange } = field;
  const errorMessage = fieldState.error?.message;

  return (
    <FieldWrapper
      label={label}
      optional={optional}
      error={errorMessage}
      className={className}
    >
      <RadioGroup
        value={value ?? ""}
        onValueChange={onChange}
        className="gap-3 pt-1"
      >
        {options.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-center gap-2.5"
          >
            <RadioGroupItem value={option.value} />
            <span className="text-[15px] text-[#8A8A8A]">{option.label}</span>
          </label>
        ))}
      </RadioGroup>
    </FieldWrapper>
  );
}
