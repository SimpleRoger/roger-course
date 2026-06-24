import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";

type Mode = "login" | "signup" | "forgot";

export default function Login() {
  const { login } = useAuth();
  const [, navigate] = useLocation();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        const data = await api.login(email, password);
        login(data.token, data.user);
        navigate("/course");
      } else if (mode === "signup") {
        const data = await api.signup(email, password);
        login(data.token, data.user);
        navigate("/course");
      } else {
        setForgotSent(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4">
      <a href="/" className="mb-10 text-white/40 text-sm hover:text-white/70 transition-colors">
        ← Back to home
      </a>

      <div className="w-full max-w-sm">
        <h1 className="text-white text-2xl font-bold tracking-tight mb-1">
          {mode === "login" ? "Sign in" : mode === "signup" ? "Create account" : "Reset password"}
        </h1>
        <p className="text-white/40 text-sm mb-8">
          {mode === "login" ? "Access your course" : mode === "signup" ? "Get started with The Freedom Course" : "We'll send you a reset link"}
        </p>

        {forgotSent ? (
          <div className="text-white/70 text-sm">
            If that email exists, a reset link is on its way.{" "}
            <button onClick={() => { setMode("login"); setForgotSent(false); }} className="text-white underline">Back to sign in</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-lg px-4 py-3 text-sm outline-none focus:border-white/30 transition-colors"
            />
            {mode !== "forgot" && (
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-lg px-4 py-3 text-sm outline-none focus:border-white/30 transition-colors"
              />
            )}

            {error && <p className="text-red-400 text-xs">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="bg-white text-black font-semibold rounded-lg py-3 text-sm hover:bg-white/90 transition-colors disabled:opacity-50"
            >
              {loading ? "Please wait…" : mode === "login" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
            </button>
          </form>
        )}

        <div className="mt-6 flex flex-col gap-2 text-center text-sm">
          {mode === "login" && (
            <>
              <button onClick={() => { setMode("signup"); setError(""); }} className="text-white/40 hover:text-white transition-colors">
                Don't have an account? <span className="text-white">Sign up</span>
              </button>
              <button onClick={() => { setMode("forgot"); setError(""); }} className="text-white/30 hover:text-white/60 transition-colors text-xs">
                Forgot password?
              </button>
            </>
          )}
          {mode === "signup" && (
            <button onClick={() => { setMode("login"); setError(""); }} className="text-white/40 hover:text-white transition-colors">
              Already have an account? <span className="text-white">Sign in</span>
            </button>
          )}
          {mode === "forgot" && !forgotSent && (
            <button onClick={() => { setMode("login"); setError(""); }} className="text-white/40 hover:text-white transition-colors">
              <span className="text-white">← Back to sign in</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
