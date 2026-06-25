const VALIDATION_MESSAGES = {
  // =========================================================
  // COMMON
  // =========================================================
  REQUIRED: 'This field is required.',

  // =========================================================
  // NAME
  // =========================================================
  NAME_REQUIRED: 'Please enter your full name.',
  NAME_MIN: 'Name must be at least 3 characters.',
  NAME_MAX: 'Name cannot exceed 50 characters.',
  NAME_INVALID: 'Name can only contain letters and spaces.',

  // =========================================================
  // PHONE
  // =========================================================
  PHONE_REQUIRED: 'Please enter your phone number.',
  PHONE_INVALID: 'Phone number must be exactly 10 digits.',

  // =========================================================
  // EMAIL
  // =========================================================
  EMAIL_INVALID: 'Please enter a valid email address.',

  // =========================================================
  // PASSWORD
  // =========================================================
  PASSWORD_REQUIRED: 'Please enter a password.',
  PASSWORD_MIN:
    'Password must be at least 8 characters long.',
  PASSWORD_MAX:
    'Password cannot exceed 20 characters.',
  PASSWORD_UPPER:
    'Password must contain at least one uppercase letter.',
  PASSWORD_LOWER:
    'Password must contain at least one lowercase letter.',
  PASSWORD_NUMBER:
    'Password must contain at least one number.',
  PASSWORD_SPECIAL:
    'Password must contain at least one special character.',

  // =========================================================
  // CONFIRM PASSWORD
  // =========================================================
  CONFIRM_PASSWORD_REQUIRED:
    'Please confirm your password.',
  PASSWORD_MISMATCH:
    'Passwords do not match.',
};

export default VALIDATION_MESSAGES;