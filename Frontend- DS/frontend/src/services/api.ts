const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
  });

  const contentType = response.headers.get("content-type") || "";

  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof data === "object" && data?.message
        ? data.message
        : `API request failed (${response.status})`;

    throw new Error(message);
  }

  return data as T;
}

export type Scheme = {
  _id?: string;
  slug: string;
  name: string;
  ministry?: string;
  category: string;
  subCategory?: string;
  states?: string[];
  targetGroups?: string[];
  eligibility?: string;
  benefits?: string;
  documents?: string[];
  applicationProcess?: string;
  officialPortal: string;
  source?: {
    name: string;
    url: string;
  };
  status: string;
};

export type Scholarship = {
  _id?: string;
  slug: string;
  name: string;
  provider: string;
  category: string;
  educationLevels: string[];
  courses: string[];
  states: string[];
  socialCategories: string[];
  genderEligibility: string[];
  incomeLimit: number | null;
  minimumPercentage: number | null;
  eligibility: string;
  benefits: string;
  documents: string[];
  applicationProcess: string;
  officialPortal: string;
  source: {
    name: string;
    url: string;
  };
  lastVerified: string | null;
  status: string;
};

export type DocumentItem = {
  _id?: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  commonlyRequiredFor: string[];
  issuingAuthority: string;
  validityNote: string;
  officialSource: {
    name: string;
    url: string;
  };
  status: string;
};

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export const api = {
  health: () =>
    request<{
      success: boolean;
      backend: boolean;
      database?: boolean;
      openaiConfigured: boolean;
      time: string;
    }>("/api/health"),

  schemes: () =>
    request<{
      success: boolean;
      count: number;
      data: Scheme[];
    }>("/api/schemes"),

  scholarships: () =>
    request<{
      success: boolean;
      count: number;
      data: Scholarship[];
    }>("/api/scholarships"),

  documents: () =>
    request<{
      success: boolean;
      count: number;
      data: DocumentItem[];
    }>("/api/documents"),

  chat: (message: string, history: ChatMessage[], sessionId?: string) =>
    request<{
      success: boolean;
      answer: string;
      source?: string;
      matches?: unknown[];
    }>("/api/ai/chat", {
      method: "POST",
      body: JSON.stringify({
        message,
        history,
        sessionId,
      }),
    }),

  signup: (name: string, email: string, password: string) =>
    request<{
      success: boolean;
      token: string;
      user: {
        id: string;
        name: string;
        email: string;
      };
    }>("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    }),

  login: (email: string, password: string) =>
    request<{
      success: boolean;
      token: string;
      user: {
        id: string;
        name: string;
        email: string;
      };
    }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
      }),
    }),

  uploadDocument: async (file: File) => {
    const formData = new FormData();

    formData.append("document", file);

    const response = await fetch(`${API_URL}/api/uploads/document`, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "Document upload failed.");
    }

    return data as {
      success: boolean;
      message: string;
      file?: {
        originalName: string;
        mimeType: string;
        size: number;
      };
    };
  },
};
