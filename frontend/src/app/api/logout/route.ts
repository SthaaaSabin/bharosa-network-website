import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const url = new URL(request.url);
    const loginUrl = new URL("/admin/login", url.origin);
    const response = NextResponse.redirect(loginUrl);

    // Clear the auth_token cookie
    response.cookies.delete("bharosa_session");

    return response;
}

