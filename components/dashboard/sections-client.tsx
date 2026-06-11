"use client";

import { useState } from "react";
import { 
  createSection, updateSection, deleteSection,
  createFAQ, updateFAQ, deleteFAQ,
  createTestimonial, updateTestimonial, deleteTestimonial,
  createFooterLink, updateFooterLink, deleteFooterLink,
  createProcessStep, updateProcessStep, deleteProcessStep
} from "@/actions/portfolio";
import type { Portfolio, Section, Faq, Testimonial, FooterLink, ProcessStep } from "@/types";
import { 
  Plus, 
  Trash2, 
  Edit, 
  X, 
  Upload, 
  Check, 
  Loader2, 
  HelpCircle, 
  MessageSquare, 
  Link2, 
  Sparkles, 
  Layers,
  ArrowRight,
  TrendingUp,
  Image as ImageIcon
} from "lucide-react";

type Tab = "sections" | "process" | "faqs" | "testimonials" | "links";

export function SectionsClient({ portfolio, category = "Interior Design" }: { portfolio: Portfolio; category?: string }) {
  const [activeTab, setActiveTab] = useState<Tab>("sections");

  const processLabel = category === "PG" ? "Booking Process" : category === "Flat" ? "Onboarding" : "Design Process";

  const tabs: { id: Tab; label: string }[] = [
    { id: "sections", label: "Custom Sections" },
    { id: "process", label: processLabel },
    { id: "faqs", label: "FAQs" },
    { id: "testimonials", label: category === "PG" || category === "Flat" ? "Resident Reviews" : "Testimonials" },
    { id: "links", label: "Footer Links" },
  ];

  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Tab bar */}
      <div className="flex flex-wrap gap-2 bg-neutral-100/80 border border-neutral-200/35 p-1.5 rounded-2xl self-start">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2.5 rounded-xl text-[10px] uppercase tracking-widest font-black transition-all duration-300 ${
              activeTab === tab.id 
                ? "bg-[#A79277] text-neutral-950 shadow-sm" 
                : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="min-h-[400px]">
        {activeTab === "sections" && <SectionManager sections={portfolio.sections || []} category={category} />}
        {activeTab === "process" && <ProcessManager steps={portfolio.processSteps || []} category={category} />}
        {activeTab === "faqs" && <FAQManager faqs={portfolio.faqs || []} />}
        {activeTab === "testimonials" && <TestimonialManager testimonials={portfolio.testimonials || []} category={category} />}
        {activeTab === "links" && <LinkManager links={portfolio.footerLinks || []} />}
      </div>
    </div>
  );
}

// --- Managers ---

