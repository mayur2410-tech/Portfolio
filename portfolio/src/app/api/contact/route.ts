// app/api/contact/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();
    // Implement actual email sending logic (e.g., using Nodemailer or a service like SendGrid)
    // For now, simulate success
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return NextResponse.json({ message: "Message sent successfully!" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}