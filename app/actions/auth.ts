'use server';

import { redirect } from 'next/navigation';

import { loginRequest } from '@/lib/api';
import { clearSession, setSession } from '@/lib/auth';
import { getErrorMessage } from '@/lib/errors';
import { validateCredentials } from '@/lib/validation';

export type LoginState = {
  error?: string;
};

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const username = String(formData.get('username') ?? '').trim();
  const password = String(formData.get('password') ?? '').trim();

  const validationError = validateCredentials(username, password);
  if (validationError) {
    return { error: validationError };
  }

  try {
    const response = await loginRequest(username, password);
    await setSession(response);
  } catch (error) {
    return { error: getErrorMessage(error, 'Invalid username or password.') };
  }

  redirect('/');
}

export async function logoutAction() {
  await clearSession();
  redirect('/login');
}
