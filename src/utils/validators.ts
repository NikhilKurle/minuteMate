import VALIDATION_MESSAGES from "../constants/ValidationMessages";


export interface ValidationResult {
  isValid: boolean;
  message: string;
}

const success: ValidationResult = {
  isValid: true,
  message: '',
};

export const validateName = (
  value: string,
): ValidationResult => {
  const name = value.trim();

  if (!name) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.NAME_REQUIRED,
    };
  }

  if (name.length < 3) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.NAME_MIN,
    };
  }

  if (name.length > 50) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.NAME_MAX,
    };
  }

  if (!/^[A-Za-z ]+$/.test(name)) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.NAME_INVALID,
    };
  }

  return success;
};

export const validatePhone = (
  value: string,
): ValidationResult => {
  const phone = value.trim();

  if (!phone) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.PHONE_REQUIRED,
    };
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.PHONE_INVALID,
    };
  }

  return success;
};

export const validateEmail = (
  value: string,
): ValidationResult => {
  const email = value.trim();

  if (!email) {
    return success;
  }

  const regex =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  if (!regex.test(email)) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.EMAIL_INVALID,
    };
  }

  return success;
};

export const validatePassword = (
  value: string,
): ValidationResult => {
  if (!value) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.PASSWORD_REQUIRED,
    };
  }

  if (value.length < 8) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.PASSWORD_MIN,
    };
  }

  if (value.length > 20) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.PASSWORD_MAX,
    };
  }

  if (!/[A-Z]/.test(value)) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.PASSWORD_UPPER,
    };
  }

  if (!/[a-z]/.test(value)) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.PASSWORD_LOWER,
    };
  }

  if (!/[0-9]/.test(value)) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.PASSWORD_NUMBER,
    };
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
    return {
      isValid: false,
      message: VALIDATION_MESSAGES.PASSWORD_SPECIAL,
    };
  }

  return success;
};

export const validateConfirmPassword = (
  password: string,
  confirmPassword: string,
): ValidationResult => {
  if (!confirmPassword) {
    return {
      isValid: false,
      message:
        VALIDATION_MESSAGES.CONFIRM_PASSWORD_REQUIRED,
    };
  }

  if (password !== confirmPassword) {
    return {
      isValid: false,
      message:
        VALIDATION_MESSAGES.PASSWORD_MISMATCH,
    };
  }

  return success;
};