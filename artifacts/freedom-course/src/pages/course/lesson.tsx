import { useEffect, useState } from "react";
import { useParams, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";
import { ProtectedRoute } from "@/components/ProtectedRoute";

interface LessonData {
  id: number;
  title: string;
  description: string | null;
  bunnyVideoId: string | null;
  orderIndex: number;
}

const BUNNY_LIBRARY_ID = import.meta.env.VITE_BUNNY_LIBRARY_ID as string | undefined;

function LessonView() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { token } = useAuth();
  const [, navigate] = useLocation();
  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [prev, setPrev] = useState<number | null>(null);
  const [next, setNext] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token || !lessonId) return;
    setLoading(true);
    api.getLesson(Number(lessonId), token)
      .then((data) => {
        setLesson(data.lesson);
        setPrev(data.prev);
        setNext(data.next);
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : "Failed to load lesson";
        if (msg === "Not enrolled") navigate("/course");
        else setError(msg);
      })
      .finally(() => setLoading(false));
  }, [lessonId, token, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white/40 text-sm">
        {error || "Lesson not found"}
      </div>
    );
  }

  const videoSrc = BUNNY_LIBRARY_ID && lesson.bunnyVideoId
    ? `https://iframe.mediadelivery.net/embed/${BUNNY_LIBRARY_ID}/${lesson.bunnyVideoId}?autoplay=false&responsive=true`
    : null;

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10 px-6 py-4 flex items-center gap-4">
        <button onClick={() => navigate("/course")} className="text-white/40 hover:text-white transition-colors text-sm">
          ← Course
        </button>
        <span className="text-white/20 text-sm">/</span>
        <span className="text-white/60 text-sm truncate">{lesson.title}</span>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-2 text-white/30 text-xs tracking-widest uppercase">
          Lesson {lesson.orderIndex}
        </div>
        <h1 className="text-3xl font-bold mb-4">{lesson.title}</h1>
        {lesson.description && (
          <p className="text-white/50 leading-relaxed mb-10 max-w-xl">{lesson.description}</p>
        )}

        <div className="rounded-2xl overflow-hidden bg-white/5 border border-white/10 mb-10" style={{ aspectRatio: "16/9" }}>
          {videoSrc ? (
            <iframe
              src={videoSrc}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white/20 text-sm">
              Video coming soon
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-4">
          {prev != null ? (
            <button
              onClick={() => navigate(`/course/${prev}`)}
              className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>
          ) : <div />}

          {next != null ? (
            <button
              onClick={() => navigate(`/course/${next}`)}
              className="flex items-center gap-2 bg-white text-black font-semibold rounded-lg px-6 py-3 text-sm hover:bg-white/90 transition-colors"
            >
              Next lesson
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ) : (
            <button
              onClick={() => navigate("/course")}
              className="flex items-center gap-2 bg-white text-black font-semibold rounded-lg px-6 py-3 text-sm hover:bg-white/90 transition-colors"
            >
              Back to course
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

export default function LessonPage() {
  return (
    <ProtectedRoute>
      <LessonView />
    </ProtectedRoute>
  );
}
