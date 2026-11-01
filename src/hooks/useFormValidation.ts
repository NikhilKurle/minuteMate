import { useMemo, useState } from 'react';
import { Validators } from '../types/validation';

type Errors<T> = {
  [K in keyof T]: string;
};

type Touched<T> = {
  [K in keyof T]: boolean;
};

export default function useFormValidation<
  TValues extends Record<string, string>,
>(
  initialValues: TValues,
  validators: Validators<TValues>,
) {
  const [values, setValues] =
    useState<TValues>(initialValues);

  const [errors, setErrors] =
    useState<Errors<TValues>>(() => {
      const obj = {} as Errors<TValues>;

      Object.keys(initialValues).forEach(key => {
        obj[key as keyof TValues] = '';
      });

      return obj;
    });

  const [touched, setTouched] =
    useState<Touched<TValues>>(() => {
      const obj = {} as Touched<TValues>;

      Object.keys(initialValues).forEach(key => {
        obj[key as keyof TValues] = false;
      });

      return obj;
    });

  /**
   * Validate a single field
   */
  const validateField = (
    field: keyof TValues,
    updatedValues: TValues,
  ) => {
    const validator = validators[field];

    if (!validator) {
      return '';
    }

    return validator(
      updatedValues[field],
      updatedValues,
    ).message;
  };

  /**
   * Handle Text Change
   */
  const onChange = (
    field: keyof TValues,
    value: string,
  ) => {
    const updatedValues = {
      ...values,
      [field]: value,
    };

    setValues(updatedValues);

    setErrors(prev => {
      const nextErrors = {
        ...prev,
      };

      Object.keys(validators).forEach(key => {
        const typedKey = key as keyof TValues;

        if (touched[typedKey]) {
          nextErrors[typedKey] = validateField(
            typedKey,
            updatedValues,
          );
        }
      });

      return nextErrors;
    });
  };

  /**
   * Handle Blur
   */
  const onBlur = (
    field: keyof TValues,
  ) => {
    setTouched(prev => ({
      ...prev,
      [field]: true,
    }));

    setErrors(prev => ({
      ...prev,
      [field]: validateField(field, values),
    }));
  };

  /**
   * Validate Entire Form
   */
  const validateAll = () => {
    const nextErrors = {} as Errors<TValues>;
    const nextTouched = {} as Touched<TValues>;

    let valid = true;

    Object.keys(initialValues).forEach(key => {
      const typedKey = key as keyof TValues;

      nextTouched[typedKey] = true;

      const message = validateField(
        typedKey,
        values,
      );

      nextErrors[typedKey] = message;

      if (message) {
        valid = false;
      }
    });

    setTouched(nextTouched);
    setErrors(nextErrors);

    return valid;
  };

  /**
   * Reset Form
   */
  const reset = () => {
    setValues(initialValues);

    const nextErrors = {} as Errors<TValues>;
    const nextTouched = {} as Touched<TValues>;

    Object.keys(initialValues).forEach(key => {
      const typedKey = key as keyof TValues;

      nextErrors[typedKey] = '';
      nextTouched[typedKey] = false;
    });

    setErrors(nextErrors);
    setTouched(nextTouched);
  };

  /**
   * Check if form is valid
   */
  const isFormValid = useMemo(() => {
    return Object.keys(validators).every(key => {
      const typedKey = key as keyof TValues;

      const validator = validators[typedKey];

      if (!validator) {
        return true;
      }

      return validator(
        values[typedKey],
        values,
      ).isValid;
    });
  }, [values, validators]);

  return {
    values,
    errors,
    touched,

    onChange,
    onBlur,

    validateAll,

    isFormValid,

    reset,

    setValues,
    setErrors,
    setTouched,
  };
}