import { getRooms } from "@/actions/rooms";
import { PropertyClient } from "@/components/dashboard/PropertyClient";

export default async function PropertyPage() {
  const rooms = await getRooms();

  return (
    <PropertyClient
      rooms={rooms.map(r => ({
        ...r,
        tenants: r.tenants.map(t => ({
          ...t,
          moveInDate: t.moveInDate ?? null,
          moveOutDate: t.moveOutDate ?? null,
        })),
      }))}
    />
  );
}
