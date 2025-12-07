import {PHONE_REGEX, PASSWORD_MIN_LENGTH} from '../constants/auth';

/**
 * Format phone number to +84 format
 * @param phone - Raw phone number
 * @returns Formatted phone number with +84 prefix
 */
export const formatPhoneNumber = (phone: string): string => {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // If starts with 84, add +
  if (cleaned.startsWith('84')) {
    return `+${cleaned}`;
  }
  
  // If starts with 0, replace with +84
  if (cleaned.startsWith('0')) {
    return `+84${cleaned.substring(1)}`;
  }
  
  // Otherwise, add +84 prefix
  return `+84${cleaned}`;
};

/**
 * Validate Vietnam phone number
 * @param phone - Phone number to validate
 * @returns True if valid, false otherwise
 */
export const isValidPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  return PHONE_REGEX.test(cleaned);
};

/**
 * Validate password strength
 * @param password - Password to validate
 * @returns True if valid, false otherwise
 */
export const isValidPasswordStrength = (password: string): boolean => {
  return password.length >= PASSWORD_MIN_LENGTH;
};

/**
 * Check if passwords match
 * @param password - Original password
 * @param confirmPassword - Confirmation password
 * @returns True if match, false otherwise
 */
export const doPasswordsMatch = (password: string, confirmPassword: string): boolean => {
  return password === confirmPassword && password.length > 0;
};

/**
 * Calculate age from date of birth
 * @param dateOfBirth - Date object
 * @returns Age in years
 */
export const calculateAge = (dateOfBirth: Date): number => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

/**
 * Validate full name
 * @param name - Full name to validate
 * @returns True if valid, false otherwise
 */
export const isValidName = (name: string): boolean => {
  return name.trim().length >= 2;
};
