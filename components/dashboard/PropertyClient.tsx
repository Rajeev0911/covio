"use client";

import { useState } from "react";
import {
  createRoom, updateRoom, deleteRoom,
  createTenant, updateTenant, deleteTenant,
} from "@/actions/rooms";

const ROOM_TYPES = ["Single Sharing", "Double Sharing", "Triple Sharing", "Quad Sharing", "Custom"];
const TENANT_STATUSES = ["Occupied", "Vacating Soon", "Vacant"];

interface Tenant {
  id: string;
  name: string;
  phone: string | null;
  moveInDate: Date | null;
  moveOutDate: Date | null;
  status: string;
}

interface Room {
  id: string;
  roomNumber: string;
  roomType: string;
  capacity: number;
  tenants: Tenant[];
}

interface PropertyClientProps {
  rooms: Room[];
}

function fmt(date: Date | null) {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function toInput(date: Date | null) {
  if (!date) return "";
  return new Date(date).toISOString().split("T")[0];
}

export function PropertyClient({ rooms: initialRooms }: PropertyClientProps) {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [expandedRoom, setExpandedRoom] = useState<string | null>(null);

  // Add Room form state
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [newRoom, setNewRoom] = useState({ roomNumber: "", roomType: "Double Sharing", capacity: 2 });
  const [savingRoom, setSavingRoom] = useState(false);

  // Add Tenant form state (keyed by roomId)
  const [showAddTenant, setShowAddTenant] = useState<string | null>(null);
  const [newTenant, setNewTenant] = useState({ name: "", phone: "", moveInDate: "", moveOutDate: "", status: "Occupied" });
  const [savingTenant, setSavingTenant] = useState(false);

  // Edit Tenant state
  const [editTenantId, setEditTenantId] = useState<string | null>(null);
  const [editTenant, setEditTenant] = useState({ name: "", phone: "", moveInDate: "", moveOutDate: "", status: "Occupied" });

  const totalBeds = rooms.reduce((s, r) => s + r.capacity, 0);
  const occupiedBeds = rooms.reduce((s, r) => s + r.tenants.filter(t => t.status !== "Vacant").length, 0);
  const vacantBeds = totalBeds - occupiedBeds;

  // --- Room handlers ---
  async function handleAddRoom() {
    if (!newRoom.roomNumber.trim()) return;
    setSavingRoom(true);
    await createRoom(newRoom);
    window.location.reload();
  }

  async function handleDeleteRoom(id: string) {
    if (!confirm("Delete this room and all its tenants?")) return;
    await deleteRoom(id);
    setRooms(r => r.filter(room => room.id !== id));
  }

  // --- Tenant handlers ---
  async function handleAddTenant(roomId: string) {
    if (!newTenant.name.trim()) return;
    setSavingTenant(true);
    await createTenant({ roomId, ...newTenant });
    setSavingTenant(false);
    setShowAddTenant(null);
    setNewTenant({ name: "", phone: "", moveInDate: "", moveOutDate: "", status: "Occupied" });
    window.location.reload();
  }

  async function handleSaveEditTenant(id: string) {
    await updateTenant(id, editTenant);
    setEditTenantId(null);
    window.location.reload();
  }

  async function handleDeleteTenant(id: string) {
    if (!confirm("Remove this tenant?")) return;
    await deleteTenant(id);
    window.location.reload();
  }

  const statusColor = (s: string) =>
    s === "Occupied" ? "bg-emerald-50 text-emerald-700 border-emerald-100"
      : s === "Vacating Soon" ? "bg-amber-50 text-amber-700 border-amber-100"
      : "bg-slate-50 text-slate-400 border-slate-100";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[11px] uppercase tracking-[0.5em] text-slate-400 mb-2 block font-bold">Property</span>
          <h1 className="font-display text-5xl sm:text-7xl font-bold text-slate-800 tracking-tighter leading-none">Rooms</h1>
        </div>
        <button
          onClick={() => setShowAddRoom(v => !v)}
          className="mt-2 bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold px-6 py-3.5 rounded-2xl hover:bg-[#A79277] transition-all"
        >
          + Add Room
        </button>
      </div>

      {/* Summary Bar */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Beds", value: totalBeds },
          { label: "Occupied", value: occupiedBeds, color: "text-emerald-600" },
          { label: "Vacant", value: vacantBeds, color: "text-slate-400" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm text-center">
            <div className={`font-display text-4xl sm:text-5xl font-bold mb-1 ${color ?? "text-slate-800"}`}>{value}</div>
            <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">{label}</p>
          </div>
        ))}
      </div>

      {/* Add Room Form */}
      {showAddRoom && (
        <div className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm space-y-5">
          <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold">New Room</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Room Number</label>
              <input
                value={newRoom.roomNumber}
                onChange={e => setNewRoom(r => ({ ...r, roomNumber: e.target.value }))}
                placeholder="e.g. 101"
                className="bg-slate-50 p-3.5 rounded-2xl text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Room Type</label>
              <select
                value={newRoom.roomType}
                onChange={e => {
                  const type = e.target.value;
                  const cap = type === "Single Sharing" ? 1 : type === "Double Sharing" ? 2 : type === "Triple Sharing" ? 3 : type === "Quad Sharing" ? 4 : newRoom.capacity;
                  setNewRoom(r => ({ ...r, roomType: type, capacity: cap }));
                }}
                className="bg-slate-50 p-3.5 rounded-2xl text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-200"
              >
                {ROOM_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Capacity (Beds)</label>
              <input
                type="number"
                min={1}
                max={10}
                value={newRoom.capacity}
                onChange={e => setNewRoom(r => ({ ...r, capacity: parseInt(e.target.value) || 1 }))}
                className="bg-slate-50 p-3.5 rounded-2xl text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-slate-200"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleAddRoom}
              disabled={savingRoom}
              className="bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold px-8 py-3.5 rounded-2xl hover:bg-[#A79277] transition-all disabled:opacity-50"
            >
              {savingRoom ? "Saving…" : "Save Room"}
            </button>
            <button onClick={() => setShowAddRoom(false)} className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-slate-800 px-4 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Room List */}
      {rooms.length === 0 ? (
        <div className="bg-slate-50 rounded-[2rem] p-16 text-center border border-slate-100">
          <p className="font-display text-2xl font-bold text-slate-700 mb-2">No rooms yet</p>
          <p className="text-sm text-slate-400">Click "+ Add Room" to get started.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {rooms.map(room => {
            const isOpen = expandedRoom === room.id;
            const occupied = room.tenants.filter(t => t.status !== "Vacant").length;
            return (
              <div key={room.id} className="bg-white border border-slate-100 rounded-[2rem] shadow-sm overflow-hidden">
                {/* Room Header Row — using div to avoid nested <button> hydration error */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setExpandedRoom(isOpen ? null : room.id)}
                  onKeyDown={e => e.key === "Enter" && setExpandedRoom(isOpen ? null : room.id)}
                  className="w-full flex items-center justify-between px-8 py-6 hover:bg-slate-50/50 transition-colors text-left cursor-pointer select-none"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                      <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                        {room.roomNumber}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">{room.roomType}</p>
                      <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-0.5">
                        {occupied} / {room.capacity} beds occupied
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="hidden sm:flex gap-2">
                      <div className="w-full bg-slate-100 rounded-full h-1.5 w-24 overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full rounded-full transition-all"
                          style={{ width: `${room.capacity > 0 ? (occupied / room.capacity) * 100 : 0}%` }}
                        />
                      </div>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); handleDeleteRoom(room.id); }}
                      className="p-2 text-slate-300 hover:text-red-400 transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" />
                      </svg>
                    </button>
                    <svg
                      width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                      className={`text-slate-300 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </div>

                {/* Tenant List (expanded) */}
                {isOpen && (
                  <div className="border-t border-slate-100 px-8 py-6 space-y-4">
                    {room.tenants.length === 0 && (
                      <p className="text-sm text-slate-400 font-medium text-center py-4">No tenants in this room.</p>
                    )}

                    {room.tenants.map(tenant => (
                      <div key={tenant.id}>
                        {editTenantId === tenant.id ? (
                          /* Edit Tenant Form */
                          <div className="bg-slate-50 rounded-2xl p-5 space-y-4 border border-slate-100">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Name</label>
                                <input value={editTenant.name} onChange={e => setEditTenant(t => ({ ...t, name: e.target.value }))}
                                  className="bg-white p-3 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-slate-200" />
                              </div>
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Phone</label>
                                <input value={editTenant.phone} onChange={e => setEditTenant(t => ({ ...t, phone: e.target.value }))}
                                  className="bg-white p-3 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-slate-200" />
                              </div>
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Move-in Date</label>
                                <input type="date" value={editTenant.moveInDate} onChange={e => setEditTenant(t => ({ ...t, moveInDate: e.target.value }))}
                                  className="bg-white p-3 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-slate-200" />
                              </div>
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Expected Move-out</label>
                                <input type="date" value={editTenant.moveOutDate} onChange={e => setEditTenant(t => ({ ...t, moveOutDate: e.target.value }))}
                                  className="bg-white p-3 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-slate-200" />
                              </div>
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Status</label>
                                <select value={editTenant.status} onChange={e => setEditTenant(t => ({ ...t, status: e.target.value }))}
                                  className="bg-white p-3 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-slate-200">
                                  {TENANT_STATUSES.map(s => <option key={s}>{s}</option>)}
                                </select>
                              </div>
                            </div>
                            <div className="flex gap-3">
                              <button onClick={() => handleSaveEditTenant(tenant.id)}
                                className="bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold px-6 py-2.5 rounded-xl hover:bg-[#A79277] transition-all">
                                Save
                              </button>
                              <button onClick={() => setEditTenantId(null)}
                                className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-slate-800 px-3 transition-colors">
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* Tenant Card */
                          <div className="flex items-center justify-between bg-slate-50/60 rounded-2xl px-5 py-4 border border-slate-100">
                            <div className="flex items-center gap-4">
                              <div className="w-9 h-9 bg-slate-200 rounded-xl flex items-center justify-center shrink-0">
                                <span className="text-[10px] font-black text-slate-600 uppercase">
                                  {tenant.name.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <p className="font-bold text-slate-800 text-sm">{tenant.name}</p>
                                <div className="flex flex-wrap gap-3 mt-0.5">
                                  {tenant.phone && <span className="text-[10px] text-slate-400 font-medium">{tenant.phone}</span>}
                                  {tenant.moveOutDate && <span className="text-[10px] text-slate-400 font-medium">Vacates {fmt(tenant.moveOutDate)}</span>}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`text-[9px] uppercase tracking-widest font-black px-3 py-1.5 rounded-xl border ${statusColor(tenant.status)}`}>
                                {tenant.status}
                              </span>
                              <button
                                onClick={() => {
                                  setEditTenantId(tenant.id);
                                  setEditTenant({
                                    name: tenant.name,
                                    phone: tenant.phone ?? "",
                                    moveInDate: toInput(tenant.moveInDate),
                                    moveOutDate: toInput(tenant.moveOutDate),
                                    status: tenant.status,
                                  });
                                }}
                                className="p-2 text-slate-300 hover:text-slate-700 transition-colors"
                              >
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                </svg>
                              </button>
                              <button onClick={() => handleDeleteTenant(tenant.id)}
                                className="p-2 text-slate-300 hover:text-red-400 transition-colors">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                  <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Add Tenant button / form */}
                    {showAddTenant === room.id ? (
                      <div className="bg-slate-50 rounded-2xl p-5 space-y-4 border border-dashed border-slate-200 mt-3">
                        <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">Add Tenant</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Name *</label>
                            <input value={newTenant.name} onChange={e => setNewTenant(t => ({ ...t, name: e.target.value }))}
                              placeholder="Rahul Sharma"
                              className="bg-white p-3 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-slate-200" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Phone (optional)</label>
                            <input value={newTenant.phone} onChange={e => setNewTenant(t => ({ ...t, phone: e.target.value }))}
                              placeholder="9876543210"
                              className="bg-white p-3 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-slate-200" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Move-in Date</label>
                            <input type="date" value={newTenant.moveInDate} onChange={e => setNewTenant(t => ({ ...t, moveInDate: e.target.value }))}
                              className="bg-white p-3 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-slate-200" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Expected Move-out</label>
                            <input type="date" value={newTenant.moveOutDate} onChange={e => setNewTenant(t => ({ ...t, moveOutDate: e.target.value }))}
                              className="bg-white p-3 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-slate-200" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Status</label>
                            <select value={newTenant.status} onChange={e => setNewTenant(t => ({ ...t, status: e.target.value }))}
                              className="bg-white p-3 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-slate-200">
                              {TENANT_STATUSES.map(s => <option key={s}>{s}</option>)}
                            </select>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button onClick={() => handleAddTenant(room.id)} disabled={savingTenant}
                            className="bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold px-6 py-2.5 rounded-xl hover:bg-[#A79277] transition-all disabled:opacity-50">
                            {savingTenant ? "Saving…" : "Add Tenant"}
                          </button>
                          <button onClick={() => setShowAddTenant(null)}
                            className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-slate-800 px-3 transition-colors">
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowAddTenant(room.id)}
                        className="w-full mt-2 border border-dashed border-slate-200 rounded-2xl py-3 text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-slate-700 hover:border-slate-300 transition-all"
                      >
                        + Add Tenant
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
