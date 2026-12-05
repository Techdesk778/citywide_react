import { describe, expect, it } from '@jest/globals';
import { getMockLoginValidationError, getMockSignUpValidationError } from './authValidation';

describe('mock auth form validation', () => {
  it('rejects empty or malformed login details', () => {
    expect(getMockLoginValidationError('email', '', '', '')).not.toBeNull();
    expect(getMockLoginValidationError('email', 'not-an-email', '', 'password')).not.toBeNull();
    expect(getMockLoginValidationError('phone', '', '123', 'password')).not.toBeNull();
  });

  it('accepts valid login details', () => {
    expect(getMockLoginValidationError('email', 'user@example.com', '', 'password')).toBeNull();
    expect(getMockLoginValidationError('phone', '', '8012345678', 'password')).toBeNull();
  });

  it('requires complete, valid signup details and matching passwords', () => {
    const fields = {
      firstName: 'Avery',
      lastName: 'Wright',
      email: 'avery@example.com',
      phoneNumber: '8012345678',
      agreedToTerms: true,
    };

    expect(getMockSignUpValidationError(fields, 'Password1', 'Password2')).toBe('Passwords do not match.');
    expect(getMockSignUpValidationError(fields, 'Password1', 'Password1')).toBeNull();
    expect(getMockSignUpValidationError({ ...fields, agreedToTerms: false }, 'Password1', 'Password1'))
      .toBe('Accept the terms to create your account.');
  });
});
