import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const { email, otp, password } = await request.json();

    if (!email || !otp || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Find the latest valid OTP
    const verification = await prisma.verification.findFirst({
      where: {
        identifier: email,
        value: otp,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!verification) {
      return NextResponse.json({ error: "Invalid or expired verification code" }, { status: 400 });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update User Password
    await prisma.user.update({
      where: { email },
      data: { password: hashedPassword },
    });

    // Delete all verification records for this email
    await prisma.verification.deleteMany({
      where: { identifier: email },
    });

    return NextResponse.json({ success: true, message: "Password reset successful" });
  } catch (error) {
    console.error("Password Reset Error:", error);
    return NextResponse.json({ error: "Failed to reset password" }, { status: 500 });
  }
}
