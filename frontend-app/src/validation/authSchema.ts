// frontend-app/src/validation/authSchema.ts
import * as yup from 'yup';

// Define the validation schema for registration
export const registerSchema = yup.object({
  name: yup.string().required('Name is required, Sir.'),
  email: yup.string().email('A valid email address is required, Sir.').required('Email is mandatory.'),
  password: yup.string().min(6, 'Password must be at least 6 characters, my good man.').required('Password is required.'),
}).required();

// Infer the TypeScript type from the Yup schema
export type RegisterFormValues = yup.InferType<typeof registerSchema>;

// Define the validation schema for login (for LoginPage.tsx)
export const loginSchema = yup.object({
    email: yup.string().email('A valid email address is required, Sir.').required('Email is mandatory.'),
    password: yup.string().required('Password is required.'),
}).required();

export type LoginFormValues = yup.InferType<typeof loginSchema>;