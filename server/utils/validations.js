// Validation utilities

// Validate required fields
const validateRequired = (obj, fields) => {
  const missing = [];
  fields.forEach((field) => {
    if (!obj[field] || obj[field].toString().trim() === '') {
      missing.push(field);
    }
  });
  return {
    isValid: missing.length === 0,
    missing,
  };
};

// Validate sign-up data
const validateSignUpData = (data) => {
  const errors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'Valid email is required';
  }

  if (!data.password || data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (!data.role || !['user', 'pharmacist', 'chemist', 'agent'].includes(data.role)) {
    errors.role = 'Valid role is required';
  }

  // Role-specific validation
  if (['pharmacist', 'chemist'].includes(data.role)) {
    if (!data.location) {
      errors.location = 'Location is required for ' + data.role;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Validate login data
const validateLoginData = (data) => {
  const errors = {};

  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'Valid email is required';
  }

  if (!data.password || data.password.length === 0) {
    errors.password = 'Password is required';
  }

  if (!data.role || !['user', 'pharmacist', 'chemist', 'agent'].includes(data.role)) {
    errors.role = 'Valid role is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Validate medication data
const validateMedicationData = (data) => {
  const errors = {};

  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'Medication name is required';
  }

  if (!data.type || data.type.trim().length === 0) {
    errors.type = 'Medication type is required';
  }

  if (!data.dosage || data.dosage.trim().length === 0) {
    errors.dosage = 'Dosage is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Validate user medication data
const validateUserMedicationData = (data) => {
  const errors = {};

  if (!data.medicationId || data.medicationId.trim().length === 0) {
    errors.medicationId = 'Medication ID is required';
  }

  if (!data.startDate) {
    errors.startDate = 'Start date is required';
  }

  if (!data.endDate) {
    errors.endDate = 'End date is required';
  }

  if (new Date(data.startDate) >= new Date(data.endDate)) {
    errors.dateRange = 'Start date must be before end date';
  }

  if (!data.frequency || !['daily', 'twice-daily', 'thrice-daily'].includes(data.frequency)) {
    errors.frequency = 'Valid frequency is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Validate outlet data
const validateOutletData = (data) => {
  const errors = {};

  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'Outlet name is required';
  }

  if (!data.location || data.location.trim().length === 0) {
    errors.location = 'Location is required';
  }

  if (!data.phone || data.phone.trim().length === 0) {
    errors.phone = 'Phone number is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Check if email is valid format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Sanitize object (remove undefined and null values)
const sanitizeObject = (obj) => {
  const sanitized = {};
  Object.keys(obj).forEach((key) => {
    if (obj[key] !== undefined && obj[key] !== null && obj[key] !== '') {
      sanitized[key] = obj[key];
    }
  });
  return sanitized;
};

module.exports = {
  validateRequired,
  validateSignUpData,
  validateLoginData,
  validateMedicationData,
  validateUserMedicationData,
  validateOutletData,
  isValidEmail,
  sanitizeObject,
};
