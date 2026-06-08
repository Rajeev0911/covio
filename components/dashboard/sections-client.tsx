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
    <div className="flex flex-col gap-12">
      <div className="flex gap-4 bg-slate-100/50 p-2 rounded-3xl self-start">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-8 py-3 rounded-2xl text-[10px] uppercase tracking-widest font-bold transition-all ${
              activeTab === tab.id 
                ? "bg-white text-slate-800 shadow-sm" 
                : "text-slate-400 hover:text-slate-600"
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
    <div className="flex flex-col gap-8">
      {!showForm && (
        <button onClick={() => setShowForm(true)} className="smooth-button self-start">+ Add Step</button>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col gap-6">
          <h3 className="font-bold text-xl">{editingId ? "Edit Step" : "New Step"}</h3>
          <p className="text-xs text-slate-400">{hint}</p>
          <input name="title" placeholder={titlePlaceholder} required defaultValue={editingId ? steps.find(s => s.id === editingId)?.title : ""} className="smooth-input" />
          <textarea name="description" placeholder="Provide more details..." rows={3} defaultValue={editingId ? steps.find(s => s.id === editingId)?.description || "" : ""} className="smooth-input" />
          <div className="flex gap-4">
            <button type="submit" className="smooth-button">{editingId ? "Update Step" : "Save Step"}</button>
            <button type="button" onClick={reset} className="text-slate-400 font-bold px-6">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-6">
        {steps.map((s, idx) => (
          <div key={s.id} className="bg-white p-8 rounded-[2rem] border border-slate-50 shadow-sm flex justify-between items-center">
            <div className="flex gap-6 items-center">
              <div className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </div>
              <div>
                <h4 className="font-bold text-slate-800">{s.title}</h4>
                <p className="text-sm text-slate-400">{s.description?.substring(0, 100)}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => startEdit(s)} className="text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600">Edit</button>
              <button onClick={() => deleteProcessStep(s.id)} className="text-rose-500 font-bold text-xs uppercase tracking-widest">Delete</button>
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
    <div className="flex flex-col gap-8">
      {!showForm && (
        <button onClick={() => setShowForm(true)} className="smooth-button self-start">+ Add New Section</button>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col gap-6">
          <h3 className="font-bold text-xl">{editingId ? "Edit Section" : "New Section"}</h3>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Section Image</label>
            <div className="flex items-center gap-6">
              {previewImage ? (
                <div className="relative w-32 h-32 rounded-3xl overflow-hidden border-4 border-slate-50 shadow-sm group">
                  <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <label className="cursor-pointer text-white text-[10px] font-bold uppercase tracking-widest bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/40">
                      Change
                      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setPreviewImage(null)}
                    className="absolute top-2 right-2 bg-rose-500 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center shadow-lg"
                  >✕</button>
                </div>
              ) : (
                <label className="cursor-pointer border-2 border-dashed border-slate-200 rounded-[2rem] px-12 py-10 flex flex-col items-center gap-3 hover:border-slate-400 hover:bg-slate-50 transition-all group">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Upload Section Image</span>
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
              )}
            </div>
          </div>
          <input name="title" placeholder={sectionHint} required defaultValue={editingId ? sections.find(s => s.id === editingId)?.title : ""} className="smooth-input" />
          <textarea name="content" placeholder="Content Description" rows={4} defaultValue={editingId ? sections.find(s => s.id === editingId)?.content || "" : ""} className="smooth-input" />
          <div className="flex gap-4">
            <button type="submit" disabled={uploading} className="smooth-button">
              {uploading ? "Saving..." : editingId ? "Update Section" : "Save Section"}
            </button>
            <button type="button" onClick={reset} className="text-slate-400 font-bold px-6">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-6">
        {sections.map(s => (
          <div key={s.id} className="bg-white p-8 rounded-[2rem] border border-slate-50 shadow-sm flex justify-between items-center">
            <div className="flex gap-6 items-center">
              {s.image && (
                <img src={s.image} alt="" className="w-16 h-16 rounded-xl object-cover" />
              )}
              <div>
                <h4 className="font-bold text-slate-800">{s.title}</h4>
                <p className="text-sm text-slate-400">{s.content?.substring(0, 100)}...</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => startEdit(s)} className="text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600 transition-colors">Edit</button>
              <button onClick={() => deleteSection(s.id)} className="text-rose-500 font-bold text-xs uppercase tracking-widest">Delete</button>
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
    <div className="flex flex-col gap-8">
      {!showForm && (
        <button onClick={() => setShowForm(true)} className="smooth-button self-start">+ Add New FAQ</button>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col gap-6">
          <h3 className="font-bold text-xl">{editingId ? "Edit FAQ" : "New FAQ"}</h3>
          <input name="question" placeholder="Question" required defaultValue={editingId ? faqs.find(f => f.id === editingId)?.question : ""} className="smooth-input" />
          <textarea name="answer" placeholder="Answer" rows={3} required defaultValue={editingId ? faqs.find(f => f.id === editingId)?.answer : ""} className="smooth-input" />
          <div className="flex gap-4">
            <button type="submit" className="smooth-button">{editingId ? "Update FAQ" : "Save FAQ"}</button>
            <button type="button" onClick={reset} className="text-slate-400 font-bold px-6">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-6">
        {faqs.map(f => (
          <div key={f.id} className="bg-white p-8 rounded-[2rem] border border-slate-50 shadow-sm flex justify-between items-center">
            <div>
              <h4 className="font-bold text-slate-800">{f.question}</h4>
              <p className="text-sm text-slate-400">{f.answer.substring(0, 100)}...</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => startEdit(f)} className="text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600">Edit</button>
              <button onClick={() => deleteFAQ(f.id)} className="text-rose-500 font-bold text-xs uppercase tracking-widest">Delete</button>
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
    <div className="flex flex-col gap-8">
      {!showForm && (
        <button onClick={() => setShowForm(true)} className="smooth-button self-start">+ Add Review</button>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col gap-6">
          <h3 className="font-bold text-xl">{editingId ? "Edit Review" : "New Review"}</h3>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Reviewer Image</label>
            <div className="flex items-center gap-6">
              {previewImage ? (
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-slate-50 shadow-sm group">
                  <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <label className="cursor-pointer text-white text-[10px] font-bold uppercase tracking-widest">
                      Change
                      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                  </div>
                  <button type="button" onClick={() => setPreviewImage(null)} className="absolute top-0 right-0 bg-rose-500 text-white w-6 h-6 rounded-full text-[10px] flex items-center justify-center shadow-md">✕</button>
                </div>
              ) : (
                <label className="cursor-pointer border-2 border-dashed border-slate-200 rounded-full w-24 h-24 flex flex-col items-center justify-center gap-1 hover:border-slate-400 hover:bg-slate-50 transition-all group">
                  <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">Photo</span>
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
              )}
            </div>
          </div>
          <input name="clientName" placeholder={reviewerLabel} required defaultValue={editingId ? testimonials.find(t => t.id === editingId)?.clientName : ""} className="smooth-input" />
          <input name="clientRole" placeholder={reviewerRoleHint} defaultValue={editingId ? testimonials.find(t => t.id === editingId)?.clientRole || "" : ""} className="smooth-input" />
          <textarea name="content" placeholder="Review Content" rows={4} required defaultValue={editingId ? testimonials.find(t => t.id === editingId)?.content : ""} className="smooth-input" />
          <div className="flex gap-4">
            <button type="submit" disabled={uploading} className="smooth-button">{uploading ? "Saving..." : editingId ? "Update Review" : "Save Review"}</button>
            <button type="button" onClick={reset} className="text-slate-400 font-bold px-6">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-6">
        {testimonials.map(t => (
          <div key={t.id} className="bg-white p-8 rounded-[2rem] border border-slate-50 shadow-sm flex justify-between items-center">
            <div className="flex gap-6 items-center">
              {t.image && (
                <img src={t.image} alt="" className="w-12 h-12 rounded-full object-cover" />
              )}
              <div>
                <h4 className="font-bold text-slate-800">{t.clientName}</h4>
                <p className="text-xs text-slate-300 uppercase tracking-widest mb-1">{t.clientRole}</p>
                <p className="text-sm text-slate-400 italic">"{t.content.substring(0, 100)}..."</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => startEdit(t)} className="text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600">Edit</button>
              <button onClick={() => deleteTestimonial(t.id)} className="text-rose-500 font-bold text-xs uppercase tracking-widest">Delete</button>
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
    <div className="flex flex-col gap-8">
      {!showForm && (
        <button onClick={() => setShowForm(true)} className="smooth-button self-start">+ Add Footer Link</button>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col gap-6">
          <h3 className="font-bold text-xl">{editingId ? "Edit Footer Link" : "New Footer Link"}</h3>
          <input name="label" placeholder="Link Label (e.g. Privacy Policy)" required defaultValue={editingId ? links.find(l => l.id === editingId)?.label : ""} className="smooth-input" />
          <input name="url" placeholder="URL (e.g. https://...)" required defaultValue={editingId ? links.find(l => l.id === editingId)?.url : ""} className="smooth-input" />
          <div className="flex gap-4">
            <button type="submit" className="smooth-button">{editingId ? "Update Link" : "Save Link"}</button>
            <button type="button" onClick={reset} className="text-slate-400 font-bold px-6">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-6">
        {links.map(l => (
          <div key={l.id} className="bg-white p-8 rounded-[2rem] border border-slate-50 shadow-sm flex justify-between items-center">
            <div>
              <h4 className="font-bold text-slate-800">{l.label}</h4>
              <p className="text-sm text-slate-400">{l.url}</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => startEdit(l)} className="text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600">Edit</button>
              <button onClick={() => deleteFooterLink(l.id)} className="text-rose-500 font-bold text-xs uppercase tracking-widest">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
