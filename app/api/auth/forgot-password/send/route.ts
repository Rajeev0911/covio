import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { transporter, SENDER_EMAIL } from "@/lib/nodemailer";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({
        error: "No account found with this email address."
      }, { status: 404 });
    }

    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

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
      subject: "Reset your MintSpace password",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #1a1817; text-align: center;">Password Reset</h2>
          <p>You requested to reset your password. Use the following code to proceed:</p>
          <div style="text-align: center; margin: 30px 0;">
            <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; background: #f9f9f9; padding: 10px 20px; border-radius: 5px; border: 1px dashed #ccc;">
              ${otp}
            </span>
          </div>
          <p>Alternatively, you can go directly to the reset page: 
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/reset-password?email=${encodeURIComponent(email)}" style="color: #A79277; font-weight: bold;">
              Reset Password
            </a>
          </p>
          <p style="font-size: 12px; color: #999; margin-top: 40px;">If you didn't request this, you can safely ignore this email.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Forgot Password Send Error:", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
