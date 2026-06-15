"use client";

import { useState } from "react";
import {
  createRoom, updateRoom, deleteRoom,
  createTenant, updateTenant, deleteTenant,
} from "@/actions/rooms";
import { 
  Bed, 
  Plus, 
  Trash2, 
  Edit, 
  ChevronDown, 
  ChevronUp, 
  Users, 
  Phone, 
  Calendar, 
  X,
  Sparkles
} from "lucide-react";

const ROOM_TYPES = ["Single Sharing", "Double Sharing", "Triple Sharing", "Quad Sharing", "Custom"];
const TENANT_STATUSES = ["Occupied", "Vacating Soon", "Vacant"];

interface Tenant {
  id: string;
  name: string;
  phone: string | null;
  moveInDate: Date | null;
  moveOutDate: Date | null;
  status: string;
  rentPaid: boolean;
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
  const [newTenant, setNewTenant] = useState({ name: "", phone: "", moveInDate: "", moveOutDate: "", status: "Occupied", rentPaid: false });
  const [savingTenant, setSavingTenant] = useState(false);

  // Edit Tenant state
  const [editTenantId, setEditTenantId] = useState<string | null>(null);
  const [editTenant, setEditTenant] = useState({ name: "", phone: "", moveInDate: "", moveOutDate: "", status: "Occupied", rentPaid: false });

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
    setNewTenant({ name: "", phone: "", moveInDate: "", moveOutDate: "", status: "Occupied", rentPaid: false });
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
      : "bg-neutral-50 text-neutral-400 border-neutral-100";

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-100 pb-5">
        <div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-400 mb-2 block font-black">Operations</span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-neutral-900 tracking-tight">Rooms & Beds</h1>
          <p className="text-xs text-neutral-400 mt-1.5 font-medium">Manage occupancy rates, rooms, and active tenants.</p>
        </div>
        <button
          onClick={() => setShowAddRoom(v => !v)}
          className="inline-flex items-center gap-2 bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-6 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all shadow-md"
        >
          <Plus className="w-4 h-4" /> Add Room
        </button>
      </div>

