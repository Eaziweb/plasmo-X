import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';

export const hashPassword = (password) => {
  return bcryptjs.hashSync(password, 10);
};

export const verifyPassword = (password, hash) => {
  return bcryptjs.compareSync(password, hash);
};

export const generateToken = (id, role, expiresIn = '30d') => {
  return jwt.sign({ id, role }, JWT_SECRET, { expiresIn });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPassword = (password) => {
  return password && password.length >= 6;
};

export const isValidRole = (role) => {
  return ['user', 'pharmacist', 'chemist', 'agent', 'admin'].includes(role);
};