import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      kind?: "tool" | "job";
      title?: string;
      urlOrCompany?: string;
      email?: string;
    };

    if (!body.title?.trim() || !body.email?.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid title and contact email." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      listingId: `VTX-${Math.floor(10000 + Math.random() * 90000)}`,
      message: "Submitted for editorial verification. Featured listings go live within 12 hours.",
    });
  } catch {
    return NextResponse.json({ error: "Submission failed." }, { status: 500 });
  }
}
