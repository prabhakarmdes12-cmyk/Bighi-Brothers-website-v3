import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const apiKey = process.env.CHITI_API_KEY;
    const apiBase = process.env.NEXT_PUBLIC_API_BASE || "https://chiti-console.vercel.app/api";

    if (!apiKey) {
      console.warn("CHITI_API_KEY is not set. Simulating order success for local development.");
      return NextResponse.json({ success: true, simulated: true, data: body });
    }

    const response = await fetch(`${apiBase}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Chiti Console API Error:", errorText);
      throw new Error(`Failed to create order: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Order API Error:", error);
    return NextResponse.json(
      { error: "Failed to process order" },
      { status: 500 }
    );
  }
}
