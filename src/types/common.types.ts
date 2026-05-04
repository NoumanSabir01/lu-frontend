export interface SelectOption<TValue extends string = string> {
  readonly value: TValue;
  readonly label: string;
}

export interface RadioOption<TValue extends string = string> {
  readonly value: TValue;
  readonly label: string;
}
