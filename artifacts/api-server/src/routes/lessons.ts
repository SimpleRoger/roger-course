import { Router } from "express";
import { db, lessonsTable, enrollmentsTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { requireAuth } from "../lib/auth";
import type { Request } from "express";

const router = Router();

const SEED_PRINCIPLES = [
  { title: "Self-Belief", description: "The root of everything. Without believing in yourself, nothing else in this course will stick. We rebuild your identity from the ground up.", orderIndex: 1 },
  { title: "Confidence", description: "Not fake confidence. The real kind that grows from within, through action, not affirmation. You will learn how to create it on demand.", orderIndex: 2 },
  { title: "Discipline", description: "The bridge between who you are and who you want to become. Most people skip this bridge. You won't.", orderIndex: 3 },
  { title: "Gratitude", description: "Learn to want what you already have, while still becoming who you want to be. The paradox that changes everything.", orderIndex: 4 },
  { title: "Physical Health", description: "Your body is your foundation. A strong body creates a strong mind. We cover movement, nutrition and the habits that transform your physical life.", orderIndex: 5 },
  { title: "Mental Resilience", description: "The ability to take hits, keep going, and grow stronger from every setback. This is the principle that keeps all the others alive.", orderIndex: 6 },
  { title: "Emotional Freedom", description: "Stop being controlled by your emotions. Start using them to drive you. Learn to feel everything without being ruled by any of it.", orderIndex: 7 },
  { title: "Relationships", description: "The quality of your life is the quality of your relationships. We cover how to build deep connections, set boundaries, and attract the right people.", orderIndex: 8 },
  { title: "Purpose", description: "Find your reason for being. When you know why, you can endure any how. The final principle ties every other together.", orderIndex: 9 },
];

async function seedIfEmpty() {
  const existing = await db.select().from(lessonsTable).limit(1);
  if (existing.length === 0) {
    await db.insert(lessonsTable).values(SEED_PRINCIPLES);
  }
}

async function isEnrolled(userId: number): Promise<boolean> {
  const rows = await db.select().from(enrollmentsTable)
    .where(eq(enrollmentsTable.userId, userId))
    .limit(1);
  return rows.length > 0 && rows[0].status === "active";
}

router.get("/", requireAuth, async (req, res) => {
  const user = (req as Request & { user: { userId: number } }).user;
  await seedIfEmpty();

  const enrolled = await isEnrolled(user.userId);
  const lessons = await db.select({
    id: lessonsTable.id,
    title: lessonsTable.title,
    orderIndex: lessonsTable.orderIndex,
  }).from(lessonsTable).orderBy(asc(lessonsTable.orderIndex));

  res.json({ enrolled, lessons });
});

router.get("/:id", requireAuth, async (req, res) => {
  const user = (req as Request & { user: { userId: number } }).user;
  const enrolled = await isEnrolled(user.userId);
  if (!enrolled) {
    res.status(403).json({ error: "Not enrolled" });
    return;
  }

  const id = Number(req.params.id);
  const [lesson] = await db.select().from(lessonsTable).where(eq(lessonsTable.id, id)).limit(1);
  if (!lesson) {
    res.status(404).json({ error: "Principle not found" });
    return;
  }

  const allLessons = await db.select({ id: lessonsTable.id, orderIndex: lessonsTable.orderIndex })
    .from(lessonsTable).orderBy(asc(lessonsTable.orderIndex));

  const currentIdx = allLessons.findIndex((l) => l.id === id);
  const prev = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const next = currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  res.json({ lesson, prev: prev?.id ?? null, next: next?.id ?? null });
});

export default router;
