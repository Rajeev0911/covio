"use client";

import { useState } from "react";
import { createProject, updateProject, deleteProject } from "@/actions/portfolio";
import type { Project } from "@/types";

const GET_FIELDS = (category: string) => [
  { 
    name: "title", 
    label: category === "PG" ? "Room Number / Name *" : category === "Flat" ? "Flat Name / Unit *" : "Title *", 
    placeholder: category === "PG" ? "Room 101" : category === "Flat" ? "Luxury 3BHK Penthouse" : "Modern Apartment Redesign", 
    required: true 
  },
  { name: "location", label: "Location", placeholder: "Mumbai, MH" },
  { name: "area", label: category === "PG" ? "Occupancy" : "Area", placeholder: category === "PG" ? "Double Sharing" : "2,400 sq. ft." },
  { name: "year", label: category === "PG" ? "Available From" : category === "Flat" ? "Ready by" : "Completion Year", placeholder: "2025" },
  { name: "services", label: category === "PG" ? "Amenities" : category === "Flat" ? "Key Features" : "Services Rendered", placeholder: category === "PG" ? "WiFi, AC, Food" : "Pool, Gym, Parking" },
  { name: "budgetRange", label: category === "PG" ? "Rent per Month" : category === "Flat" ? "Starting Price" : "Investment Range", placeholder: category === "PG" ? "₹15,000" : "₹1.5 Cr" },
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
    // Use functional update to always work on the latest state, fixing the stale closure bug
    setCustomFields(prev => ({ ...prev, [trimmedName]: modalFieldValue.trim() }));
    setShowFieldModal(false);
  };

  // Functional updates fix the bug where updating one field overwrites others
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

    // Simulate progress since standard fetch doesn't support upload progress easily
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
    <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] border border-slate-100 p-12 flex flex-col gap-10 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {FIELDS.map((f) =>
          f.multiline ? (
            <div key={f.name} className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">{f.label}</label>
              <textarea
                name={f.name}
                defaultValue={(initial as Record<string, string | null | undefined>)?.[f.name] ?? ""}
                placeholder={f.placeholder}
                rows={4}
                className="w-full border-b border-slate-100 py-3 text-sm outline-none focus:border-slate-800 transition-all resize-none font-medium bg-transparent"
              />
            </div>
          ) : (
            <div key={f.name} className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">{f.label}</label>
              <input
                name={f.name}
                required={f.required}
                defaultValue={(initial as Record<string, string | null | undefined>)?.[f.name] ?? ""}
                placeholder={f.placeholder}
                className="w-full border-b border-slate-100 py-3 text-sm outline-none focus:border-slate-800 transition-all font-medium bg-transparent"
              />
            </div>
          )
        )}
      </div>

      {/* ── Custom Fields Section ── */}
      <div className="flex flex-col gap-6 pt-6 border-t border-slate-50">
        <div className="flex items-center justify-between">
          <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Additional Specifications</label>
          <button
            type="button"
            onClick={openAddFieldModal}
            className="text-[10px] uppercase tracking-widest font-bold text-slate-800 hover:text-indigo-600 transition-colors"
          >
            + Add Custom Field
          </button>
        </div>

        {/* Saved custom field pills */}
        {Object.keys(customFields).length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {Object.entries(customFields).map(([label, value]) => (
              <div key={label} className="flex flex-col gap-2 relative group">
                <label className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-bold">{label}</label>
                <div className="flex items-center gap-4">
                  <input
                    value={value}
                    onChange={(e) => updateCustomField(label, e.target.value)}
                    placeholder={`Enter ${label}...`}
                    className="w-full border-b border-slate-100 py-2 text-sm outline-none focus:border-slate-800 transition-all font-medium bg-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => removeCustomField(label)}
                    title="Remove this field"
                    className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-50 text-rose-400 hover:bg-rose-500 hover:text-white transition-all text-xs flex items-center justify-center font-bold"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[10px] text-slate-300 italic">No custom fields added yet. Add things like Deposit, Gender, Parking, Furnishing, etc.</p>
        )}
      </div>

      {/* ── Add Custom Field Modal ── */}
      {showFieldModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setShowFieldModal(false)}
          />
          {/* Modal Card */}
          <div className="relative bg-white rounded-[2rem] border border-slate-100 shadow-2xl p-10 w-full max-w-md flex flex-col gap-8 z-10">
            <div>
              <h3 className="font-bold text-xl text-slate-900 mb-1">Add Custom Field</h3>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">e.g. Gender, Deposit, Furnishing, Facing</p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Field Name *</label>
                <input
                  autoFocus
                  value={modalFieldName}
                  onChange={(e) => { setModalFieldName(e.target.value); setModalFieldError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && saveModalField()}
                  placeholder="e.g. Gender, Deposit, Furnishing"
                  className="w-full border-b border-slate-200 py-3 text-sm outline-none focus:border-slate-800 transition-all font-medium bg-transparent"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Value</label>
                <input
                  value={modalFieldValue}
                  onChange={(e) => setModalFieldValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && saveModalField()}
                  placeholder="e.g. Unisex, 1 Month, Semi-Furnished"
                  className="w-full border-b border-slate-200 py-3 text-sm outline-none focus:border-slate-800 transition-all font-medium bg-transparent"
                />
              </div>

              {modalFieldError && (
                <p className="text-[10px] text-rose-500 uppercase tracking-widest font-bold">{modalFieldError}</p>
              )}
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="button"
                onClick={saveModalField}
                className="flex-1 bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold py-3.5 rounded-xl hover:bg-slate-800 transition-all"
              >
                Save Field
              </button>
              <button
                type="button"
                onClick={() => setShowFieldModal(false)}
                className="px-6 py-3.5 text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-slate-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-12 pt-4">
        {[
          { label: category === "PG" || category === "Flat" ? "Before Renovation Image" : "Image: Before", state: beforeImage, setter: setBeforeImage, type: "before" as const },
          { label: category === "PG" || category === "Flat" ? "After Furnishing Image" : "Image: After", state: afterImage, setter: setAfterImage, type: "after" as const },
        ].map((img) => (
          <div key={img.label} className="flex flex-col gap-4">
            <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">{img.label}</label>
            {img.state ? (
              <div className="relative group rounded-2xl overflow-hidden shadow-sm">
                <img src={img.state} alt={img.label} className="w-full aspect-[4/3] object-cover transition-all" />
                <button
                  type="button"
                  onClick={() => img.setter("")}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm w-8 h-8 text-xs shadow-sm rounded-full flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all"
                >
                  ×
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center aspect-[4/3] border border-slate-100 rounded-2xl bg-slate-50/50 cursor-pointer hover:bg-slate-50 transition-all text-[10px] uppercase tracking-[0.2em] text-slate-300 relative overflow-hidden group">
                {uploadingType === img.type ? (
                  <div className="flex flex-col items-center gap-4">
                    <span className="relative z-10 font-bold text-slate-500 animate-pulse">{uploadProgress}%</span>
                    <div 
                      className="h-[2px] bg-slate-400 transition-all duration-500 w-24 rounded-full" 
                      style={{ transform: `scaleX(${uploadProgress / 100})` }}
                    />
                  </div>
                ) : (
                  <span className="group-hover:text-slate-900 transition-colors font-bold">Click to Upload</span>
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

      {error && <p className="text-[10px] uppercase tracking-widest text-red-500 font-bold">{error}</p>}

      <div className="flex gap-6 pt-10 border-t border-slate-50">
        <button
          type="submit"
          disabled={saving}
          className="bg-slate-800 text-white text-[10px] uppercase tracking-[0.2em] px-12 py-4 rounded-xl hover:bg-slate-900 transition-all disabled:opacity-50 font-bold"
        >
          {saving ? "Saving..." : "Save Change"}
        </button>
        <button type="button" onClick={onCancel} className="text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 px-6 py-4 transition-all font-bold">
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
    <div className="flex flex-col gap-12 max-w-4xl">
      {!showForm && !editing && projects.length < 3 && (
        <button
          onClick={() => setShowForm(true)}
          className="flex flex-col items-center justify-center gap-4 bg-white rounded-[2.5rem] border border-slate-100 p-20 shadow-sm hover:shadow-md transition-all group"
        >
          <span className="text-4xl font-light text-slate-200 group-hover:text-slate-900 transition-all">+</span>
          <span className="text-[11px] uppercase tracking-[0.4em] text-slate-400 group-hover:text-slate-900 transition-all font-bold">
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
          <div key={project.id} className="bg-white rounded-[2.5rem] border border-slate-100 p-12 group transition-all shadow-sm">
            <div className="flex items-start justify-between mb-12">
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-slate-300 mb-4 block font-bold">Entry Details</span>
                <h3 className="font-display text-5xl font-bold text-slate-800 mb-4 tracking-tighter">{project.title}</h3>
                <div className="flex flex-wrap gap-4">
                  {project.location && (
                    <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold bg-slate-50 px-3 py-1 rounded-lg">{project.location}</p>
                  )}
                  {project.area && (
                    <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold bg-slate-50 px-3 py-1 rounded-lg">
                      {category === "PG" ? "Occupancy: " : "Area: "}{project.area}
                    </p>
                  )}
                  {project.year && (
                    <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold bg-slate-50 px-3 py-1 rounded-lg">
                      {category === "PG" ? "Available: " : category === "Flat" ? "Possession: " : "Year: "}{project.year}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-8">
                <button onClick={() => setEditing(project)} className="text-[11px] uppercase tracking-[0.2em] text-slate-900 font-bold hover:text-slate-600 transition-all">
                  Edit
                </button>
                <button onClick={() => handleDelete(project.id)} className="text-[11px] uppercase tracking-[0.2em] text-rose-500 font-bold hover:text-rose-700 transition-all">
                  Delete
                </button>
              </div>
            </div>
            {(project.beforeImage || project.afterImage) && (
              <div className="grid grid-cols-2 gap-4 mb-12">
                {project.beforeImage && (
                  <div className="flex flex-col relative aspect-video bg-slate-50 rounded-2xl overflow-hidden">
                    <img src={project.beforeImage} alt="Before" className="w-full h-full object-cover" />
                    <span className="absolute top-4 left-4 bg-white/80 backdrop-blur-md text-slate-800 px-3 py-1 text-[8px] uppercase tracking-widest font-bold rounded-md">Before</span>
                  </div>
                )}
                {project.afterImage && (
                  <div className="flex flex-col relative aspect-video bg-slate-50 rounded-2xl overflow-hidden">
                    <img src={project.afterImage} alt="After" className="w-full h-full object-cover" />
                    <span className="absolute top-4 left-4 bg-white/80 backdrop-blur-md text-slate-800 px-3 py-1 text-[8px] uppercase tracking-widest font-bold rounded-md">After</span>
                  </div>
                )}
              </div>
            )}
            {project.overview && (
              <div className="max-w-3xl border-l-2 border-slate-100 pl-8">
                <p className="text-lg text-slate-500 leading-relaxed font-medium italic">{project.overview}</p>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}