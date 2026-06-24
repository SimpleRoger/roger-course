const BASE = "/api";

async function req<T>(path: string, options?: RequestInit, token?: string | null): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, { ...options, headers: { ...headers, ...(options?.headers as Record<string, string>) } });
  const data = await res.json() as T;
  if (!res.ok) throw new Error((data as { error?: string }).error ?? "Request failed");
  return data;
}

export const api = {
  signup: (email: string, password: string) =>
    req<{ token: string; user: { id: number; email: string } }>("/auth/signup", {
      method: "POST", body: JSON.stringify({ email, password }),
    }),

  login: (email: string, password: string) =>
    req<{ token: string; user: { id: number; email: string } }>("/auth/login", {
      method: "POST", body: JSON.stringify({ email, password }),
    }),

  me: (token: string) =>
    req<{ user: { id: number; email: string } }>("/auth/me", {}, token),

  getLessons: (token: string) =>
    req<{ enrolled: boolean; lessons: { id: number; title: string; orderIndex: number }[] }>("/lessons", {}, token),

  getLesson: (id: number, token: string) =>
    req<{ lesson: { id: number; title: string; description: string | null; bunnyVideoId: string | null; orderIndex: number }; prev: number | null; next: number | null }>(`/lessons/${id}`, {}, token),

  createCheckout: (token: string) =>
    req<{ url: string }>("/stripe/checkout", { method: "POST" }, token),
};
