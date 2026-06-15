"use server";

import { prisma } from "@/lib/prisma";
import { getSession as getAuthSession } from "@/lib/auth-jwt";
import { revalidatePath } from "next/cache";

async function getSession() {
  const session = await getAuthSession();
  if (!session) throw new Error("Unauthorized");
  return session as { userId: string; email: string; name: string };
}

async function getPortfolioId(userId: string) {
  const portfolio = await prisma.portfolio.findUnique({ where: { userId }, select: { id: true } });
  if (!portfolio) throw new Error("Create a profile first");
  return portfolio.id;
}

// --- Room Actions ---
export async function getRooms() {
  const session = await getSession();
  const portfolioId = await getPortfolioId(session.userId);
  return prisma.room.findMany({
    where: { portfolioId },
    include: { tenants: { orderBy: { createdAt: "asc" } } },
    orderBy: { roomNumber: "asc" },
  });
}

export async function createRoom(data: { roomNumber: string; roomType: string; capacity: number }) {
  const session = await getSession();
  const portfolioId = await getPortfolioId(session.userId);
  await prisma.room.create({ data: { portfolioId, ...data } });
  revalidatePath("/dashboard/property");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateRoom(id: string, data: { roomNumber?: string; roomType?: string; capacity?: number }) {
  const session = await getSession();
  await prisma.room.updateMany({
    where: { id, portfolio: { userId: session.userId } },
    data,
  });
  revalidatePath("/dashboard/property");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteRoom(id: string) {
  const session = await getSession();
  await prisma.room.deleteMany({ where: { id, portfolio: { userId: session.userId } } });
  revalidatePath("/dashboard/property");
  revalidatePath("/dashboard");
  return { success: true };
}

// --- Tenant Actions ---
export async function createTenant(data: {
  roomId: string;
  name: string;
  phone?: string;
  moveInDate?: string;
  moveOutDate?: string;
  status: string;
  rentPaid?: boolean;
}) {
  const session = await getSession();
  // verify room belongs to user
  const room = await prisma.room.findFirst({
    where: { id: data.roomId, portfolio: { userId: session.userId } },
  });
  if (!room) throw new Error("Room not found");

  await prisma.tenant.create({
    data: {
      roomId: data.roomId,
      name: data.name,
      phone: data.phone || null,
      moveInDate: data.moveInDate ? new Date(data.moveInDate) : null,
      moveOutDate: data.moveOutDate ? new Date(data.moveOutDate) : null,
      status: data.status,
      rentPaid: data.rentPaid ?? false,
    },
  });
  revalidatePath("/dashboard/property");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateTenant(
  id: string,
  data: { name?: string; phone?: string; moveInDate?: string; moveOutDate?: string; status?: string; rentPaid?: boolean }
) {
  const session = await getSession();
  await prisma.tenant.updateMany({
    where: { id, room: { portfolio: { userId: session.userId } } },
    data: {
      ...data,
      moveInDate: data.moveInDate ? new Date(data.moveInDate) : undefined,
      moveOutDate: data.moveOutDate ? new Date(data.moveOutDate) : undefined,
      rentPaid: data.rentPaid,
    },
  });
  revalidatePath("/dashboard/property");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteTenant(id: string) {
  const session = await getSession();
  await prisma.tenant.deleteMany({
    where: { id, room: { portfolio: { userId: session.userId } } },
  });
  revalidatePath("/dashboard/property");
  revalidatePath("/dashboard");
  return { success: true };
}

// --- Occupancy Stats (for dashboard home) ---
export async function getOccupancyStats() {
  const session = await getSession();
  const portfolio = await prisma.portfolio.findUnique({
    where: { userId: session.userId },
    include: {
      rooms: {
        include: { tenants: true },
      },
    },
  });

  if (!portfolio) return null;

  let totalBeds = 0;
  let occupiedBeds = 0;
  const upcomingVacancies: { name: string; roomNumber: string; moveOutDate: Date }[] = [];
  const activeTenants: { 
    id: string; 
    name: string; 
    phone: string | null; 
    roomNumber: string; 
    roomType: string;
    moveInDate: Date | null; 
    moveOutDate: Date | null;
    status: string;
    rentPaid: boolean;
  }[] = [];

  for (const room of portfolio.rooms) {
    totalBeds += room.capacity;
    for (const tenant of room.tenants) {
      if (tenant.status === "Occupied" || tenant.status === "Vacating Soon") {
        occupiedBeds++;
        activeTenants.push({
          id: tenant.id,
          name: tenant.name,
          phone: tenant.phone,
          roomNumber: room.roomNumber,
          roomType: room.roomType,
          moveInDate: tenant.moveInDate,
          moveOutDate: tenant.moveOutDate,
          status: tenant.status,
          rentPaid: tenant.rentPaid,
        });
      }
      if (tenant.status === "Vacating Soon" && tenant.moveOutDate) {
        upcomingVacancies.push({
          name: tenant.name,
          roomNumber: room.roomNumber,
          moveOutDate: tenant.moveOutDate,
        });
      }
    }
  }

  const vacantBeds = totalBeds - occupiedBeds;
  const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;

  // Sort by soonest move-out
  upcomingVacancies.sort((a, b) => a.moveOutDate.getTime() - b.moveOutDate.getTime());

  return {
    totalBeds,
    occupiedBeds,
    vacantBeds,
    occupancyRate,
    upcomingVacancies: upcomingVacancies.slice(0, 5),
    totalRooms: portfolio.rooms.length,
    activeTenants,
  };
}
