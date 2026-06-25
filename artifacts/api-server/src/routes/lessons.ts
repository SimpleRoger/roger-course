import { Router } from "express";
import { db, lessonsTable, enrollmentsTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { requireAuth } from "../lib/auth";
import type { Request } from "express";

const router = Router();

const SEED_PRINCIPLES = [
  {
    title: "BE HAPPY. HAVE FUN.",
    description: "Life isn't meant to be taken so seriously. Life is a game. Enjoy the journey, laugh at yourself, create memories, and don't sacrifice happiness chasing success.",
    orderIndex: 1,
  },
  {
    title: "I AM GOD",
    description: "Become your own source of validation. Your opinion of yourself matters more than anyone else's. Stop seeking approval and build confidence from within.",
    orderIndex: 2,
  },
  {
    title: "THE GHOST",
    description: "Stop living with a version of yourself that no longer exists. Let go of regret, embarrassment, and old identities. Your past is a lesson, not your future.",
    orderIndex: 3,
  },
  {
    title: "DELUSIONAL MINDSET",
    description: "Believe before the evidence exists. Become the person first. Reality follows identity and consistent action.",
    orderIndex: 4,
  },
  {
    title: "SALAD THEORY",
    description: "Every decision is a vote for your future. Every small choice compounds. Choose what your future self will thank you for, even when it's harder today.",
    orderIndex: 5,
  },
  {
    title: "BODY FIRST",
    description: "Fix the body. Transform the mind. Exercise, sleep, nutrition, sunlight, and movement are the foundation of confidence, discipline, and mental wellbeing.",
    orderIndex: 6,
  },
  {
    title: "MAIN CHARACTER SYNDROME",
    description: "Everyone is the main character in their own story. People aren't thinking about you as much as you think. Stop performing for strangers and start living authentically.",
    orderIndex: 7,
    bunnyVideoId: "4d2be72a-f857-4bf6-b81c-a0a8161340db",
  },
  {
    title: "THE BOOMERANG",
    description: "Treat others the way you'd want to be treated. Kindness, respect, generosity, and character come back to you through stronger relationships and a better reputation.",
    orderIndex: 8,
  },
  {
    title: "GRATITUDE",
    description: "Appreciate today while building tomorrow. You can be ambitious and grateful at the same time. Happiness comes from appreciating what you have while still striving for more.",
    orderIndex: 9,
  },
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