function ProcessManager({ steps, category }: { steps: ProcessStep[]; category: string }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
    };

    if (editingId) {
      await updateProcessStep(editingId, data);
    } else {
      await createProcessStep(data);
    }
    reset();
  }

  const reset = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const startEdit = (s: ProcessStep) => {
    setEditingId(s.id);
    setShowForm(true);
  };

  const hint = category === "PG" 
    ? "Explain the steps to book a room (e.g., Visit, KYC, Deposit, Move-in)." 
    : category === "Flat" 
    ? "Explain the purchase/onboarding flow (e.g., Site Visit, Booking, Legal, Handover)."
    : "Explain a stage in your design workflow (e.g., Discovery, Concept, Execution).";

  const titlePlaceholder = category === "PG" ? "e.g. 01. Physical Site Visit" : category === "Flat" ? "e.g. 01. Expression of Interest" : "Step Title (e.g. 01. Initial Consultation)";

  return (
    <div className="flex flex-col gap-6">
      {!showForm && (
        <button 
          onClick={() => setShowForm(true)} 
          className="inline-flex items-center gap-1.5 bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-6 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all shadow-md self-start"
        >
          <Plus className="w-4 h-4" /> Add Step
        </button>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-neutral-200/50 shadow-sm flex flex-col gap-5">
          <h3 className="font-bold text-lg text-neutral-900">{editingId ? "Edit Step" : "New Step"}</h3>
          <p className="text-[10px] uppercase tracking-widest text-[#A79277] font-black">{hint}</p>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Step Title *</label>
            <input 
              name="title" 
              placeholder={titlePlaceholder} 
              required 
              defaultValue={editingId ? steps.find(s => s.id === editingId)?.title : ""} 
              className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#A79277]" 
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Step Description *</label>
            <textarea 
              name="description" 
              placeholder="Provide details about what happens in this stage..." 
              rows={3} 
              defaultValue={editingId ? steps.find(s => s.id === editingId)?.description || "" : ""} 
              className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#A79277] resize-none" 
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" className="bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-8 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all">
              {editingId ? "Update Step" : "Save Step"}
            </button>
            <button type="button" onClick={reset} className="text-[10px] uppercase tracking-widest font-black text-neutral-400 hover:text-neutral-800 px-6">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-4">
        {steps.map((s, idx) => (
          <div key={s.id} className="bg-white p-6 rounded-2xl border border-neutral-200/40 shadow-xs flex justify-between items-center transition-all hover:border-neutral-350">
            <div className="flex gap-5 items-center">
              <div className="w-10 h-10 rounded-full bg-neutral-950 text-white flex items-center justify-center font-extrabold text-sm border border-[#A79277]/20">
                {idx + 1}
              </div>
              <div>
                <h4 className="font-extrabold text-neutral-800 text-sm leading-none mb-1">{s.title}</h4>
                <p className="text-xs text-neutral-400 font-medium">{s.description?.substring(0, 100)}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => startEdit(s)} className="text-[#A79277] font-black text-[10px] uppercase tracking-widest hover:text-neutral-950 flex items-center gap-1"><Edit className="w-3.5 h-3.5"/> Edit</button>
              <button onClick={() => deleteProcessStep(s.id)} className="text-rose-500 font-black text-[10px] uppercase tracking-widest hover:text-rose-700 flex items-center gap-1"><Trash2 className="w-3.5 h-3.5"/> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionManager({ sections, category }: { sections: Section[]; category: string }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setUploading(true);
    try {
      const formData = new FormData(e.currentTarget);
      let imageUrl = previewImage && previewImage.startsWith('data:') ? null : previewImage;

      if (previewImage && previewImage.startsWith('data:')) {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: JSON.stringify({ image: previewImage }),
        });
        const data = await res.json();
        imageUrl = data.url;
      }

      const data = {
        title: formData.get("title") as string,
        content: formData.get("content") as string,
        image: imageUrl || undefined,
      };

      if (editingId) {
        await updateSection(editingId, data);
      } else {
        await createSection(data);
      }
      
      reset();
    } catch (error) {
      console.error(error);
    } finally {
      setUploading(false);
    }
  }

  const reset = () => {
    setShowForm(false);
    setEditingId(null);
    setPreviewImage(null);
  };

  const startEdit = (s: Section) => {
    setEditingId(s.id);
    setPreviewImage(s.image || null);
    setShowForm(true);
  };

  const sectionHint = category === "PG" ? "e.g. Rules & Policies, Food Menu" : category === "Flat" ? "e.g. Construction Updates, Location Highlights" : "Section Title";

  return (
    <div className="flex flex-col gap-6">
      {!showForm && (
        <button 
          onClick={() => setShowForm(true)} 
          className="inline-flex items-center gap-1.5 bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-6 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all shadow-md self-start"
        >
          <Plus className="w-4 h-4" /> Add Section
        </button>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-neutral-200/50 shadow-sm flex flex-col gap-6">
          <h3 className="font-bold text-lg text-neutral-900">{editingId ? "Edit Custom Section" : "New Custom Section"}</h3>
          
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-widest font-black text-neutral-400">Section Image</label>
            <div className="flex items-center gap-6">
              {previewImage ? (
                <div className="relative w-32 h-24 rounded-xl overflow-hidden border-2 border-neutral-100 shadow-xs group">
                  <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <label className="cursor-pointer text-white text-[9px] font-black uppercase tracking-widest bg-white/25 px-3 py-1.5 rounded-lg">
                      Change
                      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setPreviewImage(null)}
                    className="absolute top-1.5 right-1.5 bg-rose-600 text-white w-5 h-5 rounded-full text-[10px] flex items-center justify-center shadow-xs"
                  ><X className="w-3.5 h-3.5" /></button>
                </div>
              ) : (
                <label className="cursor-pointer border-2 border-dashed border-neutral-200 rounded-xl px-8 py-6 flex flex-col items-center gap-1.5 hover:border-[#A79277] hover:bg-neutral-50/50 transition-all group">
                  <Upload className="w-5 h-5 text-neutral-300 group-hover:text-[#A79277] transition-all" />
                  <span className="text-[9px] font-black text-neutral-400 uppercase tracking-widest">Upload Cover Image</span>
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Section Title *</label>
            <input name="title" placeholder={sectionHint} required defaultValue={editingId ? sections.find(s => s.id === editingId)?.title : ""} className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#A79277]" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Section Content *</label>
            <textarea name="content" placeholder="Content details..." rows={4} defaultValue={editingId ? sections.find(s => s.id === editingId)?.content || "" : ""} className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#A79277] resize-none" />
          </div>

          <div className="flex gap-3">
            <button type="submit" disabled={uploading} className="bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-8 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all">
              {uploading ? "Uploading..." : editingId ? "Update Section" : "Save Section"}
            </button>
            <button type="button" onClick={reset} className="text-[10px] uppercase tracking-widest font-black text-neutral-400 hover:text-neutral-800 px-6">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-4">
        {sections.map(s => (
          <div key={s.id} className="bg-white p-6 rounded-2xl border border-neutral-200/40 shadow-xs flex justify-between items-center transition-all hover:border-neutral-350">
            <div className="flex gap-5 items-center">
              {s.image && (
                <img src={s.image} alt="" className="w-16 h-12 rounded-lg object-cover border border-neutral-200/30 shrink-0" />
              )}
              <div>
                <h4 className="font-extrabold text-neutral-850 text-sm leading-none mb-1.5">{s.title}</h4>
                <p className="text-xs text-neutral-400 font-medium">{s.content?.substring(0, 80)}...</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => startEdit(s)} className="text-[#A79277] font-black text-[10px] uppercase tracking-widest hover:text-neutral-950 flex items-center gap-1"><Edit className="w-3.5 h-3.5"/> Edit</button>
              <button onClick={() => deleteSection(s.id)} className="text-rose-500 font-black text-[10px] uppercase tracking-widest hover:text-rose-700 flex items-center gap-1"><Trash2 className="w-3.5 h-3.5"/> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FAQManager({ faqs }: { faqs: Faq[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      question: formData.get("question") as string,
      answer: formData.get("answer") as string,
    };

    if (editingId) {
      await updateFAQ(editingId, data);
    } else {
      await createFAQ(data);
    }
    reset();
  }

  const reset = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const startEdit = (f: Faq) => {
    setEditingId(f.id);
    setShowForm(true);
  };

  return (
    <div className="flex flex-col gap-6">
      {!showForm && (
        <button 
          onClick={() => setShowForm(true)} 
          className="inline-flex items-center gap-1.5 bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-6 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all shadow-md self-start"
        >
          <Plus className="w-4 h-4" /> Add FAQ
        </button>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-neutral-200/50 shadow-sm flex flex-col gap-5">
          <h3 className="font-bold text-lg text-neutral-900">{editingId ? "Edit FAQ" : "New FAQ"}</h3>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Question *</label>
            <input name="question" placeholder="e.g. Is wifi included in the rent?" required defaultValue={editingId ? faqs.find(f => f.id === editingId)?.question : ""} className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#A79277]" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Answer *</label>
            <textarea name="answer" placeholder="Provide answer..." rows={3} required defaultValue={editingId ? faqs.find(f => f.id === editingId)?.answer : ""} className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#A79277] resize-none" />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-8 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all">
              {editingId ? "Update FAQ" : "Save FAQ"}
            </button>
            <button type="button" onClick={reset} className="text-[10px] uppercase tracking-widest font-black text-neutral-400 hover:text-neutral-800 px-6">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-4">
        {faqs.map(f => (
          <div key={f.id} className="bg-white p-6 rounded-2xl border border-neutral-200/40 shadow-xs flex justify-between items-center transition-all hover:border-neutral-350">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-[#A79277]/10 flex items-center justify-center text-[#A79277] shrink-0">
                <HelpCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-extrabold text-neutral-800 text-sm leading-none mb-1.5">{f.question}</h4>
                <p className="text-xs text-neutral-400 font-medium">{f.answer.substring(0, 100)}...</p>
              </div>
            </div>
            <div className="flex gap-4 shrink-0">
              <button onClick={() => startEdit(f)} className="text-[#A79277] font-black text-[10px] uppercase tracking-widest hover:text-neutral-950 flex items-center gap-1"><Edit className="w-3.5 h-3.5"/> Edit</button>
              <button onClick={() => deleteFAQ(f.id)} className="text-rose-500 font-black text-[10px] uppercase tracking-widest hover:text-rose-700 flex items-center gap-1"><Trash2 className="w-3.5 h-3.5"/> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialManager({ testimonials, category }: { testimonials: Testimonial[]; category: string }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setUploading(true);
    try {
      const formData = new FormData(e.currentTarget);
      let imageUrl = previewImage && previewImage.startsWith('data:') ? null : previewImage;

      if (previewImage && previewImage.startsWith('data:')) {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: JSON.stringify({ image: previewImage }),
        });
        const data = await res.json();
        imageUrl = data.url;
      }

      const data = {
        clientName: formData.get("clientName") as string,
        clientRole: formData.get("clientRole") as string,
        content: formData.get("content") as string,
        image: imageUrl || undefined,
      };

      if (editingId) {
        await updateTestimonial(editingId, data);
      } else {
        await createTestimonial(data);
      }
      reset();
    } catch (error) {
      console.error(error);
    } finally {
      setUploading(false);
    }
  }

  const reset = () => {
    setShowForm(false);
    setEditingId(null);
    setPreviewImage(null);
  };

  const startEdit = (t: Testimonial) => {
    setEditingId(t.id);
    setPreviewImage(t.image || null);
    setShowForm(true);
  };

  const reviewerLabel = category === "PG" || category === "Flat" ? "Resident Name" : "Client Name";
  const reviewerRoleHint = category === "PG" ? "e.g. Student at MIT" : category === "Flat" ? "e.g. Apartment 4B" : "Role (e.g. Homeowner)";

  return (
    <div className="flex flex-col gap-6">
      {!showForm && (
        <button 
          onClick={() => setShowForm(true)} 
          className="inline-flex items-center gap-1.5 bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-6 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all shadow-md self-start"
        >
          <Plus className="w-4 h-4" /> Add Review
        </button>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-neutral-200/50 shadow-sm flex flex-col gap-6">
          <h3 className="font-bold text-lg text-neutral-900">{editingId ? "Edit Review" : "New Review"}</h3>
          
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-widest font-black text-neutral-400">Reviewer Photo</label>
            <div className="flex items-center gap-6">
              {previewImage ? (
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-neutral-100 shadow-xs group">
                  <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <label className="cursor-pointer text-white text-[8px] font-black uppercase tracking-widest">
                      Change
                      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                  </div>
                  <button type="button" onClick={() => setPreviewImage(null)} className="absolute top-0 right-0 bg-rose-600 text-white w-5 h-5 rounded-full text-[10px] flex items-center justify-center shadow-xs"><X className="w-3.5 h-3.5" /></button>
                </div>
              ) : (
                <label className="cursor-pointer border-2 border-dashed border-neutral-200 rounded-full w-20 h-20 flex flex-col items-center justify-center gap-1 hover:border-[#A79277] hover:bg-neutral-50/50 transition-all group">
                  <Upload className="w-4 h-4 text-neutral-300 group-hover:text-[#A79277] transition-all" />
                  <span className="text-[8px] font-black text-neutral-400 uppercase tracking-tighter">Photo</span>
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">{reviewerLabel} *</label>
            <input name="clientName" placeholder={reviewerLabel} required defaultValue={editingId ? testimonials.find(t => t.id === editingId)?.clientName : ""} className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#A79277]" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Reviewer Designation / Role</label>
            <input name="clientRole" placeholder={reviewerRoleHint} defaultValue={editingId ? testimonials.find(t => t.id === editingId)?.clientRole || "" : ""} className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#A79277]" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Review Text *</label>
            <textarea name="content" placeholder="Paste feedback..." rows={3} required defaultValue={editingId ? testimonials.find(t => t.id === editingId)?.content : ""} className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#A79277] resize-none" />
          </div>

          <div className="flex gap-3">
            <button type="submit" disabled={uploading} className="bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-8 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all">{uploading ? "Saving..." : editingId ? "Update Review" : "Save Review"}</button>
            <button type="button" onClick={reset} className="text-[10px] uppercase tracking-widest font-black text-neutral-400 hover:text-neutral-800 px-6">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-4">
        {testimonials.map(t => (
          <div key={t.id} className="bg-white p-6 rounded-2xl border border-neutral-200/40 shadow-xs flex justify-between items-center transition-all hover:border-neutral-350">
            <div className="flex gap-5 items-center">
              {t.image ? (
                <img src={t.image} alt="" className="w-12 h-12 rounded-full object-cover border border-neutral-200/30 shrink-0" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 border border-neutral-200/30 shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
              )}
              <div>
                <h4 className="font-extrabold text-neutral-800 text-sm leading-none mb-1">{t.clientName}</h4>
                <p className="text-[9px] text-[#A79277] uppercase tracking-widest font-black mb-1.5">{t.clientRole}</p>
                <p className="text-xs text-neutral-400 font-medium italic">"{t.content.substring(0, 100)}..."</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => startEdit(t)} className="text-[#A79277] font-black text-[10px] uppercase tracking-widest hover:text-neutral-950 flex items-center gap-1"><Edit className="w-3.5 h-3.5"/> Edit</button>
              <button onClick={() => deleteTestimonial(t.id)} className="text-rose-500 font-black text-[10px] uppercase tracking-widest hover:text-rose-700 flex items-center gap-1"><Trash2 className="w-3.5 h-3.5"/> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LinkManager({ links }: { links: FooterLink[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      label: formData.get("label") as string,
      url: formData.get("url") as string,
    };

    if (editingId) {
      await updateFooterLink(editingId, data);
    } else {
      await createFooterLink(data);
    }
    reset();
  }

  const reset = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const startEdit = (l: FooterLink) => {
    setEditingId(l.id);
    setShowForm(true);
  };

  return (
    <div className="flex flex-col gap-6">
      {!showForm && (
        <button 
          onClick={() => setShowForm(true)} 
          className="inline-flex items-center gap-1.5 bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-6 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all shadow-md self-start"
        >
          <Plus className="w-4 h-4" /> Add Link
        </button>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-neutral-200/50 shadow-sm flex flex-col gap-5">
          <h3 className="font-bold text-lg text-neutral-900">{editingId ? "Edit Footer Link" : "New Footer Link"}</h3>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Link Label *</label>
            <input name="label" placeholder="e.g. Privacy Policy" required defaultValue={editingId ? links.find(l => l.id === editingId)?.label : ""} className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#A79277]" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Destination URL *</label>
            <input name="url" placeholder="e.g. https://domain.com/privacy" required defaultValue={editingId ? links.find(l => l.id === editingId)?.url : ""} className="bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#A79277]" />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-black px-8 py-3.5 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all">
              {editingId ? "Update Link" : "Save Link"}
            </button>
            <button type="button" onClick={reset} className="text-[10px] uppercase tracking-widest font-black text-neutral-400 hover:text-neutral-800 px-6">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-4">
        {links.map(l => (
          <div key={l.id} className="bg-white p-6 rounded-2xl border border-neutral-200/40 shadow-xs flex justify-between items-center transition-all hover:border-neutral-350">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-lg bg-[#A79277]/10 flex items-center justify-center text-[#A79277]">
                <Link2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-extrabold text-neutral-800 text-sm leading-none mb-1.5">{l.label}</h4>
                <p className="text-xs text-neutral-400 font-medium">{l.url}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => startEdit(l)} className="text-[#A79277] font-black text-[10px] uppercase tracking-widest hover:text-neutral-950 flex items-center gap-1"><Edit className="w-3.5 h-3.5"/> Edit</button>
              <button onClick={() => deleteFooterLink(l.id)} className="text-rose-500 font-black text-[10px] uppercase tracking-widest hover:text-rose-700 flex items-center gap-1"><Trash2 className="w-3.5 h-3.5"/> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
