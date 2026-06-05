import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { transporter, SENDER_EMAIL } from "@/lib/nodemailer";

export async function POST(request: Request) {
  try {
    const { email, isRegistering } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user && !isRegistering) {
      return NextResponse.json({ 
        error: "No account found with this email. Please register first." 
      }, { status: 404 });
    }

    if (user && isRegistering) {
      return NextResponse.json({ 
        error: "An account already exists with this email. Please sign in instead." 
      }, { status: 400 });
    }

    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Store OTP in Verification model
    await prisma.verification.create({
      data: {
        identifier: email,
        value: otp,
        expiresAt,
      },
    });

    // Send Email
    await transporter.sendMail({
      from: SENDER_EMAIL,
      to: email,
      subject: "Your Login OTP",
      html: `<p>Your OTP is: <strong>${otp}</strong></p><p>This code expires in 10 minutes.</p>`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("OTP Send Error:", error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
