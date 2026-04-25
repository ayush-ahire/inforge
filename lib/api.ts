const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5005";

export interface AuthResponse {
  token: string;
}

export interface SocialLink {
  label: string;
  link: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
  location: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  startYear: string;
  endYear: string;
  location?: string;
}

export interface ProjectEntry {
  title: string;
  description: string;
  technologies: string[];
}

export interface ResumeRecord {
  _id: string;
  userId: string;
  name: string;
  email?: string;
  contactNumber?: string;
  socialLinks: SocialLink[];
  jobDescription: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  summary?: string;
  skills: string[];
  projects: ProjectEntry[];
  atsScore: number;
  riskLevel: "Low" | "Medium" | "High";
  fabricationLevel: "None" | "Low" | "Medium" | "High";
  createdAt: string;
  updatedAt: string;
}

export interface ResumePayload {
  name: string;
  email?: string;
  contactNumber?: string;
  socialLinks: SocialLink[];
  jobDescription: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  summary?: string;
  skills?: string[];
  projects?: ProjectEntry[];
}

export interface ResumeMutationResponse {
  success: true;
  message?: string;
  data: ResumeRecord;
}

export interface UsageStatus {
  hasResume: boolean;
  remainingAIEdits: number;
  resetTime: string | null;
}

export interface UsageResponse {
  success: true;
  data: UsageStatus;
}

export interface ResumeResponse {
  success: true;
  data: ResumeRecord | null;
}

type ApiErrorBody = {
  error?: string;
  message?: string;
  details?: string;
};

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as ApiErrorBody;
    const message =
      body.error ?? body.message ?? body.details ?? "Request failed";
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

function getAuthHeaders(token?: string, extra?: HeadersInit): HeadersInit {
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

export async function apiLogin(
  email: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ email, password }),
  });

  return handleResponse<AuthResponse>(response);
}

export async function apiSignup(
  email: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(`${BASE_URL}/api/auth/signup`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ email, password }),
  });

  return handleResponse<AuthResponse>(response);
}

export async function apiGetMyResume(token: string): Promise<ResumeResponse> {
  const response = await fetch(`${BASE_URL}/api/resume/my-resume`, {
    headers: getAuthHeaders(token),
    cache: "no-store",
  });

  return handleResponse<ResumeResponse>(response);
}

export async function apiGetUsageStatus(token: string): Promise<UsageResponse> {
  const response = await fetch(`${BASE_URL}/api/resume/usage`, {
    headers: getAuthHeaders(token),
    cache: "no-store",
  });

  return handleResponse<UsageResponse>(response);
}

export async function apiGenerateResume(
  token: string,
  payload: ResumePayload
): Promise<ResumeMutationResponse> {
  const response = await fetch(`${BASE_URL}/api/resume/generate`, {
    method: "POST",
    headers: getAuthHeaders(token),
    body: JSON.stringify(payload),
  });

  return handleResponse<ResumeMutationResponse>(response);
}

export async function apiUpdateResume(
  token: string,
  id: string,
  payload: Partial<ResumePayload> & { regenerateAI?: boolean }
): Promise<ResumeMutationResponse> {
  const response = await fetch(`${BASE_URL}/api/resume/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(token),
    body: JSON.stringify(payload),
  });

  return handleResponse<ResumeMutationResponse>(response);
}

export async function apiDownloadResume(
  token: string,
  id: string
): Promise<Blob> {
  const response = await fetch(`${BASE_URL}/api/resume/download/${id}`, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as ApiErrorBody;
    const message =
      body.error ?? body.message ?? body.details ?? "Download failed";
    throw new Error(message);
  }

  return response.blob();
}
