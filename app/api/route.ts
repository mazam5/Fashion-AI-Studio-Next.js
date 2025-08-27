import type { ApiRequestBody, ApiResponse } from "@/lib/types";
import { NextResponse, type NextRequest } from "next/server";

// * GET API for testing
export async function GET() {
  // API Response for GET Request
  return NextResponse.json({
    message: "Hello World from the Next.js API Route",
  });
}

// * POST API for styles prompt with image
export async function POST(request: NextRequest) {
  let body: ApiRequestBody;

  try {
    body = await request.json();
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }

  const { imageDataUrl, prompt, style } = body;

  // Simulate backend delay
  await new Promise((res) => setTimeout(res, 1200));

  // Simulate overload
  if (Math.random() < 0.2) {
    return NextResponse.json({ message: "Model overloaded" }, { status: 500 });
  }

  // Build API response (returning image as base64 Data URL directly)
  const apiResponse: ApiResponse = {
    id: crypto.randomUUID(),
    imageUrl: imageDataUrl, // return as-is
    prompt,
    style,
    createdAt: new Date().toISOString(),
  };

  return NextResponse.json(apiResponse);
}
