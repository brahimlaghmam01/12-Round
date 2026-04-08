import { Router, type IRouter } from "express";
import { db, inscriptionsTable } from "@workspace/db";
import { eq, desc, gte, count } from "drizzle-orm";
import {
  CreateInscriptionBody,
  ListInscriptionsQueryParams,
  DeleteInscriptionParams,
  DeleteInscriptionQueryParams,
} from "@workspace/api-zod";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "gym2024admin";

const router: IRouter = Router();

router.post("/inscriptions", async (req, res): Promise<void> => {
  const parsed = CreateInscriptionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [inscription] = await db
    .insert(inscriptionsTable)
    .values({
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
      email: parsed.data.email ?? null,
      goal: parsed.data.goal,
    })
    .returning();

  res.status(201).json({
    id: inscription.id,
    fullName: inscription.fullName,
    phone: inscription.phone,
    email: inscription.email,
    goal: inscription.goal,
    createdAt: inscription.createdAt.toISOString(),
  });
});

router.get("/admin/inscriptions", async (req, res): Promise<void> => {
  const queryParsed = ListInscriptionsQueryParams.safeParse(req.query);
  if (!queryParsed.success) {
    res.status(400).json({ error: queryParsed.error.message });
    return;
  }

  if (queryParsed.data.adminPassword !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const inscriptions = await db
    .select()
    .from(inscriptionsTable)
    .orderBy(desc(inscriptionsTable.createdAt));

  res.json(
    inscriptions.map((i) => ({
      id: i.id,
      fullName: i.fullName,
      phone: i.phone,
      email: i.email,
      goal: i.goal,
      createdAt: i.createdAt.toISOString(),
    }))
  );
});

router.delete("/admin/inscriptions/:id", async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const paramsParsed = DeleteInscriptionParams.safeParse({ id: parseInt(rawId, 10) });
  if (!paramsParsed.success) {
    res.status(400).json({ error: paramsParsed.error.message });
    return;
  }

  const queryParsed = DeleteInscriptionQueryParams.safeParse(req.query);
  if (!queryParsed.success) {
    res.status(400).json({ error: queryParsed.error.message });
    return;
  }

  if (queryParsed.data.adminPassword !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const [deleted] = await db
    .delete(inscriptionsTable)
    .where(eq(inscriptionsTable.id, paramsParsed.data.id))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Inscription not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
