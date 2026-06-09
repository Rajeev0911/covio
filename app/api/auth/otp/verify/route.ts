import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { signToken, setSessionCookie } from "@/lib/auth-jwt";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const { email, otp, name, phoneNumber, password } = await request.json();

    if (!email || !otp || !name || !phoneNumber || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Find the latest valid verification record
    const verification = await prisma.verification.findFirst({
      where: {
        identifier: email,
        value: otp,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!verification) {
      return NextResponse.json({ error: "Invalid or expired OTP" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create User
    const user = await prisma.user.create({
      data: {
        email,
        name,
        phoneNumber,
        password: hashedPassword,
        emailVerified: true,
      },
    });

    // Cleanup: Delete used verification record
    await prisma.verification.delete({
      where: { id: verification.id },
    });

    // Create JWT and Set Cookie
    const token = await signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    await setSessionCookie(token);

    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error("OTP Verify Error:", error);
    return NextResponse.json({ error: "Failed to verify OTP" }, { status: 500 });
  }
}
