import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { portfolioId, name, email, budget, timeline, message } = body;

  if (!portfolioId || !name || !email) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const portfolio = await prisma.portfolio.findUnique({ where: { id: portfolioId } });
  if (!portfolio) return NextResponse.json({ error: "Portfolio not found" }, { status: 404 });

  const lead = await prisma.lead.create({
    data: { portfolioId, name, email, budget, timeline, message },
  });

  return NextResponse.json({ success: true, lead });
}