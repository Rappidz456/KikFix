import { LoginSchema, RegisterSchema } from '@/screens/Auth/SignIn/validation';

describe('auth validation schemas', () => {
  it('accepts a valid login payload', async () => {
    await expect(
      LoginSchema.validate({
        email: 'customer@kikfix.com',
        password: 'secret123',
      }),
    ).resolves.toBeTruthy();
  });

  it('rejects invalid login email', async () => {
    await expect(
      LoginSchema.validate({ email: 'bad', password: 'x' }),
    ).rejects.toThrow(/email/i);
  });

  it('requires matching register passwords', async () => {
    await expect(
      RegisterSchema.validate({
        fullName: 'Ada',
        lastName: 'Lovelace',
        username: 'ada',
        regEmail: 'ada@kikfix.com',
        regPassword: 'secret1',
        confirmPassword: 'secret2',
        phoneNumber: '+15551234567',
      }),
    ).rejects.toThrow(/match/i);
  });
});
