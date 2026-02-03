import { NextResponse, type NextRequest } from 'next/server';

const LOGIN_PATH = '/login';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith(LOGIN_PATH)) {
    const token = request.cookies.get('auth_token')?.value;
    const user = request.cookies.get('auth_user')?.value;

    if (token && user) {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/login']
};
