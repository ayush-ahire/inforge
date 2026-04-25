"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { useResumeStore } from "@/store/useResumeStore";
import { 
  apiGetMyResume, 
  apiGenerateResume, 
  apiUpdateResume, 
  apiDownloadResume,
  type ResumePayload 
} from "@/lib/api";
import { 
  LogOut, 
  User, 
  Sparkles, 
  RefreshCw, 
  Download, 
  Plus, 
  Trash2,
  Save,
  Fingerprint
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/Toast";
import ResumePreview from "./ResumePreview";
import Link from "next/link";

// ── Types & Helpers ───────────────────────────────────────────────────────────

function extractKeywords(text: string): string[] {
  const all = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
  const techKeywords = new Set([
    "python","javascript","typescript","react","nextjs","nodejs","java","golang","rust","swift",
    "kubernetes","docker","aws","azure","gcp","sql","nosql","mongodb","postgresql","redis","kafka",
    "graphql","restful","api","microservices","agile","scrum","leadership","communication","teamwork",
    "machine","learning","deep","neural","tensorflow","pytorch","langchain","llm","rag","vector",
    "figma","sketch","tailwind","css","html","data","analysis","analytics","excel","powerbi","tableau",
    "git","github","gitlab","linux","bash","testing","cicd","devops","cloud","security","backend","frontend",
    "fullstack","product","management","strategy","revenue","growth","sales","marketing","ux","design",
  ]);
  return [...new Set(all.filter((w) => techKeywords.has(w)))];
}

function computeATS(form: any) {
  if (!form.jobDescription?.trim()) return { score: 0, matched: [], risk: "N/A", fabrication: 0 };
  const jdKeywords = extractKeywords(form.jobDescription);
  
  const experienceText = form.experience.map((e: any) => `${e.role} ${e.company} ${e.description}`).join(" ");
  const educationText = form.education.map((e: any) => `${e.degree} ${e.institution}`).join(" ");
  const projectsText = form.projects.map((p: any) => `${p.title} ${p.description}`).join(" ");
  const skillsText = form.skills.join(" ");
  
  const resumeText = [form.summary, experienceText, skillsText, educationText, projectsText].join(" ").toLowerCase();
  const matched = jdKeywords.filter((kw) => resumeText.includes(kw));
  const score = jdKeywords.length > 0 ? Math.min(100, Math.round((matched.length / jdKeywords.length) * 100)) : 0;
  
  const textLen = resumeText.replace(/\s/g, "").length;
  const fabrication = textLen < 500 && score > 60 ? Math.min(100, score * 1.2) : Math.max(0, score - 40);
  
  let risk: string;
  if (score >= 80) risk = "LOW";
  else if (score >= 55) risk = "MEDIUM";
  else risk = "HIGH";
  
  return { score, matched, risk, fabrication: Math.round(fabrication) };
}

// ── UI Components ─────────────────────────────────────────────────────────────

function ScanlineOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true"
      style={{ background: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.08) 2px,rgba(0,0,0,0.08) 4px)" }} />
  );
}

function NeonBar({ value, color = "#a855f7", label }: { value: number; color?: string; label: string }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-zinc-400 font-mono uppercase tracking-widest">{label}</span>
        <span style={{ color }} className="font-mono font-bold">{value}%</span>
      </div>
      <div className="h-[6px] w-full rounded-full bg-zinc-800 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${value}%`, background: `linear-gradient(90deg, ${color}99, ${color})`, boxShadow: `0 0 12px ${color}` }} />
      </div>
    </div>
  );
}

function CyberInput({ label, id, value, onChange, placeholder, type = "text", required = false }: any) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-zinc-500 flex items-center gap-1">
        {label} {required && <span className="text-purple-500">*</span>}
      </label>
      <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full rounded-md border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-[0.82rem] text-zinc-200 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-purple-500/[0.04]" />
    </div>
  );
}

function CyberTextarea({ label, id, value, onChange, placeholder, rows = 4, required = false }: any) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-zinc-500 flex items-center gap-1">
        {label} {required && <span className="text-purple-500">*</span>}
      </label>
      <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={rows}
        className="w-full resize-none rounded-md border border-zinc-800 bg-zinc-900/80 px-3 py-2 font-mono text-[0.78rem] leading-[1.55] text-zinc-200 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-purple-500/[0.04]" />
    </div>
  );
}

// ── Preview Components ────────────────────────────────────────────────────────



// ── ATS Section ─────────────────────────────────────────────────────────────

