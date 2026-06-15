import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { transporter, SENDER_EMAIL } from "@/lib/nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { portfolioId, name, email, budget, timeline, message } = body;

    if (!portfolioId || !name || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Find portfolio AND the user who owns it
    const portfolio = await prisma.portfolio.findUnique({
      where: { id: portfolioId },
      include: { user: true }
    });

    if (!portfolio || !portfolio.user) {
      return NextResponse.json({ error: "Portfolio owner not found" }, { status: 404 });
    }

    // Save lead to database
    const lead = await prisma.lead.create({
      data: { portfolioId, name, email, budget, timeline, message },
    });

    // Send email to the designer
    await transporter.sendMail({
      from: SENDER_EMAIL,
      to: portfolio.user.email,
      subject: `New Inquiry for ${portfolio.studioName} from ${name}`,
      html: `
        <div style="font-family: sans-serif; color: #333;">
          <h2>New Space Inquiry</h2>
          <p>You have received a new lead through your MintSpace portfolio.</p>
          <hr />
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Budget:</strong> ${budget || "Not specified"}</p>
          <p><strong>Timeline:</strong> ${timeline || "Not specified"}</p>
          <p><strong>Message:</strong></p>
          <p style="background: #f9f9f9; padding: 15px; border-radius: 5px;">${message || "No message provided"}</p>
          <hr />
          <p style="font-size: 12px; color: #999;">This inquiry was sent via MintSpace.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, lead });
  } catch (error: any) {
    console.error("Leads API Error:", error);
    return NextResponse.json({ error: "Failed to process inquiry" }, { status: 500 });
  }
}