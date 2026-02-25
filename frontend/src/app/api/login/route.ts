import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const backendUrl = process.env.BACKEND_API_URL || "http://bharosa-backend:8080/api/data";
        const baseUrl = backendUrl.replace("/api/data", "");
        const loginUrl = `${baseUrl}/api/login`;

        const response = await fetch(loginUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        const data = await response.json();

        const nextResponse = NextResponse.json({ success: true });

        // Set the auth_token cookie in the frontend response too
        // (The backend also sets it, but since this is a proxy, we want to ensure it reflects to the client)
        nextResponse.cookies.set("bharosa_session", data.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 86400 * 7 // 7 days
        });


        return nextResponse;
    } catch (error) {
        return NextResponse.json({ error: "Internal error" }, { status: 500 });
    }
}
