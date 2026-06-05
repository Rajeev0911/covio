"use client";

import { useState } from "react";
import { createProject, updateProject, deleteProject } from "@/actions/portfolio";
import type { Project } from "@/types";

const FIELDS = [
  { name: "title", label: "Title *", placeholder: "Modern Apartment Redesign", required: true },
  { name: "overview", label: "Overview", placeholder: "Brief project overview...", multiline: true },
  { name: "goals", label: "Goals", placeholder: "Project goals and objectives...", multiline: true },
  { name: "challenges", label: "Challenges", placeholder: "Key challenges faced...", multiline: true },
  { name: "concept", label: "Concept", placeholder: "Design concept and inspiration...", multiline: true },
  { name: "budgetRange", label: "Budget Range", placeholder: "₹10L – ₹20L" },
];

function ProjectForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: Partial<Project>;
  onSave: (data: Record<string, string>) => Promise<void>;
  onCancel: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const [beforeImage, setBeforeImage] = useState(initial?.beforeImage ?? "");
  const [afterImage, setAfterImage] = useState(initial?.afterImage ?? "");
  const [error, setError] = useState("");
  const [uploadingType, setUploadingType] = useState<"before" | "after" | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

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
    const data: Record<string, string> = {};
    FIELDS.forEach((f) => {
      const el = form.elements.namedItem(f.name) as HTMLInputElement | HTMLTextAreaElement | null;
      if (el) data[f.name] = el.value;
    });
    data.beforeImage = beforeImage;
    data.afterImage = afterImage;
    try {
      await onSave(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 flex flex-col gap-4">
      {FIELDS.map((f) =>
        f.multiline ? (
          <div key={f.name} className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-stone-700">{f.label}</label>
            <textarea
              name={f.name}
              defaultValue={(initial as Record<string, string | null | undefined>)?.[f.name] ?? ""}
              placeholder={f.placeholder}
              rows={3}
              className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition-all resize-none"
            />
          </div>
        ) : (
          <div key={f.name} className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-stone-700">{f.label}</label>
            <input
              name={f.name}
              required={f.required}
              defaultValue={(initial as Record<string, string | null | undefined>)?.[f.name] ?? ""}
              placeholder={f.placeholder}
              className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition-all"
            />
          </div>
        )
      )}

      <div className="grid grid-cols-2 gap-4">
        {[
          { label: "Before Image", state: beforeImage, setter: setBeforeImage, type: "before" as const },
          { label: "After Image", state: afterImage, setter: setAfterImage, type: "after" as const },
        ].map((img) => (
          <div key={img.label} className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-stone-700">{img.label}</label>
            {img.state ? (
              <div className="relative">
                <img src={img.state} alt={img.label} className="w-full h-32 object-cover rounded-xl" />
                <button
                  type="button"
                  onClick={() => img.setter("")}
                  className="absolute top-2 right-2 bg-white rounded-full w-6 h-6 text-xs shadow flex items-center justify-center hover:bg-red-50 text-red-500"
                >
                  ×
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center h-32 rounded-xl border-2 border-dashed border-stone-200 cursor-pointer hover:border-stone-400 transition-colors text-sm text-stone-400 relative overflow-hidden">
                {uploadingType === img.type ? (
                  <>
                    <span className="relative z-10 font-medium text-stone-600">{uploadProgress}%</span>
                    <div 
                      className="absolute bottom-0 left-0 h-1 bg-stone-900 transition-all duration-300" 
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </>
                ) : (
                  "Upload"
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

      {error && <p className="text-xs text-red-500">{error}</p>}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-stone-900 text-white text-sm px-6 py-2.5 rounded-xl hover:bg-stone-700 transition-all disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Project"}
        </button>
        <button type="button" onClick={onCancel} className="text-sm text-stone-500 hover:text-stone-900 px-4 py-2.5 rounded-xl hover:bg-stone-100 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}

export function ProjectsClient({ portfolioId, projects }: { portfolioId: string; projects: Project[] }) {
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
    if (!confirm("Delete this project?")) return;
    await deleteProject(id);
  }

  return (
    <div className="flex flex-col gap-4">
      {!showForm && !editing && projects.length < 3 && (
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900 bg-white border border-dashed border-stone-200 rounded-2xl p-6 hover:border-stone-400 transition-all"
        >
          <span className="text-xl leading-none">+</span> Add New Project
        </button>
      )}

      {showForm && (
        <ProjectForm onSave={handleCreate} onCancel={() => setShowForm(false)} />
      )}

      {projects.map((project) =>
        editing?.id === project.id ? (
          <ProjectForm
            key={project.id}
            initial={editing}
            onSave={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        ) : (
          <div key={project.id} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-display text-lg font-medium text-stone-900">{project.title}</h3>
                {project.budgetRange && (
                  <p className="text-xs text-stone-400 mt-0.5">{project.budgetRange}</p>
                )}
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditing(project)} className="text-xs text-stone-400 hover:text-stone-900 px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-colors">
                  Edit
                </button>
                <button onClick={() => handleDelete(project.id)} className="text-xs text-red-400 hover:text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors">
                  Delete
                </button>
              </div>
            </div>
            {(project.beforeImage || project.afterImage) && (
              <div className="grid grid-cols-2 gap-3">
                {project.beforeImage && <img src={project.beforeImage} alt="Before" className="w-full h-28 object-cover rounded-xl" />}
                {project.afterImage && <img src={project.afterImage} alt="After" className="w-full h-28 object-cover rounded-xl" />}
              </div>
            )}
            {project.overview && (
              <p className="text-sm text-stone-500 mt-3 line-clamp-2">{project.overview}</p>
            )}
          </div>
        )
      )}
    </div>
  );
}