import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    const token = request.cookies.get("bharosa_session")?.value;

    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const formData = await request.formData();
        const searchParams = request.nextUrl.searchParams;
        const category = searchParams.get("category") || "";

        const backendUrl = process.env.BACKEND_API_URL || "http://bharosa-backend:8080/api/data";
        const baseUrl = backendUrl.replace("/api/data", "");
        const uploadUrl = `${baseUrl}/api/upload${category ? `?category=${category}` : ""}`;

        const response = await fetch(uploadUrl, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
            body: formData,
        });

        if (!response.ok) {
            const errorText = await response.text();
            return NextResponse.json(
                { error: `Upload failed: ${errorText}` },
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error: any) {
        console.error("Upload proxy error:", error);
        return NextResponse.json(
            { error: error.message || "Upload failed" },
            { status: 500 }
        );
    }
}
