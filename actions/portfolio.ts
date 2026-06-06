"use server";

import { prisma } from "@/lib/prisma";
import { getSession as getAuthSession } from "@/lib/auth-jwt";
import { revalidatePath } from "next/cache";

async function getSession() {
  const session = await getAuthSession();
  if (!session) throw new Error("Unauthorized");
  return session as { userId: string; email: string; name: string };
}

export async function getPortfolio() {
  const session = await getSession();
  return prisma.portfolio.findUnique({
    where: { userId: session.userId },
    include: { projects: { orderBy: { createdAt: "desc" } } },
  });
}

export async function upsertPortfolio(data: {
  studioName: string;
  bio?: string;
  instagram?: string;
  linkedin?: string;
  whatsapp?: string;
}) {
  const session = await getSession();
  const slug = data.studioName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const existing = await prisma.portfolio.findUnique({
    where: { userId: session.userId },
  });

  if (existing) {
    await prisma.portfolio.update({
      where: { userId: session.userId },
      data: { ...data },
    });
  } else {
    // ensure slug is unique
    let finalSlug = slug;
    let count = 0;
    while (await prisma.portfolio.findUnique({ where: { slug: finalSlug } })) {
      finalSlug = `${slug}-${++count}`;
    }
    await prisma.portfolio.create({
      data: { userId: session.userId, slug: finalSlug, ...data },
    });
  }

  revalidatePath("/dashboard/profile");
  return { success: true };
}

export async function createProject(data: {
  title: string;
  location?: string;
  area?: string;
  year?: string;
  services?: string;
  overview?: string;
  goals?: string;
  challenges?: string;
  concept?: string;
  budgetRange?: string;
  beforeImage?: string;
  afterImage?: string;
}) {
  const session = await getSession();
  const portfolio = await prisma.portfolio.findUnique({
    where: { userId: session.userId },
    include: { _count: { select: { projects: true } } },
  });
  if (!portfolio) throw new Error("Create a portfolio profile first");
  if (portfolio._count.projects >= 3) throw new Error("Free plan limited to 3 projects");

  await prisma.project.create({ data: { portfolioId: portfolio.id, ...data } });
  revalidatePath("/dashboard/projects");
  return { success: true };
}

export async function updateProject(
  id: string,
  data: {
    title?: string;
    location?: string;
    area?: string;
    year?: string;
    services?: string;
    overview?: string;
    goals?: string;
    challenges?: string;
    concept?: string;
    budgetRange?: string;
    beforeImage?: string;
    afterImage?: string;
  }
) {
  const session = await getSession();
  const project = await prisma.project.findFirst({
    where: { id, portfolio: { userId: session.userId } },
  });
  if (!project) throw new Error("Not found");

  await prisma.project.update({ where: { id }, data });
  revalidatePath("/dashboard/projects");
  return { success: true };
}

export async function deleteProject(id: string) {
  const session = await getSession();
  const project = await prisma.project.findFirst({
    where: { id, portfolio: { userId: session.userId } },
  });
  if (!project) throw new Error("Not found");

  await prisma.project.delete({ where: { id } });
  revalidatePath("/dashboard/projects");
  return { success: true };
}

export async function getLeads() {
  const session = await getSession();
  const portfolio = await prisma.portfolio.findUnique({
    where: { userId: session.userId },
    include: { leads: { orderBy: { createdAt: "desc" } } },
  });
  return portfolio?.leads ?? [];
}

export async function checkSlugAvailability(slug: string) {
  const session = await getSession();
  
  // Clean slug
  const cleanSlug = slug
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
    
  if (!cleanSlug) return { available: false, cleanSlug: "" };

  const existing = await prisma.portfolio.findUnique({
    where: { slug: cleanSlug },
    select: { userId: true }
  });

  return {
    available: !existing || existing.userId === session.userId,
    cleanSlug
  };
}

export async function updateUserSettings(data: { name: string; slug: string }) {
  const session = await getSession();
  
  const cleanSlug = data.slug
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  if (!cleanSlug) throw new Error("Slug cannot be empty");

  // Check availability one last time
  const existing = await prisma.portfolio.findUnique({
    where: { slug: cleanSlug },
    select: { userId: true }
  });

  if (existing && existing.userId !== session.userId) {
    throw new Error("This public URL is already taken");
  }

  // Update user name
  await prisma.user.update({
    where: { id: session.userId },
    data: { name: data.name }
  });

  // Update portfolio slug
  await prisma.portfolio.update({
    where: { userId: session.userId },
    data: { slug: cleanSlug }
  });

  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard");
  return { success: true };
}