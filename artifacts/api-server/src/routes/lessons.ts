import { Router } from "express";
import { db, lessonsTable, enrollmentsTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { requireAuth } from "../lib/auth";
import type { Request } from "express";

const router = Router();

const SEED_LESSONS = [
  { title: "Identity", description: "Discover who you truly are and build an unshakeable sense of self. The foundation everything else is built on.", orderIndex: 1 },
  { title: "Confidence", description: "Build real confidence from the inside out. Not fake it till you make it — the kind that lasts.", orderIndex: 2 },
  { title: "Appearance", description: "Learn how to present yourself so the world takes you seriously before you even open your mouth.", orderIndex: 3 },
  { title: "Social Skills", description: "Master conversation, charisma, and how to make people genuinely enjoy being around you.", orderIndex: 4 },
  { title: "Habits", description: "Build the daily systems that separate the men who stay stuck from the men who keep winning.", orderIndex: 5 },
  { title: "Purpose", description: "Find your direction. Know exactly what you're building and why — and never feel lost again.", orderIndex: 6 },
];

async function seedIfEmpty() {
  const existing = await db.select().from(lessonsTable).limit(1);
  if (existing.length === 0) {
    await db.insert(lessonsTable).values(SEED_LESSONS);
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
    res.status(404).json({ error: "Lesson not found" });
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