function ATSCard({ score, risk, fabrication, matched }: any) {
  const riskColor = risk === "LOW" ? "#22c55e" : risk === "MEDIUM" ? "#f59e0b" : "#ef4444";
  const scoreColor = score >= 70 ? "#a855f7" : score >= 45 ? "#f59e0b" : "#ef4444";
  const fabColor = fabrication >= 60 ? "#ef4444" : fabrication >= 30 ? "#f59e0b" : "#22c55e";
  return (
    <section className="px-6 py-6 bg-zinc-950 border-t border-purple-500/20">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-[1600px] mx-auto">
        <div className="p-4 bg-zinc-900/80 border border-purple-500/15 rounded-lg">
          <div className="text-[0.6rem] font-mono text-zinc-500 uppercase tracking-widest mb-2">ATS_SCORE</div>
          <div className="text-2xl font-bold font-mono" style={{ color: scoreColor }}>{score}%</div>
          <NeonBar value={score} color={scoreColor} label="Match" />
        </div>
        <div className="p-4 bg-zinc-900/80 border border-purple-500/15 rounded-lg">
          <div className="text-[0.6rem] font-mono text-zinc-500 uppercase tracking-widest mb-2">RISK_LEVEL</div>
          <div className="text-xl font-bold font-mono" style={{ color: riskColor }}>{risk}</div>
        </div>
        <div className="p-4 bg-zinc-900/80 border border-purple-500/15 rounded-lg">
          <div className="text-[0.6rem] font-mono text-zinc-500 uppercase tracking-widest mb-2">FABRICATION_RISK</div>
          <div className="text-xl font-bold font-mono" style={{ color: fabColor }}>{fabrication}%</div>
        </div>
        <div className="p-4 bg-zinc-900/80 border border-purple-500/15 rounded-lg overflow-y-auto max-h-[100px] scrollbar-thin">
           <div className="text-[0.6rem] font-mono text-zinc-500 uppercase tracking-widest mb-2">KEYWORDS</div>
           <div className="flex flex-wrap gap-1">{matched.map((k:string) => <span key={k} className="text-[0.6rem] px-2 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-full">{k}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

// ── Main Page Component ───────────────────────────────────────────────────────

export default function InkForge() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user, token, logout } = useAuthStore();
  const { showToast, ToastElement } = useToast();
  
  const {
    resumeId, form, setFormField, hydrateFromResume, reset,
    addExperienceItem, setExperienceItem, removeExperienceItem,
    addEducationItem, setEducationItem, removeEducationItem,
    addSocialLinkItem, setSocialLinkItem, removeSocialLinkItem,
    addProjectItem, setProjectItem, removeProjectItem
  } = useResumeStore();

  const [glitchActive, setGlitchActive] = useState(false);

  // Fetch resume on mount - ensured token is string
  const myResumeQuery = useQuery({
    queryKey: ["inkforge", "resume"],
    queryFn: async () => {
      console.log("[InkForge] Fetching resume...");
      return apiGetMyResume(token as string);
    },
    enabled: !!token,
    staleTime: 0
  });

  useEffect(() => {
    if (myResumeQuery.data?.data) {
      console.log("[InkForge] Hydrating form with previous resume");
      hydrateFromResume(myResumeQuery.data.data);
    }
  }, [myResumeQuery.data, hydrateFromResume]);

  const ats = useMemo(() => computeATS(form), [form]);

  // Mutations
  const generateMutation = useMutation({
    mutationFn: (payload: ResumePayload) => apiGenerateResume(token as string, payload),
    onSuccess: (res) => {
      hydrateFromResume(res.data);
      queryClient.setQueryData(["inkforge", "resume"], res);
      showToast("Resume forged!", "success");
    },
    onError: (err: any) => showToast(err.message, "error")
  });

  const updateMutation = useMutation({
    mutationFn: (payload: any) => apiUpdateResume(token as string, resumeId!, payload),
    onSuccess: (res) => {
      hydrateFromResume(res.data);
      queryClient.setQueryData(["inkforge", "resume"], res);
      showToast("Specifications updated", "success");
    },
    onError: (err: any) => showToast(err.message, "error")
  });

  const downloadMutation = useMutation({
    mutationFn: () => apiDownloadResume(token as string, resumeId!),
    onSuccess: (blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `inkforge-resume.pdf`;
      a.click();
      showToast("Download started", "success");
    },
    onError: (err: any) => showToast(err.message, "error")
  });

  const handleAction = () => {
    if (!form.name || !form.jobDescription) {
      showToast("Name and Job Description required", "error");
      return;
    }
    const payload: ResumePayload = {
      ...form,
      socialLinks: form.socialLinks.filter(l => l.link),
      experience: form.experience.filter(e => e.role && e.company),
      education: form.education.filter(e => e.degree && e.institution),
      projects: form.projects.filter(p => p.title),
    };
    if (resumeId) {
      updateMutation.mutate({ ...payload, regenerateAI: true });
    } else {
      generateMutation.mutate(payload);
    }
  };

  const handleManualSave = () => {
    if (resumeId) updateMutation.mutate({ ...form, regenerateAI: false });
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <>
      <ScanlineOverlay />
      <div className={`relative min-h-screen bg-zinc-950 text-zinc-200 ${glitchActive ? "glitch-burst" : ""}`}>
        {/* Header */}
        <nav className="flex items-center justify-between px-6 py-3 sticky top-0 z-[100] border-b border-purple-500/20 bg-zinc-950/90 backdrop-blur-md">
           <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/10 shadow-[0_0_24px_rgba(124,58,237,0.35)]">
              <Fingerprint className="h-5 w-5 text-purple-300" />
            </div>
            <div>
              <p className="text-lg font-black tracking-tighter leading-none">
                Ink<span className="text-purple-400">Forge</span>
              </p>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <User className="text-purple-400 w-4 h-4" />
            <span className="font-mono text-[0.7rem] text-zinc-400">{user?.email}</span>
            <button onClick={handleLogout} className="p-1.5 border border-zinc-800 rounded hover:text-red-500"><LogOut className="w-4 h-4"/></button>
            <button onClick={() => downloadMutation.mutate()} disabled={!resumeId} className="flex items-center gap-1 text-[0.7rem] font-bold px-3 py-1.5 border border-zinc-700 rounded hover:border-purple-500 disabled:opacity-30"><Download className="w-3 h-3"/> EXPORT</button>
            <button 
               onClick={handleAction} 
               disabled={generateMutation.isPending || updateMutation.isPending}
               className="flex items-center gap-1 text-[0.7rem] font-bold px-4 py-1.5 bg-purple-600 rounded hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all"
            >
              {generateMutation.isPending || updateMutation.isPending ? <RefreshCw className="w-3 h-3 animate-spin"/> : <Sparkles className="w-3 h-3"/>}
              {resumeId ? "REGENERATE_AI" : "FORGE_RESUME"}
            </button>
          </div>
        </nav>

        <main className="grid grid-cols-1 md:grid-cols-2">
          {/* Form Side */}
          <aside className="p-6 space-y-8 border-r border-purple-500/10 overflow-y-auto h-[calc(100vh-57px)] scrollbar-thin">
            <div className="space-y-4">
               <div className="text-[0.6rem] font-mono text-purple-500 tracking-[0.2em]">// IDENTITY</div>
               <div className="grid grid-cols-2 gap-4">
                 <CyberInput label="Name" value={form.name} onChange={(v:string)=>setFormField("name", v)} required />
                 <CyberInput label="Email" value={form.email} onChange={(v:string)=>setFormField("email", v)} type="email" />
               </div>
               <CyberInput label="Contact Number" value={form.contactNumber} onChange={(v:string)=>setFormField("contactNumber", v)} />
               <div className="space-y-2">
                  <div className="flex items-center justify-between text-[0.6rem] font-mono text-zinc-500"><span>SOCIALS</span><button onClick={addSocialLinkItem} className="text-purple-400"><Plus className="w-4 h-4"/></button></div>
                  {form.socialLinks.map((l:any, i:number) => (
                    <div key={i} className="flex gap-2">
                      <input className="bg-zinc-900 border border-zinc-800 text-xs p-1 flex-1" value={l.label} onChange={e=>setSocialLinkItem(i, "label", e.target.value)} placeholder="LinkedIn"/>
                      <input className="bg-zinc-900 border border-zinc-800 text-xs p-1 flex-1" value={l.link} onChange={e=>setSocialLinkItem(i, "link", e.target.value)} placeholder="URL"/>
                      <button onClick={()=>removeSocialLinkItem(i)} className="text-red-500"><Trash2 className="w-3 h-3"/></button>
                    </div>
                  ))}
               </div>
            </div>

            <div className="pt-4 border-t border-zinc-900 space-y-4">
              <div className="text-[0.6rem] font-mono text-purple-500 tracking-[0.2em]">// GLOBAL_TARGET</div>
              <CyberTextarea label="Job Description" value={form.jobDescription} onChange={(v:string)=>setFormField("jobDescription", v)} required rows={10} />
            </div>

            <div className="pt-4 border-t border-zinc-900 space-y-6 pb-20">
               <div className="flex items-center justify-between">
                 <div className="text-[0.6rem] font-mono text-purple-400 tracking-[0.2em]">// FORGED_SPEC</div>
                 {resumeId && <button onClick={handleManualSave} className="text-[0.6rem] font-bold text-zinc-500 hover:text-purple-400 flex items-center gap-1"><Save className="w-3 h-3"/> SAVE_EDITS</button>}
               </div>
               <CyberTextarea label="Executive Summary" value={form.summary} onChange={(v:string)=>setFormField("summary", v)} rows={5} />
               
               <div className="space-y-3">
                 <div className="flex items-center justify-between text-[0.65rem] font-mono text-zinc-500"><span>EXPERIENCE</span><button onClick={addExperienceItem} className="text-purple-400"><Plus className="w-4 h-4"/></button></div>
                 {form.experience.map((exp:any, i:number) => (
                   <div key={i} className="p-3 bg-zinc-900/40 border border-zinc-800 rounded space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <input className="bg-transparent border-b border-zinc-800 text-xs p-1" value={exp.role} onChange={e=>setExperienceItem(i, "role", e.target.value)} placeholder="Role"/>
                        <input className="bg-transparent border-b border-zinc-800 text-xs p-1" value={exp.company} onChange={e=>setExperienceItem(i, "company", e.target.value)} placeholder="Company"/>
                      </div>
                      <textarea className="bg-transparent text-xs w-full resize-none p-1" rows={3} value={exp.description} onChange={e=>setExperienceItem(i, "description", e.target.value)} placeholder="Bullets..."/>
                      <button onClick={()=>removeExperienceItem(i)} className="text-[0.6rem] text-red-900 block ml-auto">REMOVE</button>
                   </div>
                 ))}
               </div>

               <div className="space-y-3">
                 <div className="flex items-center justify-between text-[0.65rem] font-mono text-zinc-500"><span>EDUCATION</span><button onClick={addEducationItem} className="text-purple-400"><Plus className="w-4 h-4"/></button></div>
                 {form.education.map((edu:any, i:number) => (
                   <div key={i} className="p-3 bg-zinc-900/40 border border-zinc-800 rounded space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <input className="bg-transparent border-b border-zinc-800 text-xs p-1" value={edu.degree} onChange={e=>setEducationItem(i, "degree", e.target.value)} placeholder="Degree"/>
                        <input className="bg-transparent border-b border-zinc-800 text-xs p-1" value={edu.institution} onChange={e=>setEducationItem(i, "institution", e.target.value)} placeholder="Institution"/>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                         <input className="bg-transparent border-b border-zinc-800 text-xs p-1" value={edu.startYear} onChange={e=>setEducationItem(i, "startYear", e.target.value)} placeholder="Start Year"/>
                         <input className="bg-transparent border-b border-zinc-800 text-xs p-1" value={edu.endYear} onChange={e=>setEducationItem(i, "endYear", e.target.value)} placeholder="End Year"/>
                      </div>
                      <button onClick={()=>removeEducationItem(i)} className="text-[0.6rem] text-red-900 block ml-auto">REMOVE</button>
                   </div>
                 ))}
               </div>

               <div className="space-y-3">
                 <div className="flex items-center justify-between text-[0.65rem] font-mono text-zinc-500"><span>PROJECTS</span><button onClick={addProjectItem} className="text-purple-400"><Plus className="w-4 h-4"/></button></div>
                 {form.projects.map((proj:any, i:number) => (
                   <div key={i} className="p-3 bg-zinc-900/40 border border-zinc-800 rounded space-y-3">
                      <input className="bg-transparent border-b border-zinc-800 text-xs p-1 w-full" value={proj.title} onChange={e=>setProjectItem(i, "title", e.target.value)} placeholder="Project Title"/>
                      <textarea className="bg-transparent text-xs w-full resize-none p-1" rows={2} value={proj.description} onChange={e=>setProjectItem(i, "description", e.target.value)} placeholder="Description..."/>
                      <button onClick={()=>removeProjectItem(i)} className="text-[0.6rem] text-red-900 block ml-auto">REMOVE</button>
                   </div>
                 ))}
               </div>

               <div className="pt-6">
                 <button onClick={handleAction} disabled={generateMutation.isPending || updateMutation.isPending} className="w-full py-4 bg-purple-600 rounded-lg font-bold text-sm tracking-widest hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all">
                    {generateMutation.isPending || updateMutation.isPending ? "IN_PROGRESS..." : resumeId ? "REGENERATE_AI_SPEC" : "FORGE_INITIAL_SPEC"}
                 </button>
               </div>
            </div>
          </aside>

          {/* Preview Side */}
          <section className="bg-zinc-900 flex justify-center p-8 overflow-y-auto h-[calc(100vh-57px)] scrollbar-thin">
             <div className="pb-20">
                <ResumePreview form={form} matched={ats.matched} />
             </div>
          </section>
        </main>

        <ATSCard score={ats.score} risk={ats.risk} fabrication={ats.fabrication} matched={ats.matched} />
        {ToastElement}
      </div>

      <style>{`
        .scrollbar-thin::-webkit-scrollbar { width: 6px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: #3f3f46; border-radius: 3px; }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: #52525b; }
        .glitch-burst { animation: glitch 0.2s steps(2); }
        @keyframes glitch { 0% { transform: translate(2px); } 50% { transform: translate(-2px); } 100% { transform: translate(0); } }
      `}</style>
    </>
  );
}
