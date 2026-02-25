import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Only protect /admin routes, but ignore /admin/login
    // Normalize pathname to handle potential trailing slashes consistently
    const normalizedPath = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname;

    if (normalizedPath.startsWith('/admin') && normalizedPath !== '/admin/login') {
        const token = request.cookies.get('bharosa_session')?.value;

        if (!token) {
            console.log(`[Middleware] No session found for ${pathname}, redirecting to login`);
            const url = request.nextUrl.clone();
            url.pathname = '/admin/login';
            return NextResponse.redirect(url);
        }
    }

    return NextResponse.next();
}


export const config = {
    matcher: ['/admin', '/admin/:path*'],
};
