import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const token = request.cookies.get("bharosa_session")?.value;

    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const backendUrl = process.env.BACKEND_API_URL || "http://bharosa-backend:8080/api/data";
    const baseUrl = backendUrl.replace("/api/data", "");
    const messagesUrl = `${baseUrl}/api/messages`;

    try {
        const response = await fetch(messagesUrl, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            return NextResponse.json({ error: "Backend error" }, { status: response.status });
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: "Internal error" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    const token = request.cookies.get("bharosa_session")?.value;
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const backendUrl = process.env.BACKEND_API_URL || "http://bharosa-backend:8080/api/data";
    const baseUrl = backendUrl.replace("/api/data", "");
    const messagesUrl = `${baseUrl}/api/messages?id=${id}`;

    try {
        const response = await fetch(messagesUrl, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            return NextResponse.json({ error: "Backend error" }, { status: response.status });
        }

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        return NextResponse.json({ error: "Internal error" }, { status: 500 });
    }
}
