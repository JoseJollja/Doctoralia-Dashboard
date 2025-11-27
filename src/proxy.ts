import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = ['/perfil'];

export async function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);

  headers.set('x-current-path', request.nextUrl.pathname);

  const token = request.cookies.get('token')?.value;

  if (protectedRoutes.includes(request.nextUrl.pathname)) {
    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
  }

  return NextResponse.next({ headers });
}

export const config = {
  matcher: ['/((?!_next/image|_next/static|favicon.ico).*)'],
};
