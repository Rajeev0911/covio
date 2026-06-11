"use client";

import { useState } from "react";
import { createProject, updateProject, deleteProject } from "@/actions/portfolio";
import type { Project } from "@/types";
import { 
  Plus, 
  Trash2, 
  Edit, 
  X, 
  Upload, 
  Check, 
  Loader2, 
  Info,
  Calendar,
  Layers,
  MapPin,
  Maximize,
  Briefcase,
  DollarSign
} from "lucide-react";

const GET_FIELDS = (category: string) => [
  { 
    name: "title", 
    label: category === "PG" ? "Room Number / Name *" : category === "Flat" ? "Flat Name / Unit *" : "Title *", 
    placeholder: category === "PG" ? "Room 101" : category === "Flat" ? "Luxury 3BHK Penthouse" : "Modern Apartment Redesign", 
    required: true 
  },
  { name: "location", label: "Location", placeholder: "Mumbai, MH", icon: MapPin },
  { name: "area", label: category === "PG" ? "Occupancy" : "Area", placeholder: category === "PG" ? "Double Sharing" : "2,400 sq. ft.", icon: Maximize },
  { name: "year", label: category === "PG" ? "Available From" : category === "Flat" ? "Ready by" : "Completion Year", placeholder: "2025", icon: Calendar },
  { name: "services", label: category === "PG" ? "Amenities" : category === "Flat" ? "Key Features" : "Services Rendered", placeholder: category === "PG" ? "WiFi, AC, Food" : "Pool, Gym, Parking", icon: Layers },
  { name: "budgetRange", label: category === "PG" ? "Rent per Month" : category === "Flat" ? "Starting Price" : "Investment Range", placeholder: category === "PG" ? "₹15,000" : "₹1.5 Cr", icon: DollarSign },
  { 
    name: "overview", 
    label: category === "PG" ? "Room Description" : category === "Flat" ? "Flat Overview" : "Project Narrative", 
    placeholder: "Brief description...", 
    multiline: true 
  },
  { name: "goals", label: "Objectives", placeholder: "Key highlights...", multiline: true },
  { name: "challenges", label: "Obstacles", placeholder: "What to note...", multiline: true },
  { name: "concept", label: "Aesthetic Direction", placeholder: "Design notes...", multiline: true },
];