      {/* Summary Bar */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Beds", value: totalBeds, accent: "text-neutral-900 bg-neutral-50" },
          { label: "Occupied", value: occupiedBeds, accent: "text-emerald-700 bg-emerald-55/30 border-emerald-100/50" },
          { label: "Vacant", value: vacantBeds, accent: "text-[#A79277] bg-amber-55/30 border-amber-100/50" },
        ].map(({ label, value, accent }) => (
          <div key={label} className="bg-white border border-neutral-200/40 rounded-2xl p-5 shadow-sm text-center">
            <div className={`font-display text-3xl sm:text-4xl font-extrabold mb-1 ${accent.split(" ")[0]}`}>{value}</div>
            <p className="text-[9px] uppercase tracking-widest font-black text-neutral-400">{label}</p>
          </div>
        ))}
      </div>

      {/* Add Room Form */}
      {showAddRoom && (
        <div className="bg-white border border-neutral-200/60 rounded-[2rem] p-8 shadow-md space-y-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#A79277] font-black">Create a New Room</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] uppercase tracking-widest text-neutral-400 font-black">Room Number</label>
              <input
                value={newRoom.roomNumber}
                onChange={e => setNewRoom(r => ({ ...r, roomNumber: e.target.value }))}
                placeholder="e.g. 101"
                className="bg-neutral-50 p-3.5 rounded-xl text-sm font-bold text-neutral-800 border border-neutral-200/50 outline-none focus:border-[#A79277] focus:ring-2 focus:ring-amber-150/20"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] uppercase tracking-widest text-neutral-400 font-black">Room Type</label>
              <select
                value={newRoom.roomType}
                onChange={e => {
                  const type = e.target.value;
                  const cap = type === "Single Sharing" ? 1 : type === "Double Sharing" ? 2 : type === "Triple Sharing" ? 3 : type === "Quad Sharing" ? 4 : newRoom.capacity;
                  setNewRoom(r => ({ ...r, roomType: type, capacity: cap }));
                }}
                className="bg-neutral-50 p-3.5 rounded-xl text-sm font-bold text-neutral-800 border border-neutral-200/50 outline-none focus:border-[#A79277]"
              >
                {ROOM_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] uppercase tracking-widest text-neutral-400 font-black">Capacity (Beds)</label>
              <input
                type="number"
                min={1}
                max={10}
                value={newRoom.capacity}
                onChange={e => setNewRoom(r => ({ ...r, capacity: parseInt(e.target.value) || 1 }))}
                className="bg-neutral-50 p-3.5 rounded-xl text-sm font-bold text-neutral-800 border border-neutral-200/50 outline-none focus:border-[#A79277] focus:ring-2 focus:ring-amber-150/20"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleAddRoom}
              disabled={savingRoom}
              className="bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-8 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all disabled:opacity-50"
            >
              {savingRoom ? "Saving…" : "Save Room"}
            </button>
            <button onClick={() => setShowAddRoom(false)} className="text-[10px] uppercase tracking-widest font-black text-neutral-400 hover:text-neutral-800 px-4 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Room List */}
      {rooms.length === 0 ? (
        <div className="bg-neutral-50 rounded-[2rem] p-16 text-center border-2 border-dashed border-neutral-200/60">
          <p className="font-display text-2xl font-bold text-neutral-700 mb-2">No rooms registered</p>
          <p className="text-sm text-neutral-400 font-medium">Click "+ Add Room" to register your PG/Flat configuration.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {rooms.map(room => {
            const isOpen = expandedRoom === room.id;
            const occupied = room.tenants.filter(t => t.status !== "Vacant").length;
            return (
              <div key={room.id} className="bg-white border border-neutral-200/40 rounded-[1.75rem] shadow-sm overflow-hidden transition-all hover:border-neutral-300/60">
                {/* Room Header Row */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setExpandedRoom(isOpen ? null : room.id)}
                  onKeyDown={e => e.key === "Enter" && setExpandedRoom(isOpen ? null : room.id)}
                  className="w-full flex items-center justify-between px-6 py-5 hover:bg-neutral-50/40 transition-colors text-left cursor-pointer select-none"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center shrink-0 border border-neutral-200/30">
                      <span className="text-[10px] font-black text-neutral-600 uppercase tracking-wider">
                        {room.roomNumber}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-neutral-800 text-sm leading-none">{room.roomType}</p>
                      <p className="text-[9px] uppercase tracking-widest text-neutral-400 font-black mt-1.5 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-neutral-400" />
                        {occupied} / {room.capacity} beds occupied
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="hidden sm:flex gap-2">
                      <div className="w-24 bg-neutral-100 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-[#A79277] h-full rounded-full transition-all"
                          style={{ width: `${room.capacity > 0 ? (occupied / room.capacity) * 100 : 0}%` }}
                        />
                      </div>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); handleDeleteRoom(room.id); }}
                      className="p-2 text-neutral-300 hover:text-rose-600 transition-colors"
                      title="Delete Room"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
                  </div>
                </div>

                {/* Tenant List (expanded) */}
                {isOpen && (
                  <div className="border-t border-neutral-100 bg-neutral-50/20 px-6 py-5 space-y-4">
                    {room.tenants.length === 0 && (
                      <p className="text-xs text-neutral-400 font-medium text-center py-4">No registered tenants in this room.</p>
                    )}

                    {room.tenants.map(tenant => (
                      <div key={tenant.id}>
                        {editTenantId === tenant.id ? (
                          /* Edit Tenant Form */
                          <div className="bg-slate-50 rounded-2xl p-5 space-y-4 border border-slate-200">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] uppercase tracking-widest font-black text-slate-400">Name</label>
                                <input value={editTenant.name} onChange={e => setEditTenant(t => ({ ...t, name: e.target.value }))}
                                  className="bg-white p-3 rounded-lg text-sm font-bold border border-slate-250 outline-none focus:border-slate-400" />
                              </div>
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] uppercase tracking-widest font-black text-slate-400">Phone</label>
                                <input value={editTenant.phone} onChange={e => setEditTenant(t => ({ ...t, phone: e.target.value }))}
                                  className="bg-white p-3 rounded-lg text-sm font-bold border border-slate-250 outline-none focus:border-slate-400" />
                              </div>
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] uppercase tracking-widest font-black text-slate-400">Move-in Date</label>
                                <input type="date" value={editTenant.moveInDate} onChange={e => setEditTenant(t => ({ ...t, moveInDate: e.target.value }))}
                                  className="bg-white p-3 rounded-lg text-sm font-bold border border-slate-250 outline-none focus:border-slate-400" />
                              </div>
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] uppercase tracking-widest font-black text-slate-400">Expected Move-out</label>
                                <input type="date" value={editTenant.moveOutDate} onChange={e => setEditTenant(t => ({ ...t, moveOutDate: e.target.value }))}
                                  className="bg-white p-3 rounded-lg text-sm font-bold border border-slate-250 outline-none focus:border-slate-400" />
                              </div>
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] uppercase tracking-widest font-black text-slate-400">Status</label>
                                <select value={editTenant.status} onChange={e => setEditTenant(t => ({ ...t, status: e.target.value }))}
                                  className="bg-white p-3 rounded-lg text-sm font-bold border border-slate-250 outline-none focus:border-slate-400">
                                  {TENANT_STATUSES.map(s => <option key={s}>{s}</option>)}
                                </select>
                              </div>
                              <div className="flex items-center gap-2 pt-4">
                                <input 
                                  type="checkbox" 
                                  id={`edit-rent-${tenant.id}`}
                                  checked={editTenant.rentPaid} 
                                  onChange={e => setEditTenant(t => ({ ...t, rentPaid: e.target.checked }))}
                                  className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                />
                                <label htmlFor={`edit-rent-${tenant.id}`} className="text-xs font-bold text-slate-700">Rent Paid</label>
                              </div>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                              <button onClick={() => handleSaveEditTenant(tenant.id)}
                                className="w-full sm:w-auto text-center bg-slate-900 text-white text-[10px] uppercase tracking-widest font-black px-6 py-3 rounded-lg hover:bg-slate-800 transition-all">
                                Save
                              </button>
                              <button onClick={() => setEditTenantId(null)}
                                className="w-full sm:w-auto text-center text-[10px] uppercase tracking-widest font-black text-slate-400 hover:text-slate-800 py-3 px-3 transition-colors">
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* Tenant Card */
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white rounded-2xl px-5 py-4 border border-slate-200/60 gap-4">
                            <div className="flex items-center gap-4">
                              <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center shrink-0 border border-slate-200">
                                <span className="text-[10px] font-black text-slate-600 uppercase">
                                  {tenant.name.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <p className="font-bold text-slate-800 text-sm leading-none">{tenant.name}</p>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-slate-400 text-[10px] font-medium">
                                  {tenant.phone && (
                                    <span className="flex items-center gap-1">
                                      <Phone className="w-3 h-3 text-slate-400" />
                                      {tenant.phone}
                                    </span>
                                  )}
                                  {tenant.moveOutDate && (
                                    <span className="flex items-center gap-1">
                                      <Calendar className="w-3 h-3 text-slate-400" />
                                      Vacates {fmt(tenant.moveOutDate)}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between sm:justify-start gap-3 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
                              <span className={`text-[9px] uppercase tracking-widest font-black px-3 py-1.5 rounded-lg border ${statusColor(tenant.status)}`}>
                                {tenant.status}
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => {
                                    setEditTenantId(tenant.id);
                                    setEditTenant({
                                      name: tenant.name,
                                      phone: tenant.phone ?? "",
                                      moveInDate: toInput(tenant.moveInDate),
                                      moveOutDate: toInput(tenant.moveOutDate),
                                      status: tenant.status,
                                      rentPaid: tenant.rentPaid,
                                    });
                                  }}
                                  className="p-2 text-slate-400 hover:text-slate-700 transition-colors"
                                  title="Edit Tenant"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => handleDeleteTenant(tenant.id)}
                                  className="p-2 text-slate-450 hover:text-rose-600 transition-colors"
                                  title="Delete Tenant"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Add Tenant button / form */}
                    {showAddTenant === room.id ? (
                      <div className="bg-white rounded-2xl p-5 space-y-4 border border-dashed border-slate-300 mt-3">
                        <p className="text-[9px] uppercase tracking-widest text-slate-500 font-black">Add Tenant Details</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase tracking-widest font-black text-slate-450">Name *</label>
                            <input value={newTenant.name} onChange={e => setNewTenant(t => ({ ...t, name: e.target.value }))}
                              placeholder="Rahul Sharma"
                              className="bg-slate-50 p-3 rounded-lg text-sm font-bold border border-slate-200 outline-none focus:border-slate-400" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase tracking-widest font-black text-slate-455">Phone (optional)</label>
                            <input value={newTenant.phone} onChange={e => setNewTenant(t => ({ ...t, phone: e.target.value }))}
                              placeholder="9876543210"
                              className="bg-slate-50 p-3 rounded-lg text-sm font-bold border border-slate-200 outline-none focus:border-slate-400" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase tracking-widest font-black text-slate-450">Move-in Date</label>
                            <input type="date" value={newTenant.moveInDate} onChange={e => setNewTenant(t => ({ ...t, moveInDate: e.target.value }))}
                              className="bg-slate-50 p-3 rounded-lg text-sm font-bold border border-slate-200 outline-none focus:border-slate-400" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase tracking-widest font-black text-slate-450">Expected Move-out</label>
                            <input type="date" value={newTenant.moveOutDate} onChange={e => setNewTenant(t => ({ ...t, moveOutDate: e.target.value }))}
                              className="bg-slate-50 p-3 rounded-lg text-sm font-bold border border-slate-200 outline-none focus:border-slate-400" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase tracking-widest font-black text-slate-400">Status</label>
                            <select value={newTenant.status} onChange={e => setNewTenant(t => ({ ...t, status: e.target.value }))}
                              className="bg-slate-50 p-3 rounded-lg text-sm font-bold border border-slate-200 outline-none focus:border-slate-400">
                              {TENANT_STATUSES.map(s => <option key={s}>{s}</option>)}
                            </select>
                          </div>
                          <div className="flex items-center gap-2 pt-4">
                            <input 
                              type="checkbox" 
                              id={`new-rent-${room.id}`}
                              checked={newTenant.rentPaid} 
                              onChange={e => setNewTenant(t => ({ ...t, rentPaid: e.target.checked }))}
                              className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                            />
                            <label htmlFor={`new-rent-${room.id}`} className="text-xs font-bold text-slate-700">Rent Paid</label>
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                          <button onClick={() => handleAddTenant(room.id)} disabled={savingTenant}
                            className="w-full sm:w-auto text-center bg-slate-900 text-white text-[10px] uppercase tracking-widest font-black px-6 py-3 rounded-lg hover:bg-slate-800 transition-all disabled:opacity-50">
                            {savingTenant ? "Saving…" : "Add Tenant"}
                          </button>
                          <button onClick={() => setShowAddTenant(null)}
                            className="w-full sm:w-auto text-center text-[10px] uppercase tracking-widest font-black text-slate-400 hover:text-slate-800 py-3 px-3 transition-colors">
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowAddTenant(room.id)}
                        className="w-full mt-2 border border-dashed border-slate-200 rounded-xl py-3.5 text-[10px] uppercase tracking-widest font-black text-slate-400 hover:text-slate-800 hover:border-slate-400 transition-all flex items-center justify-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Tenant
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
