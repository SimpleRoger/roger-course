import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";
import { ProtectedRoute } from "@/components/ProtectedRoute";

interface Principle {
  id: number;
  title: string;
  orderIndex: number;
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

function CourseDashboard() {
  const { user, token, logout } = useAuth();
  const [, navigate] = useLocation();
  const [enrolled, setEnrolled] = useState<boolean | null>(null);
  const [principles, setPrinciples] = useState<Principle[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    api.getLessons(token)
      .then((data) => {
        setEnrolled(data.enrolled);
        setPrinciples(data.lessons);
      })
      .catch(() => setError("Failed to load course data"))
      .finally(() => setLoading(false));
  }, [token]);

  async function handleBuy() {
    if (!token) return;
    setCheckoutLoading(true);
    try {
      const data = await api.createCheckout(token);
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
      setCheckoutLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <span className="text-sm font-bold tracking-widest uppercase">LIFE MAXXING</span>
        <div className="flex items-center gap-4">
          <span className="text-white/30 text-sm">{user?.email}</span>
          <button onClick={() => { logout(); navigate("/"); }} className="text-white/40 text-sm hover:text-white transition-colors">
            Sign out
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-16">
        {error && <p className="text-red-400 text-sm mb-6">{error}</p>}

        {enrolled === false && (
          <div className="text-center">
            <div className="inline-block text-xs tracking-widest uppercase text-white/30 border border-white/10 rounded-full px-4 py-1 mb-8">
              Access Required
            </div>
            <h1 className="text-3xl font-bold mb-4">You're almost in.</h1>
            <p className="text-white/50 mb-10 max-w-sm mx-auto leading-relaxed">
              Get lifetime access to all 9 principles, exercises, and future updates.
            </p>
            <button
              onClick={handleBuy}
              disabled={checkoutLoading}
              className="bg-white text-black font-bold rounded-lg px-10 py-4 text-base hover:bg-white/90 transition-colors disabled:opacity-50"
            >
              {checkoutLoading ? "Loading…" : "Start Life Maxxing — $39 AUD"}
            </button>
            <p className="text-white/20 text-xs mt-4">One-time payment. Lifetime access.</p>
          </div>
        )}

        {enrolled === true && (
          <>
            <div className="mb-10">
              <p className="text-white/30 text-xs tracking-widest uppercase mb-2">Your Journey</p>
              <h1 className="text-3xl font-bold mb-1">9 Principles</h1>
              <p className="text-white/30 text-sm">One philosophy. One principle at a time.</p>
            </div>
            <div className="flex flex-col gap-3">
              {principles.map((p) => {
                const roman = ROMAN[(p.orderIndex - 1)] ?? String(p.orderIndex);
                return (
                  <button
                    key={p.id}
                    onClick={() => navigate(`/course/${p.id}`)}
                    className="flex items-center gap-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-6 py-5 text-left transition-all group"
                  >
                    <span className="text-white/20 text-sm font-serif w-8 shrink-0">{roman}</span>
                    <div className="flex-1">
                      <p className="text-white/40 text-xs tracking-widest uppercase mb-0.5">Principle {roman}</p>
                      <p className="font-semibold text-white group-hover:text-white/90">{p.title}</p>
                    </div>
                    <svg className="w-4 h-4 text-white/20 group-hover:text-white/50 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default function CoursePage() {
  return (
    <ProtectedRoute>
      <CourseDashboard />
    </ProtectedRoute>
  );
}
