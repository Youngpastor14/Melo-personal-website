import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  inquiryType?: string;
  timeline?: string;
  message?: string;
};

type StoredInquiry = {
  id: string;
  name: string;
  email: string;
  inquiryType: string;
  timeline: string;
  message: string;
  createdAt: string;
};

const recentInquiries: StoredInquiry[] = [];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const inquiryType = body.inquiryType?.trim() || "General Conversation";
    const timeline = body.timeline?.trim() || "Flexible / Exploratory";
    const message = body.message?.trim() || "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please complete your name, email address, and message." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const inquiry: StoredInquiry = {
      id: `inq_${Date.now().toString(36)}`,
      name,
      email,
      inquiryType,
      timeline,
      message,
      createdAt: new Date().toISOString(),
    };

    recentInquiries.unshift(inquiry);
    if (recentInquiries.length > 50) {
      recentInquiries.length = 50;
    }

    let forwarded = false;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });
      forwarded = webhookRes.ok;
    }

    return NextResponse.json({
      ok: true,
      id: inquiry.id,
      forwarded,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your inquiry right now. Please use the direct email link." },
      { status: 500 }
    );
  }
}
