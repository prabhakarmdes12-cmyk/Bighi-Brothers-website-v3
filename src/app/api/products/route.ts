import { NextResponse } from "next/server";
import { products as fallbackProducts } from "@/lib/products";

export async function GET() {
  try {
    const apiKey = process.env.CHITI_API_KEY;
    const apiBase = process.env.NEXT_PUBLIC_API_BASE || "https://chiti-console.vercel.app/api";

    if (!apiKey) {
      console.warn("CHITI_API_KEY is not set. Using local fallback products.");
      return NextResponse.json(fallbackProducts);
    }

    const response = await fetch(`${apiBase}/products`, {
      headers: {
        "x-api-key": apiKey,
      },
      next: { revalidate: 60 } // Cache for 60 seconds
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Products API Error:", error);
    // Fallback to local products if API fails
    return NextResponse.json(fallbackProducts);
  }
}
