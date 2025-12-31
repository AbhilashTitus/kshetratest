import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth-edge';

const PROTECTED_ROUTES: Record<string, string[]> = {
    '/dashboard/admin': ['SUPER_ADMIN'],
    '/dashboard/teacher': ['TEACHER'],
    '/dashboard/customer': ['CUSTOMER'],
    '/booking': [], // Public or authenticated? Requirements say user starts booking. Maybe protect checkout?
    // Let's protect /booking/checkout if needed, or allow all for now but require login for payment? 
    // Requirement: "Customer... Only booking & checkout access".
};

export async function middleware(req: NextRequest) {
    const token = req.cookies.get('token')?.value;
    const { pathname } = req.nextUrl;

    // 1. Check if route requires auth
    const isProtected = Object.keys(PROTECTED_ROUTES).some((route) => pathname.startsWith(route));

    if (!isProtected) {
        return NextResponse.next();
    }

    // 2. No token? Redirect to login
    if (!token) {
        return NextResponse.redirect(new URL('/login', req.url));
    }

    // 3. Verify token
    const payload = await verifyToken(token);
    if (!payload) {
        // Invalid token
        return NextResponse.redirect(new URL('/login', req.url));
    }

    // 4. Check Role Access
    // Find which route we are matching
    const matchedRoute = Object.keys(PROTECTED_ROUTES).find((route) => pathname.startsWith(route));

    if (matchedRoute) {
        const allowedRoles = PROTECTED_ROUTES[matchedRoute as keyof typeof PROTECTED_ROUTES];
        if (allowedRoles.length > 0 && !allowedRoles.includes(payload.role)) {
            // Unauthorized for this role
            return NextResponse.redirect(new URL('/unauthorized', req.url));
        }
    }

    // 5. Add user info to headers for easier access in server components (optional)
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set('x-user-id', payload.userId);
    requestHeaders.set('x-user-role', payload.role);

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
}

export const config = {
    matcher: ['/dashboard/:path*', '/booking/:path*'], // Verify booking implementation later
};
