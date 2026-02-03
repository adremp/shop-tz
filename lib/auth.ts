import { cookies } from 'next/headers';

import type { LoginResponse, SessionUser } from '@/lib/types';

const COOKIE_TOKEN = 'auth_token';
const COOKIE_USER = 'auth_user';

function encodeUser(user: SessionUser): string {
  return Buffer.from(JSON.stringify(user)).toString('base64');
}

function decodeUser(value?: string): SessionUser | null {
  if (!value) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(value, 'base64').toString('utf8')) as SessionUser;
    if (!parsed?.id || !parsed?.email) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function extractToken(response: LoginResponse) {
  return response.token ?? response.accessToken ?? '';
}

function toSessionUser(response: LoginResponse): SessionUser {
  return {
    id: response.id,
    firstName: response.firstName,
    lastName: response.lastName,
    email: response.email,
    username: response.username
  };
}

export async function setSession(response: LoginResponse) {
  const token = extractToken(response);
  const user = toSessionUser(response);
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_TOKEN, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7
  });

  cookieStore.set(COOKIE_USER, encodeUser(user), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_TOKEN);
  cookieStore.delete(COOKIE_USER);
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_TOKEN)?.value || '';
  const user = decodeUser(cookieStore.get(COOKIE_USER)?.value);

  if (!token || !user) {
    return null;
  }

  return { user, token };
}
