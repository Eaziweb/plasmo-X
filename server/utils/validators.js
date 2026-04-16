import { USER_ROLES } from './constants.js';

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  // Minimum 6 characters
  return password && password.length >= 6;
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

export const validatePhone = (phone) => {
  if (!phone) return true; // Phone is optional
  // Nigerian phone number: +234XXX... or 0XXX...
  const phoneRegex = /^(\+234|0)[0-9]{9,10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateRole = (role) => {
  return USER_ROLES.includes(role);
};

export const validateLocation = (location) => {
  return location && location.trim().length >= 2;
};

export const validateMedicationName = (name) => {
  return name && name.trim().length >= 2;
};

export const validateMedicationType = (type) => {
  const validTypes = ['Tablet', 'Syrup', 'Injection', 'Capsule', 'Powder'];
  return validTypes.includes(type);
};

export const validateDosage = (dosage) => {
  return dosage && dosage.trim().length >= 2;
};

export const validateNumberOfDosages = (num) => {
  const number = parseInt(num);
  return number > 0 && number <= 365;
};

export const validateDates = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return start < end;
};

export const validateDosageStatus = (status) => {
  return ['pending', 'completed', 'verify'].includes(status);
};

// Comprehensive validation function
export const validateSignupData = (data) => {
  const errors = [];

  if (!data.email) {
    errors.push('Email is required');
  } else if (!validateEmail(data.email)) {
    errors.push('Invalid email format');
  }

  if (!data.password) {
    errors.push('Password is required');
  } else if (!validatePassword(data.password)) {
    errors.push('Password must be at least 6 characters');
  }

  if (!data.name) {
    errors.push('Name is required');
  } else if (!validateName(data.name)) {
    errors.push('Name must be at least 2 characters');
  }

  if (!data.role) {
    errors.push('Role is required');
  } else if (!validateRole(data.role)) {
    errors.push('Invalid role');
  }

  if (data.phone && !validatePhone(data.phone)) {
    errors.push('Invalid phone number');
  }

  if (data.location && !validateLocation(data.location)) {
    errors.push('Invalid location');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateLoginData = (data) => {
  const errors = [];

  if (!data.email) {
    errors.push('Email is required');
  } else if (!validateEmail(data.email)) {
    errors.push('Invalid email format');
  }

  if (!data.password) {
    errors.push('Password is required');
  }

  if (!data.role) {
    errors.push('Role is required');
  } else if (!validateRole(data.role)) {
    errors.push('Invalid role');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateMedicationData = (data) => {
  const errors = [];

  if (!data.name || !validateMedicationName(data.name)) {
    errors.push('Valid medication name is required');
  }

  if (!data.type || !validateMedicationType(data.type)) {
    errors.push('Valid medication type is required');
  }

  if (!data.dosage || !validateDosage(data.dosage)) {
    errors.push('Valid dosage is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateUserMedicationData = (data) => {
  const errors = [];

  if (!data.medicationId) {
    errors.push('Medication ID is required');
  }

  if (!data.startDate) {
    errors.push('Start date is required');
  }

  if (!data.endDate) {
    errors.push('End date is required');
  }

  if (!data.numberOfDosages || !validateNumberOfDosages(data.numberOfDosages)) {
    errors.push('Valid number of dosages is required');
  }

  if (data.startDate && data.endDate && !validateDates(data.startDate, data.endDate)) {
    errors.push('End date must be after start date');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
