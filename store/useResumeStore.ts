"use client";

import { create } from "zustand";
import type {
  EducationEntry,
  ExperienceEntry,
  ProjectEntry,
  ResumePayload,
  ResumeRecord,
  SocialLink,
} from "@/lib/api";

export interface ResumeFormState extends ResumePayload {
  email: string;
  contactNumber: string;
  summary: string;
  skills: string[];
  projects: ProjectEntry[];
  atsScore?: number;
  riskLevel?: string;
  fabricationLevel?: string;
}

interface ResumeStore {
  resumeId: string | null;
  form: ResumeFormState;
  setFormField: <K extends keyof ResumeFormState>(
    field: K,
    value: ResumeFormState[K]
  ) => void;
  setExperienceItem: (
    index: number,
    field: keyof ExperienceEntry,
    value: string
  ) => void;
  addExperienceItem: () => void;
  removeExperienceItem: (index: number) => void;
  setEducationItem: (
    index: number,
    field: keyof EducationEntry,
    value: string
  ) => void;
  addEducationItem: () => void;
  removeEducationItem: (index: number) => void;
  setSocialLinkItem: (
    index: number,
    field: keyof SocialLink,
    value: string
  ) => void;
  addSocialLinkItem: () => void;
  removeSocialLinkItem: (index: number) => void;
  setProjectItem: (
    index: number,
    field: "title" | "description" | "technologies",
    value: string | string[]
  ) => void;
  addProjectItem: () => void;
  removeProjectItem: (index: number) => void;
  hydrateFromResume: (resume: ResumeRecord | null) => void;
  reset: () => void;
}

const emptyExperience = (): ExperienceEntry => ({
  company: "",
  role: "",
  startDate: "",
  endDate: "Present",
  description: "",
  location: "",
});

const emptyEducation = (): EducationEntry => ({
  degree: "",
  institution: "",
  startYear: "",
  endYear: "",
  location: "",
});

const emptySocialLink = (): SocialLink => ({
  label: "",
  link: "",
});

const emptyProject = (): ProjectEntry => ({
  title: "",
  description: "",
  technologies: [],
});

export const createEmptyResumeForm = (): ResumeFormState => ({
  name: "",
  email: "",
  contactNumber: "",
  socialLinks: [emptySocialLink()],
  jobDescription: "",
  experience: [emptyExperience()],
  education: [emptyEducation()],
  summary: "",
  skills: [],
  projects: [emptyProject()],
});

export const useResumeStore = create<ResumeStore>((set) => ({
  resumeId: null,
  form: createEmptyResumeForm(),
  setFormField: (field, value) =>
    set((state) => ({
      form: {
        ...state.form,
        [field]: value,
      },
    })),
  setExperienceItem: (index, field, value) =>
    set((state) => ({
      form: {
        ...state.form,
        experience: state.form.experience.map((item, itemIndex) =>
          itemIndex === index ? { ...item, [field]: value } : item
        ),
      },
    })),
  addExperienceItem: () =>
    set((state) => ({
      form: {
        ...state.form,
        experience: [...state.form.experience, emptyExperience()],
      },
    })),
  removeExperienceItem: (index) =>
    set((state) => ({
      form: {
        ...state.form,
        experience:
          state.form.experience.length > 1
            ? state.form.experience.filter((_, itemIndex) => itemIndex !== index)
            : state.form.experience,
      },
    })),
  setEducationItem: (index, field, value) =>
    set((state) => ({
      form: {
        ...state.form,
        education: state.form.education.map((item, itemIndex) =>
          itemIndex === index ? { ...item, [field]: value } : item
        ),
      },
    })),
  addEducationItem: () =>
    set((state) => ({
      form: {
        ...state.form,
        education: [...state.form.education, emptyEducation()],
      },
    })),
  removeEducationItem: (index) =>
    set((state) => ({
      form: {
        ...state.form,
        education:
          state.form.education.length > 1
            ? state.form.education.filter((_, itemIndex) => itemIndex !== index)
            : state.form.education,
      },
    })),
  setSocialLinkItem: (index, field, value) =>
    set((state) => ({
      form: {
        ...state.form,
        socialLinks: state.form.socialLinks.map((item, itemIndex) =>
          itemIndex === index ? { ...item, [field]: value } : item
        ),
      },
    })),
  addSocialLinkItem: () =>
    set((state) => ({
      form: {
        ...state.form,
        socialLinks: [...state.form.socialLinks, emptySocialLink()],
      },
    })),
  removeSocialLinkItem: (index) =>
    set((state) => ({
      form: {
        ...state.form,
        socialLinks:
          state.form.socialLinks.length > 1
            ? state.form.socialLinks.filter((_, itemIndex) => itemIndex !== index)
            : state.form.socialLinks,
      },
    })),
  setProjectItem: (index, field, value) =>
    set((state) => ({
      form: {
        ...state.form,
        projects: state.form.projects.map((item, itemIndex) =>
          itemIndex === index ? { ...item, [field]: value } : item
        ),
      },
    })),
  addProjectItem: () =>
    set((state) => ({
      form: {
        ...state.form,
        projects: [...state.form.projects, emptyProject()],
      },
    })),
  removeProjectItem: (index) =>
    set((state) => ({
      form: {
        ...state.form,
        projects:
          state.form.projects.length > 1
            ? state.form.projects.filter((_, itemIndex) => itemIndex !== index)
            : state.form.projects,
      },
    })),
  hydrateFromResume: (resume) =>
    set({
      resumeId: resume?._id ?? null,
      form: resume
        ? {
            name: resume.name ?? "",
            email: resume.email ?? "",
            contactNumber: resume.contactNumber ?? "",
            socialLinks:
              resume.socialLinks.length > 0
                ? resume.socialLinks
                : [emptySocialLink()],
            jobDescription: resume.jobDescription ?? "",
            experience:
              resume.experience.length > 0
                ? resume.experience
                : [emptyExperience()],
            education:
              resume.education.length > 0
                ? resume.education
                : [emptyEducation()],
            summary: resume.summary ?? "",
            skills: resume.skills ?? [],
            projects:
              resume.projects.length > 0 ? resume.projects : [emptyProject()],
            atsScore: resume.atsScore,
            riskLevel: resume.riskLevel,
            fabricationLevel: resume.fabricationLevel,
          }
        : createEmptyResumeForm(),
    }),
  reset: () => set({ resumeId: null, form: createEmptyResumeForm() }),
}));