function ProjectForm({
  initial,
  onSave,
  onCancel,
  category,
}: {
  initial?: Partial<Project>;
  onSave: (data: Record<string, any>) => Promise<void>;
  onCancel: () => void;
  category: string;
}) {
  const [saving, setSaving] = useState(false);
  const [beforeImage, setBeforeImage] = useState(initial?.beforeImage ?? "");
  const [afterImage, setAfterImage] = useState(initial?.afterImage ?? "");
  const [customFields, setCustomFields] = useState<Record<string, string>>(
    (initial?.customFields as Record<string, string>) ?? {}
  );
  const [error, setError] = useState("");
  const [uploadingType, setUploadingType] = useState<"before" | "after" | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Modal state for adding a new custom field
  const [showFieldModal, setShowFieldModal] = useState(false);
  const [modalFieldName, setModalFieldName] = useState("");
  const [modalFieldValue, setModalFieldValue] = useState("");
  const [modalFieldError, setModalFieldError] = useState("");

  const FIELDS = GET_FIELDS(category);

  const openAddFieldModal = () => {
    setModalFieldName("");
    setModalFieldValue("");
    setModalFieldError("");
    setShowFieldModal(true);
  };

  const saveModalField = () => {
    const trimmedName = modalFieldName.trim();
    if (!trimmedName) {
      setModalFieldError("Field name cannot be empty.");
      return;
    }
    setCustomFields(prev => ({ ...prev, [trimmedName]: modalFieldValue.trim() }));
    setShowFieldModal(false);
  };

  const updateCustomField = (label: string, value: string) => {
    setCustomFields(prev => ({ ...prev, [label]: value }));
  };

  const removeCustomField = (label: string) => {
    setCustomFields(prev => {
      const next = { ...prev };
      delete next[label];
      return next;
    });
  };

  async function handleFileChange(
    e: React.ChangeEvent<HTMLInputElement>,
    type: "before" | "after"
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 10 * 1024 * 1024) {
      alert("File is too large (max 10MB)");
      return;
    }

    const setter = type === "before" ? setBeforeImage : setAfterImage;
    setUploadingType(type);
    setUploadProgress(0);

    const progressInterval = setInterval(() => {
      setUploadProgress(prev => (prev >= 90 ? 90 : prev + 10));
    }, 200);

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: reader.result }),
        });
        
        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.error || "Upload failed");
        }

        const data = await res.json();
        if (data.url) {
          setUploadProgress(100);
          setter(data.url);
        }
      } catch (err: any) {
        console.error("Upload error:", err);
        alert(err.message || "Failed to upload image.");
      } finally {
        clearInterval(progressInterval);
        setTimeout(() => {
          setUploadingType(null);
          setUploadProgress(0);
        }, 500);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const form = e.currentTarget;
    const data: Record<string, any> = {};
    FIELDS.forEach((f) => {
      const el = form.elements.namedItem(f.name) as HTMLInputElement | HTMLTextAreaElement | null;
      if (el) data[f.name] = el.value;
    });
    data.beforeImage = beforeImage;
    data.afterImage = afterImage;
    data.customFields = customFields;
    try {
      await onSave(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] border border-neutral-200/50 p-8 sm:p-10 flex flex-col gap-8 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FIELDS.map((f) =>
          f.multiline ? (
            <div key={f.name} className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black">{f.label}</label>
              <textarea
                name={f.name}
                defaultValue={(initial as Record<string, string | null | undefined>)?.[f.name] ?? ""}
                placeholder={f.placeholder}
                rows={3}
                className="w-full bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#A79277] focus:ring-2 focus:ring-amber-100/20 transition-all resize-none font-medium text-neutral-800"
              />
            </div>
          ) : (
            <div key={f.name} className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black">{f.label}</label>
              <input
                name={f.name}
                required={f.required}
                defaultValue={(initial as Record<string, string | null | undefined>)?.[f.name] ?? ""}
                placeholder={f.placeholder}
                className="w-full bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#A79277] focus:ring-2 focus:ring-amber-100/20 transition-all font-medium text-neutral-800"
              />
            </div>
          )
        )}
      </div>

      {/* ── Custom Fields Section ── */}
      <div className="flex flex-col gap-4 pt-6 border-t border-neutral-100">
        <div className="flex items-center justify-between">
          <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black">Additional Details & Specifications</label>
          <button
            type="button"
            onClick={openAddFieldModal}
            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-black text-[#A79277] hover:text-neutral-900 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add Custom Parameter
          </button>
        </div>

        {Object.keys(customFields).length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(customFields).map(([label, value]) => (
              <div key={label} className="flex flex-col gap-2 relative group bg-neutral-50 p-4 rounded-xl border border-neutral-200/40">
                <label className="text-[9px] uppercase tracking-widest text-[#A79277] font-black">{label}</label>
                <div className="flex items-center gap-3">
                  <input
                    value={value}
                    onChange={(e) => updateCustomField(label, e.target.value)}
                    placeholder={`Enter ${label}...`}
                    className="w-full bg-white border border-neutral-200/50 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#A79277] font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => removeCustomField(label)}
                    title="Remove this parameter"
                    className="flex-shrink-0 w-8 h-8 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white transition-all text-xs flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[10px] text-neutral-400 font-medium italic">No custom parameters added yet (e.g. Deposit, Rules, Facing direction).</p>
        )}
      </div>

      {/* ── Add Custom Field Modal ── */}
      {showFieldModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div
            className="absolute inset-0 bg-neutral-950/60 backdrop-blur-sm"
            onClick={() => setShowFieldModal(false)}
          />
          <div className="relative bg-white rounded-2xl border border-neutral-200/60 shadow-2xl p-8 w-full max-w-sm flex flex-col gap-6 z-10">
            <div>
              <h3 className="font-bold text-lg text-neutral-900 mb-1">Add Parameter</h3>
              <p className="text-[9px] text-neutral-400 uppercase tracking-widest font-black">Specify custom info like Furnished, Security Deposit, Facing, etc.</p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Parameter Title *</label>
                <input
                  autoFocus
                  value={modalFieldName}
                  onChange={(e) => { setModalFieldName(e.target.value); setModalFieldError(""); }}
                  placeholder="e.g. Deposit, Parking"
                  className="w-full bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#A79277]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Value</label>
                <input
                  value={modalFieldValue}
                  onChange={(e) => setModalFieldValue(e.target.value)}
                  placeholder="e.g. ₹25,000, 2-Wheeler Only"
                  className="w-full bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#A79277]"
                />
              </div>

              {modalFieldError && (
                <p className="text-[10px] text-rose-500 font-black uppercase tracking-widest">{modalFieldError}</p>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={saveModalField}
                className="flex-1 bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setShowFieldModal(false)}
                className="px-5 py-3.5 text-[10px] uppercase tracking-widest font-black text-neutral-400 hover:text-neutral-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Before / After Images Upload */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
        {[
          { label: category === "PG" || category === "Flat" ? "Before Image (e.g. Empty Room)" : "Image: Before", state: beforeImage, setter: setBeforeImage, type: "before" as const },
          { label: category === "PG" || category === "Flat" ? "After Image (e.g. Fully Furnished)" : "Image: After", state: afterImage, setter: setAfterImage, type: "after" as const },
        ].map((img) => (
          <div key={img.label} className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black">{img.label}</label>
            {img.state ? (
              <div className="relative group rounded-xl overflow-hidden shadow-sm border border-neutral-200/50 aspect-video">
                <img src={img.state} alt={img.label} className="w-full h-full object-cover transition-all" />
                <button
                  type="button"
                  onClick={() => img.setter("")}
                  className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm w-7 h-7 text-xs shadow-sm rounded-full flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all text-neutral-500"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center aspect-video border-2 border-dashed border-neutral-200 rounded-xl bg-neutral-50/50 cursor-pointer hover:border-[#A79277] hover:bg-neutral-50 transition-all text-[10px] uppercase tracking-widest text-neutral-400 relative overflow-hidden group">
                {uploadingType === img.type ? (
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="w-5 h-5 text-[#A79277] animate-spin" />
                    <span className="font-black text-[#A79277]">{uploadProgress}% Uploading</span>
                  </div>
                ) : (
                  <>
                    <Upload className="w-6 h-6 text-neutral-300 group-hover:text-[#A79277] transition-colors mb-1.5" />
                    <span className="group-hover:text-neutral-700 transition-colors font-black">Upload Image</span>
                  </>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  disabled={!!uploadingType} 
                  className="hidden" 
                  onChange={(e) => handleFileChange(e, img.type)} 
                />
              </label>
            )}
          </div>
        ))}
      </div>

      {error && <p className="text-[10px] uppercase tracking-widest text-rose-500 font-black">{error}</p>}

      <div className="flex gap-4 pt-6 border-t border-neutral-100">
        <button
          type="submit"
          disabled={saving}
          className="bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-12 py-4 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all disabled:opacity-50 shadow-md"
        >
          {saving ? "Saving..." : "Save Details"}
        </button>
        <button type="button" onClick={onCancel} className="text-[10px] uppercase tracking-widest font-black text-neutral-400 hover:text-neutral-800 px-6 py-4 transition-all">
          Cancel
        </button>
      </div>
    </form>
  );
}

export function ProjectsClient({ 
  portfolioId, 
  projects,
  category = "Interior Design"
}: { 
  portfolioId: string; 
  projects: Project[];
  category?: string;
}) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);

  async function handleCreate(data: Record<string, string>) {
    await createProject(data as Parameters<typeof createProject>[0]);
    setShowForm(false);
  }

  async function handleUpdate(data: Record<string, string>) {
    if (!editing) return;
    await updateProject(editing.id, data as Parameters<typeof updateProject>[1]);
    setEditing(null);
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this entry?")) return;
    await deleteProject(id);
  }

  const addLabel = category === "PG" ? "Add New Room" : category === "Flat" ? "Add New Unit" : "Add New Project";

  return (
    <div className="flex flex-col gap-10 max-w-4xl pb-12">
      {!showForm && !editing && projects.length < 3 && (
        <button
          onClick={() => setShowForm(true)}
          className="flex flex-col items-center justify-center gap-3 bg-white rounded-3xl border-2 border-dashed border-neutral-200/70 p-16 shadow-sm hover:border-[#A79277] hover:bg-neutral-50/30 transition-all group"
        >
          <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-400 group-hover:bg-[#A79277]/10 group-hover:text-[#A79277] transition-all">
            <Plus className="w-6 h-6" />
          </div>
          <span className="text-[10px] uppercase tracking-widest text-neutral-400 group-hover:text-neutral-900 transition-all font-black mt-2">
            {addLabel}
          </span>
        </button>
      )}

      {showForm && (
        <ProjectForm 
          onSave={handleCreate} 
          onCancel={() => setShowForm(false)} 
          category={category}
        />
      )}

      {projects.map((project) =>
        editing?.id === project.id ? (
          <ProjectForm
            key={project.id}
            initial={editing}
            onSave={handleUpdate}
            onCancel={() => setEditing(null)}
            category={category}
          />
        ) : (
          <div key={project.id} className="bg-white rounded-3xl border border-neutral-200/40 p-8 sm:p-10 group transition-all shadow-sm hover:border-neutral-300/50">
            <div className="flex items-start justify-between gap-4 mb-8">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-neutral-400 mb-2.5 block font-black">Registered Entry</span>
                <h3 className="font-display text-3xl font-extrabold text-neutral-900 mb-3 tracking-tight">{project.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {project.location && (
                    <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-bold bg-neutral-100/70 border border-neutral-200/35 px-2.5 py-1 rounded-md">{project.location}</span>
                  )}
                  {project.area && (
                    <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-bold bg-neutral-100/70 border border-neutral-200/35 px-2.5 py-1 rounded-md">
                      {category === "PG" ? "Occupancy: " : "Area: "}{project.area}
                    </span>
                  )}
                  {project.year && (
                    <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-bold bg-neutral-100/70 border border-neutral-200/35 px-2.5 py-1 rounded-md">
                      {category === "PG" ? "Available: " : category === "Flat" ? "Possession: " : "Year: "}{project.year}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-4 shrink-0 mt-2">
                <button onClick={() => setEditing(project)} className="text-[10px] uppercase tracking-widest text-neutral-800 font-black hover:text-[#A79277] transition-all flex items-center gap-1">
                  <Edit className="w-3.5 h-3.5" /> Edit
                </button>
                <button onClick={() => handleDelete(project.id)} className="text-[10px] uppercase tracking-widest text-rose-500 font-black hover:text-rose-700 transition-all flex items-center gap-1">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
            
            {(project.beforeImage || project.afterImage) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {project.beforeImage && (
                  <div className="flex flex-col relative aspect-video bg-neutral-50 rounded-xl overflow-hidden border border-neutral-200/30">
                    <img src={project.beforeImage} alt="Before" className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-neutral-800 px-2.5 py-1 text-[8px] uppercase tracking-widest font-black rounded-md border border-neutral-200/30 shadow-xs">Before</span>
                  </div>
                )}
                {project.afterImage && (
                  <div className="flex flex-col relative aspect-video bg-neutral-50 rounded-xl overflow-hidden border border-neutral-200/30">
                    <img src={project.afterImage} alt="After" className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-[#A79277] text-neutral-950 px-2.5 py-1 text-[8px] uppercase tracking-widest font-black rounded-md shadow-xs">After</span>
                  </div>
                )}
              </div>
            )}
            
            {project.overview && (
              <div className="max-w-3xl border-l-2 border-[#A79277]/40 pl-6 mt-4">
                <p className="text-sm text-neutral-500 leading-relaxed font-semibold italic">{project.overview}</p>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}