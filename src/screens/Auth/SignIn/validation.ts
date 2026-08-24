import * as Yup from 'yup';

export const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required.'),
  password: Yup.string().required('Password is required.'),
});

export const RegisterSchema = Yup.object().shape({
  fullName: Yup.string().required('First Name is required.'),
  lastName: Yup.string().required('Last Name is required.'),
  username: Yup.string().required('Username is required.'),
  regEmail: Yup.string()
    .email('Invalid email')
    .required('Email is required.'),
  regPassword: Yup.string()
    .min(6, 'Password too short')
    .required('Password is required.'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('regPassword')], 'Passwords do not match')
    .required('Confirm password is required.'),
  phoneNumber: Yup.string().required('Phone number is required'),
});

export type LoginFormValues = Yup.InferType<typeof LoginSchema>;
export type RegisterFormValues = Yup.InferType<typeof RegisterSchema>;
