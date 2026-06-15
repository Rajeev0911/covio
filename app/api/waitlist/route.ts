import { NextRequest, NextResponse } from "next/server";
import { transporter, SENDER_EMAIL } from "@/lib/nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Send email notification to you
    await transporter.sendMail({
      from: SENDER_EMAIL,
      to: "hello@avelunestudio.com",
      subject: `✨ New Waitlist Joiner: ${email}`,
      html: `
        <div style="font-family: sans-serif; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 40px; border-radius: 20px;">
          <h2 style="font-size: 24px; font-weight: bold; margin-bottom: 20px;">New Waitlist Submission</h2>
          <p style="font-size: 16px; line-height: 1.6;">Someone is interested in <strong>MintSpace Pro</strong>!</p>
          <div style="background: #f9f9f9; padding: 20px; border-radius: 12px; margin: 30px 0;">
            <p style="margin: 0; font-size: 14px; color: #666; text-transform: uppercase; letter-spacing: 1px;">Email Address</p>
            <p style="margin: 5px 0 0; font-size: 18px; font-weight: bold;">${email}</p>
          </div>
          <p style="font-size: 12px; color: #aaa; margin-top: 40px; border-top: 1px solid #eee; pt: 20px;">
            Sent via MintSpace Waitlist System
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Waitlist API Error:", error);
    return NextResponse.json({ error: "Failed to join waitlist" }, { status: 500 });
  }
}
