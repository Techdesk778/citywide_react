export type LoginMethod = 'email' | 'phone';

export interface SignUpFields {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  agreedToTerms: boolean;
}

export function getMockLoginValidationError(
  method: LoginMethod,
  email: string,
  phoneNumber: string,
  password: string,
): string | null {
  const identifier = method === 'email' ? email.trim() : phoneNumber;
  if (!identifier || !password) {
    return 'Enter your sign-in details to continue.';
  }
  if (method === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)) {
    return 'Enter a valid email address.';
  }
  if (method === 'phone' && phoneNumber.length !== 10) {
    return 'Enter a 10-digit phone number.';
  }
  return null;
}

export function getMockSignUpValidationError(
  fields: SignUpFields,
  password: string,
  confirmPassword: string,
): string | null {
  if (
    !fields.firstName.trim()
    || !fields.lastName.trim()
    || !fields.email.trim()
    || !fields.phoneNumber
  ) {
    return 'Complete all required fields.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    return 'Enter a valid email address.';
  }
  if (fields.phoneNumber.length !== 10) {
    return 'Enter a 10-digit phone number.';
  }
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
    return 'Use at least 8 characters with uppercase and lowercase letters.';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match.';
  }
  if (!fields.agreedToTerms) {
    return 'Accept the terms to create your account.';
  }
  return null;
}
