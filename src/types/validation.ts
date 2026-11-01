export interface ValidationResult {
  isValid: boolean;
  message: string;
}

export type Validator<TValues> = (
  value: string,
  values: TValues,
) => ValidationResult;

export type Validators<TValues> = {
  [K in keyof TValues]?: Validator<TValues>;
};